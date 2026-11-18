# 《八方旅人 2》小地图道路与支线攻略细化 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task in the current session. Steps use checkbox (`- [ ]`) syntax for tracking. 本环境不自动执行 Git 提交。

**Goal:** 完善二代 9 个地区、176 张小地图和全部支线，让道路走法、任务步骤、来源与地图定位形成可验证的联动攻略。

**Architecture:** 保留地区数据、SVG 细节图、完成进度和离线构建。新增纯函数模块 `OTQuest` 负责支线步骤与目标解析；`OTAtlas` 负责目录定位；`OTDetail` 负责打开并高亮地图目标；`app.js` 只负责卡片展示和导航事件。内容按地区分批核对，基础设施完成不代表内容目标完成。

**Tech Stack:** 原生 JavaScript / SVG / CSS，Node.js 内置测试和 `build.js`，无新增依赖。

**设计文档：** `docs/superpowers/specs/2026-11-18-octopath2-map-sidequest-detail-design.md`

---

## 文件职责

- `八方旅人2/assets/quest.js`：新建；支线步骤文本、搜索文本和目标引用的纯函数，不访问 DOM。
- `八方旅人2/assets/app.js`：支线卡片、搜索索引、任务导航与返回。
- `八方旅人2/assets/atlas.js`：小区域目录的外部 `focus(entryId)`。
- `八方旅人2/assets/detail.js`：任务目标打开、定位和返回按钮。
- `八方旅人2/build.js`：支线及地图来源、引用的构建校验。
- `八方旅人2/data/*.js`：支线内容。
- `八方旅人2/data/detail/*.js`：道路、图点、来源和复核说明。
- `tests/octopath2-sidequests.test.js`：新建；支线纯函数、数据引用与进度兼容测试。
- `reference-research/ot2-detail-coverage.json`：新建；逐图、逐任务实际覆盖记录。

### Task 1: 建立支线纯函数失败测试

**Files:**
- Create: `tests/octopath2-sidequests.test.js`
- Create later: `八方旅人2/assets/quest.js`

- [ ] **Step 1: 写失败测试**

```js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
function loadQuest() {
  const box = {}; box.window = box; vm.createContext(box);
  vm.runInContext(fs.readFileSync(path.join(root, '八方旅人2/assets/quest.js'), 'utf8'), box);
  return box.OTQuest;
}
test('支线步骤兼容字符串和对象并提取完整搜索文本', () => {
  const Q = loadQuest();
  assert.equal(Q.stepText('返回委托人'), '返回委托人');
  assert.equal(Q.stepText({ text: '下梯后向东', caution: '桥下不相通' }), '下梯后向东');
  const text = Q.searchText({ trigger: '夜晚', prerequisites: ['完成第2章'], steps: [{ text: '寻找天然磁石', alternatives: ['购买'] }] });
  assert.match(text, /完成第2章/); assert.match(text, /天然磁石/); assert.match(text, /购买/);
});
test('支线目标解析保留道路和图点零基下标', () => {
  const Q = loadQuest();
  assert.deepEqual({ ...Q.targetOf({ location: 'wildlands/unfinished_tunnel', path: 2 }, 'wildlands') }, { rid: 'wildlands', lid: 'unfinished_tunnel', path: 2, poi: undefined });
  assert.deepEqual({ ...Q.targetOf({ location: 'oresrush' }, 'wildlands') }, { rid: 'wildlands', lid: 'oresrush', path: undefined, poi: undefined });
  assert.equal(Q.targetOf({}, 'wildlands'), null);
});
```

- [ ] **Step 2: 运行并确认失败**

Run: `node --test tests/octopath2-sidequests.test.js`

Expected: FAIL，错误指出 `八方旅人2/assets/quest.js` 不存在。

### Task 2: 实现支线纯函数并接入页面

**Files:**
- Create: `八方旅人2/assets/quest.js`
- Modify: `八方旅人2/index.html:105-107`
- Test: `tests/octopath2-sidequests.test.js`

- [ ] **Step 1: 写最小实现**

