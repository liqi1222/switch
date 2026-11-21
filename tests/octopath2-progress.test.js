const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const ids = ['winterlands', 'wildlands', 'brightlands', 'harborlands', 'leaflands', 'crestlands', 'hinoeuma', 'totohaha', 'sundering_sea'];

function load(box, file) {
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), box, { filename: file });
}

function fixture() {
  const box = {};
  box.window = box;
  vm.createContext(box);
  load(box, '八方旅人2/data/core.js');
  ids.forEach((id) => {
    load(box, `八方旅人2/data/${id}.js`);
    load(box, `八方旅人2/data/detail/${id}.js`);
  });
  load(box, '八方旅人2/data/global.js');
  load(box, '八方旅人2/assets/progress.js');
  return box;
}

function sourceSection(source, start, end) {
  const from = source.indexOf(start);
  const to = end ? source.indexOf(end, from + start.length) : source.length;
  assert.ok(from >= 0 && to > from, `找不到源码区段 ${start}`);
  return source.slice(from, to);
}

function detailHarness() {
  const source = fs.readFileSync(path.join(root, '八方旅人2/assets/detail.js'), 'utf8');
  const refresh = source.match(/function (refreshChestStates|refreshTrackableStates)\(ctx\)/);
  assert.ok(refresh, '找不到细节图点完成状态刷新函数');
  const instrumented = source.replace('  window.OTDetail = {', `  window.__detailTest = { refreshTrackableStates: ${refresh[1]}, infoHtml, setApi(value) { api = value; } };\n  window.OTDetail = {`);
  const box = { console };
  box.window = box;
  box.OTProgress = fixture().OTProgress;
  box.OTAtlas = { poiName: () => 'NPC图点' };
  vm.createContext(box);
  vm.runInContext(instrumented, box, { filename: '八方旅人2/assets/detail.js' });
  return box;
}

test('所有任务与奖励进入清单且进度键唯一', () => {
  const box = fixture();
  const entries = box.OTProgress.collect(box.OT2.regions, box.OT2.global, box.OT2.details);
  assert.equal(new Set(entries.map((e) => e.key)).size, entries.length);
  const expected = {
    story: 53,
    sidequest: 76,
    crossed: 4,
    finale: 1,
    exboss: 16,
    item: 294,
    treasure: 687,
    npc: 391,
    job: 12
  };
  const actual = Object.fromEntries(Object.keys(expected).map((kind) => [kind, entries.filter((e) => e.kind === kind).length]));
  assert.deepEqual(actual, expected);
  assert.equal(entries.length, 1534);
});

test('既有主线支线重点道具和宝箱键保持兼容', () => {
  const box = fixture();
  const r = box.OT2.regions.wildlands;
  const s = r.story[0];
  const q = r.sidequests[0];
  const item = r.items[0];
  const loc = r.locations.find((l) => l.treasures.length);
  assert.equal(box.OTProgress.storyKey(r.id, s), `${r.id}|story|${s.title}`);
  assert.equal(box.OTProgress.sidequestKey(r.id, q), `${r.id}|sq|${q.name}`);
  assert.equal(box.OTProgress.itemKey(r.id, item), `${r.id}|item|${item.name}@${item.location || ''}`);
  assert.equal(box.OTProgress.treasureKey(r.id, loc.id, 0, loc.treasures[0]), `${r.id}|tr|${loc.id}#0:${loc.treasures[0].item}`);
});

