const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const ids = ['woodlands', 'frostlands', 'flatlands', 'coastlands', 'highlands', 'sunlands', 'riverlands', 'cliftlands'];

function load(box, file) {
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), box, { filename: file });
}

function fixture() {
  const box = {};
  box.window = box;
  vm.createContext(box);
  load(box, '八方旅人1/data/core.js');
  ids.forEach((id) => {
    load(box, `八方旅人1/data/${id}.js`);
    load(box, `八方旅人1/data/detail/${id}.js`);
  });
  load(box, '八方旅人1/data/global.js');
  load(box, '八方旅人1/assets/progress.js');
  return box;
}

test('一代所有任务与奖励进入清单且进度键唯一', () => {
  const box = fixture();
  const entries = box.OTProgress.collect(box.OT2.regions, box.OT2.global, box.OT2.details);
  assert.equal(new Set(entries.map((entry) => entry.key)).size, entries.length);
  const expected = {
    story: 32,
    sidequest: 110,
    finale: 1,
    exboss: 11,
    item: 269,
    treasure: 769,
    npc: 311,
    job: 12
  };
  const actual = Object.fromEntries(Object.keys(expected).map((kind) => [kind, entries.filter((entry) => entry.kind === kind).length]));
  assert.deepEqual(actual, expected);
  assert.equal(entries.length, 1515);
  assert.ok(!entries.some((entry) => entry.kind === 'crossed'));
});

test('一代既有主线支线重点道具和宝箱键保持兼容', () => {
  const box = fixture();
  const P = box.OTProgress;
  const region = box.OT2.regions.woodlands;
  const story = region.story[0];
  const quest = region.sidequests[0];
  const item = region.items[0];
  const location = region.locations.find((entry) => entry.treasures.length);
  assert.equal(P.storyKey(region.id, story), `${region.id}|story|${story.title}`);
  assert.equal(P.sidequestKey(region.id, quest), `${region.id}|sq|${quest.name}`);
  assert.equal(P.itemKey(region.id, item), `${region.id}|item|${item.name}@${item.location || ''}`);
  assert.equal(P.treasureKey(region.id, location.id, 0, location.treasures[0]), `${region.id}|tr|${location.id}#0:${location.treasures[0].item}`);
});

test('一代职业在地区地点和全局视图共用一键且只登记一次', () => {
  const box = fixture();
  const P = box.OTProgress;
  const entries = P.collect(box.OT2.regions, box.OT2.global, box.OT2.details);
  const jobs = entries.filter((entry) => entry.kind === 'job');
  assert.equal(jobs.length, 12);
  assert.equal(new Set(jobs.map((entry) => entry.key)).size, 12);
  jobs.forEach((job) => assert.equal(job.key, P.jobKey(job.rid, { name: job.label, region: job.rid })));
  const warrior = box.OT2.global.jobs.find((job) => job.name === '剑士');
  assert.equal(new Set([
    P.jobKey('highlands', { name: '剑士' }),
    P.jobKey('highlands', { name: '剑士（基础职业）' }),
    P.jobKey('highlands', warrior)
  ]).size, 1);
  assert.equal(P.jobKey('flatlands', { name: '占星师' }), 'global|job|咏星者');
  assert.ok(jobs.some((job) => job.key === 'global|job|咏星者'));
  assert.ok(!jobs.some((job) => job.key === 'global|job|占星师'));
});

test('一代每个来源目标都指向真实地点图点地区或全局标签', () => {
  const box = fixture();
  const entries = box.OTProgress.collect(box.OT2.regions, box.OT2.global, box.OT2.details);
  entries.forEach((entry) => {
    const source = entry.source;
    if (source.view === 'location') {
      const location = box.OT2.regions[source.rid].locations.find((candidate) => candidate.id === source.lid);
      assert.ok(location, entry.key);
      if (source.poi !== undefined) assert.ok(box.OT2.details[source.rid][source.lid].pois[source.poi], entry.key);
    } else if (source.view === 'region') {
      assert.ok(box.OT2.regions[source.rid], entry.key);
      assert.ok(source.anchor && source.tab, entry.key);
    } else {
      assert.equal(source.view, 'global', entry.key);
      assert.ok(['jobs', 'finale'].includes(source.tab), entry.key);
      assert.ok(source.anchor, entry.key);
    }
  });
});

