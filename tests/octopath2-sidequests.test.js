const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const regionIds = ['winterlands', 'wildlands', 'brightlands', 'harborlands', 'leaflands', 'crestlands', 'hinoeuma', 'totohaha', 'sundering_sea'];

function loadScript(box, relativePath) {
  vm.runInContext(fs.readFileSync(path.join(root, relativePath), 'utf8'), box, { filename: relativePath });
}

function loadQuest() {
  const box = {};
  box.window = box;
  vm.createContext(box);
  loadScript(box, '八方旅人2/assets/quest.js');
  return box.OTQuest;
}

function loadWorld() {
  const box = {};
  box.window = box;
  vm.createContext(box);
  loadScript(box, '八方旅人2/data/core.js');
  regionIds.forEach((rid) => {
    loadScript(box, `八方旅人2/data/${rid}.js`);
    loadScript(box, `八方旅人2/data/detail/${rid}.js`);
  });
  return box.OT2;
}

test('支线步骤兼容字符串和对象并提取完整搜索文本', () => {
  const Q = loadQuest();
  assert.equal(Q.stepText('返回委托人'), '返回委托人');
  assert.equal(Q.stepText({ text: '下梯后向东', caution: '桥下不相通' }), '下梯后向东');
  const text = Q.searchText({
    trigger: '夜晚',
    prerequisites: ['完成第2章'],
    steps: [{ text: '寻找天然磁石', alternatives: ['购买'] }]
  });
  assert.match(text, /完成第2章/);
  assert.match(text, /天然磁石/);
  assert.match(text, /购买/);
});

test('支线目标解析保留道路和图点零基下标', () => {
  const Q = loadQuest();
  assert.deepEqual(
    { ...Q.targetOf({ location: 'wildlands/unfinished_tunnel', path: 2 }, 'wildlands') },
    { rid: 'wildlands', lid: 'unfinished_tunnel', path: 2, poi: undefined }
  );
  assert.deepEqual(
    { ...Q.targetOf({ location: 'oresrush' }, 'wildlands') },
    { rid: 'wildlands', lid: 'oresrush', path: undefined, poi: undefined }
  );
  assert.equal(Q.targetOf({}, 'wildlands'), null);
});

test('支线步骤安全转义并输出可定位目标', () => {
  const Q = loadQuest();
  const html = Q.stepHtml({
    text: '<img onerror=x>',
    location: 'wildlands/oresrush_foundry',
    poi: 3,
    caution: '<script>x</script>',
    alternatives: ['<b>替代</b>']
  }, 'wildlands');
  assert.ok(html.includes('&lt;img'));
  assert.ok(!html.includes('<img'));
  assert.ok(!html.includes('<script>'));
  assert.ok(!html.includes('<b>替代'));
  assert.ok(html.includes('data-quest-target="wildlands/oresrush_foundry"'));
  assert.ok(html.includes('data-quest-poi="3"'));
});

test('所有结构化支线引用都指向真实地点、道路和图点', () => {
  const Q = loadQuest();
  const OT2 = loadWorld();
  let checked = 0;
  regionIds.forEach((rid) => {
    (OT2.regions[rid].sidequests || []).forEach((quest) => {
      const structured = (quest.steps || []).some((step) => typeof step === 'object');
      if (!structured) return;
      assert.ok((quest.sources || []).length > 0, `${rid}/${quest.name} 缺少来源`);
      [quest.giver, ...(quest.steps || [])].filter((ref) => ref && typeof ref === 'object' && ref.location).forEach((ref) => {
        const target = Q.targetOf(ref, rid);
        assert.ok(target, `${rid}/${quest.name} 目标无法解析`);
        const location = (OT2.regions[target.rid].locations || []).find((entry) => entry.id === target.lid);
        assert.ok(location, `${rid}/${quest.name} 未知地点 ${target.rid}/${target.lid}`);
        const detail = OT2.details[target.rid][target.lid];
        assert.ok(detail, `${rid}/${quest.name} 地点缺少细节图`);
        if (target.path !== undefined) assert.ok(detail.paths[target.path], `${rid}/${quest.name} 道路下标无效 ${target.path}`);
        if (target.poi !== undefined) assert.ok(detail.pois[target.poi], `${rid}/${quest.name} 图点下标无效 ${target.poi}`);
        checked += 1;
      });
    });
  });
  assert.ok(checked >= 14, `结构化支线至少应检查14处引用，实际 ${checked}`);
});