```js
(function () {
  'use strict';
  const arr = v => Array.isArray(v) ? v : [];
  const stepText = step => typeof step === 'string' ? step : String(step && step.text || '');
  function strings(value) {
    if (typeof value === 'string') return [value];
    if (Array.isArray(value)) return value.flatMap(strings);
    if (value && typeof value === 'object') return Object.values(value).flatMap(strings);
    return [];
  }
  function searchText(quest) { return strings(quest).join(' '); }
  function targetOf(ref, currentRid) {
    if (!ref || typeof ref.location !== 'string' || !ref.location) return null;
    const parts = ref.location.split('/');
    if (parts.length > 2 || parts.some(x => !x)) return null;
    return {
      rid: parts.length === 2 ? parts[0] : currentRid,
      lid: parts[parts.length - 1],
      path: Number.isInteger(ref.path) ? ref.path : undefined,
      poi: Number.isInteger(ref.poi) ? ref.poi : undefined
    };
  }
  window.OTQuest = { stepText, searchText, targetOf };
})();
```

- [ ] **Step 2: 在 `assets/app.js` 前加载模块**

```html
<script src="assets/detail.js"></script>
<script src="assets/quest.js"></script>
<script src="assets/app.js"></script>
```

- [ ] **Step 3: 运行测试**

Run: `node --test tests/octopath2-sidequests.test.js`

Expected: 2 项 PASS，0 项 FAIL。

### Task 3: 扩展规范与构建引用校验

**Files:**
- Modify: `八方旅人2/data/SCHEMA.md:63-72`
- Modify: `八方旅人2/data/DETAIL_SCHEMA.md:15-25,98-106`
- Modify: `八方旅人2/build.js:35-55,104-180`
- Test: `tests/octopath2-sidequests.test.js`

- [ ] **Step 1: 增加真实数据引用测试**

```js
function loadWorld() {
  const box = { console }; box.window = box; vm.createContext(box);
  const run = rel => vm.runInContext(fs.readFileSync(path.join(root, '八方旅人2', rel), 'utf8'), box, { filename: rel });
  run('data/core.js');
  for (const id of ['winterlands','wildlands','brightlands','harborlands','leaflands','crestlands','hinoeuma','totohaha','sundering_sea']) run(`data/${id}.js`);
  for (const f of fs.readdirSync(path.join(root, '八方旅人2/data/detail'))) run(`data/detail/${f}`);
  return box.OT2;
}
test('所有结构化支线引用指向实际地点、道路和图点', () => {
  const OT2 = loadWorld();
  for (const r of Object.values(OT2.regions)) for (const q of r.sidequests) {
    const refs = [q.giver, ...q.steps.filter(s => typeof s === 'object')].filter(Boolean);
    for (const ref of refs) {
      const [rid, lid] = ref.location.includes('/') ? ref.location.split('/') : [r.id, ref.location];
      const d = OT2.details[rid]?.[lid];
      assert.ok(OT2.regions[rid]?.locations.some(l => l.id === lid), `${q.name}: ${ref.location}`);
      if (ref.path !== undefined) assert.ok(d?.paths[ref.path], `${q.name}: path ${ref.path}`);
      if (ref.poi !== undefined) assert.ok(d?.pois[ref.poi], `${q.name}: poi ${ref.poi}`);
    }
  }
});
```

- [ ] **Step 2: 在构建脚本中复用同一规则**

在地区循环中增加引用检查；`parseQuestRef` 必须接受同区 `locationId` 和跨区 `regionId/locationId`，拒绝缺失文本、无效下标及非 HTTP/HTTPS 来源：

```js
function questLocation(rid, ref) {
  const parts = String(ref && ref.location || '').split('/');
  return parts.length === 1 ? [rid, parts[0]] : parts.length === 2 ? parts : [];
}
function checkQuestRef(rid, q, ref, where) {
  const [rr, ll] = questLocation(rid, ref);
  if (!locOf(rr, ll)) errors.push(`${where}: 无效地点 ${ref && ref.location}`);
}
```

`locOf` 移到地区和细节校验均可访问的作用域；每个对象步骤另查 `OT2.details[rr][ll].paths[ref.path]` 与 `pois[ref.poi]`。规范中明确所有下标从零开始。

- [ ] **Step 3: 运行数据测试与校验**

Run: `node --test tests/octopath2-sidequests.test.js && node "八方旅人2/build.js" --check`