test('同一职业的各地区与全局视图共用一键且只登记一次', () => {
  const box = fixture();
  const P = box.OTProgress;
  const entries = P.collect(box.OT2.regions, box.OT2.global, box.OT2.details);
  const jobs = entries.filter((e) => e.kind === 'job');
  assert.equal(jobs.length, 12);
  assert.equal(new Set(jobs.map((e) => `${e.rid}|${e.label}`)).size, jobs.length);
  jobs.forEach((job) => assert.equal(job.key, P.jobKey(job.rid, { name: job.label, region: job.rid })));
  const weaponMasterKeys = [
    P.jobKey('winterlands', { name: '武器大师' }),
    P.jobKey('wildlands', { name: '武器大师（隐藏职业）' }),
    P.jobKey('sundering_sea', { name: '武器大师' }),
    P.jobKey('wildlands', box.OT2.global.jobs.find((j) => j.name === '武器大师'))
  ];
  assert.equal(new Set(weaponMasterKeys).size, 1);
  assert.equal(new Set([
    P.jobKey('winterlands', { name: '神官（第3张职业证）' }),
    P.jobKey('leaflands', { name: '神官（追加职业证素材）' }),
    P.jobKey('crestlands', { name: '神官' })
  ]).size, 1);
});

test('每个来源目标都指向真实地点图点或全局标签', () => {
  const box = fixture();
  const entries = box.OTProgress.collect(box.OT2.regions, box.OT2.global, box.OT2.details);
  entries.forEach((e) => {
    const s = e.source;
    if (s.view === 'location') {
      const loc = box.OT2.regions[s.rid].locations.find((l) => l.id === s.lid);
      assert.ok(loc, e.key);
      if (s.poi !== undefined) assert.ok(box.OT2.details[s.rid][s.lid].pois[s.poi], e.key);
    } else if (s.view === 'region') {
      assert.ok(box.OT2.regions[s.rid], e.key);
      assert.ok(s.anchor && s.tab, e.key);
    } else {
      assert.equal(s.view, 'global', e.key);
      assert.ok(['jobs', 'crossed', 'finale'].includes(s.tab), e.key);
      assert.ok(s.anchor, e.key);
    }
  });
});

test('collect 对缺省字段和未规范化单值稳健', () => {
  const P = fixture().OTProgress;
  const entries = P.collect({
    test: {
      id: 'test',
      story: { title: '单章' },
      sidequests: { name: '单支线' },
      items: { name: '重点道具' },
      jobs: { name: '发明家', location: 'town' },
      locations: { id: 'town', treasures: { item: '宝箱' }, npcs: { name: 'NPC' } }
    }
  }, null, { test: { town: { pois: { tr: 0, npc: 0 } } } });
  assert.equal(entries.length, 6);
  assert.deepEqual(Array.from(entries, (e) => e.kind).sort(), ['item', 'job', 'npc', 'sidequest', 'story', 'treasure']);
  assert.equal(entries.find((e) => e.kind === 'treasure').source.poi, 0);
  assert.equal(entries.find((e) => e.kind === 'npc').source.poi, 0);
  assert.equal(P.collect(null, null, null).length, 0);
});

test('NPC键包含地点与原下标且清单定位到关联图点（既有行为保护）', () => {
  const box = fixture();
  const r = box.OT2.regions.wildlands;
  const loc = r.locations.find((l) => l.npcs.some((n, i) => box.OT2.details.wildlands[l.id].pois.some((p) => (p.npc || []).includes(i))));
  const index = loc.npcs.findIndex((n, i) => box.OT2.details.wildlands[loc.id].pois.some((p) => (p.npc || []).includes(i)));
  const npc = loc.npcs[index];
  const entries = box.OTProgress.collect(box.OT2.regions, box.OT2.global, box.OT2.details);
  const entry = entries.find((e) => e.key === box.OTProgress.npcKey(r.id, loc.id, index, npc));
  assert.ok(entry);
  assert.equal(entry.key, `${r.id}|npc|${loc.id}#${index}:${npc.name}:${npc.item || ''}`);
  assert.ok(Number.isInteger(entry.source.poi));
  assert.ok(box.OT2.details.wildlands[loc.id].pois[entry.source.poi].npc.includes(index));
});

