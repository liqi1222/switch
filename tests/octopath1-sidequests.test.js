const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const regionIds = ['woodlands', 'frostlands', 'flatlands', 'coastlands', 'highlands', 'sunlands', 'riverlands', 'cliftlands'];

function loadScript(box, relativePath) {
  vm.runInContext(fs.readFileSync(path.join(root, relativePath), 'utf8'), box, { filename: relativePath });
}

function loadQuest() {
  const box = {};
  box.window = box;
  vm.createContext(box);
  loadScript(box, '八方旅人1/assets/quest.js');
  return box.OTQuest;
}

function loadWorld() {
  const box = {};
  box.window = box;
  vm.createContext(box);
  loadScript(box, '八方旅人1/data/core.js');
  regionIds.forEach((rid) => {
    loadScript(box, `八方旅人1/data/${rid}.js`);
    loadScript(box, `八方旅人1/data/detail/${rid}.js`);
  });
  loadScript(box, '八方旅人1/data/review.js');
  return box.OT2;
}

test('一代支线步骤兼容字符串和对象并提取完整搜索文本', () => {
  const Q = loadQuest();
  assert.equal(Q.stepText('返回委托人'), '返回委托人');
  assert.equal(Q.stepText({ text: '沿山道向西', caution: '上层道路不相通' }), '沿山道向西');
  const text = Q.searchText({
    trigger: '完成特定章节后出现',
    prerequisites: ['完成欧菲莉亚第4章'],
    steps: [{ text: '寻找传说之鱼', alternatives: ['购买', '偷取'] }]
  });
  assert.match(text, /完成欧菲莉亚第4章/);
  assert.match(text, /寻找传说之鱼/);
  assert.match(text, /购买/);
  assert.match(text, /偷取/);
});

test('一代支线目标解析保留道路和图点零基下标', () => {
  const Q = loadQuest();
  assert.deepEqual(
    { ...Q.targetOf({ location: 'flatlands/west_atlasdam_flatlands', path: 2 }, 'flatlands') },
    { rid: 'flatlands', lid: 'west_atlasdam_flatlands', path: 2, poi: undefined }
  );
  assert.deepEqual(
    { ...Q.targetOf({ location: 'atlasdam', poi: 0 }, 'flatlands') },
    { rid: 'flatlands', lid: 'atlasdam', path: undefined, poi: 0 }
  );
  assert.equal(Q.targetOf({}, 'flatlands'), null);
  assert.equal(Q.targetOf({ location: 'bad/location/extra' }, 'flatlands'), null);
});

test('一代支线步骤安全转义并输出可定位目标', () => {
  const Q = loadQuest();
  const html = Q.stepHtml({
    text: '<img onerror=x>',
    location: 'flatlands/atlasdam',
    poi: 3,
    caution: '<script>x</script>',
    alternatives: ['<b>替代</b>']
  }, 'flatlands');
  assert.ok(html.includes('&lt;img'));
  assert.ok(!html.includes('<img'));
  assert.ok(!html.includes('<script>'));
  assert.ok(!html.includes('<b>替代'));
  assert.ok(html.includes('data-quest-target="flatlands/atlasdam"'));
  assert.ok(html.includes('data-quest-poi="3"'));
  assert.equal(Q.stepHtml('<b>旧步骤</b>', 'flatlands'), '<li>&lt;b&gt;旧步骤&lt;/b&gt;</li>');
});

test('一代八地区110条支线均有委托人、结构化步骤和真实来源', () => {
  const Q = loadQuest();
  const OT2 = loadWorld();
  let questCount = 0;
  regionIds.forEach((rid) => {
    (OT2.regions[rid].sidequests || []).forEach((quest) => {
      questCount += 1;
      assert.ok(quest.giver && quest.giver.label && quest.giver.location, `${rid}/${quest.name} 缺少可定位委托人`);
      assert.ok(Array.isArray(quest.prerequisites), `${rid}/${quest.name} 缺少前置数组`);
      assert.ok((quest.steps || []).length > 0 && quest.steps.every((step) => step && typeof step === 'object' && step.text), `${rid}/${quest.name} 缺少结构化步骤`);
      assert.ok((quest.sources || []).length > 0, `${rid}/${quest.name} 缺少来源`);
      quest.sources.forEach((source) => {
        assert.ok(source.label && /^https:\/\//.test(source.url || ''), `${rid}/${quest.name} 来源无效`);
      });
      [quest.giver, ...(quest.steps || [])].filter((ref) => ref && typeof ref === 'object' && ref.location).forEach((ref) => {
        const target = Q.targetOf(ref, rid);
        assert.ok(target, `${rid}/${quest.name} 目标无法解析`);
        const location = (OT2.regions[target.rid].locations || []).find((entry) => entry.id === target.lid);
        assert.ok(location, `${rid}/${quest.name} 未知地点 ${target.rid}/${target.lid}`);
        const detail = OT2.details[target.rid][target.lid];
        assert.ok(detail, `${rid}/${quest.name} 地点缺少细节图`);
        if (target.path !== undefined) assert.ok(detail.paths[target.path], `${rid}/${quest.name} 道路下标无效 ${target.path}`);
        if (target.poi !== undefined) assert.ok(detail.pois[target.poi], `${rid}/${quest.name} 图点下标无效 ${target.poi}`);
      });
    });
  });
  assert.equal(questCount, 110);
});

test('一代153张细节地图均声明核对来源与示意边界', () => {
  const OT2 = loadWorld();
  let detailCount = 0;
  regionIds.forEach((rid) => {
    Object.entries(OT2.details[rid] || {}).forEach(([lid, detail]) => {
      detailCount += 1;
      assert.ok((detail.sources || []).length > 0, `${rid}/${lid} 缺少地图来源`);
      detail.sources.forEach((source) => assert.ok(source.label && /^https:\/\//.test(source.url || ''), `${rid}/${lid} 来源无效`));
      assert.ok(detail.reviewNote && /示意/.test(detail.reviewNote), `${rid}/${lid} 缺少示意边界说明`);
    });
  });
  assert.equal(detailCount, 153);
});
