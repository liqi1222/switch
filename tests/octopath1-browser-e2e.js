const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { pathToFileURL } = require('node:url');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'docs/verification');
const SHOTS = path.join(OUT, 'screenshots');
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const HTTP_URL = 'http://127.0.0.1:8765/index.html';
const FILE_URL = pathToFileURL(path.join(ROOT, '八方旅人1/歧路旅人1-地图攻略.html')).href;
const DEBUG_PORT = 9333;
const results = [];
const network = [];
const exceptions = [];
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
fs.mkdirSync(SHOTS, { recursive: true });

class CDP {
  constructor(url) {
    this.ws = new WebSocket(url);
    this.id = 0;
    this.pending = new Map();
    this.listeners = new Map();
  }
  async open() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (event) => {
      const message = JSON.parse(event.data);
      if (message.id) {
        const pending = this.pending.get(message.id);
        if (!pending) return;
        this.pending.delete(message.id);
        if (message.error) pending.reject(new Error(`${pending.method}: ${message.error.message}`));
        else pending.resolve(message.result);
        return;
      }
      if (message.method === 'Network.requestWillBeSent') network.push(message.params.request.url);
      if (message.method === 'Runtime.exceptionThrown') exceptions.push(message.params.exceptionDetails);
      const listeners = this.listeners.get(message.method) || [];
      listeners.forEach((resolve) => resolve(message.params));
      this.listeners.delete(message.method);
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject, method });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  event(method, timeout = 10000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`等待 ${method} 超时`)), timeout);
      this.listeners.set(method, [(value) => { clearTimeout(timer); resolve(value); }]);
    });
  }
  close() { this.ws.close(); }
}

async function evaluate(cdp, expression) {
  const result = await cdp.send('Runtime.evaluate', {
    expression, returnByValue: true, awaitPromise: true, userGesture: true
  });
  if (result.exceptionDetails) {
    const detail = result.exceptionDetails;
    throw new Error(detail.exception?.description || detail.text || '页面表达式执行失败');
  }
  return result.result.value;
}

async function waitFor(cdp, expression, timeout = 8000) {
  const started = Date.now();
  while (Date.now() - started < timeout) {
    if (await evaluate(cdp, `Boolean(${expression})`)) return;
    await sleep(80);
  }
  throw new Error(`等待页面条件超时：${expression}`);
}

async function navigate(cdp, url) {
  const loaded = cdp.event('Page.loadEventFired');
  await cdp.send('Page.navigate', { url });
  await loaded;
  await waitFor(cdp, `document.readyState === 'complete' && window.OT2 && window.OTProgress && document.querySelector('#panel').children.length`);
}

async function reload(cdp) {
  const loaded = cdp.event('Page.loadEventFired');
  await cdp.send('Page.reload', { ignoreCache: true });
  await loaded;
  await waitFor(cdp, `document.readyState === 'complete' && window.OTProgress && document.querySelector('#panel').children.length`);
}

async function viewport(cdp, width, height) {
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width, height, deviceScaleFactor: 1, mobile: false,
    screenWidth: width, screenHeight: height
  });
  await sleep(180);
}

async function click(cdp, selector) {
  const point = await evaluate(cdp, `(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    if (!el) return null;
    el.scrollIntoView({block:'center',inline:'center',behavior:'instant'});
    const r = el.getBoundingClientRect();
    return {x:r.left+r.width/2,y:r.top+r.height/2,width:r.width,height:r.height,disabled:!!el.disabled};
  })()`);
  assert.ok(point, `找不到点击目标 ${selector}`);
  assert.ok(!point.disabled, `点击目标已禁用 ${selector}`);
  assert.ok(point.width > 0 && point.height > 0, `点击目标不可见 ${selector}`);
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: point.x, y: point.y });
  await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: point.x, y: point.y, button: 'left', clickCount: 1 });
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: point.x, y: point.y, button: 'left', clickCount: 1 });
  await sleep(130);
}

async function select(cdp, filter, value) {
  await evaluate(cdp, `(() => {
    const el = document.querySelector('[data-progress-filter="${filter}"]');
    el.value = ${JSON.stringify(value)};
    el.dispatchEvent(new Event('change',{bubbles:true}));
  })()`);
  await sleep(100);
}

async function key(cdp, keyName, code, virtualKey) {
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: keyName, code, windowsVirtualKeyCode: virtualKey });
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: keyName, code, windowsVirtualKeyCode: virtualKey });
  await sleep(100);
}

async function screenshot(cdp, name) {
  const shot = await cdp.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  const file = path.join(SHOTS, name);
  fs.writeFileSync(file, Buffer.from(shot.data, 'base64'));
  return path.relative(ROOT, file).replace(/\\/g, '/');
}

