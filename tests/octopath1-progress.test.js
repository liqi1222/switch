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
