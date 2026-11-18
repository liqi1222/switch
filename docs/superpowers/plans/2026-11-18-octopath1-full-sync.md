# 《八方旅人 1》全要素进度、界面与攻略细化同步 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task in the current session. Steps use checkbox (`- [ ]`) syntax for tracking. 本环境不自动执行 Git 提交，不使用子 Agent。

**Goal:** 将二代本轮功能、界面与攻略细化能力完整同步到一代，完成 8 地区、153 张细节地图、1637 条道路和 110 条现有支线的真实数据复核，重建一代离线单文件。

**Architecture:** 新增纯数据模块 `OTProgress` 与纯支线模块 `OTQuest`；`app.js` 持有状态、存储、导航和渲染，`atlas.js` 负责目录定位，`detail.js` 负责细节地图目标、同键勾选和来源返回。地区数据只记录一代事实，来源与覆盖记录独立保存。

**Tech Stack:** 原生 JavaScript / HTML / CSS / SVG，Node.js `node:test` 与现有 `build.js`，临时本地 HTTP 服务和内置浏览器；无新增依赖。

**设计文档：** `docs/superpowers/specs/2026-11-18-octopath1-full-sync-design.md`

---

## 文件职责

- Create `八方旅人1/assets/progress.js`：进度键、登记、筛选、统计、清单与旧存储迁移纯函数。
- Create `八方旅人1/assets/quest.js`：步骤文本、搜索文本、安全 HTML 与目标引用解析。
- Modify `八方旅人1/assets/app.js`：统一状态、进度页、任务与奖励勾选、来源导航、搜索和键盘交互。
- Modify `八方旅人1/assets/detail.js`：NPC／宝箱同步、通用来源返回、目标定位、窄屏工作区和焦点。
- Modify `八方旅人1/assets/atlas.js`：外部 `focus(entryId)` 与筛选空态。
- Modify `八方旅人1/assets/style.css`, `assets/atlas.css`：进度页、完成状态、响应式和可访问性。
- Modify `八方旅人1/index.html`：进度入口、搜索语义、状态播报和新脚本。
- Modify `八方旅人1/build.js`, `data/SCHEMA.md`, `data/DETAIL_SCHEMA.md`：结构规范与引用校验。
- Create `tests/octopath1-progress.test.js`, `tests/octopath1-sidequests.test.js`, `tests/octopath1-final-ui.test.js`。
- Create `reference-research/ot1-detail-coverage.json` 和逐地区来源文件。
- Rebuild `八方旅人1/歧路旅人1-地图攻略.html`。

### Task 1: 统一进度模块与旧存储迁移

**Files:**
- Create: `tests/octopath1-progress.test.js`
- Create: `八方旅人1/assets/progress.js`

- [x] **Step 1: 写真实一代数据上的失败测试**

加载 `data/core.js`、全局、8 地区和 8 个细节数据文件，再加载 `assets/progress.js`。测试当前数据登记 1515 条、键唯一、8 种类型齐全；验证主线／支线／道具／宝箱旧键兼容、NPC 原下标、12 个职业去重、终章与 11 个 EX Boss 归属、所有来源目标有效。另测组合筛选、分组统计、存储文案、清单转义与空态。

- [x] **Step 2: 运行并确认模块不存在导致失败**

Run: `node --test tests/octopath1-progress.test.js`

Expected: FAIL，包含 `八方旅人1/assets/progress.js` 或 `ENOENT`。

- [x] **Step 3: 实现最小完整模块**

以二代 `OTProgress` 的已验证接口为基础，移除 `crossed` 类型和键。职业键使用 `global|job|规范化职业名`；其他既有键不变。增加纯函数：

```js
function migrateProgress(current, legacy, entries) {
  const result = Object.assign({}, current || {});
  const allowed = new Set(entries.map((entry) => entry.key));
  Object.keys(legacy || {}).forEach((key) => {
    if (allowed.has(key) && result[key] === undefined && legacy[key]) result[key] = legacy[key];
  });
  return result;
}
```

导出 `collect/filter/count/group/listHtml/progressText/migrateProgress` 与全部键函数。清单所有动态文本转义，复选框使用同键 `data-pkey`，来源按钮使用 `data-progress-source`。

- [x] **Step 4: 运行模块测试与既有测试**

Run: `node --test tests/octopath1-progress.test.js "八方旅人1/tests/map-clarity.test.js"`