test('地点NPC表格按原下标输出同键复选框', () => {
  const app = fs.readFileSync(path.join(root, '八方旅人2/assets/app.js'), 'utf8');
  const location = sourceSection(app, 'function renderLocation()', '// ---------------- 全局面板');
  const npcs = sourceSection(location, 'if (l.npcs.length)', 'if (l.shops.length)');
  assert.match(npcs, /OTProgress\.npcKey\(r\.id, l\.id, i, n\)/);
  assert.match(npcs, /checkbox\(key,/);
  assert.match(npcs, /data-progress-key=/);
});

test('地点宝箱行初始渲染同步完成状态与进度键', () => {
  const app = fs.readFileSync(path.join(root, '八方旅人2/assets/app.js'), 'utf8');
  const location = sourceSection(app, 'function renderLocation()', '// ---------------- 全局面板');
  const treasures = sourceSection(location, 'if (l.treasures.length)', 'if (l.npcs.length)');
  assert.match(treasures, /<tr class="\$\{progress\[k\] \? "done" : ""\}" data-progress-key="\$\{esc\(k\)\}">/);
});

test('细节NPC信息层保留原下标并输出同键复选框', () => {
  const box = detailHarness();
  const npc = { name: '目标NPC', item: '目标道具', method: '购买' };
  const loc = { id: 'town', npcs: [{ name: '其他NPC' }, npc], treasures: [], shops: [] };
  const p = { kind: 'npc', npc: [1] };
  const ctx = { rid: 'wildlands', loc, d: { pois: [p] }, pinned: null };
  const progress = {};
  box.__detailTest.setApi({ getProgress: (key) => !!progress[key] });
  const key = box.OTProgress.npcKey('wildlands', 'town', 1, npc);
  assert.ok(box.__detailTest.infoHtml(p, ctx).includes(`data-dp-key="${key}"`));
  progress[key] = 1;
  assert.match(box.__detailTest.infoHtml(p, ctx), new RegExp(`data-dp-key="${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}" checked`));
});

test('地区、地点和全局职业视图都使用jobKey勾选并提供稳定锚点', () => {
  const app = fs.readFileSync(path.join(root, '八方旅人2/assets/app.js'), 'utf8');
  const overview = sourceSection(app, 'function regionOverview(r)', 'function locationCardMini');
  const overviewJobs = sourceSection(overview, 'if (r.jobs.length)', 'if (r.tips.length)');
  assert.match(overviewJobs, /OTProgress\.jobKey\(r\.id, j\)/);
  assert.match(overviewJobs, /checkbox\(key/);
  assert.match(overviewJobs, /data-anchor="job-/);

  const location = sourceSection(app, 'function renderLocation()', '// ---------------- 全局面板');
  const locationJobs = sourceSection(location, 'if (relJobs.length)', 'if (relStory.length)');
  assert.match(locationJobs, /OTProgress\.jobKey\(r\.id, j\)/);
  assert.match(locationJobs, /checkbox\(key/);
  assert.match(locationJobs, /data-anchor="job-/);

  const globalJobs = sourceSection(app, 'function gJobs()', 'function gCrossed()');
  assert.match(globalJobs, /OTProgress\.jobKey\(j\.region, j\)/);
  assert.match(globalJobs, /checkbox\(key/);
  assert.match(globalJobs, /data-anchor="job-/);
});

test('主线卡片提供与登记来源一致的稳定锚点', () => {
  const app = fs.readFileSync(path.join(root, '八方旅人2/assets/app.js'), 'utf8');
  const story = sourceSection(app, 'function storyCard(r, s)', 'function regionStory(r)');
  assert.match(story, /data-anchor="story-\$\{esc\(s\.title\)\}"/);
});

test('交汇篇、最终章和EX Boss使用统一键勾选并提供稳定锚点', () => {
  const app = fs.readFileSync(path.join(root, '八方旅人2/assets/app.js'), 'utf8');
  const crossed = sourceSection(app, 'function gCrossed()', 'function gFinale()');
  assert.match(crossed, /OTProgress\.crossedKey\(c\)/);
  assert.match(crossed, /checkbox\(key/);
  assert.match(crossed, /data-anchor="crossed-/);

  const finale = sourceSection(app, 'function gFinale()', 'function gRoutes()');
  assert.match(finale, /OTProgress\.finaleKey\(f\)/);
  assert.match(finale, /OTProgress\.exBossKey\(b\)/);
  assert.match(finale, /data-anchor="finale-main"/);
  assert.match(finale, /data-anchor="exboss-/);
  assert.ok((finale.match(/checkbox\(key/g) || []).length >= 2);
});

test('细节图点仅在关联宝箱与NPC全部完成时显示完成', () => {
  const box = detailHarness();
  const loc = {
    id: 'town',
    treasures: [{ item: '宝箱道具' }],
    npcs: [{ name: '目标NPC', item: 'NPC道具' }]
  };
  const progress = {};
  box.__detailTest.setApi({
    pkey: (rid, kind, name) => `${rid}|${kind}|${name}`,
    getProgress: (key) => !!progress[key]
  });
  const classList = () => ({ done: null, toggle(name, value) { if (name === 'done') this.done = value; } });
  const mixed = { p: { tr: [0], npc: [0] }, g: { classList: classList() } };
  const npcOnly = { p: { npc: [0] }, g: { classList: classList() } };
  const plain = { p: {}, g: { classList: classList() } };
  const ctx = { rid: 'wildlands', loc, poiEls: [mixed, npcOnly, plain] };
  const trKey = box.OTProgress.treasureKey('wildlands', 'town', 0, loc.treasures[0]);
  const npcKey = box.OTProgress.npcKey('wildlands', 'town', 0, loc.npcs[0]);

  box.__detailTest.refreshTrackableStates(ctx);
  assert.equal(mixed.g.classList.done, false);
  assert.equal(plain.g.classList.done, false);
  progress[trKey] = 1;
  box.__detailTest.refreshTrackableStates(ctx);
  assert.equal(mixed.g.classList.done, false);
  progress[npcKey] = 1;
  box.__detailTest.refreshTrackableStates(ctx);
  assert.equal(mixed.g.classList.done, true);
  assert.equal(npcOnly.g.classList.done, true);
  delete progress[npcKey];
  box.__detailTest.refreshTrackableStates(ctx);
  assert.equal(mixed.g.classList.done, false);
  assert.equal(npcOnly.g.classList.done, false);
});

test('细节地图关闭时保留有效来源焦点并为断开来历选择可见控件', () => {
  function runHide(returnConnected, detailVisible = true) {
    const source = sourceSection(fs.readFileSync(path.join(root, '八方旅人2/assets/detail.js'), 'utf8'), 'function hide()', 'const getPref');
    const calls = [];
    const control = (name, visible = true) => ({
      isConnected: true,
      hidden: !visible,
      getClientRects: () => visible ? [{}] : [],
      focus(options) { calls.push({ target: name, options }); }
    });
    const detailOpen = control('detail-open', detailVisible);
    const progressReturn = control('progress-return');
    const box = {
      pane: { hidden: false },
      cur: { returnFocus: { isConnected: returnConnected, focus(options) { calls.push({ target: 'return', options }); } } },
      toggleBtn: { classList: { toggle() {} } },
      document: { querySelector: (selector) => selector === '[data-detail-open]' ? detailOpen : selector === '[data-progress-return]' ? progressReturn : null }
    };
    vm.createContext(box);
    vm.runInContext(`${source}\nthis.__hide = hide;`, box);
    box.__hide();
    return calls;
  }

  const original = runHide(true);
  assert.equal(original[0].target, 'return');
  assert.equal(original[0].options.preventScroll, true);
  const detail = runHide(false);
  assert.ok(detail[0], '断开来历后应聚焦细节图打开按钮');
  assert.equal(detail[0].target, 'detail-open');
  assert.equal(detail[0].options.preventScroll, true);
  const progress = runHide(false, false);
  assert.ok(progress[0], '细节图打开按钮不可见时应聚焦返回进度');
  assert.equal(progress[0].target, 'progress-return');
  assert.equal(progress[0].options.preventScroll, true);
});

test('地点职业来源使用与职业卡一致的规范化锚点', () => {
  const box = fixture();
  const entries = box.OTProgress.collect(box.OT2.regions, box.OT2.global, box.OT2.details);
  const jobs = entries.filter((entry) => entry.kind === 'job' && entry.source.view === 'location');
  assert.ok(jobs.length);
  jobs.forEach((job) => assert.equal(job.source.anchor, `job-${job.label}`, job.key));
});

test('自动细节图suppress标志只消费一次且不改变偏好', () => {
  const detail = fs.readFileSync(path.join(root, '八方旅人2/assets/detail.js'), 'utf8');
  const source = sourceSection(detail, 'function onRefresh()', 'function init(');
  const state = { region: 'r', location: 'l', globalTab: null, suppressDetail: true };
  const calls = [];
  const box = {
    api: { state },
    updateAccessRoutes() {}, toggleBtn: null,
    get: () => true, getPref: () => true,
    open() { calls.push('open'); }, hide() { calls.push('hide'); },
    cur: null, pane: null
  };
  vm.createContext(box);
  vm.runInContext(`${source}\nthis.__refresh = onRefresh;`, box);
  box.__refresh();
  assert.deepEqual(calls, ['hide']);
  assert.ok(!state.suppressDetail);
  calls.length = 0;
  box.__refresh();
  assert.deepEqual(calls, ['open']);
});

test('仅窄屏模态循环Tab并跳过隐藏禁用及负tabindex控件', () => {
  const detail = fs.readFileSync(path.join(root, '八方旅人2/assets/detail.js'), 'utf8');
  assert.match(detail, /document\.addEventListener\("keydown", handleModalTab\)/);
  const source = sourceSection(detail, 'function handleModalTab(e)', 'function open(');
  const calls = [];
  const control = (name, options = {}) => ({
    name, hidden: !!options.hidden, disabled: !!options.disabled,
    tabIndex: options.tabIndex === undefined ? 0 : options.tabIndex,
    getClientRects: () => options.hidden ? [] : [{}],
    focus(focusOptions) { calls.push({ name, focusOptions }); }
  });
  const first = control('first');
  const middle = control('middle');
  const last = control('last-poi');
  const controls = [first, control('hidden', { hidden: true }), control('disabled', { disabled: true }), control('negative', { tabIndex: -1 }), middle, last];
  const outside = control('outside');
  const box = {
    modal: 'true',
    pane: {
      hidden: false,
      getAttribute: () => box.modal,
      querySelectorAll: (selector) => {
        assert.ok(selector.includes('[tabindex]'));
        return controls;
      },
      contains: (element) => controls.includes(element)
    },
    document: { activeElement: last }
  };
  vm.createContext(box);
  vm.runInContext(source, box);
  const event = (shiftKey = false) => ({
    key: 'Tab', shiftKey, prevented: false,
    preventDefault() { this.prevented = true; }
  });

  box.modal = 'false';
  const desktop = event();
  box.handleModalTab(desktop);
  assert.equal(desktop.prevented, false);
  assert.equal(calls.length, 0);

  box.modal = 'true';
  const forward = event();
  box.handleModalTab(forward);
  assert.equal(forward.prevented, true);
  assert.equal(calls.at(-1).name, 'first');
  box.document.activeElement = first;
  const backward = event(true);
  box.handleModalTab(backward);
  assert.equal(backward.prevented, true);
  assert.equal(calls.at(-1).name, 'last-poi');

  box.document.activeElement = outside;
  box.handleModalTab(event());
  assert.equal(calls.at(-1).name, 'first');
  box.handleModalTab(event(true));
  assert.equal(calls.at(-1).name, 'last-poi');
  box.document.activeElement = middle;
  const middleEvent = event();
  box.handleModalTab(middleEvent);
  assert.equal(middleEvent.prevented, false);
});

test('组合筛选与统计使用同一完成状态', () => {
  const P = fixture().OTProgress;
  const entries = [
    { key: 'a', kind: 'npc', rid: 'wildlands', global: false },
    { key: 'b', kind: 'npc', rid: 'wildlands', global: false },
    { key: 'c', kind: 'crossed', rid: 'global', global: true }
  ];
  const progress = { a: 1 };
  assert.deepEqual(Array.from(P.filter(entries, progress, { status: 'undone', region: 'wildlands', kind: 'npc' }), (e) => e.key), ['b']);
  assert.deepEqual({ ...P.count(entries, progress) }, { done: 1, total: 3, percent: 33 });
  assert.equal(P.group(entries, progress, 'kind').find((g) => g.id === 'npc').done, 1);
  assert.equal(P.group(entries, progress, 'region').find((g) => g.id === 'global').total, 1);
  assert.equal(P.progressText(1, 3, true), '完成进度 1/3（33%）· 勾选记录保存在本机浏览器');
  assert.equal(P.progressText(1, 3, false), '完成进度 1/3（33%）· 当前勾选仅在本次会话有效');
});

test('真实支线完成自动勾选明确奖励且取消任务保留已取得道具', () => {
  const box = fixture();
  const P = box.OTProgress;
  const r = box.OT2.regions.brightlands;
  const quest = r.sidequests.find((q) => q.name === '保镖贝萝妮卡的后续');
  const item = r.items.find((i) => i.name === '保镖的绷带');
  assert.ok(quest && item);
  const entries = P.collect(box.OT2.regions, box.OT2.global, box.OT2.details);
  const graph = P.relations(entries);
  const questKey = P.sidequestKey(r.id, quest);
  const itemKey = P.itemKey(r.id, item);
  assert.deepEqual(Array.from(graph.rewards[questKey]), [itemKey]);

  const progress = {};
  const checked = P.applyProgress(progress, graph, questKey, true);
  assert.equal(progress[questKey], 1);
  assert.equal(progress[itemKey], 1);
  assert.deepEqual(Array.from(checked.changed).sort(), [questKey, itemKey].sort());
  assert.deepEqual(Array.from(P.applyProgress(progress, graph, questKey, true).changed), [], '重复勾选不应循环或重复报告');

  const unchecked = P.applyProgress(progress, graph, questKey, false);
  assert.deepEqual(Array.from(unchecked.changed), [questKey]);
  assert.equal(progress[questKey], undefined);
  assert.equal(progress[itemKey], 1, '取消任务不撤销可能已单独取得的奖励');

  const manual = {};
  P.applyProgress(manual, graph, itemKey, true);
  assert.equal(manual[itemKey], 1);
  assert.equal(manual[questKey], undefined, '手动取得奖励不能反向完成任务');
});

test('真实同地点重点道具与宝箱及NPC道具双向同步并可整体取消', () => {
  const box = fixture();
  const P = box.OTProgress;
  const r = box.OT2.regions.harborlands;
  const loc = r.locations.find((l) => l.id === 'northern_conning_creek_coast');
  const item = r.items.find((i) => i.name === '一模一样的三叉戟' && i.location === loc.id);
  const treasureIndex = loc.treasures.findIndex((t) => t.item === item.name);
  const npcIndex = loc.npcs.findIndex((n) => String(n.item).split('、').includes(item.name));
  assert.ok(item && treasureIndex >= 0 && npcIndex >= 0);
  const entries = P.collect(box.OT2.regions, box.OT2.global, box.OT2.details);
  const graph = P.relations(entries);
  const keys = [
    P.itemKey(r.id, item),
    P.treasureKey(r.id, loc.id, treasureIndex, loc.treasures[treasureIndex]),
    P.npcKey(r.id, loc.id, npcIndex, loc.npcs[npcIndex])
  ];
  assert.deepEqual(Array.from(graph.groups[keys[0]]).sort(), keys.slice().sort());

  const progress = {};
  P.applyProgress(progress, graph, keys[2], true);
  keys.forEach((key) => assert.equal(progress[key], 1, key));
  const unchecked = P.applyProgress(progress, graph, keys[1], false);
  keys.forEach((key) => assert.equal(progress[key], undefined, key));
  assert.deepEqual(Array.from(unchecked.changed).sort(), keys.slice().sort());
});

test('多道具NPC桥接的同地点关联组具有完整传递闭包且重复操作幂等', () => {
  const box = fixture();
  const P = box.OTProgress;
  const r = box.OT2.regions.winterlands;
  const loc = r.locations.find((l) => l.id === 'frigit_isle');
  const npc = loc.npcs[0];
  const npcKey = P.npcKey(r.id, loc.id, 0, npc);
  assert.equal(npcKey, 'winterlands|npc|frigit_isle#0:囚犯（第1章开场）:奥斯瓦尔德的笔记、治愈葡萄');
  const entries = P.collect(box.OT2.regions, box.OT2.global, box.OT2.details);
  const byKey = new Map(entries.map((entry) => [entry.key, entry]));
  const graph = P.relations(entries);
  const component = Array.from(graph.groups[npcKey]);
  assert.equal(component.length, 4);
  assert.equal(component.filter((key) => byKey.get(key).kind === 'npc').length, 3);
  assert.equal(component.filter((key) => byKey.get(key).kind === 'treasure').length, 1);
  assert.ok(component.some((key) => byKey.get(key).label.includes('治愈葡萄')));
  assert.ok(component.some((key) => key.endsWith('|tr|frigit_isle#1:醒神李子')));

  component.forEach((member) => {
    assert.deepEqual(Array.from(graph.groups[member]), component, '每个成员必须持有同一完整闭包');
    const progress = {};
    P.applyProgress(progress, graph, member, true);
    component.forEach((key) => assert.equal(progress[key], 1, `从 ${member} 勾选 ${key}`));
    assert.deepEqual(Array.from(P.applyProgress(progress, graph, member, true).changed), [], '重复勾选不应循环或重复报告');
    P.applyProgress(progress, graph, member, false);
    component.forEach((key) => assert.equal(progress[key], undefined, `从 ${member} 取消 ${key}`));
  });
});

test('真实跨地点同名重点道具不会因名称相同而联动', () => {
  const box = fixture();
  const P = box.OTProgress;
  const entries = P.collect(box.OT2.regions, box.OT2.global, box.OT2.details);
  const sameName = entries.filter((e) => e.kind === 'item' && e.label === '石英杖');
  assert.ok(sameName.length >= 2);
  assert.ok(sameName.some((e) => e.rid !== sameName[0].rid || e.lid !== sameName[0].lid));
  const graph = P.relations(entries);
  const progress = {};
  P.applyProgress(progress, graph, sameName[0].key, true);
  sameName.slice(1).forEach((entry) => assert.equal(progress[entry.key], undefined, entry.key));
});

test('任务完成后才解锁的NPC道具不会被识别为任务直接奖励', () => {
  const P = fixture().OTProgress;
  const entries = P.collect({ test: {
    id: 'test',
    sidequests: [{ name: '解锁之后', location: 'town' }],
    items: [{ name: '解锁道具', location: 'town', how: '支线「解锁之后」完成后可偷取' }],
    locations: [{ id: 'town', npcs: [{ name: '新NPC', item: '解锁道具', note: '支线完成后出现' }] }]
  } }, null, null);
  const graph = P.relations(entries);
  const questKey = entries.find((e) => e.kind === 'sidequest').key;
  const itemKey = entries.find((e) => e.kind === 'item').key;
  assert.equal(graph.rewards[questKey], undefined);
  const progress = {};
  P.applyProgress(progress, graph, questKey, true);
  assert.equal(progress[itemKey], undefined);
  P.applyProgress(progress, graph, itemKey, true);
  assert.equal(progress[entries.find((e) => e.kind === 'npc').key], 1, '仍可手动登记同地点NPC道具');
});
