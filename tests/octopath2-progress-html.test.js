const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function load() {
  const box = {};
  box.window = box;
  vm.createContext(box);
  vm.runInContext(fs.readFileSync(path.resolve(__dirname, '../八方旅人2/assets/progress.js'), 'utf8'), box);
  return box.OTProgress;
}

test('进度清单安全转义并输出同键勾选与来源按钮', () => {
  const P = load();
  const html = P.listHtml([{ key: 'wildlands|npc|x', label: '<img onerror=x>', kind: 'npc', kindLabel: 'NPC', rid: 'wildlands', source: { view: 'location', rid: 'wildlands', lid: 'oresrush' } }], {}, () => '欧兹拉修');
  assert.ok(html.includes('&lt;img'));
  assert.ok(!html.includes('<img'));
  assert.ok(html.includes('data-pkey="wildlands|npc|x"'));
  assert.ok(html.includes('data-progress-source="wildlands|npc|x"'));
});

test('空清单给出明确空态', () => {
  assert.ok(load().listHtml([], {}, '').includes('没有匹配的任务或奖励'));
});

function readSource(file) {
  return fs.readFileSync(path.resolve(__dirname, '..', file), 'utf8');
}

function sourceSection(source, start, end) {
  const from = source.indexOf(start);
  const to = end ? source.indexOf(end, from + start.length) : source.length;
  assert.ok(from >= 0 && to > from, `找不到源码区段 ${start}`);
  return source.slice(from, to);
}

function navigationHarness() {
  const source = sourceSection(readSource('八方旅人2/assets/app.js'), 'function captureProgressScroll()', '// ---------------- 面板事件');
  const calls = [];
  const sidePane = { scrollTop: 0 };
  const anchors = ['story-一章', 'crossed-交汇', 'finale-main', 'job-发明家'].map((anchor) => ({
    dataset: { anchor },
    setAttribute() {},
    querySelector: () => null,
    scrollIntoView() { calls.push(['scroll', anchor]); },
    focus() { calls.push(['focus', anchor]); },
    classList: { add() {}, remove() {} }
  }));
  const entries = [
    { key: 'region', source: { view: 'region', rid: 'wildlands', tab: 'story', anchor: 'story-一章' } },
    { key: 'global', source: { view: 'global', tab: 'crossed', anchor: 'crossed-交汇' } },
    { key: 'poi', source: { view: 'location', rid: 'wildlands', lid: 'oresrush', poi: 2 } },
    { key: 'location', source: { view: 'location', rid: 'wildlands', lid: 'oresrush', anchor: 'job-发明家' } }
  ];
  const box = {
    console,
    calls,
    trackableByKey: new Map(entries.map((entry) => [entry.key, entry])),
    progressView: { status: 'all', region: 'all', kind: 'all' },
    progressReturn: null,
    scrollY: 0,
    scrollTo(x, y) { box.scrollY = y; },
    panel: { querySelectorAll: () => anchors },
    document: { getElementById: () => sidePane, querySelectorAll: () => [], querySelector: () => null },
    requestAnimationFrame: (fn) => fn(),
    setTimeout: () => {},
    focusRegion: (...args) => calls.push(['region', ...args]),
    openGlobal: (...args) => calls.push(['global', ...args]),
    openLocation: (...args) => calls.push(['location', ...args]),
    openProgress: () => box.openGlobal('progress'),
    returnToProgress: null
  };
  box.window = box;
  box.OTDetail = {
    has: () => true,
    focusTarget: (...args) => calls.push(['poi', ...args])
  };
  vm.createContext(box);
  vm.runInContext(`${source}\nthis.__nav = { openTrackable, returnToProgress, rerenderProgress, getReturn:() => progressReturn };`, box);
  return box;
}

