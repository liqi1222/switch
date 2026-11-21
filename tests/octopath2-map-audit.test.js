const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../八方旅人1/reference/render_detail_svg.js');
const { OT2, OTAtlas } = load('八方旅人2');
const wild = OT2.details.wildlands;
const atEnd = (d, road, poi) => assert.equal(String(d.paths[road-1].pts.at(-1)), String(d.pois[poi-1].at));
const connected = (d, a, b) => assert.ok(OTAtlas.roadConnections(d, a-1).includes(b-1), `道路 ${a} 应接道路 ${b}`);

test('南欧兹拉修荒道的宝箱按真实岔路定位，而不是集中摆在东侧', () => {
  const d = wild.south_oresrush_wilds;
  const save = d.pois.find(p => p.kind === 'save');
  assert.ok(save);
  const [thunder, sword, herb, money] = d.pois.slice(3,7);
  assert.equal(d.paths[4].kind, 'hidden');
  assert.equal(d.paths[5].kind, 'hidden');
  assert.ok(Number(herb.at[0]) < save.at[0] && Number(herb.at[1]) < save.at[1]);
  assert.ok(sword.at[0] < d.pois[0].at[0]);
  atEnd(d, 5, 4);
  atEnd(d, 6, 7);
  assert.match(thunder.note, /北琉砂原/);
  assert.match(money.note, /洞/);
});

test('落日遗迹的元素长袍需要先下楼再走隐藏通道', () => {
  const d = wild.fellsun_ruins;
  assert.equal(d.paths[4].kind, 'stairs');
  assert.equal(d.paths[3].kind, 'hidden');
  connected(d, 5, 4);
  assert.ok(!OTAtlas.roadConnections(d, 0).includes(3));
  atEnd(d, 4, 4);
  assert.ok(d.pois.some(p => p.kind === 'landmark' && p.label.includes('笔记')));
});

test('未完成隧道分清天然磁石支路、铁路主线和两笔叶币的位置', () => {
  const d = wild.unfinished_tunnel;
  assert.match(d.pois[3].label, /^2100叶/);
  assert.match(d.pois[8].label, /^13500叶/);
  assert.equal(d.paths[14].kind, 'hidden');
  atEnd(d, 15, 3);
  connected(d, 5, 15);
  connected(d, 2, 3); connected(d, 3, 4); connected(d, 4, 5);
  const q = OT2.regions.wildlands.sidequests.find(q => q.location === 'unfinished_tunnel');
  assert.equal(q.steps.find(s => s.path === 7).path+1, 8);
  assert.match(d.paths[7].route.to, /存档点/);
});

test('地神寝床的守护手镯与骑士巨弓图标没有对调', () => {
  const d = wild.path_to_bed_of_titan;
  assert.match(d.pois[2].label, /^守护手镯/);
  assert.match(d.pois[3].label, /^骑士巨弓/);
  assert.equal(d.paths[8].kind, 'ladder');
  atEnd(d, 9, 3);
  assert.ok(d.pois[3].at[1] < d.pois[4].at[1]);
});

test('未核实走法不承诺原路折返；岔路参照只出现在显式连接的道路上', () => {
  const d = { paths: [{ kind:'main', pts:[[1,10],[20,10]] }, { kind:'bridge', pts:[[1,11],[20,11]] }],
    junctions: [{ label:'A', at:[10,11], roads:[1] }] };
  const html = OTAtlas.roadHtml({ number:'01', index:0, label:'下层', kind:'main', data:d.paths[0] }, d);
  assert.doesNotMatch(html, /可原路折返|岔路 A/);
  assert.match(html, /不代表游戏内双向通行/);
});

test('废弃街道的缆车不按水路显示，地图提示必须乘缆车', () => {
  const d=OT2.details.brightlands.deserted_highroad;
  assert.equal(d.paths[7].kind,'cable');
  const html=OTAtlas.roadHtml({number:'08',index:7,kind:d.paths[7].kind,label:'越谷',data:d.paths[7]},d);
  assert.match(html,/必须乘缆车/);
  assert.doesNotMatch(html,/水路|渡船/);
});

test('未完成隧道地区宝箱攻略与原有索引一一对应', () => {
  const loc=OT2.regions.wildlands.locById.unfinished_tunnel;
  assert.match(loc.treasures[1].how,/万口怪身后/);
  assert.match(loc.treasures[2].how,/向西到底/);
  assert.match(loc.treasures[3].how,/旧矿车/);
  assert.match(loc.treasures[4].how,/南侧坡道/);
  assert.match(loc.treasures[5].how,/过轨道桥后沿梯子/);
  assert.match(loc.treasures[6].how,/2100叶.*13500叶/);
});

test('水源与星落之泉的进入提示区分进图时仍在船上和先上岸再步行', () => {
  const source=OT2.access.harborlands.water_source;
  assert.equal(source.via,'boat');
  assert.match(source.how,/划进水源.*洞口内的码头上岸/);
  assert.match(OT2.access.leaflands.starfall_spring.how,/南库罗普提尔森道.*码头上岸.*步行进洞/);
  for (const [id,d] of Object.entries(OT2.details.sundering_sea).filter(([id]) => id.startsWith('anchorage_'))) {
    assert.equal(d.zones[0].kind,'water',id);
    assert.ok(d.zones.some(z => z.kind === 'deck'),id);
  }
});