Expected: 测试 PASS；既有数据无新增错误。尚未结构化的支线保持字符串格式，不产生虚假定位。

### Task 4: 支线卡片展示、搜索与安全测试

**Files:**
- Modify: `八方旅人2/assets/app.js:906-917,1077`
- Modify: `八方旅人2/assets/atlas.css`
- Test: `tests/octopath2-sidequests.test.js`

- [ ] **Step 1: 写展示辅助函数失败测试**

```js
test('支线来源和步骤文本不包含未转义HTML', () => {
  const Q = loadQuest();
  const html = Q.stepHtml({ text: '<img onerror=x>', caution: '<script>x</script>', alternatives: ['<b>替代</b>'] }, 'wildlands');
  assert.ok(html.includes('&lt;img')); assert.ok(!html.includes('<img'));
  assert.ok(!html.includes('<script>')); assert.ok(!html.includes('<b>替代'));
});
```

Run: `node --test tests/octopath2-sidequests.test.js`

Expected: FAIL，`Q.stepHtml is not a function`。

- [ ] **Step 2: 在 `quest.js` 实现安全步骤 HTML**

```js
const esc = v => String(v == null ? '' : v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function stepHtml(step, rid) {
  if (typeof step === 'string') return `<li>${esc(step)}</li>`;
  const target = targetOf(step, rid);
  const attrs = target ? ` data-quest-target="${esc(target.rid)}/${esc(target.lid)}"${target.path === undefined ? '' : ` data-quest-path="${target.path}"`}${target.poi === undefined ? '' : ` data-quest-poi="${target.poi}"`}` : '';
  const main = target ? `<button type="button" class="quest-target"${attrs}>${esc(step.text)}</button>` : esc(step.text);
  return `<li>${main}${step.caution ? `<div class="quest-caution">注意：${esc(step.caution)}</div>` : ''}${arr(step.alternatives).length ? `<div class="quest-alt">替代：${arr(step.alternatives).map(esc).join('；')}</div>` : ''}</li>`;
}
```

将 `stepHtml` 加入 `window.OTQuest` 导出。`sqCard` 使用 `q.steps.map(s => OTQuest.stepHtml(s, r.id)).join('')`，前置和时段使用 `row()`，来源使用 `OTAtlas.sourcesHtml(q.sources)`；搜索索引改用 `OTQuest.searchText(q)`。CSS 只为 `.quest-target`、`.quest-caution`、`.quest-alt` 增加继承现有卡片配色的样式。

- [ ] **Step 3: 验证**

Run: `node --test tests/octopath2-sidequests.test.js tests/atlas.test.js`

Expected: 全部 PASS；字符串支线仍显示原步骤，对象步骤无 `[object Object]`。

### Task 5: 地图目录外部定位与任务返回

**Files:**
- Modify: `八方旅人2/assets/atlas.js:233-270`
- Modify: `八方旅人2/assets/detail.js:454-495,603-639,816-848`
- Modify: `八方旅人2/assets/app.js:1030-1035,1141-1154`
- Test: `tests/atlas.test.js`
- Test: `tests/octopath2-sidequests.test.js`

- [ ] **Step 1: 为目录定位接口写失败契约测试**

```js
test('小区域目录提供外部focus定位接口', () => {
  const source = fs.readFileSync(path.join(root, '八方旅人2/assets/atlas.js'), 'utf8');
  assert.match(source, /function focus\(entryId\)/);
  assert.match(source, /return \{ refresh: update, focus \}/);
});
```

Run: `node --test tests/atlas.test.js`

Expected: 新增断言因 `focus` 尚未实现而 FAIL。此测试只锁定接口；`focus('poi-0')` 的选择、高亮和未知 ID 返回 `false` 必须在 Task 8 的浏览器验收中实际执行。

- [ ] **Step 2: 给 `OTAtlas.mount` 增加 `focus`**

```js
function focus(entryId) {
  const item = all.find(e => e.id === entryId);
  if (!item) return false;
  state.query = ''; state.category = 'all'; state.time = 'all';
  host.querySelector('.atlas-find').value = '';
  host.querySelector('.atlas-zone').value = '';
  const time = host.querySelector('.atlas-time'); if (time) time.value = 'all';
  update(); onSelect(item);
  results.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.atlasEntry === entryId));
  return true;
}
return { refresh: update, focus };
```