test('一代collect对缺省字段和未规范化单值稳健', () => {
  const P = fixture().OTProgress;
  const entries = P.collect({
    test: {
      id: 'test',
      story: { title: '单章' },
      sidequests: { name: '单支线' },
      items: { name: '重点道具' },
      jobs: { name: '剑士', location: 'town' },
      locations: { id: 'town', treasures: { item: '宝箱' }, npcs: { name: 'NPC' } }
    }
  }, null, { test: { town: { pois: { tr: 0, npc: 0 } } } });
  assert.equal(entries.length, 6);
  assert.deepEqual(Array.from(entries, (entry) => entry.kind).sort(), ['item', 'job', 'npc', 'sidequest', 'story', 'treasure']);
  assert.equal(entries.find((entry) => entry.kind === 'treasure').source.poi, 0);
  assert.equal(entries.find((entry) => entry.kind === 'npc').source.poi, 0);
  assert.equal(P.collect(null, null, null).length, 0);
});

test('一代NPC键包含原下标且清单定位到关联图点', () => {
  const box = fixture();
  const region = box.OT2.regions.woodlands;
  const location = region.locations.find((entry) => entry.npcs.some((npc, index) => (box.OT2.details.woodlands[entry.id].pois || []).some((poi) => (poi.npc || []).includes(index))));
  const index = location.npcs.findIndex((npc, i) => box.OT2.details.woodlands[location.id].pois.some((poi) => (poi.npc || []).includes(i)));
  const npc = location.npcs[index];
  const entries = box.OTProgress.collect(box.OT2.regions, box.OT2.global, box.OT2.details);
  const entry = entries.find((candidate) => candidate.key === box.OTProgress.npcKey(region.id, location.id, index, npc));
  assert.ok(entry);
  assert.equal(entry.key, `${region.id}|npc|${location.id}#${index}:${npc.name}:${npc.item || ''}`);
  assert.ok(Number.isInteger(entry.source.poi));
  assert.ok(box.OT2.details.woodlands[location.id].pois[entry.source.poi].npc.includes(index));
});

test('组合筛选统计和存储状态文案使用同一完成状态', () => {
  const P = fixture().OTProgress;
  const entries = [
    { key: 'a', kind: 'npc', rid: 'woodlands', global: false },
    { key: 'b', kind: 'npc', rid: 'woodlands', global: false },
    { key: 'c', kind: 'finale', rid: 'global', global: true }
  ];
  const progress = { a: 1 };
  assert.deepEqual(Array.from(P.filter(entries, progress, { status: 'undone', region: 'woodlands', kind: 'npc' }), (entry) => entry.key), ['b']);
  assert.deepEqual({ ...P.count(entries, progress) }, { done: 1, total: 3, percent: 33 });
  assert.equal(P.group(entries, progress, 'kind').find((group) => group.id === 'npc').done, 1);
  assert.equal(P.group(entries, progress, 'region').find((group) => group.id === 'global').total, 1);
  assert.equal(P.progressText(1, 3, true), '完成进度 1/3（33%）· 勾选记录保存在本机浏览器');
  assert.equal(P.progressText(1, 3, false), '完成进度 1/3（33%）· 当前勾选仅在本次会话有效');
});

test('旧共享存储只迁移一代已知条目且新值优先并不改输入', () => {
  const P = fixture().OTProgress;
  const entries = [{ key: 'woodlands|story|A' }, { key: 'woodlands|sq|B' }];
  const current = { 'woodlands|story|A': 0 };
  const legacy = { 'woodlands|story|A': 1, 'woodlands|sq|B': 1, 'wildlands|sq|二代任务': 1 };
  const migrated = P.migrateProgress(current, legacy, entries);
  assert.deepEqual({ ...migrated }, { 'woodlands|story|A': 0, 'woodlands|sq|B': 1 });
  assert.deepEqual(current, { 'woodlands|story|A': 0 });
  assert.deepEqual(legacy, { 'woodlands|story|A': 1, 'woodlands|sq|B': 1, 'wildlands|sq|二代任务': 1 });
});

