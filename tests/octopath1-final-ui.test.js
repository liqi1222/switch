const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const readSource = (file) => fs.readFileSync(path.join(root, file), 'utf8');
function sourceSection(source, start, end) {
  const from = source.indexOf(start);
  const to = end ? source.indexOf(end, from + start.length) : source.length;
  assert.ok(from >= 0 && to > from, `找不到源码区段 ${start}`);
  return source.slice(from, to);
}
function loadProgress() {
  const box = {};
  box.window = box;
  vm.createContext(box);
  vm.runInContext(readSource('八方旅人1/assets/progress.js'), box);
  return box.OTProgress;
}

test('一代顶部进度入口、新脚本和状态播报完整接线', () => {
  const index = readSource('八方旅人1/index.html');
  const app = readSource('八方旅人1/assets/app.js');
  assert.match(index, /<button class="btn ghost" data-global-tab="progress">进度<\/button>/);
  assert.match(index, /<script src="assets\/progress.js"><\/script>/);
  assert.match(index, /<script src="assets\/quest.js"><\/script>/);
  assert.match(index, /id="progressStatus"[^>]*aria-live="polite"/);
  assert.match(app, /GLOBAL_TABS = \[\["progress", "进度"\]/);
  assert.match(app, /progress: gProgress/);
  assert.ok(!app.includes('["crossed", "交汇篇"]'));
  ['data-progress-source', 'data-progress-clear', 'data-progress-return', 'data-progress-filter'].forEach((token) => assert.ok(app.includes(token), token));
});

test('一代使用独立存储并只读迁移旧共享记录', () => {
  const app = readSource('八方旅人1/assets/app.js');
  const storage = sourceSection(app, '// ---------------- 进度存储', '// ---------------- 几何工具');
  assert.match(storage, /PROGRESS_KEY = "ot1-guide-progress-v1"/);
  assert.match(storage, /LEGACY_PROGRESS_KEY = "ot2-guide-progress-v1"/);
  assert.match(storage, /OTProgress\.migrateProgress\(progress, legacy, trackables\)/);
  assert.ok(!storage.includes('localStorage.setItem(LEGACY_PROGRESS_KEY'));
});

test('一代主线支线道具NPC宝箱职业终章和EX Boss均使用统一键', () => {
  const app = readSource('八方旅人1/assets/app.js');
  const story = sourceSection(app, 'function storyCard(r, s)', 'function regionStory(r)');
  assert.match(story, /OTProgress\.storyKey\(r\.id, s\)/);
  assert.match(story, /data-anchor="story-/);
  const quest = sourceSection(app, 'function sqCard(r, q)', 'function openQuest');
  assert.match(quest, /OTProgress\.sidequestKey\(r\.id, q\)/);
  assert.match(quest, /OTQuest\.stepHtml/);
  const location = sourceSection(app, 'function renderLocation()', '// ---------------- 全局面板');
  assert.match(location, /OTProgress\.npcKey\(r\.id, l\.id, i, n\)/);
  assert.match(location, /OTProgress\.treasureKey\(r\.id, l\.id, i, t\)/);
  assert.match(location, /OTProgress\.jobKey\(r\.id, j\)/);
  const finale = sourceSection(app, 'function gFinale()', 'function gRoutes()');
  assert.match(finale, /OTProgress\.finaleKey\(f\)/);
  assert.match(finale, /OTProgress\.exBossKey\(b\)/);
  assert.match(finale, /data-anchor="finale-main"/);
  assert.match(finale, /data-anchor="exboss-/);
  assert.ok((finale.match(/checkbox\(key/g) || []).length >= 2);
});

test('一代进度页输出摘要三类筛选匹配数和可定位清单', () => {
  const P = loadProgress();
  const source = sourceSection(readSource('八方旅人1/assets/app.js'), 'function gProgress()', 'function openProgress()');
  const entries = [
    { key: 'a', kind: 'npc', kindLabel: 'NPC', rid: 'woodlands', global: false, label: '甲' },
    { key: 'b', kind: 'npc', kindLabel: 'NPC', rid: 'woodlands', global: false, label: '乙' },
    { key: 'c', kind: 'finale', kindLabel: '终章', rid: 'global', global: true, label: '丙' }
  ];
  const box = {
    window: { OTProgress: P }, trackables: entries, progress: { a: 1 },
    progressView: { status: 'all', region: 'all', kind: 'all' },
    regions: { woodlands: { name: '森林地区' } }, REGION_ORDER: ['woodlands'],
    storagePersistent: true, esc: String,
    progressRegionName: (entry) => entry.global ? '全局' : '森林地区'
  };
  vm.createContext(box);
  vm.runInContext(source, box);
  const all = box.gProgress();
  assert.ok(all.includes('完成进度 1/3（33%）'));
  assert.ok(all.includes('森林地区 1/2'));
  assert.ok(all.includes('NPC 1/2'));
  assert.ok(all.includes('匹配 3/3'));
  ['status', 'region', 'kind'].forEach((name) => assert.ok(all.includes(`data-progress-filter="${name}"`)));
  box.progressView = { status: 'undone', region: 'woodlands', kind: 'npc' };
  const filtered = box.gProgress();
  assert.ok(filtered.includes('匹配 1/3'));
  assert.ok(filtered.includes('data-progress-source="b"'));
  assert.ok(!filtered.includes('data-progress-source="a"'));
});

function navigationHarness() {
  const source = sourceSection(readSource('八方旅人1/assets/app.js'), 'function captureProgressScroll()', '// ---------------- 面板事件');
  const calls = [];
  const sidePane = { scrollTop: 0 };
  const anchors = ['story-一章', 'finale-main', 'job-剑士'].map((anchor) => ({
    dataset: { anchor }, setAttribute() {}, querySelector: () => null,
    scrollIntoView() { calls.push(['scroll', anchor]); }, focus() { calls.push(['focus', anchor]); },
    classList: { add() {}, remove() {} }
  }));
  const entries = [
    { key: 'region', source: { view: 'region', rid: 'woodlands', tab: 'story', anchor: 'story-一章' } },
    { key: 'global', source: { view: 'global', tab: 'finale', anchor: 'finale-main' } },
    { key: 'poi', source: { view: 'location', rid: 'woodlands', lid: 's_warkii', poi: 2 } },
    { key: 'location', source: { view: 'location', rid: 'highlands', lid: 'shrine_thunderblade', anchor: 'job-剑士' } }
  ];
  const box = {
    console, calls, trackableByKey: new Map(entries.map((entry) => [entry.key, entry])),
    progressView: { status: 'all', region: 'all', kind: 'all' }, progressReturn: null,
    scrollY: 0, scrollTo(x, y) { box.scrollY = y; },
    panel: { querySelectorAll: () => anchors },
    document: { getElementById: () => sidePane, querySelectorAll: () => [], querySelector: () => null },
    requestAnimationFrame: (fn) => fn(), setTimeout: () => {},
    focusRegion: (...args) => calls.push(['region', ...args]),
    openGlobal: (...args) => calls.push(['global', ...args]),
    openLocation: (...args) => calls.push(['location', ...args]),
    openProgress: () => box.openGlobal('progress')
  };
  box.window = box;
  box.OTDetail = { has: () => true, focusTarget: (...args) => calls.push(['poi', ...args]) };
  vm.createContext(box);
  vm.runInContext(`${source}\nthis.__nav = { openTrackable, returnToProgress, rerenderProgress, getReturn:() => progressReturn };`, box);
  return box;
}

test('一代来源定位覆盖地区全局地点及POI并恢复筛选滚动', () => {
  const box = navigationHarness();
  assert.equal(box.__nav.openTrackable('missing'), false);
  assert.equal(box.__nav.openTrackable('region'), true);
  assert.ok(box.calls.some((call) => call[0] === 'region' && call[1] === 'woodlands' && call[2] === 'story'));
  assert.equal(box.__nav.openTrackable('global'), true);
  assert.ok(box.calls.some((call) => call[0] === 'global' && call[1] === 'finale'));
  box.calls.length = 0;
  assert.equal(box.__nav.openTrackable('poi'), true);
  const poi = box.calls.find((call) => call[0] === 'poi');
  assert.ok(poi);
  assert.deepEqual({ ...poi[3] }, { poi: 2 });
  assert.deepEqual({ ...poi[4] }, { type: 'progress' });
  box.progressView.status = 'done';
  box.progressView.region = 'woodlands';
  box.scrollY = 320;
  box.document.getElementById().scrollTop = 480;
  box.__nav.openTrackable('location');
  box.progressView.status = 'all';
  box.progressView.region = 'all';
  box.scrollY = 0;
  box.document.getElementById().scrollTop = 0;
  box.__nav.returnToProgress();
  assert.equal(box.progressView.status, 'done');
  assert.equal(box.progressView.region, 'woodlands');
  assert.equal(box.document.getElementById().scrollTop, 480);
  assert.equal(box.scrollY, 320);
  assert.equal(box.__nav.getReturn(), null);
});


test('一代setProgress原子同步关联键、所有复选框视图、统计、本地存储与aria-live', () => {
  const P = loadProgress();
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
  const legacyKey = 'woodlands|npc|s_warkii#0:旧NPC:旧道具';
  const saved = { [legacyKey]: 1 };
  const live = { textContent: '' };
  const total = { textContent: '' };
  let detailRefreshes = 0;
  const box = {
    window: { OTProgress: P, OTDetail: { onProgress() { detailRefreshes++; } } },
    trackables: entries,
    trackableByKey: new Map(entries.map((entry) => [entry.key, entry])),
    progressRelations: P.relations(entries),
    localStorage: {
      getItem: () => JSON.stringify(saved),
      setItem(key, value) {
        assert.equal(key, 'ot1-guide-progress-v1');
        Object.keys(saved).forEach((savedKey) => delete saved[savedKey]);
        Object.assign(saved, JSON.parse(value));
      }
    },
    state: { globalTab: null, region: null },
    regions: {},
    document: {
      getElementById: (id) => id === 'progressStatus' ? live : null,
      querySelector: () => null,
      querySelectorAll: (selector) => {
        if (selector === '[data-pkey],[data-dp-key]') return controls;
        if (selector === '[data-progress-total]') return [total];
        return [];
      }
    }
  };
  vm.createContext(box);
  const source = sourceSection(readSource('八方旅人1/assets/app.js'), '  const PROGRESS_KEY = "ot1-guide-progress-v1";', '  // ---------------- 几何工具');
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
  assert.equal(total.textContent, '完成进度 3/4（75%）· 勾选记录保存在本机浏览器');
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
  assert.equal(total.textContent, '完成进度 1/4（25%）· 勾选记录保存在本机浏览器');
  assert.match(live.textContent, /已取消：奖励；联动取消 1 项/);
  assert.equal(detailRefreshes, 2);
});