test('荒野之地样板支线的道路目标都有逐步走法和来源', () => {
  const OT2 = loadWorld();
  const quests = OT2.regions.wildlands.sidequests.filter((quest) => ['被盗的货物', '失踪的少女'].includes(quest.name));
  assert.equal(quests.length, 2);
  quests.forEach((quest) => {
    assert.ok(quest.giver && Number.isInteger(quest.giver.poi), `${quest.name} 缺少委托人图点`);
    quest.steps.filter((step) => Number.isInteger(step.path)).forEach((step) => {
      const route = OT2.details.wildlands[step.location].paths[step.path].route;
      assert.ok(route, `${quest.name} 的 paths[${step.path}] 缺少走法`);
      assert.ok(route.from && route.to && route.steps.length > 0, `${quest.name} 的道路走法不完整`);
      assert.ok(route.sources.every((source) => source.label && /^https:\/\//.test(source.url)), `${quest.name} 的道路来源不完整`);
    });
  });
});

test('荒野之地七条支线都有委托人定位、结构化步骤和来源', () => {
  const OT2 = loadWorld();
  const quests = OT2.regions.wildlands.sidequests;
  assert.equal(quests.length, 7);
  quests.forEach((quest) => {
    assert.ok(quest.giver && Number.isInteger(quest.giver.poi), `${quest.name} 缺少委托人图点`);
    assert.ok(quest.steps.length > 0 && quest.steps.every((step) => typeof step === 'object' && step.text), `${quest.name} 仍有非结构化步骤`);
    assert.ok(quest.sources.length > 0, `${quest.name} 缺少来源`);
  });
});

test('冬之地九条支线都有委托人定位、结构化步骤和来源', () => {
  const OT2 = loadWorld();
  const quests = OT2.regions.winterlands.sidequests;
  assert.equal(quests.length, 9);
  quests.forEach((quest) => {
    assert.ok(quest.giver && Number.isInteger(quest.giver.poi), `${quest.name} 缺少委托人图点`);
    assert.ok(quest.steps.length > 0 && quest.steps.every((step) => typeof step === 'object' && step.text), `${quest.name} 仍有非结构化步骤`);
    assert.ok(quest.sources.length > 0, `${quest.name} 缺少来源`);
  });
});

test('明之地十条支线都有委托人定位、结构化步骤和来源', () => {
  const OT2 = loadWorld();
  const quests = OT2.regions.brightlands.sidequests;
  assert.equal(quests.length, 10);
  quests.forEach((quest) => {
    assert.ok(quest.giver && Number.isInteger(quest.giver.poi), `${quest.name} 缺少委托人图点`);
    assert.ok(quest.steps.length > 0 && quest.steps.every((step) => typeof step === 'object' && step.text), `${quest.name} 仍有非结构化步骤`);
    assert.ok(quest.sources.length > 0, `${quest.name} 缺少来源`);
  });
});

test('港湾之地九条支线都有委托人定位、结构化步骤和来源', () => {
  const OT2 = loadWorld();
  const quests = OT2.regions.harborlands.sidequests;
  assert.equal(quests.length, 9);
  quests.forEach((quest) => {
    assert.ok(quest.giver && Number.isInteger(quest.giver.poi), `${quest.name} 缺少委托人图点`);
    assert.ok(quest.steps.length > 0 && quest.steps.every((step) => typeof step === 'object' && step.text), `${quest.name} 仍有非结构化步骤`);
    assert.ok(quest.sources.length > 0, `${quest.name} 缺少来源`);
  });
});

test('叶之地十条支线都有委托人定位、结构化步骤和来源', () => {
  const OT2 = loadWorld();
  const quests = OT2.regions.leaflands.sidequests;
  assert.equal(quests.length, 10);
  quests.forEach((quest) => {
    assert.ok(quest.giver && Number.isInteger(quest.giver.poi), `${quest.name} 缺少委托人图点`);
    assert.ok(quest.steps.length > 0 && quest.steps.every((step) => typeof step === 'object' && step.text), `${quest.name} 仍有非结构化步骤`);
    assert.ok(quest.sources.length > 0, `${quest.name} 缺少来源`);
  });
});

test('纹之地九条支线都有委托人定位、结构化步骤和来源', () => {
  const OT2 = loadWorld();
  const quests = OT2.regions.crestlands.sidequests;
  assert.equal(quests.length, 9);
  quests.forEach((quest) => {
    assert.ok(quest.giver && Number.isInteger(quest.giver.poi), `${quest.name} 缺少委托人图点`);
    assert.ok(quest.steps.length > 0 && quest.steps.every((step) => typeof step === 'object' && step.text), `${quest.name} 仍有非结构化步骤`);
    assert.ok(quest.sources.length > 0, `${quest.name} 缺少来源`);
  });
});

test('日之野九条支线都有委托人定位、结构化步骤和来源', () => {
  const OT2 = loadWorld();
  const quests = OT2.regions.hinoeuma.sidequests;
  assert.equal(quests.length, 9);
  quests.forEach((quest) => {
    assert.ok(quest.giver && Number.isInteger(quest.giver.poi), `${quest.name} 缺少委托人图点`);
    assert.ok(quest.steps.length > 0 && quest.steps.every((step) => typeof step === 'object' && step.text), `${quest.name} 仍有非结构化步骤`);
    assert.ok(quest.sources.length > 0, `${quest.name} 缺少来源`);
  });
});

test('托托哈哈岛八条支线都有委托人定位、结构化步骤和来源', () => {
  const OT2 = loadWorld();
  const quests = OT2.regions.totohaha.sidequests;
  assert.equal(quests.length, 8);
  quests.forEach((quest) => {
    assert.ok(quest.giver && Number.isInteger(quest.giver.poi), `${quest.name} 缺少委托人图点`);
    assert.ok(quest.steps.length > 0 && quest.steps.every((step) => typeof step === 'object' && step.text), `${quest.name} 仍有非结构化步骤`);
    assert.ok(quest.sources.length > 0, `${quest.name} 缺少来源`);
  });
});

test('分隔之海五条支线都有委托人定位、结构化步骤和来源', () => {
  const OT2 = loadWorld();
  const quests = OT2.regions.sundering_sea.sidequests;
  assert.equal(quests.length, 5);
  quests.forEach((quest) => {
    assert.ok(quest.giver && Number.isInteger(quest.giver.poi), `${quest.name} 缺少委托人图点`);
    assert.ok(quest.steps.length > 0 && quest.steps.every((step) => typeof step === 'object' && step.text), `${quest.name} 仍有非结构化步骤`);
    assert.ok(quest.sources.length > 0, `${quest.name} 缺少来源`);
  });
});