Expected: 新测试全部 PASS；地图测试仅保留已知的二代审计 `OTProgress` 环境失败，不出现一代新回归。

### Task 2: 支线模块、规范与构建引用校验

**Files:**
- Create: `tests/octopath1-sidequests.test.js`
- Create: `八方旅人1/assets/quest.js`
- Modify: `八方旅人1/data/SCHEMA.md`
- Modify: `八方旅人1/data/DETAIL_SCHEMA.md`
- Modify: `八方旅人1/build.js`

- [x] **Step 1: 写支线纯函数失败测试**

覆盖字符串与对象步骤、前置／替代／注意事项搜索文本、同区与跨区目标解析、道路与图点零基下标、安全步骤 HTML。真实数据测试只在对象步骤出现后检查所有目标，旧字符串保持合法。

- [x] **Step 2: 确认失败并实现 `OTQuest`**

Run: `node --test tests/octopath1-sidequests.test.js`

Expected: 初次 FAIL；实现 `stepText/searchText/targetOf/stepHtml` 后 PASS。一代不加入 `time` 字段。

- [x] **Step 3: 扩展规范与构建校验**

在一代规范中记录 `giver/prerequisites/steps/sources` 结构及下标规则。构建脚本加载地区和细节后校验委托人、对象步骤地点、`path/poi` 和 HTTP/HTTPS 来源；缺文本或无效目标报错，旧字符串步骤不报警。

- [x] **Step 4: 运行校验**

Run: `node --test tests/octopath1-sidequests.test.js && node "八方旅人1/build.js" --check --detail-verbose`

Expected: 支线测试 PASS；记录基线错误与警告，后续不得以新增错误换取功能完成。

### Task 3: 主应用进度、来源定位与全视图勾选

**Files:**
- Modify: `八方旅人1/assets/app.js`
- Modify: `八方旅人1/index.html`
- Test: `tests/octopath1-progress.test.js`
- Test: `tests/octopath1-final-ui.test.js`

- [x] **Step 1: 为存储迁移和统一状态写失败测试**

模拟新旧存储对象，确认只迁移一代已知键、新值优先、旧键不改写；写源码契约测试锁定 `setProgress`、总进度刷新、进度筛选、来源定位和返回恢复。

- [x] **Step 2: 接入新存储和统一更新**

`trackables` 在地区归一化后建立。新键为 `ot1-guide-progress-v1`，旧共享键只读迁移。`setProgress` 统一保存、同键同步、完成样式、统计、细节图刷新和状态播报；存储失败不阻断。

- [x] **Step 3: 为所有卡片和表格接入同键勾选**

主线补稳定锚点；地区／地点／全局职业共用 `jobKey`；NPC 与宝箱行带 `data-progress-key`；终章与 EX Boss 卡片可勾选。统一可访问名称和可见标签后处理。

- [x] **Step 4: 实现统一进度页与来源返回**

增加 `progress` 全局标签、摘要、三类筛选、匹配数、清除、清单与来源导航。来源返回保存筛选、两侧滚动位置和来源键；条目被“未完成”筛掉时清理对应筛选再聚焦。

- [x] **Step 5: 验证**

Run: `node --test tests/octopath1-progress.test.js tests/octopath1-final-ui.test.js`

Expected: 全部 PASS。

### Task 4: 支线卡片、目录和细节地图联动

**Files:**
- Modify: `八方旅人1/assets/app.js`
- Modify: `八方旅人1/assets/atlas.js`
- Modify: `八方旅人1/assets/detail.js`
- Test: `tests/octopath1-sidequests.test.js`
- Test: `tests/atlas.test.js`
- Test: `tests/octopath1-progress.test.js`

- [x] **Step 1: 写联动失败契约测试**

覆盖目录 `focus`、对象步骤无 `[object Object]`、任务目标数据属性、通用来源返回、NPC 图点同键和图点全部完成判定。

- [x] **Step 2: 支线展示与搜索**

支线卡片显示前置、结构化步骤、注意事项、替代解法和来源；点击 `data-quest-target` 打开真实目标，搜索改用 `OTQuest.searchText`。

- [x] **Step 3: 细节地图统一进度与目标定位**

`OTAtlas.mount` 导出 `focus`；`OTDetail` 导出 `focusTarget`。NPC 信息层和宝箱共用主应用 `setProgress/getProgress`，图点关联条目全部完成才标完成。来源返回同时支持支线和进度。

