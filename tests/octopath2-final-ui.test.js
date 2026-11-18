const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function readSource(file) {
  return fs.readFileSync(path.resolve(__dirname, '..', file), 'utf8');
}
function sourceSection(source, start, end) {
  const from = source.indexOf(start);
  const to = end ? source.indexOf(end, from + start.length) : source.length;
  assert.ok(from >= 0 && to > from, `找不到源码区段 ${start}`);
  return source.slice(from, to);
}
const app = readSource('八方旅人2/assets/app.js');

test('地区地点主线支线道具显示真实匹配总数和清除按钮', () => {
  const source = [
    sourceSection(app, 'function filterBox', 'function matchFilter'),
    sourceSection(app, 'function matchFilter', 'function renderHome'),
    sourceSection(app, 'function regionLocations', 'function storyCard'),
    sourceSection(app, 'function regionStory', 'function sqCard'),
    sourceSection(app, 'function regionSidequests', 'function openQuest'),
    sourceSection(app, 'function regionItems', 'function renderLocation')
  ].join('\n');
  const box = {
    state: { filters: { 'loc-r': 'match' } },
    esc: String,
    TYPE_ORDER: ['town', 'field'],
    TYPE_META: { town: { label: '城镇' }, field: { label: '野外' } },
    locationCardMini: () => '', storyCard: () => '', sqCard: () => '', itemCard: () => ''
  };
  vm.createContext(box);
  vm.runInContext(source, box);
  const r = {
    id: 'r',
    locations: [{ type: 'town', name: 'match A' }, { type: 'field', name: 'match B' }, { type: 'town', name: 'other' }],
    story: [{ title: 'A' }, { title: 'B' }],
    sidequests: [{ name: 'A' }, { name: 'B' }],
    items: [{ name: 'A' }, { name: 'B' }, { name: 'C' }]
  };
  const cases = [
    ['regionLocations', '匹配 2/3', 'loc-r'],
    ['regionStory', '匹配 2/2', 'story-r'],
    ['regionSidequests', '匹配 2/2', 'sq-r'],
    ['regionItems', '匹配 3/3', 'item-r']
  ];
  cases.forEach(([fn, count, key]) => {
    const html = box[fn](r);
    assert.ok(html.includes(count), `${fn} 应显示 ${count}`);
    assert.ok(html.includes(`data-filter-clear="${key}"`), `${fn} 应提供清除按钮`);
  });
});

test('地区筛选清除对应key并重绘聚焦输入', () => {
  const source = sourceSection(app, 'panel.addEventListener("click"', 'panel.addEventListener("keydown"');
  let handler, renders = 0, focused = false;
  const input = { focus() { focused = true; } };
  const clear = { dataset: { filterClear: 'loc-r' } };
  const box = {
    panel: { addEventListener(type, fn) { if (type === 'click') handler = fn; } },
    state: { filters: { 'loc-r': 'match', 'story-r': 'keep' } },
    renderPanel() { renders++; },
    $: (selector) => selector === '[data-filter="loc-r"]' ? input : null
  };
  vm.createContext(box);
  vm.runInContext(source, box);
  handler({ target: { closest: (selector) => selector === '[data-filter-clear]' ? clear : null } });
  assert.equal(box.state.filters['loc-r'], undefined);
  assert.equal(box.state.filters['story-r'], 'keep');
  assert.equal(renders, 1);
  assert.equal(focused, true);
});

test('首页地区入口有按钮语义并支持Enter和Space', () => {
  const home = sourceSection(app, 'function renderHome', 'function renderRegion');
  assert.match(home, /class="region-tile"[^>]*tabindex="0"[^>]*role="button"/);
  const source = sourceSection(app, 'panel.addEventListener("keydown"', 'panel.addEventListener("change"');
  let handler;
  const opened = [];
  const box = {
    panel: { addEventListener(type, fn) { if (type === 'keydown') handler = fn; } },
    focusRegion: (id) => opened.push(id),
    openLocation() {}
  };
  vm.createContext(box);
  vm.runInContext(source, box);
  for (const key of ['Enter', ' ']) {
    const tile = { dataset: { openRegion: 'wildlands' } };
    tile.closest = (selector) => selector.includes('.region-tile') ? tile : null;
    let prevented = false;
    handler({ key, target: tile, preventDefault() { prevented = true; } });
    assert.equal(prevented, true);
  }
  assert.deepEqual(opened, ['wildlands', 'wildlands']);
});