- [ ] **Step 3: 给 `OTDetail` 增加统一目标入口**

```js
function focusTarget(rid, lid, target = {}) {
  if (!open(rid, lid)) return false;
  const entryId = Number.isInteger(target.path) ? `path-${target.path}` : Number.isInteger(target.poi) ? `poi-${target.poi}` : '';
  return entryId ? cur.atlas.focus(entryId) : true;
}
```

导出 `focusTarget`。应用点击代理先处理 `[data-quest-target]`：解析地区和地点，调用 `openLocation`，再调用 `focusTarget`；道路／图点下标来自对应 `data-quest-*`。没有细节图或目标失效时留在地点页。进入前保存 `{rid, questName}`，细节面板返回按钮调用 `openQuest(rid, questName)`；`openQuest` 打开该地区支线页并滚动到既有 `data-anchor`。

- [ ] **Step 4: 运行回归**

Run: `node --test tests/atlas.test.js tests/octopath2-sidequests.test.js`

Expected: 全部 PASS，原有道路、出口、交叉和标签测试不回归。

### Task 6: 荒野之地端到端内容样板

**Files:**
- Modify: `八方旅人2/data/wildlands.js:621-717`
- Modify: `八方旅人2/data/detail/wildlands.js`
- Create: `reference-research/ot2-wildlands-sources.json`
- Create: `reference-research/ot2-detail-coverage.json`
- Modify: `tests/octopath2-sidequests.test.js`

- [ ] **Step 1: 保存来源与事实摘要**

逐条核对 7 条既有支线和 19 张地图。来源 JSON 每条记录使用：

```json
{
  "url": "实际抓取成功的页面URL",
  "title": "实际页面标题",
  "checked": "2026-11-18",
  "facts": ["只写页面支持的道路、NPC、奖励或前置事实"]
}
```

不得把示例 URL 或未打开页面写入数据。至少用“被盗的货物”和“失踪的少女”验证同区移动、跨地图 Boss、护送返回和奖励。

- [ ] **Step 2: 更新结构化支线**

保留任务 `name`，把步骤转换为 `OTQuest` 已支持的对象格式；只使用已核实 `path` / `poi`。例如“被盗的货物”的铸造厂步骤指向 `wildlands/oresrush_foundry`，没有准确道路下标时仅保留地点链接。奖励、前置和替代地图指令必须能与来源记录对应。

- [ ] **Step 3: 复核 19 张地图与 175 条道路**

每张地图填写实际 `sources` 和 `reviewNote`；有可靠走法的道路补 `route`，上下层使用 `crossings`，任务目标使用现有或修正后的 POI。保留西克拉克里奇荒道已核对的 11 条路线和 6 个宝箱顺序。

- [ ] **Step 4: 添加样板回归断言**

```js
test('荒野之地样板支线有来源和可执行对象步骤', () => {
  const OT2 = loadWorld();
  for (const name of ['被盗的货物', '失踪的少女']) {
    const q = OT2.regions.wildlands.sidequests.find(q => q.name === name);
    assert.ok(q.sources.length); assert.ok(q.steps.some(s => typeof s === 'object' && s.location));
  }
});
```

Run: `node --test tests/octopath2-sidequests.test.js && node "八方旅人2/build.js" --check --detail-verbose`

Expected: 测试 PASS，构建 0 错误、0 警告；若内容尚未补齐则保持任务未完成，不降低断言。

### Task 7: 其余八个地区分批完善

**Files（每地区对应一组）:**
- Modify: `八方旅人2/data/<region>.js`
- Modify: `八方旅人2/data/detail/<region>.js`
- Create: `reference-research/ot2-<region>-sources.json`
- Modify: `reference-research/ot2-detail-coverage.json`

