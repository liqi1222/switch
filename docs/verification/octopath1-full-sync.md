# 《八方旅人 1》全量同步验证记录

验证日期：2026-11-18

## 交付范围

本轮将《八方旅人 2》的统一进度、支线结构化、来源定位、细节地图联动、响应式与键盘交互同步到《八方旅人 1》，并重新生成单文件离线攻略。

- 登记 1515 个唯一进度条目：主线 32、支线 110、终章 1、EX Boss 11、重点道具 269、宝箱 769、NPC 311、职业 12。
- 使用独立存储键 `ot1-guide-progress-v1`；旧共享键仅读取一代已知条目，不写回，也不迁移二代专属条目。
- 110 条支线均补充委托人、前置条件、对象步骤和来源；153 张细节地图均记录来源与复核说明。
- 覆盖桌面、中宽屏、窄屏、旧存储迁移、存储失败和 `file:` 离线打开。

## 自动测试与构建

### 全量自动测试

```bash
node --test tests/*.test.js "八方旅人1/tests/*.test.js"
```

结果：**106 / 106 PASS，0 FAIL**。覆盖进度登记与迁移、支线目标解析、界面契约、目录与道路、两作地图标签审计等。

### 数据校验与单文件构建

```bash
node "八方旅人1/build.js"
```

结果：地区数据 **0 错误、0 警告**；153 / 153 张细节地图、1637 段道路、1912 个 POI、769 / 769 个宝箱关联通过校验；48 条进入方式 **0 错误、0 警告**。已生成 `八方旅人1/歧路旅人1-地图攻略.html`。

### 静态地图标签审计

```bash
node "八方旅人1/reference/audit_detail_labels.js" --write
```

结果：两作 **17 个地区、329 张地图**全部纳入，`Layout issues: 0 []`。审计输出保存在 `docs/verification/regional-map-label-audit.json`。

## 真实浏览器端到端验收

内置预览面板打开失败，错误为 `No unique owner host is available...`；随后使用本机 **Microsoft Edge 真实浏览器引擎**，通过 CDP 执行鼠标、键盘、存储和离线测试，而非仅做源码检查。

```bash
node tests/octopath1-browser-e2e.js
```

结果：**25 / 25 PASS，无 JavaScript 运行异常**。逐项结果保存在 `docs/verification/octopath1-browser-results.json`。

| 环境 | 实际验收 |
| --- | --- |
| 1280 × 900 | 八类条目真实鼠标勾选、8 / 1515 总统计、组合筛选、NPC 来源定位、POI 关闭、返回筛选与焦点恢复、刷新保留 |
| 1024 × 768 | 目录默认收起、展开及选中归还 |
| 390 × 844 | 全屏细节图、目录切换、更多工具、POI 关闭、焦点恢复、中文组合输入、方向键与 Enter；`innerWidth=390`，文档与 body `scrollWidth=375`，对话框宽 375，无页面横向溢出 |
| 存储兼容 | 新键优先、旧共享键只读迁移且排除二代键、旧键不变、存储禁用时会话内可勾选并显示非持久提示 |
| 离线单文件 | `file:` 打开后外部 `script[src]` 与 stylesheet 均为 0；捕获请求仅有三次本地 HTML 文档请求，无 HTTP(S) JS／CSS；筛选、勾选、来源、返回和刷新保留通过 |

截图：

- `docs/verification/screenshots/ot1-desktop-progress.png`
- `docs/verification/screenshots/ot1-medium-detail.png`
- `docs/verification/screenshots/ot1-mobile-detail.png`
- `docs/verification/screenshots/ot1-mobile-progress.png`（停在页面顶部，主要显示地图；进度面板与焦点恢复由自动断言验证）
- `docs/verification/screenshots/ot1-offline.png`

以上截图均已读取目检，未见阻断交互的布局异常。临时 HTTP 服务与 Edge 临时 profile 已清理。

## 资料覆盖与复核边界

覆盖记录位于 `reference-research/ot1-<region>-sources.json`（8 个地区）和 `reference-research/ot1-detail-coverage.json`，逐图记录来源、路径数、POI 数和未确认项。

**本轮资料工作属于来源关联、结构补全与内部一致性复核，不等于逐项游戏内实测。** 道路、建筑与图点仍是相对示意，SVG 坐标未逐点实测；隐藏道具、NPC 和无明确来源支持的细节未逐项独立验证；委托人具体 POI 仍待核实。来源不一致的前置条件保留待核实说明，例如“亚雷克，在那之后”的普里姆萝洁第 4 章附加条件，没有擅自改成确定结论。

自动校验通过说明数据满足引用、结构和布局规则，不代表全部攻略事实已经完成游戏内验证。