function pass(name, details) {
  results.push({ name, status: 'PASS', ...(details === undefined ? {} : { details }) });
  console.log(`PASS ${name}`, details === undefined ? '' : JSON.stringify(details));
}

async function openProgress(cdp) {
  await click(cdp, '[data-global-tab="progress"]');
  await waitFor(cdp, `document.querySelector('.progress-dashboard')`);
}

async function main() {
  assert.ok(fs.existsSync(EDGE), '未找到本机 Edge');
  const profile = path.join(ROOT, '.ot1-edge-profile');
  fs.rmSync(profile, { recursive: true, force: true });
  const browser = spawn(EDGE, [
    '--headless=new', `--remote-debugging-port=${DEBUG_PORT}`,
    `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check',
    '--disable-background-networking', '--disable-component-update', '--disable-sync',
    '--disable-default-apps', '--disable-extensions', 'about:blank'
  ], { stdio: 'ignore' });
  let cdp;
  try {
    let pages;
    for (let i = 0; i < 80; i += 1) {
      try {
        pages = await (await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/list`)).json();
        if (pages.some((page) => page.type === 'page')) break;
      } catch (e) { /* 浏览器仍在启动 */ }
      await sleep(100);
    }
    const page = pages && pages.find((entry) => entry.type === 'page');
    assert.ok(page, 'Edge 调试页面未启动');
    cdp = new CDP(page.webSocketDebuggerUrl);
    await cdp.open();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Network.enable');
    await viewport(cdp, 1280, 900);
    await navigate(cdp, HTTP_URL);
    await evaluate(cdp, `localStorage.removeItem('ot1-guide-progress-v1');localStorage.removeItem('ot2-guide-progress-v1')`);
    await reload(cdp);
    pass('1280×900 初始加载', await evaluate(cdp, `({width:innerWidth,height:innerHeight,entries:OTProgress.collect(OT2.regions,OT2.global,OT2.details).length,externalScripts:document.querySelectorAll('script[src]').length})`));

    await openProgress(cdp);
    const kinds = ['story', 'sidequest', 'item', 'treasure', 'npc', 'job', 'finale', 'exboss'];
    const checked = {};
    for (const kind of kinds) {
      await select(cdp, 'status', 'undone');
      await select(cdp, 'region', 'all');
      await select(cdp, 'kind', kind);
      await waitFor(cdp, `document.querySelector('.progress-item [data-pkey]')`);
      const key = await evaluate(cdp, `document.querySelector('.progress-item [data-pkey]').dataset.pkey`);
      await click(cdp, '.progress-item [data-pkey]');
      await waitFor(cdp, `JSON.parse(localStorage.getItem('ot1-guide-progress-v1')||'{}')[${JSON.stringify(key)}] === 1`);
      checked[kind] = key;
      pass(`进度类型 ${kind} 鼠标勾选与持久化`, key);
    }
    const total = await evaluate(cdp, `document.querySelector('[data-progress-total]').textContent`);
    assert.match(total, /完成进度 8\/1515/);
    pass('八类勾选同步总统计', total);
    await select(cdp, 'status', 'done');
    await select(cdp, 'kind', 'all');
    assert.equal(await evaluate(cdp, `document.querySelectorAll('.progress-item').length`), 8);
    pass('已完成组合筛选', 8);
    results[results.length - 1].screenshot = await screenshot(cdp, 'ot1-desktop-progress.png');

    await select(cdp, 'status', 'all');
    await select(cdp, 'kind', 'npc');
    await waitFor(cdp, `document.querySelector('.progress-item [data-progress-source]')`);
    const sourceKey = await evaluate(cdp, `document.querySelector('.progress-item [data-progress-source]').dataset.progressSource`);
    await click(cdp, '.progress-item [data-progress-source]');
    await waitFor(cdp, `document.querySelector('.detail-pane') && !document.querySelector('.detail-pane').hidden`);
    assert.equal(await evaluate(cdp, `document.querySelector('[data-dp="source-return"]').hidden`), false);
    assert.equal(await evaluate(cdp, `document.querySelector('.dp-info').hidden`), false);
    pass('NPC来源打开细节地图并定位图点', sourceKey);
    await click(cdp, '[data-dp="info-close"]');
    assert.equal(await evaluate(cdp, `document.querySelector('.dp-info').hidden`), true);
    pass('POI信息层关闭按钮');
    await click(cdp, '[data-dp="source-return"]');
    await waitFor(cdp, `document.querySelector('.progress-dashboard')`);
    await waitFor(cdp, `document.activeElement && document.activeElement.dataset.progressSource === ${JSON.stringify(sourceKey)}`);
    assert.equal(await evaluate(cdp, `document.querySelector('[data-progress-filter="kind"]').value`), 'npc');
    pass('来源返回恢复筛选与焦点');

    await reload(cdp);
    await openProgress(cdp);
    assert.match(await evaluate(cdp, `document.querySelector('[data-progress-total]').textContent`), /8\/1515/);
    pass('刷新后八类进度保留');

    await select(cdp, 'kind', 'treasure');
    const treasureKey = await evaluate(cdp, `document.querySelector('[data-progress-source]').dataset.progressSource`);
    await click(cdp, '.progress-item [data-progress-source]');
    await waitFor(cdp, `document.querySelector('.detail-pane') && !document.querySelector('.detail-pane').hidden`);
    await viewport(cdp, 1024, 768);
    assert.equal(await evaluate(cdp, `document.querySelector('.detail-pane').classList.contains('show-catalog')`), false);
    await click(cdp, '[data-dp="catalog"]');
    assert.equal(await evaluate(cdp, `document.querySelector('.detail-pane').classList.contains('show-catalog')`), true);
    await waitFor(cdp, `document.querySelector('[data-atlas-entry]')`);
    await click(cdp, '[data-atlas-entry]');
    assert.equal(await evaluate(cdp, `document.querySelector('.detail-pane').classList.contains('show-catalog')`), false);
    pass('1024×768 目录默认收起、展开与选中归还');
    results[results.length - 1].screenshot = await screenshot(cdp, 'ot1-medium-detail.png');

    await viewport(cdp, 390, 844);
    await waitFor(cdp, `document.querySelector('.detail-pane').getAttribute('aria-modal') === 'true'`);
    const mobileLayout = await evaluate(cdp, `({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,bodyWidth:document.body.scrollWidth,dialog:document.querySelector('.detail-pane').getBoundingClientRect().width})`);
    assert.ok(mobileLayout.scrollWidth <= 391, `窄屏横向溢出 ${JSON.stringify(mobileLayout)}`);
    assert.ok(mobileLayout.dialog <= 391);
    pass('390×844 全屏对话框与无横向溢出', mobileLayout);
    results[results.length - 1].screenshot = await screenshot(cdp, 'ot1-mobile-detail.png');
    if (!(await evaluate(cdp, `document.querySelector('.dp-info').hidden`))) await click(cdp, '[data-dp="info-close"]');
    await click(cdp, '[data-dp="catalog"]');
    assert.equal(await evaluate(cdp, `document.querySelector('[data-dp="catalog"]').getAttribute('aria-expanded')`), 'true');
    await click(cdp, '[data-dp="catalog"]');
    await click(cdp, '[data-dp="more"]');
    assert.equal(await evaluate(cdp, `document.querySelector('[data-dp="more"]').getAttribute('aria-expanded')`), 'true');
    pass('窄屏目录切换与更多工具');
    await click(cdp, '[data-dp="close"]');
    assert.equal(await evaluate(cdp, `document.querySelector('.detail-pane').hidden`), true);
    pass('窄屏细节图关闭');

    await click(cdp, '[data-progress-return]');
    await waitFor(cdp, `document.querySelector('.progress-dashboard')`);
    await waitFor(cdp, `document.activeElement && document.activeElement.dataset.progressSource === ${JSON.stringify(treasureKey)}`);
    pass('窄屏来源返回焦点恢复');
    results[results.length - 1].screenshot = await screenshot(cdp, 'ot1-mobile-progress.png');

    await click(cdp, '#globalSearch');
    await evaluate(cdp, `document.querySelector('#globalSearch').value=''`);
    await cdp.send('Input.imeSetComposition', { text: '森', selectionStart: 1, selectionEnd: 1, replacementStart: 0, replacementEnd: 0 });
    await key(cdp, 'ArrowDown', 'ArrowDown', 40);
    assert.equal(await evaluate(cdp, `document.querySelector('#globalSearch').getAttribute('aria-expanded')`), 'false');
    await cdp.send('Input.insertText', { text: '森林' });
    await waitFor(cdp, `document.querySelector('#globalSearch').getAttribute('aria-expanded') === 'true'`);
    await key(cdp, 'ArrowDown', 'ArrowDown', 40);
    assert.ok(await evaluate(cdp, `document.querySelector('#globalSearch').getAttribute('aria-activedescendant')`));
    await key(cdp, 'Enter', 'Enter', 13);
    await waitFor(cdp, `location.hash.includes('woodlands')`);
    pass('中文组合输入保护与键盘搜索选择');

    await viewport(cdp, 1280, 900);
    const migration = await evaluate(cdp, `(() => {
      const entries=OTProgress.collect(OT2.regions,OT2.global,OT2.details);
      const story=entries.find(e=>e.kind==='story').key;
      const item=entries.find(e=>e.kind==='item').key;
      const legacy=JSON.stringify({[story]:true,'winterlands|crossed|二代专属':true,'unknown-key':true});
      localStorage.setItem('ot2-guide-progress-v1',legacy);
      localStorage.setItem('ot1-guide-progress-v1',JSON.stringify({[item]:true,[story]:false}));
      return {story,item,legacy};
    })()`);
    await reload(cdp);
    const migrated = await evaluate(cdp, `({current:JSON.parse(localStorage.getItem('ot1-guide-progress-v1')),legacy:localStorage.getItem('ot2-guide-progress-v1')})`);
    assert.equal(migrated.legacy, migration.legacy);
    assert.equal(migrated.current[migration.story], false);
    assert.equal(migrated.current[migration.item], true);
    assert.ok(!Object.hasOwn(migrated.current, 'winterlands|crossed|二代专属'));
    assert.ok(!Object.hasOwn(migrated.current, 'unknown-key'));
    pass('旧共享存储只读迁移、新键优先且排除二代键');

    const disabledScript = await cdp.send('Page.addScriptToEvaluateOnNewDocument', {
      source: `Object.defineProperty(window,'localStorage',{configurable:true,get(){throw new DOMException('Disabled for verification','SecurityError')}});`
    });
    await navigate(cdp, `${HTTP_URL}?storage-disabled=1`);
    await openProgress(cdp);
    await select(cdp, 'kind', 'story');
    await click(cdp, '.progress-item [data-pkey]');
    assert.match(await evaluate(cdp, `document.querySelector('[data-progress-total]').textContent`), /当前勾选仅在本次会话有效/);
    assert.match(await evaluate(cdp, `document.querySelector('[data-progress-total]').textContent`), /完成进度 1\/1515/);
    pass('存储禁用时会话内勾选与非持久提示');
    await cdp.send('Page.removeScriptToEvaluateOnNewDocument', { identifier: disabledScript.identifier });

    network.length = 0;
    await viewport(cdp, 1280, 900);
    await navigate(cdp, FILE_URL);
    await evaluate(cdp, `localStorage.removeItem('ot1-guide-progress-v1')`);
    await reload(cdp);
    const initialOfflineRequests = network.slice();
    network.length = 0;
    await openProgress(cdp);
    await select(cdp, 'kind', 'npc');
    await click(cdp, '.progress-item [data-pkey]');
    await click(cdp, '.progress-item [data-progress-source]');
    await waitFor(cdp, `document.querySelector('.detail-pane') && !document.querySelector('.detail-pane').hidden`);
    await click(cdp, '[data-dp="source-return"]');
    await waitFor(cdp, `document.querySelector('.progress-dashboard')`);
    await reload(cdp);
    await openProgress(cdp);
    assert.match(await evaluate(cdp, `document.querySelector('[data-progress-total]').textContent`), /完成进度 1\/1515/);
    const offline = await evaluate(cdp, `({protocol:location.protocol,externalScripts:document.querySelectorAll('script[src]').length,externalCss:document.querySelectorAll('link[rel="stylesheet"]').length})`);
    const offlineRequests = [...initialOfflineRequests, ...network];
    assert.equal(offline.protocol, 'file:');
    assert.equal(offline.externalScripts, 0);
    assert.equal(offline.externalCss, 0);
    assert.equal(offlineRequests.filter((url) => /^https?:/.test(url)).length, 0);
    pass('离线单文件核心链路、刷新保留及零外部JS/CSS请求', { ...offline, requests: offlineRequests });
    results[results.length - 1].screenshot = await screenshot(cdp, 'ot1-offline.png');

    assert.deepEqual(exceptions, [], '浏览器运行期间出现JavaScript异常');
    pass('全链路无JavaScript运行异常');
  } finally {
    if (cdp) cdp.close();
    browser.kill();
    await sleep(300);
    fs.rmSync(profile, { recursive: true, force: true });
    fs.writeFileSync(path.join(OUT, 'octopath1-browser-results.json'), JSON.stringify({ checkedAt: '2026-11-18', results, exceptions }, null, 2) + '\n');
  }
}

main().then(() => {
  console.log(`浏览器验收完成：${results.length} 项通过`);
}).catch((error) => {
  console.error(error.stack || error);
  process.exitCode = 1;
});