- [ ] **冬之地 `winterlands`：** 核对 21 图、231 路和 9 条既有支线；保留南科尔德凯普雪道。来源文件逐项保存真实 URL、标题、核对日期和事实摘要；支线步骤写入已核实地点／图点，地图填写来源与复核说明。
- [ ] **明之地 `brightlands`：** 核对 22 图、231 路和 10 条既有支线；覆盖发明家及跨地区情报／道具任务。来源文件逐项保存真实 URL、标题、核对日期和事实摘要；支线步骤写入已核实地点／图点，地图填写来源与复核说明。
- [ ] **港湾之地 `harborlands`：** 核对 17 图、199 路和 9 条既有支线；保留大桥与海道分层。来源文件逐项保存真实 URL、标题、核对日期和事实摘要；支线步骤写入已核实地点／图点，地图填写来源与复核说明。
- [ ] **叶之地 `leaflands`：** 核对 22 图、198 路和 10 条既有支线；记录最终章开放限制。来源文件逐项保存真实 URL、标题、核对日期和事实摘要；支线步骤写入已核实地点／图点，地图填写来源与复核说明。
- [ ] **纹之地 `crestlands`：** 核对 23 图、265 路和 9 条既有支线；保留东弗拉姆教堂山道并核对隐藏 Boss 前置链。来源文件逐项保存真实 URL、标题、核对日期和事实摘要；支线步骤写入已核实地点／图点，地图填写来源与复核说明。
- [ ] **日之野 `hinoeuma`：** 核对 20 图、207 路和 9 条既有支线；核对跨地区宝物、剧情前置与战斗。来源文件逐项保存真实 URL、标题、核对日期和事实摘要；支线步骤写入已核实地点／图点，地图填写来源与复核说明。
- [ ] **托托哈哈岛 `totohaha`：** 核对 18 图、191 路和 8 条既有支线；核对兽人语言、水路及跨地区收集。来源文件逐项保存真实 URL、标题、核对日期和事实摘要；支线步骤写入已核实地点／图点，地图填写来源与复核说明。
- [ ] **分隔之海 `sundering_sea`：** 核对 14 图、137 路和 5 条既有支线；区分独木舟、渡船和自有船只。来源文件逐项保存真实 URL、标题、核对日期和事实摘要；支线步骤写入已核实地点／图点，地图填写来源与复核说明。

每个地区完成后都运行：

Run: `node --test tests/octopath2-sidequests.test.js tests/atlas.test.js && node "八方旅人2/build.js" --check --detail-verbose`

Expected: 全部测试 PASS，构建 0 错误、0 警告。发现新支线时加入对应地区并覆盖引用测试；未核实目标只链接地点，不填写猜测下标。

### Task 8: 全量验证与离线交付

**Files:**
- Modify: `README.md`
- Modify: `docs/小区域地图覆盖与来源说明.md`
- Create: `docs/verification/octopath2-map-sidequest-detail.md`
- Rebuild: `八方旅人2/歧路旅人2-地图攻略.html`
- Create/update: `docs/verification/` 中实际生成的二代审计与预览文件

- [ ] **Step 1: 运行全部自动测试**

Run: `node --test tests/*.test.js "八方旅人1/tests/*.test.js"`

Expected: 全部 PASS，0 FAIL。

- [ ] **Step 2: 校验并重建**

Run: `node "八方旅人2/build.js" --check --detail-verbose`

Expected: 内容、细节地图和进入方式均 0 错误、0 警告。

Run: `node "八方旅人2/build.js"`

Expected: 成功生成 `歧路旅人2-地图攻略.html`，内嵌 `quest.js` 及全部修改后的源文件。

- [ ] **Step 3: 静态地图审计**

Run: `node 八方旅人1/reference/audit_detail_labels.js --write`

Expected: 176 张二代地图全部纳入检查，无标签越界、图标遮挡或道路编号重叠；任务关联与复杂地图逐张查看生成预览。

- [ ] **Step 4: 浏览器验收**

通过临时本地 HTTP 服务打开常规入口和单文件入口，在桌面及约 390px 窄屏验证：新旧支线步骤、搜索、跨地区定位、道路／图点高亮、返回原任务、来源、完成记录和既有出口。记录实际结果，结束后停止服务；未执行项目不得写为通过。

- [ ] **Step 5: 更新覆盖说明**

README 和覆盖文档只写实际统计。最终完成要求为：全部 9 地区已逐批核对、176 图均有复核记录、全部支线有流程与来源、引用与自动测试通过、离线文件同步。尚待核实项必须明确列出，不能用功能上线代替内容完成。
