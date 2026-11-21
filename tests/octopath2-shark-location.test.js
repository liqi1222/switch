const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
function sourceSection(source, start, end) {
  const from = source.indexOf(start);
  const to = end ? source.indexOf(end, from + start.length) : source.length;
  assert.ok(from >= 0 && to > from, `找不到源码区段 ${start}`);
  return source.slice(from, to);
}
function loadData() {
  const box = { console };
  box.window = box;
  vm.createContext(box);
  ['八方旅人2/data/core.js', '八方旅人2/data/global.js', '八方旅人2/data/sundering_sea.js']
    .forEach((file) => vm.runInContext(read(file), box, { filename: file }));
  return box.OT2;
}

test('历战狂鲨有明确名称、世界总览标记和可直达的 EX 地点引用', () => {
  const OT2 = loadData();
  const shark = OT2.regions.sundering_sea.locations.find((loc) => loc.id === 'shark_bay');
  const exBoss = OT2.global.exBosses.find((boss) => boss.name.includes('Battle-Worn Shark'));
  assert.ok(shark);
  assert.ok(exBoss);
  assert.equal(shark.name, '历战狂鲨');
  assert.equal(shark.showOnWorld, true);
  assert.equal(exBoss.name, '历战狂鲨（Battle-Worn Shark）');
  assert.equal(exBoss.locationId, 'shark_bay');
  assert.match(exBoss.location, /卡纳尔布来因西南方/);
  assert.match(exBoss.location, /康宁湾东北侧/);
});

test('世界总览显示历战狂鲨图点及名称，普通野外图点仍保持隐藏', () => {
  const app = read('八方旅人2/assets/app.js');
  const source = sourceSection(app, 'function updateMarkerVisibility', '// 拖拽平移');
  function marker(lid) {
    const label = {
      style: {}, attrs: { x: '11', y: '4', 'text-anchor': 'start' },
      setAttribute(name, value) { this.attrs[name] = String(value); }
    };
    return {
      classList: ['marker', 'type-field'], dataset: { loc: lid }, style: {},
      querySelector: (selector) => selector === '.m-label' ? label : null,
      label
    };
  }
  const shark = marker('shark_bay');
  const ordinary = marker('on_the_water');
  const box = {
    state: { view: [0, 0, 1600, 940], region: null, location: null, hiddenTypes: new Set() },
    markerEls: { 'sundering_sea/shark_bay': shark, 'sundering_sea/on_the_water': ordinary },
    regions: { sundering_sea: { locById: {
      shark_bay: { id: 'shark_bay', showOnWorld: true },
      on_the_water: { id: 'on_the_water' }
    } } },
    REGION_ORDER: ['sundering_sea'], labelEls: { sundering_sea: { style: {} } }
  };
  vm.createContext(box);
  vm.runInContext(source, box);
  box.updateMarkerVisibility();
  assert.equal(shark.style.display, '');
  assert.equal(shark.label.style.display, '');
  assert.deepEqual(shark.label.attrs, { x: '0', y: '-12', 'text-anchor': 'middle' });
  assert.equal(ordinary.style.display, 'none');
  assert.deepEqual(ordinary.label.attrs, { x: '11', y: '4', 'text-anchor': 'start' });
});

test('EX Boss 地点链接带 locationId 时直接打开对应地图图点', () => {
  const app = read('八方旅人2/assets/app.js');
  const source = [
    sourceSection(app, 'function regionLink', 'function chips'),
    sourceSection(app, 'function gFinale', 'function gRoutes')
  ].join('\n');
  const boss = {
    name: '历战狂鲨（Battle-Worn Shark）', region: 'sundering_sea', locationId: 'shark_bay',
    location: '卡纳尔布来因西南方的海湾入口', level: '34', how: '撞上鲨鱼鳍', tips: ''
  };
  const box = {
    G: { finale: null, exBosses: [boss] },
    regions: { sundering_sea: { id: 'sundering_sea', name: '分隔之海', locById: {
      shark_bay: { id: 'shark_bay', name: '历战狂鲨（海湾入口鲨鱼鳍）' }
    } } },
    window: { OTProgress: { exBossKey: () => 'ex-shark' } },
    progress: {}, arr: (value) => Array.isArray(value) ? value : value ? [value] : [],
    esc: String, checkbox: () => '', row: () => '', olist: () => '', bossBox: () => ''
  };
  vm.createContext(box);
  vm.runInContext(source, box);
  const html = box.gFinale();
  assert.match(html, /data-open-loc="sundering_sea\/shark_bay"/);
  assert.match(html, /卡纳尔布来因西南方的海湾入口/);
  assert.doesNotMatch(html, /data-open-region="sundering_sea"/);
});
