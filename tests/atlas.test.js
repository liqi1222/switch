const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
function load(game) {
  const box = { console }; box.window = box; vm.createContext(box);
  const run = file => vm.runInContext(fs.readFileSync(path.join(root, game, file), 'utf8'), box, { filename: file });
  run('data/core.js');
  for (const f of fs.readdirSync(path.join(root, game, 'data'))) {
    if (f.endsWith('.js') && !['core.js', 'access.js', 'global.js', 'encounters.js'].includes(f)) run('data/' + f);
  }
  for (const f of fs.readdirSync(path.join(root, game, 'data/detail'))) run('data/detail/' + f);
  for (const file of ['data/encounters.js','assets/atlas.js']) if (fs.existsSync(path.join(root,game,file))) run(file);
  assert.ok(box.OTAtlas, '缺少小区域地图目录模块 OTAtlas'); return box;
}
for (const game of ['八方旅人1', '八方旅人2']) {
  test(game + ': 每条道路和每个要点均可从目录定位', () => {
    const { OT2, OTAtlas } = load(game);
    let count = 0;
    for (const r of Object.values(OT2.regions)) for (const l of r.locations) {
      const d = OT2.details[r.id][l.id]; assert.ok(d, l.id);
      const entries = OTAtlas.entries(r.id, l, d);
      assert.equal(entries.filter(x => x.type === 'poi').length, d.pois.length, l.id);
      assert.equal(entries.filter(x => x.type === 'path').length, d.paths.length, l.id);
      assert.equal(new Set(entries.map(x => x.id)).size, entries.length);
      for (const e of entries.filter(x => x.type !== 'enemy' && !x.unplaced)) {
        const v = OTAtlas.bounds(e, d.size);
        assert.ok(v.every(Number.isFinite) && v[2] > 0 && v[3] > 0, e.id);
      }
      count++;
    }
    assert.equal(count, game.endsWith('1') ? 153 : 176);
  });
  test(game + ': 怪物来源与地点引用有效，随机遇敌没有伪造坐标', () => {
    const { OT2, OTAtlas } = load(game); let count = 0;
    for (const [rid, locs] of Object.entries(OT2.encounters.regions)) for (const [lid, area] of Object.entries(locs)) {
      const loc = OT2.regions[rid].locations.find(l => l.id === lid); assert.ok(loc, rid + '/' + lid);
      assert.ok(area.sources.length && area.sources.every(s => /^https:\/\//.test(s.url)));
      for (const e of area.enemies) {
        assert.ok(e.name && (e.weakness.length || e.weaknessStatus === 'conflict')); assert.ok(['all','day','night'].includes(e.time));
        assert.ok(['land','water','any'].includes(e.terrain)); assert.equal(e.at, undefined);
        assert.ok(e.weakness.every(w => ['剑','枪','短剑','斧','弓','杖','火','冰','雷','风','光','暗'].includes(w)));
      }
      const enemies = OTAtlas.entries(rid, loc, OT2.details[rid][lid]).filter(x => x.type === 'enemy');
      assert.equal(enemies.length, area.enemies.length); count++;
    }
    assert.ok(count >= 20, '至少20处地点的已核实遇敌资料');
  });
}
test('NPC昼夜筛选保留混合时间及未知条件', () => {
  const { OTAtlas } = load('八方旅人2');
  const d = {size:[100,70],paths:[],pois:[{kind:'npc',at:[5,5],npc:[0,1]},{kind:'npc',at:[8,8],npc:[2]},{kind:'npc',at:[9,9],npc:[3]}]};
  const loc = {id:'test',npcs:[{name:'白天的人',note:'白天，桥边'},{name:'夜晚的人',note:'夜晚，桥边'},{name:'木匠',note:'剧情后出现'},{name:'夜班',note:'夜晚，酒馆'}],treasures:[]};
  const list = OTAtlas.entries('test',loc,d);
  const day = OTAtlas.filter(list,{time:'day',category:'npc'});
  assert.ok(day.some(x => x.id === 'poi-0')); assert.ok(day.some(x => x.id === 'poi-1'));
  assert.ok(!day.some(x => x.id === 'poi-2'));
  assert.ok(OTAtlas.filter(list,{query:'木匠'}).length);
});
test('列表文字转义、零结果、无资料空态及没有坐标的NPC', () => {
  const { OTAtlas } = load('八方旅人2');
  const loc = {id:'test',npcs:[{name:'<img onerror=x>',note:'位置待核实'}],treasures:[]};
  const list = OTAtlas.entries('unknown',loc,{paths:[],pois:[],zones:[]});
  assert.equal(list[0].unplaced,true); assert.equal(list[0].at,undefined);
  assert.equal(OTAtlas.filter(list,{query:'does not exist'}).length,0);
  assert.ok(OTAtlas.listHtml(list).includes('&lt;img'));
  assert.ok(!OTAtlas.listHtml(list).includes('<img'));
  assert.match(OTAtlas.encounterHtml('unknown',loc),/尚未核实/);
});
test('不同攻略给出矛盾弱点时不把其中一个当作已确认结果', () => {
  const { OT2, OTAtlas } = load('八方旅人2');
  const a=OT2.encounters.regions.harborlands.path_to_water_source;
  const fish=a.enemies.find(e=>e.name==='Flying Fish');
  assert.equal(fish.weaknessStatus,'conflict');
  assert.equal(fish.weakness.length,0);
  assert.match(OTAtlas.enemyHtml(fish,a),/来源有差异/);
});
test('夜间资料筛选不会因白天店员而隐藏旅店和商店', () => {
  const { OTAtlas } = load('八方旅人2');
  const l={id:'test',treasures:[],npcs:[{name:'白天店员',note:'白天，店内'}]};
  const entries=OTAtlas.entries('test',l,{pois:[{kind:'inn',at:[5,5],npc:[0]}],paths:[]});
  assert.equal(OTAtlas.filter(entries,{category:'facility',time:'night'}).length,1);
});

// 名称中明确标注的是当前地图时段，备注可能在说明另一时段的去向。
test('NPC名称时段优先于备注中的异时段去向', () => {
  const { OTAtlas }=load('八方旅人2');
  assert.equal(OTAtlas.timeOf('酒馆外；白天会在库城内','屠夫泽托（Zeto，夜）'),'night');
  assert.equal(OTAtlas.timeOf('夜晚移到旅店','入口员工（白天）'),'day');
  assert.equal(OTAtlas.timeOf('白天在右侧、夜晚在入口','红发镇民'),'all');
  assert.equal(OTAtlas.timeOf('夜间蓝光更明显','魔术师的后裔'),'all');
  assert.equal(OTAtlas.timeOf('盗贼夜间才会出现','艾尔'),'all');
});

test('设施自身标注仅夜间时，白天不展示；不从员工时段推断营业时间', () => {
 const { OTAtlas }=load('八方旅人2');
 const l={id:'test',npcs:[],treasures:[]};
 const es=OTAtlas.entries('test',l,{pois:[{kind:'shop',at:[5,5],label:'黑市（仅夜晚）'},{kind:'guild',at:[6,6],label:'盗贼公会（夜）'}],paths:[]});
 assert.equal(OTAtlas.filter(es,{category:'facility',time:'day'}).length,0);
 assert.equal(OTAtlas.filter(es,{category:'facility',time:'night'}).length,2);
});
test('主攻略跨页弱点相互矛盾也须标明来源差异', () => {
 const { OT2, OTAtlas }=load('八方旅人2');
 const a=OT2.encounters.regions.wildlands.path_to_duskruin;
 const e=a.enemies.find(e=>e.name==='Fire Elemental');
 assert.equal(e.weaknessStatus,'conflict');
 assert.equal(e.weakness.length,0);
 assert.match(OTAtlas.enemyHtml(e,a),/来源有差异/);
});

test('实际昼夜共用NPC标记不会被组合名称中的夜字覆盖', () => {
 const {OT2,OTAtlas}=load('八方旅人2');
 const l=OT2.regions.harborlands.locations.find(l=>l.id==='canalbrine');
 const list=OTAtlas.entries('harborlands',l,OT2.details.harborlands.canalbrine);
 const shared=list.find(e=>e.label==='年轻旅人 / 作家（夜）'||e.label.includes('年轻旅人'));
 assert.ok(shared);
 assert.ok(OTAtlas.filter(list,{category:'npc',time:'day'}).some(e=>e.id===shared.id));
 assert.ok(OTAtlas.filter(list,{category:'npc',time:'night'}).some(e=>e.id===shared.id));
});

test('道路目录保留走法备注，编号与地图路段下标对应', () => {
 const {OTAtlas}=load('八方旅人2');
 const route={from:'桥西梯子',to:'北侧小岛',steps:['下梯至码头','乘独木舟穿桥北上'],caution:'桥下不能登桥',sources:[{label:'攻略',url:'https://example.com/guide'}]};
 const es=OTAtlas.entries('test',{id:'test',npcs:[],treasures:[]},{pois:[],paths:[{kind:'boat',pts:[[0,0],[8,8]],label:'桥下北行',note:'先下梯',route}]});
 assert.equal(es[0].number,'01'); assert.match(es[0].note,/桥西梯子.*北侧小岛/);
 assert.equal(OTAtlas.filter(es,{query:'穿桥'}).length,1);
 assert.match(OTAtlas.roadHtml(es[0]),/桥下不能登桥/);
 assert.match(OTAtlas.roadHtml(es[0]),/https:\/\/example.com/);
});
test('道路分步详情安全转义并明确无逐步资料空态', () => {
 const {OTAtlas}=load('八方旅人2');
 const html=OTAtlas.roadHtml({number:'01',label:'<script>',kind:'minor',data:{route:{from:'<a>',to:'终点',steps:['<img onerror=x>'],sources:[{url:'javascript:evil'}]}}});
 assert.ok(html.includes('&lt;img'));assert.ok(!html.includes('<img'));assert.ok(!html.includes('javascript:'));
 assert.match(OTAtlas.roadHtml({number:'02',label:'支路',kind:'minor',data:{}}),/尚未补录逐步走法/);
});
test('道路编号避开相邻要点，并保持在原折线上', () => {
 const {OTAtlas}=load('八方旅人2');
 const at=OTAtlas.roadBadgePoint({pts:[[0,0],[10,0]]},[{at:[5,0]}],[]);
 assert.equal(at[1],0);assert.ok(at[0]>=0&&at[0]<=10);assert.ok(Math.abs(at[0]-5)>1);
});
for (const [game,rid,ids] of [
 ['八方旅人1','coastlands',['east_rippletide_coast','north_rippletide_coast']],
 ['八方旅人2','harborlands',['canalbrine_bridge','western_canalbrine_coast','northern_conning_creek_coast']],
 ['八方旅人2','winterlands',['southern_cape_cold_snows']],
 ['八方旅人2','crestlands',['eastern_flamechurch_pass']]]) {
 test(game+rid+': 细化地图逐段有走法与出处，分层交叉不冒充路口',()=>{
  const {OT2}=load(game);
  for(const id of ids){const d=OT2.details[rid][id];
   for(const p of d.paths){assert.ok(p.label&&p.route?.from&&p.route?.to&&p.route?.steps?.length,id);assert.ok(p.route.sources?.some(s=>/^https:\/\//.test(s.url)),id);}
   for(const c of d.crossings||[]){assert.equal(d.paths[c.over].kind,'bridge');assert.equal(d.paths[c.under].kind,'boat');assert.match(c.note,/不.*通|不能/);}
  }
 });
}

test('保留旧数据中已命名路标，不把路标附近宝箱误当路牌', () => {
 const {OT2,OTAtlas}=load('八方旅人2');
 const l=OT2.regions.brightlands.locations.find(l=>l.id==='eastern_nd_highroad');
 const es=OTAtlas.entries('brightlands',l,OT2.details.brightlands.eastern_nd_highroad);
 const sign=es.find(e=>e.label==='路标');assert.ok(sign);
 assert.ok(OTAtlas.filter(es,{category:'anchor'}).some(e=>e.id===sign.id));
 assert.equal(OTAtlas.isSignpost({kind:'chest',label:'路标旁的宝箱'}),false);
});
test('未核实船种的航线不自动称为独木舟', () => {
 const {OTAtlas}=load('八方旅人2');
 const html=OTAtlas.roadHtml({number:'03',kind:'boat',label:'出航（分隔之海）',data:{}});
 assert.ok(!html.includes('乘独木舟'));assert.match(html,/水路|航线/);
});
test('上下层交叉不进入相接列表，但同层端点相接仍保留', () => {
 const {OTAtlas}=load('八方旅人2');
 const d={paths:[{kind:'bridge',pts:[[0,5],[10,5]]},{kind:'boat',pts:[[5,5],[5,10]]},{kind:'main',pts:[[10,5],[15,5]]}],crossings:[{over:0,under:1,at:[5,5]}]};
 assert.deepEqual(Array.from(OTAtlas.roadConnections(d,0)),[2]);
 assert.deepEqual(Array.from(OTAtlas.roadConnections(d,1)),[]);
});

for (const game of ['八方旅人1', '八方旅人2']) {
 test(game + '小区域目录提供外部focus定位接口', () => {
  const source=fs.readFileSync(path.join(root,game+'/assets/atlas.js'),'utf8');
  assert.match(source,/function focus\(entryId\)/);
  assert.match(source,/return \{ refresh:update, focus \}/);
 });
}