test('顶部进度入口、全局渲染、筛选与返回事件完整接线', () => {
  const index = readSource('八方旅人2/index.html');
  const app = readSource('八方旅人2/assets/app.js');
  assert.match(index, /<button class="btn ghost" data-global-tab="progress">进度<\/button>/);
  assert.match(app, /GLOBAL_TABS = \[\["progress", "进度"\]/);
  assert.match(app, /progress: gProgress/);
  assert.match(app, /data-progress-source/);
  assert.match(app, /data-progress-clear/);
  assert.match(app, /data-progress-return/);
  assert.match(app, /data-progress-filter/);
  assert.match(app, /function returnProgressButton/);
  assert.ok((app.match(/returnProgressButton\(\)/g) || []).length >= 4);
  const setProgress = sourceSection(app, 'function setProgress(key, checked)', '// ---------------- 几何工具');
  assert.match(setProgress, /state\.globalTab === "progress"/);
  assert.match(setProgress, /rerenderProgress\(\)/);
});

test('进度页输出摘要、三类筛选、匹配数和可定位清单', () => {
  const P = load();
  const source = sourceSection(readSource('八方旅人2/assets/app.js'), 'function gProgress()', 'function openProgress()');
  const entries = [
    { key: 'a', kind: 'npc', kindLabel: 'NPC', rid: 'wildlands', global: false, label: '甲' },
    { key: 'b', kind: 'npc', kindLabel: 'NPC', rid: 'wildlands', global: false, label: '乙' },
    { key: 'c', kind: 'crossed', kindLabel: '交汇篇', rid: 'global', global: true, label: '丙' }
  ];
  const box = {
    window: { OTProgress: P },
    trackables: entries,
    progress: { a: 1 },
    progressView: { status: 'all', region: 'all', kind: 'all' },
    regions: { wildlands: { name: '荒野之地' } },
    REGION_ORDER: ['wildlands'],
    storagePersistent: true,
    esc: (value) => String(value),
    progressRegionName: (entry) => entry.global ? '全局' : '荒野之地'
  };
  vm.createContext(box);
  vm.runInContext(source, box);
  const all = box.gProgress();
  assert.ok(all.includes('完成进度 1/3（33%）'));
  assert.ok(all.includes('荒野之地 1/2'));
  assert.ok(all.includes('NPC 1/2'));
  assert.ok(all.includes('匹配 3/3'));
  ['status', 'region', 'kind'].forEach((name) => assert.ok(all.includes(`data-progress-filter="${name}"`)));
  assert.ok(all.includes('data-progress-clear'));
  assert.ok(all.includes('data-progress-source="a"'));

  box.progressView = { status: 'undone', region: 'wildlands', kind: 'npc' };
  const filtered = box.gProgress();
  assert.ok(filtered.includes('匹配 1/3'));
  assert.ok(filtered.includes('data-progress-source="b"'));
  assert.ok(!filtered.includes('data-progress-source="a"'));
  assert.ok(!filtered.includes('data-progress-source="c"'));
});

test('来源定位覆盖地区、全局、地点及POI，无效键和返回状态安全', () => {
  const box = navigationHarness();
  assert.equal(box.__nav.openTrackable('missing'), false);
  assert.equal(box.calls.length, 0);

  assert.equal(box.__nav.openTrackable('region'), true);
  assert.ok(box.calls.some((call) => call[0] === 'region' && call[1] === 'wildlands' && call[2] === 'story'));
  assert.ok(box.calls.some((call) => call[0] === 'focus' && call[1] === 'story-一章'));

  box.calls.length = 0;
  assert.equal(box.__nav.openTrackable('global'), true);
  assert.ok(box.calls.some((call) => call[0] === 'global' && call[1] === 'crossed'));
  assert.ok(box.calls.some((call) => call[0] === 'focus' && call[1] === 'crossed-交汇'));

  box.calls.length = 0;
  assert.equal(box.__nav.openTrackable('poi'), true);
  const poi = box.calls.find((call) => call[0] === 'poi');
  assert.ok(poi);
  assert.deepEqual({ ...poi[3] }, { poi: 2 });
  assert.deepEqual({ ...poi[4] }, { type: 'progress' });

  box.calls.length = 0;
  assert.equal(box.__nav.openTrackable('location'), true);
  const location = box.calls.find((call) => call[0] === 'location' && call[1] === 'wildlands' && call[2] === 'oresrush');
  assert.ok(location);
  assert.deepEqual({ ...location[3] }, { suppressDetail: true });
  assert.ok(!box.calls.some((call) => call[0] === 'poi'), '无POI来源不应打开通用细节图');
  assert.ok(box.calls.some((call) => call[0] === 'focus' && call[1] === 'job-发明家'));

  box.progressView.status = 'done';
  box.progressView.region = 'wildlands';
  box.document.getElementById().scrollTop = 480;
  box.__nav.openTrackable('location');
  box.progressView.status = 'all';
  box.progressView.region = 'all';
  box.document.getElementById().scrollTop = 0;
  box.__nav.returnToProgress();
  assert.equal(box.progressView.status, 'done');
  assert.equal(box.progressView.region, 'wildlands');
  assert.equal(box.document.getElementById().scrollTop, 480);
  assert.ok(box.calls.some((call) => call[0] === 'global' && call[1] === 'progress'));
  assert.equal(box.__nav.getReturn(), null);
});

test('细节地图将支线返回泛化为来源返回且兼容进度返回', () => {
  const detail = readSource('八方旅人2/assets/detail.js');
  assert.match(detail, /function focusTarget\(rid, lid, target = \{\}, sourceReturn = null\)/);
  assert.match(detail, /cur\.sourceReturn = sourceReturn/);
  assert.match(detail, /sourceReturn\.type === "progress"/);
  assert.match(detail, /api\.returnToProgress/);
  assert.match(detail, /api\.openQuest\(back\.rid, back\.questName\)/);
  assert.match(detail, /← 返回进度/);
  assert.match(detail, /← 返回支线/);
});

test('来源返回同时恢复侧栏与窗口滚动位置', () => {
  const box = navigationHarness();
  box.scrollY = 23565;
  box.scrollTo = (x, y) => { box.scrollY = y; };
  box.document.getElementById().scrollTop = 480;
  box.__nav.openTrackable('location');
  box.scrollY = 2909;
  box.document.getElementById().scrollTop = 0;
  box.__nav.returnToProgress();
  assert.equal(box.document.getElementById().scrollTop, 480);
  assert.equal(box.scrollY, 23565);
});

test('进度页勾选筛选和清除共用滚动捕获恢复helper', () => {
  const app = readSource('八方旅人2/assets/app.js');
  const navigation = sourceSection(app, 'function captureProgressScroll()', '// ---------------- 面板事件');
  assert.match(navigation, /function captureProgressScroll\(\)/);
  assert.match(navigation, /function restoreProgressScroll\(/);
  assert.match(navigation, /window\.scrollY/);
  assert.match(navigation, /window\.scrollTo/);
  const setProgress = sourceSection(app, 'function setProgress(key, checked)', '// ---------------- 几何工具');
  assert.match(setProgress, /rerenderProgress\(\)/);
  const click = sourceSection(app, 'panel.addEventListener("click"', 'panel.addEventListener("keydown"');
  assert.match(click, /rerenderProgress\(\)/);
  const change = sourceSection(app, 'panel.addEventListener("change"', 'let filterComposing');
  assert.match(change, /rerenderProgress\(\)/);
});

test('返回进度后按来源key聚焦条目且不再次滚动', () => {
  const box = navigationHarness();
  const source = { dataset: { progressSource: 'location' }, focus(options) { box.calls.push(['source-focus', options]); } };
  box.document.querySelectorAll = (selector) => selector === '[data-progress-source]' ? [source] : [];
  box.scrollTo = (x, y) => { box.scrollY = y; box.calls.push(['window-scroll']); };
  box.__nav.openTrackable('location');
  assert.equal(box.__nav.getReturn().key, 'location');
  box.__nav.returnToProgress();
  const focus = box.calls.find((call) => call[0] === 'source-focus');
  assert.ok(focus);
  assert.equal(focus[1].preventScroll, true);
  assert.ok(box.calls.findIndex((call) => call[0] === 'window-scroll') < box.calls.findIndex((call) => call[0] === 'source-focus'));
});

test('来源条目被未完成筛选隐藏时聚焦清除筛选', () => {
  const box = navigationHarness();
  const clear = { focus(options) { box.calls.push(['clear-focus', options]); } };
  box.document.querySelector = (selector) => selector === '[data-progress-clear]' ? clear : null;
  box.__nav.openTrackable('location');
  box.__nav.returnToProgress();
  const focus = box.calls.find((call) => call[0] === 'clear-focus');
  assert.ok(focus);
  assert.equal(focus[1].preventScroll, true);
});

test('openLocation仅在一次刷新中 suppress 自动细节图', () => {
  const app = readSource('八方旅人2/assets/app.js');
  const source = sourceSection(app, 'function openLocation', 'function openGlobal');
  const observed = [];
  const box = {
    regions: { r: { locById: { l: {} } } },
    state: { globalTab: 'progress', region: null, location: null },
    locationView: () => [0, 0, 10, 10],
    animateView() {},
    refresh() { observed.push(box.state.suppressDetail); delete box.state.suppressDetail; },
    $: () => ({ scrollTop: 0 })
  };
  vm.createContext(box);
  vm.runInContext(source, box);
  box.openLocation('r', 'l', { suppressDetail: true });
  box.openLocation('r', 'l');
  assert.equal(observed[0], true);
  assert.ok(!observed[1], '后续打开地点不应继承 suppress 状态');
});

test('进度重绘恢复筛选和勾选焦点，条目消失时聚焦清除', () => {
  function run(active, surviving = true) {
    const box = navigationHarness();
    let rendered = false;
    const target = {
      dataset: active.dataset,
      focused: false,
      focus(options) { this.focused = true; this.focusOptions = options; }
    };
    const clear = {
      focused: false,
      focus(options) { this.focused = true; this.focusOptions = options; }
    };
    box.document.activeElement = active;
    box.renderPanel = () => { rendered = true; };
    box.document.querySelectorAll = (selector) => {
      if (!rendered) return [];
      if (selector === '[data-progress-filter]' && active.dataset.progressFilter) return [target];
      if (selector === '[data-pkey]' && active.dataset.pkey) return surviving ? [target] : [];
      return [];
    };
    box.document.querySelector = (selector) => selector === '[data-progress-clear]' ? clear : null;
    box.__nav.rerenderProgress();
    return { target, clear };
  }

  const filter = run({ dataset: { progressFilter: 'status' } });
  assert.equal(filter.target.focused, true);
  assert.equal(filter.target.focusOptions.preventScroll, true);
  const checkbox = run({ dataset: { pkey: 'entry-a' } });
  assert.equal(checkbox.target.focused, true);
  assert.equal(checkbox.target.focusOptions.preventScroll, true);
  const hidden = run({ dataset: { pkey: 'entry-a' } }, false);
  assert.equal(hidden.target.focused, false);
  assert.equal(hidden.clear.focused, true);
  assert.equal(hidden.clear.focusOptions.preventScroll, true);
});

test('根gitignore保留tests目录可见', () => {
  assert.match(readSource('.gitignore'), /^!\/tests\/$/m);
});

function searchKeyHarness() {
  const source = sourceSection(readSource('八方旅人2/assets/app.js'), 'sInput.addEventListener("compositionstart"', 'sBox.addEventListener("mousedown"');
  const handlers = {};
  const calls = [];
  const box = {
    searchComposing: false,
    sActive: -1,
    sInput: { addEventListener(type, handler) { handlers[type] = handler; } },
    sBox: { hidden: false },
    runSearch() { calls.push(['search']); },
    setSearchOpen(...args) { calls.push(['open', ...args]); },
    setSearchActive(...args) { calls.push(['active', ...args]); },
    $$() { return [{ scrollIntoView() { calls.push(['scroll']); } }]; },
    pickResult(...args) { calls.push(['pick', ...args]); }
  };
  vm.createContext(box);
  vm.runInContext(source, box);
  return { handlers, calls };
}

test('搜索组合输入期间忽略Enter方向键和Escape', () => {
  for (const key of ['Enter', 'ArrowDown', 'Escape']) {
    const harness = searchKeyHarness();
    harness.handlers.compositionstart();
    harness.handlers.keydown({ key, isComposing: false, keyCode: 0, preventDefault() { harness.calls.push(['prevent']); } });
    assert.deepEqual(harness.calls, []);
  }
  for (const event of [{ isComposing: true, keyCode: 13 }, { isComposing: false, keyCode: 229 }]) {
    const harness = searchKeyHarness();
    harness.handlers.keydown({ key: 'Enter', ...event, preventDefault() { harness.calls.push(['prevent']); } });
    assert.deepEqual(harness.calls, []);
  }
});


test('setProgress原子同步关联键、所有复选框视图、本地存储与aria-live', () => {
  const P = load();
  const entries = [
    { key: 'r|sq|任务', kind: 'sidequest', label: '任务', rid: 'r' },
    { key: 'r|item|奖励@town', kind: 'item', label: '奖励', rid: 'r', lid: 'town', itemNames: ['奖励'], rewardQuest: '任务' },
    { key: 'r|tr|town#0:奖励', kind: 'treasure', label: '奖励', rid: 'r', lid: 'town', itemNames: ['奖励'] },
    { key: 'r|item|奖励@other', kind: 'item', label: '同名奖励', rid: 'r', lid: 'other', itemNames: ['奖励'] }
  ];
  const controls = [];
  function control(key, attribute) {
    const card = { done: false, classList: { toggle(name, value) { if (name === 'done') card.done = value; } } };
    const element = { dataset: { [attribute]: key }, checked: false, card, closest: () => card };
    controls.push(element);
    return element;
  }
  control(entries[0].key, 'pkey');
  control(entries[1].key, 'pkey');
  control(entries[1].key, 'dpKey');
  control(entries[2].key, 'pkey');
  control(entries[3].key, 'pkey');
  const legacyKey = 'wildlands|npc|oresrush#0:旧NPC:旧道具';
  const saved = { [legacyKey]: 1 };
  const live = { textContent: '' };
  let detailRefreshes = 0;
  const box = {
    window: { OTProgress: P, OTDetail: { onProgress() { detailRefreshes++; } } },
    trackables: entries,
    trackableByKey: new Map(entries.map((entry) => [entry.key, entry])),
    progressRelations: P.relations(entries),
    localStorage: {
      getItem: () => JSON.stringify(saved),
      setItem(key, value) {
        assert.equal(key, 'ot2-guide-progress-v1');
        Object.keys(saved).forEach((savedKey) => delete saved[savedKey]);
        Object.assign(saved, JSON.parse(value));
      }
    },
    state: { globalTab: null, region: null },
    regions: {},
    document: {
      getElementById: (id) => id === 'progressStatus' ? live : null,
      querySelector: () => null,
      querySelectorAll: (selector) => selector === '[data-pkey],[data-dp-key]' ? controls : []
    }
  };
  vm.createContext(box);
  const source = sourceSection(readSource('八方旅人2/assets/app.js'), '  const PROGRESS_KEY = "ot2-guide-progress-v1";', '  // ---------------- 几何工具');
  vm.runInContext(`${source}\nthis.__setProgress = setProgress;`, box);

  box.__setProgress(entries[0].key, true);
  assert.equal(saved[entries[0].key], 1);
  assert.equal(saved[entries[1].key], 1);
  assert.equal(saved[entries[2].key], 1);
  assert.equal(saved[entries[3].key], undefined);
  assert.equal(saved[legacyKey], 1, '既有本地进度键必须原样保留');
  controls.forEach((element) => {
    const expected = element.dataset.pkey !== entries[3].key;
    assert.equal(element.checked, expected);
    assert.equal(element.card.done, expected);
  });
  assert.match(live.textContent, /已完成：任务；联动勾选 2 项/);
  assert.equal(detailRefreshes, 1);

  box.__setProgress(entries[2].key, false);
  assert.equal(saved[entries[0].key], 1, '取消取得项不反向取消支线');
  assert.equal(saved[entries[1].key], undefined);
  assert.equal(saved[entries[2].key], undefined);
  controls.filter((element) => [entries[1].key, entries[2].key].includes(element.dataset.pkey || element.dataset.dpKey)).forEach((element) => {
    assert.equal(element.checked, false);
    assert.equal(element.card.done, false);
  });
  assert.match(live.textContent, /已取消：奖励；联动取消 1 项/);
  assert.equal(detailRefreshes, 2);
});