- [x] **Step 4: 运行回归**

Run: `node --test tests/octopath1-sidequests.test.js tests/octopath1-progress.test.js tests/atlas.test.js`

Expected: 新增测试 PASS，既有道路和目录测试不回归。

### Task 5: 界面、响应式、搜索和键盘收尾

**Files:**
- Modify: `八方旅人1/index.html`
- Modify: `八方旅人1/assets/app.js`
- Modify: `八方旅人1/assets/style.css`
- Modify: `八方旅人1/assets/atlas.css`
- Test: `tests/octopath1-final-ui.test.js`

- [x] **Step 1: 建立界面失败检查与源码行为测试**

覆盖匹配数与清除、首页和 SVG 键盘激活、减少动态、组合输入、标签语义、焦点恢复和可见标签。浏览器记录 390 像素窄屏顶栏、细节图、目录和信息层问题。

- [x] **Step 2: 同步聚焦样式和响应式工作区**

补齐进度页、完成状态、44 像素触控、焦点、窄屏单行导航、全屏细节图、地图／目录切换、更多工具、中宽屏目录默认收起和 POI 关闭；不隐藏横向溢出来冒充修复。

- [x] **Step 3: 搜索与筛选可访问性**

添加搜索标签、combobox／listbox／option 语义、组合输入保护、方向键活动项、Enter 选择和 Escape 行为。地区筛选在组合期间不重绘，可点击卡片提供键盘等价操作。

- [x] **Step 4: 验证**

Run: `node --test tests/octopath1-final-ui.test.js tests/octopath1-progress.test.js`

Expected: 全部 PASS；浏览器 GREEN 项如实记录。

### Task 6: 修复两作地图审计测试环境

**Files:**
- Modify: `八方旅人1/reference/render_detail_svg.js` 或实际负责测试加载的局部文件
- Test: `八方旅人1/tests/map-clarity.test.js`

- [x] **Step 1: 确认失败根因**

当前二代 `detail.js` 的 `refreshChestStates` 调用 `OTProgress.npcKey`，测试 VM 未加载 `assets/progress.js`。只在测试渲染上下文补齐真实模块，不修改生产逻辑，不跳过二代地图。

- [x] **Step 2: 运行完整地图审计**

Run: `node --test "八方旅人1/tests/map-clarity.test.js"`

Expected: 两作 17 地区全部生产 SVG，全部既有标签、出口和道路断言 PASS。

### Task 7: 森林与雪原地区内容样板

**Files:**
- Modify: `八方旅人1/data/woodlands.js`, `data/frostlands.js`
- Modify: `八方旅人1/data/detail/woodlands.js`, `data/detail/frostlands.js`
- Create: `reference-research/ot1-woodlands-sources.json`, `ot1-frostlands-sources.json`, `ot1-detail-coverage.json`
- Modify: `tests/octopath1-sidequests.test.js`

- [x] **Step 1: 保存真实来源与事实摘要**

逐条打开一代支线与地图资料，记录 URL、标题、核对日期和页面支持的事实。优先验证跨地区、护送、情报和战斗支线，以及终章前置链。

- [x] **Step 2: 更新两地区结构化支线和地图**

保留既有名称与顺序，补 `giver/prerequisites/steps/sources`。只填写已核实的道路／图点；每图填写来源和 `reviewNote`，修正有依据的道路断接、交叉和任务点。

- [x] **Step 3: 添加样板回归并校验**

断言两地区每条支线均有来源和可执行步骤，对象目标有效。运行支线、地图测试和一代完整构建校验；未达标不得勾选完成。

### Task 8: 平原与海岸地区内容复核

**Files:** 对应 `data/*.js`, `data/detail/*.js`, `reference-research/ot1-<region>-sources.json`, 覆盖记录与测试。

- [x] 核对平原地区全部地点、道路和支线，重点覆盖隐藏职业祠堂、跨地区任务与玛纳加尔姆前置。
- [x] 核对海岸地区全部地点、道路和支线，重点覆盖港口、洞窟、海兽支线与跨地区主线关联。
- [x] 每图和每条支线保存真实来源；运行相关测试及构建校验，0 新增错误。

### Task 9: 山岳与沙漠地区内容复核

**Files:** 对应地区数据、细节数据、来源文件、覆盖记录与测试。