test('SVG地区与地点入口提供名称及键盘激活且保留拖拽防护', () => {
  const source = sourceSection(app, 'const bind = (g) => {', 'if (geo.isSea)');
  const opened = [];
  const box = {
    id: 'wildlands', r: { name: '荒野之地' }, groups: [], dragMoved: false,
    focusRegion: (id) => opened.push(id), showRegionTip() {}, hideTip() {}
  };
  vm.createContext(box);
  vm.runInContext(`${source}\nthis.__bind = bind;`, box);
  const handlers = {}, attrs = {};
  const g = { setAttribute(k, v) { attrs[k] = v; }, addEventListener(k, fn) { handlers[k] = fn; } };
  box.__bind(g);
  assert.equal(attrs.tabindex, 0);
  assert.equal(attrs.role, 'button');
  assert.ok(attrs['aria-label'].includes('荒野之地'));
  const event = { preventDefault() {}, stopPropagation() {} };
  handlers.keydown({ key: 'Enter', ...event });
  handlers.keydown({ key: ' ', ...event });
  assert.deepEqual(opened, ['wildlands', 'wildlands']);
  handlers.click(event);
  assert.deepEqual(opened, ['wildlands', 'wildlands', 'wildlands']);
  box.dragMoved = true;
  handlers.click(event);
  handlers.keydown({ key: 'Enter', ...event });
  assert.equal(opened.length, 3);

  const marker = sourceSection(app, 'const g = svgEl("g", { class: "marker type-"', 'markerEls[id + "/" + loc.id] = g;');
  assert.match(marker, /tabindex: 0/);
  assert.match(marker, /role: "button"/);
  assert.match(marker, /"aria-label"/);
  assert.match(marker, /addEventListener\("keydown"/);
});

test('减少动态偏好直接应用目标视图且普通偏好保留动画', () => {
  function harness(reduced) {
    const source = sourceSection(app, 'function animateView', 'function zoomBy');
    const box = {
      state: { view: [0, 0, 10, 10], anim: reduced ? 7 : null },
      applied: 0, requested: 0, cancelled: 0,
      performance: { now: () => 0 },
      cancelAnimationFrame() { box.cancelled++; },
      requestAnimationFrame() { box.requested++; return 1; },
      applyView() { box.applied++; },
      matchMedia: () => ({ matches: reduced })
    };
    box.window = box;
    vm.createContext(box);
    vm.runInContext(source, box);
    return box;
  }
  const reduced = harness(true);
  reduced.animateView([5, 6, 20, 20]);
  assert.deepEqual(Array.from(reduced.state.view), [5, 6, 20, 20]);
  assert.equal(reduced.applied, 1);
  assert.equal(reduced.requested, 0);
  assert.equal(reduced.cancelled, 1);
  assert.equal(reduced.state.anim, null);

  const normal = harness(false);
  normal.animateView([5, 6, 20, 20]);
  assert.deepEqual(Array.from(normal.state.view), [0, 0, 10, 10]);
  assert.equal(normal.applied, 0);
  assert.equal(normal.requested, 1);
});

test('统一后处理生成唯一复选框id及语义标签并保留完成样式', () => {
  const match = app.match(/function enhanceTrackableLabels\(\) \{[\s\S]*?\n  \}/);
  assert.ok(match, '应有统一的条目名称标签后处理');
  const content = (className, innerHTML) => ({
    className, innerHTML, replacement: null,
    querySelector: () => null,
    closest: () => null,
    replaceWith(label) { this.replacement = label; }
  });
  const title = content('ttl', '主线名称');
  const card = { querySelector: () => title };
  const cell = content('', '<b>NPC名称</b>');
  const row = { cells: [{}, cell], closest: (selector) => selector === '.trackable-table' ? {} : null };
  const cardInput = { id: '', closest: (selector) => selector === '.card' ? card : null };
  const rowInput = { id: '', closest: (selector) => selector === 'tr' || selector === 'tr[data-progress-key]' ? row : null };
  const labelledInput = { id: 'already-labelled', closest: (selector) => selector === 'label' ? {} : null };
  const box = {
    panel: { querySelectorAll: () => [cardInput, rowInput, labelledInput] },
    $$: (selector, root) => root.querySelectorAll(selector),
    document: { createElement: () => ({ className: '', htmlFor: '', innerHTML: '' }) }
  };
  vm.createContext(box);
  vm.runInContext(match[0], box);
  box.enhanceTrackableLabels();
  assert.ok(cardInput.id && rowInput.id);
  assert.notEqual(cardInput.id, rowInput.id);
  assert.equal(title.replacement.htmlFor, cardInput.id);
  assert.equal(title.replacement.className, 'ttl');
  assert.equal(cell.replacement.htmlFor, rowInput.id);
  assert.equal(labelledInput.id, 'already-labelled');
  const render = sourceSection(app, 'function renderPanel', 'function locLink');
  assert.match(render, /enhanceTrackableLabels\(\)/);
  assert.doesNotMatch(render, /return render(?:Global|Home|Location|Region)/);
  assert.match(readSource('八方旅人2/assets/style.css'), /tr\.done td > label/);
});

test('地点宝箱kv行通过data-progress-key关联可见名称标签', () => {
  const match = app.match(/function enhanceTrackableLabels\(\) \{[\s\S]*?\n  \}/);
  assert.ok(match, '应有统一的条目名称标签后处理');
  const cell = {
    className: '', innerHTML: '<b>禁忌之剑</b>', replacement: null,
    querySelector: () => null, closest: () => null,
    replaceWith(label) { this.replacement = label; }
  };
  const row = {
    dataset: { progressKey: 'r|tr|loc#0:禁忌之剑' }, cells: [{}, cell],
    closest: (selector) => selector === 'table' ? { className: 'kv' } : null
  };
  const input = {
    id: '',
    closest: (selector) => selector === 'tr' || selector === 'tr[data-progress-key]' ? row : null
  };
  const box = {
    panel: { querySelectorAll: () => [input] },
    $$: (selector, root) => root.querySelectorAll(selector),
    document: { createElement: () => ({ className: '', htmlFor: '', innerHTML: '' }) }
  };
  vm.createContext(box);
  vm.runInContext(match[0], box);
  box.enhanceTrackableLabels();
  assert.ok(cell.replacement, '没有trackable-table类的宝箱行也应生成名称标签');
  assert.equal(cell.replacement.htmlFor, input.id);
  assert.equal(cell.replacement.innerHTML, '<b>禁忌之剑</b>');
});

test('来源定位聚焦标题并保留卡片滚动高亮与无标题回退', () => {
  function run(hasTitle) {
    const source = sourceSection(app, 'function focusSourceAnchor', 'function openTrackable');
    const calls = [];
    const title = {
      attrs: {}, setAttribute(k, v) { this.attrs[k] = v; },
      focus(options) { calls.push(['title-focus', options]); }
    };
    const card = {
      dataset: { anchor: 'story-一章' }, attrs: {},
      setAttribute(k, v) { this.attrs[k] = v; },
      querySelector: () => hasTitle ? title : null,
      scrollIntoView() { calls.push(['scroll']); },
      focus(options) { calls.push(['card-focus', options]); },
      classList: { add() { calls.push(['highlight']); }, remove() {} }
    };
    const box = {
      panel: { querySelectorAll: () => [card] },
      requestAnimationFrame: (fn) => fn(), setTimeout() {}
    };
    vm.createContext(box);
    vm.runInContext(source, box);
    box.focusSourceAnchor('story-一章');
    return { calls, card, title };
  }
  const titled = run(true);
  assert.ok(titled.calls.some((call) => call[0] === 'scroll'));
  assert.ok(titled.calls.some((call) => call[0] === 'highlight'));
  assert.equal(titled.title.attrs.tabindex, '-1');
  assert.equal(titled.card.attrs.tabindex, undefined);
  assert.ok(titled.calls.some((call) => call[0] === 'title-focus' && call[1].preventScroll));
  assert.ok(!titled.calls.some((call) => call[0] === 'card-focus'));
  const fallback = run(false);
  assert.equal(fallback.card.attrs.tabindex, '-1');
  assert.ok(fallback.calls.some((call) => call[0] === 'card-focus' && call[1].preventScroll));
});