test('进度清单安全转义并输出同键勾选来源按钮和空态', () => {
  const P = fixture().OTProgress;
  const html = P.listHtml([{ key: 'woodlands|npc|x', label: '<img onerror=x>', kind: 'npc', kindLabel: 'NPC', rid: 'woodlands', source: { view: 'location', rid: 'woodlands', lid: 'town' } }], {}, () => '森林地区');
  assert.ok(html.includes('&lt;img'));
  assert.ok(!html.includes('<img'));
  assert.ok(html.includes('data-pkey="woodlands|npc|x"'));
  assert.ok(html.includes('data-progress-source="woodlands|npc|x"'));
  assert.ok(P.listHtml([], {}, '').includes('没有匹配的任务或奖励'));
});

test('一代真实支线完成自动勾选明确奖励且取消任务保留已取得道具', () => {
  const box = fixture();
  const P = box.OTProgress;
  const region = box.OT2.regions.coastlands;
  const quest = region.sidequests.find((entry) => entry.name === '玛莉公主，在那之后');
  const item = region.items.find((entry) => entry.name === '绝对零度之杖');
  assert.ok(quest && item);
  assert.equal(item.how, '支线「玛莉公主，在那之后」奖励');
  const entries = P.collect(box.OT2.regions, box.OT2.global, box.OT2.details);
  const graph = P.relations(entries);
  const questKey = P.sidequestKey(region.id, quest);
  const itemKey = P.itemKey(region.id, item);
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

test('一代真实同地点重点道具与宝箱及NPC道具双向同步并可整体取消', () => {
  const box = fixture();
  const P = box.OTProgress;
  const region = box.OT2.regions.woodlands;
  const location = region.locations.find((entry) => entry.id === 'victors_hollow_arena');
  const entries = P.collect(box.OT2.regions, box.OT2.global, box.OT2.details);
  const graph = P.relations(entries);

  const chestItem = region.items.find((entry) => entry.name === '暗之护符' && entry.location === location.id);
  const treasureIndex = location.treasures.findIndex((entry) => entry.item === chestItem.name);
  const chestKeys = [
    P.itemKey(region.id, chestItem),
    P.treasureKey(region.id, location.id, treasureIndex, location.treasures[treasureIndex])
  ];
  assert.ok(treasureIndex >= 0);
  assert.deepEqual(Array.from(graph.groups[chestKeys[0]]).sort(), chestKeys.slice().sort());
  const chestProgress = {};
  P.applyProgress(chestProgress, graph, chestKeys[1], true);
  chestKeys.forEach((key) => assert.equal(chestProgress[key], 1, key));
  P.applyProgress(chestProgress, graph, chestKeys[0], false);
  chestKeys.forEach((key) => assert.equal(chestProgress[key], undefined, key));

  const npcItem = region.items.find((entry) => entry.name === '古斯塔夫之盾' && entry.location === location.id);
  const npcIndex = location.npcs.findIndex((entry) => entry.item === npcItem.name);
  const npcKeys = [
    P.itemKey(region.id, npcItem),
    P.npcKey(region.id, location.id, npcIndex, location.npcs[npcIndex])
  ];
  assert.ok(npcIndex >= 0);
  assert.deepEqual(Array.from(graph.groups[npcKeys[0]]).sort(), npcKeys.slice().sort());
  const npcProgress = {};
  P.applyProgress(npcProgress, graph, npcKeys[1], true);
  npcKeys.forEach((key) => assert.equal(npcProgress[key], 1, key));
  const unchecked = P.applyProgress(npcProgress, graph, npcKeys[0], false);
  npcKeys.forEach((key) => assert.equal(npcProgress[key], undefined, key));
  assert.deepEqual(Array.from(unchecked.changed).sort(), npcKeys.slice().sort());
});

test('一代多道具NPC桥接的同地点关联组具有完整传递闭包且重复操作幂等', () => {
  const box = fixture();
  const P = box.OTProgress;
  const region = box.OT2.regions.cliftlands;
  const location = region.locations.find((entry) => entry.id === 'bolderfall');
  const entries = P.collect(box.OT2.regions, box.OT2.global, box.OT2.details);
  const graph = P.relations(entries);
  const keys = [5, 6, 7].map((index) => P.npcKey(region.id, location.id, index, location.npcs[index]));
  assert.equal(location.npcs[5].item, '治愈葡萄（大）×2、醒神李子（大）×2');
  assert.equal(location.npcs[7].item, '治愈葡萄（大）、活力石榴');
  assert.deepEqual(Array.from(graph.groups[keys[0]]).sort(), keys.slice().sort());

  keys.forEach((member) => {
    assert.deepEqual(Array.from(graph.groups[member]).sort(), keys.slice().sort(), '每个成员必须持有同一完整闭包');
    const progress = {};
    P.applyProgress(progress, graph, member, true);
    keys.forEach((key) => assert.equal(progress[key], 1, `从 ${member} 勾选 ${key}`));
    assert.deepEqual(Array.from(P.applyProgress(progress, graph, member, true).changed), [], '重复勾选不应循环或重复报告');
    P.applyProgress(progress, graph, member, false);
    keys.forEach((key) => assert.equal(progress[key], undefined, `从 ${member} 取消 ${key}`));
  });
});

test('一代真实跨地点同名重点道具不会因名称相同而联动', () => {
  const box = fixture();
  const P = box.OTProgress;
  const entries = P.collect(box.OT2.regions, box.OT2.global, box.OT2.details);
  const sameName = entries.filter((entry) => entry.kind === 'item' && entry.label === '暗之护符');
  assert.ok(sameName.length >= 2);
  assert.ok(sameName.some((entry) => entry.rid !== sameName[0].rid || entry.lid !== sameName[0].lid));
  const graph = P.relations(entries);
  const progress = {};
  P.applyProgress(progress, graph, sameName[0].key, true);
  sameName.slice(1).forEach((entry) => assert.equal(progress[entry.key], undefined, entry.key));
});

test('一代任务完成后才解锁或可偷取的NPC道具不会被识别为直接奖励', () => {
  const P = fixture().OTProgress;
  const entries = P.collect({ test: {
    id: 'test',
    sidequests: [{ name: '解锁之后', location: 'town' }],
    items: [{ name: '解锁道具', location: 'town', how: '支线「解锁之后」完成后出现，可偷取' }],
    locations: [{ id: 'town', npcs: [{ name: '新NPC', item: '解锁道具', note: '支线完成后出现' }] }]
  } }, null, null);
  const graph = P.relations(entries);
  const questKey = entries.find((entry) => entry.kind === 'sidequest').key;
  const itemKey = entries.find((entry) => entry.kind === 'item').key;
  assert.equal(graph.rewards[questKey], undefined);
  const progress = {};
  P.applyProgress(progress, graph, questKey, true);
  assert.equal(progress[itemKey], undefined);
  P.applyProgress(progress, graph, itemKey, true);
  assert.equal(progress[entries.find((entry) => entry.kind === 'npc').key], 1, '仍可手动登记同地点NPC道具');
});

test('一代重复支线名不会挂接同名任务的明确奖励', () => {
  const P = fixture().OTProgress;
  const entries = P.collect({
    first: { id: 'first', sidequests: [{ name: '同名任务' }], items: [{ name: '任务奖励', location: 'town', how: '支线「同名任务」奖励' }] },
    second: { id: 'second', sidequests: [{ name: '同名任务' }] }
  }, null, null);
  const graph = P.relations(entries);
  entries.filter((entry) => entry.kind === 'sidequest').forEach((quest) => assert.equal(graph.rewards[quest.key], undefined));
});