- [x] 核对山岳地区全部地点、道路和支线，覆盖祠堂、多层山道、终章前置与高难任务。
- [x] 核对沙漠地区全部地点、道路和支线，覆盖流沙、遗迹、巨大蛇支线与跨地区目标。
- [x] 保存来源、复核说明与差异；运行相关测试及构建校验，0 新增错误。

### Task 10: 河川与断崖地区内容复核

**Files:** 对应地区数据、细节数据、来源文件、覆盖记录与测试。

- [x] 核对河川地区全部地点、道路和支线，覆盖水路、豪武匠祠堂和跨地区任务。
- [x] 核对断崖地区全部地点、道路和支线，覆盖阶梯、崖道、隐藏通道与任务目标。
- [x] 保存来源、复核说明与差异；运行相关测试及构建校验，0 新增错误。

### Task 11: 全量自动测试、静态地图审计与构建

**Files:**
- Modify only when a failing verification exposes a confirmed defect.
- Rebuild: `八方旅人1/歧路旅人1-地图攻略.html`
- Create: `docs/verification/octopath1-full-sync.md`

- [x] **Step 1: 全量自动测试**

Run: `node --test tests/*.test.js "八方旅人1/tests/*.test.js"`

Expected: 全部 PASS，0 FAIL；记录实际测试数。

- [x] **Step 2: 校验和离线构建**

Run: `node "八方旅人1/build.js" --check --detail-verbose`

Expected: 内容、153 张细节地图与进入方式 0 错误、0 警告；若存在既有警告须如实列出并处理，不改写结果。

Run: `node "八方旅人1/build.js" && git -c core.whitespace=cr-at-eol diff --check`

Expected: 单文件构建成功，差异格式检查退出码 0。

- [x] **Step 3: 静态地图审计**

Run: `node 八方旅人1/reference/audit_detail_labels.js --write`

Expected: 一代 153 图全部纳入检查，无标签越界、图标遮挡或道路编号重叠；任务关联与复杂地图逐张查看预览。

### Task 12: 浏览器与单文件端到端验收

**Files:**
- Update: `docs/verification/octopath1-full-sync.md`
- Update: `README.md` 与实际覆盖说明（仅写真实结果）

- [x] **Step 1: 启动受控临时预览**

在 `八方旅人1` 目录启动绑定 `127.0.0.1` 的临时 HTTP 服务，保存真实 PID 和日志；端口占用时确认归属，不终止无关服务。

- [x] **Step 2: 桌面与中宽屏验收**

1280 × 900 实点：筛选未完成 NPC→勾选→核对统计→查看来源→图点聚焦和同键同步→返回进度→筛选滚动焦点恢复。分别验证主线、支线、重点道具、宝箱、职业、终章和 EX Boss；刷新确认保留，仅键盘完成搜索与细节图关闭。1024 × 768 验证目录默认收起且可展开。

- [x] **Step 3: 窄屏验收**

390 × 844 重复核心链路，检查无横向溢出、细节图全屏、目录切换、44 像素触控、POI 关闭、焦点归还、导航滚动和中文组合输入。

- [x] **Step 4: 旧存储迁移与存储失败**

预置只含一代和二代键的旧共享数据，确认一代仅迁移自身条目且旧键不变；新键优先。禁用站点存储后当前会话可勾选并显示非持久提示，无阻断弹窗。

- [x] **Step 5: 离线单文件验收**

打开生成的 `歧路旅人1-地图攻略.html`，确认网络只有 HTML 文档请求，无外部 JS／CSS；重复“筛选→勾选→来源→返回→刷新保留”。

- [x] **Step 6: 清理与最终审查**

停止临时服务器并删除 PID／日志。核对 8 地区、153 图、全部支线的覆盖记录和来源；任何未执行或未确认项明确列出，不以基础设施完成冒充内容完成。最终报告给出实际测试数、构建结果、浏览器验收和文件路径。

---

## 计划自审记录

- 规格覆盖：Task 1–5 覆盖全部功能与界面，Task 6 修复已知审计环境，Task 7–10 覆盖 8 地区全部资料，Task 11–12 覆盖静态、浏览器、迁移和离线验收。
- 类型一致：一代只使用 `story/sidequest/finale/exboss/item/treasure/npc/job`，不包含 `crossed` 和 `time`。
- 数据安全：保留旧键与数组顺序；旧共享存储只读迁移；来源与目标必须来自一代真实数据。
- 执行边界：不引入依赖、不使用子 Agent、不自动提交 Git、不修改二代攻略事实。
