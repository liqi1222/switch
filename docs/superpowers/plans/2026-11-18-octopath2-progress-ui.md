# Octopath II Progress Tracking and UI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 为《八方旅人 2》攻略补齐全部任务与奖励勾选、统一进度管理和来源定位，并整体改善桌面、窄屏及键盘交互。

**Architecture:** 新增纯数据模块 `OTProgress`，统一生成稳定进度键、条目、筛选与统计；`app.js` 继续拥有进度状态、存储和导航，`detail.js` 通过同一接口同步地图图点。视觉改进沿用现有 CSS 与原生 SVG，不引入框架或修改攻略事实。

**Tech Stack:** 原生 JavaScript、HTML、CSS、SVG、Node.js `node:test`、本地 Python 静态服务器、Kimi 内置浏览器。

**Spec:** `docs/superpowers/specs/2026-11-18-octopath2-progress-ui-design.md`

**执行约束：** 用户明确要求按难度分配子 Agent，因此采用子 Agent 驱动执行并逐项审查。遵守工作区现有未提交修改，不自动执行 Git 提交、重置或推送。

---

## 文件职责

- Create `八方旅人2/assets/progress.js`：进度键、条目登记、筛选、统计和通用清单 HTML。
- Create `tests/octopath2-progress.test.js`：真实全量数据上的登记、兼容键、筛选、统计及定位测试。
- Create `tests/octopath2-progress-html.test.js`：统一清单与控件的安全转义、完成状态和空态测试。
- Modify `八方旅人2/assets/app.js`：共享状态更新、各地区和全局勾选、统一进度页、来源导航、筛选与搜索可访问性。
- Modify `八方旅人2/assets/detail.js`：NPC／宝箱同步、通用来源返回、窄屏工作区、信息层关闭与焦点管理。
- Modify `八方旅人2/index.html`：进度入口、搜索语义、状态播报区和新脚本。
- Modify `八方旅人2/assets/style.css`：统一视觉、进度页、触控目标、顶栏与窄屏布局。
- Modify `八方旅人2/assets/atlas.css`：细节地图全屏、目录切换、工具栏和中宽屏布局。
- Modify `八方旅人2/build.js`：仅在新增资源未自动内联时调整；现有正则内联机制应先复用。
- Rebuild `八方旅人2/歧路旅人2-地图攻略.html`。

## 子 Agent 分工

1. 核心子 Agent：Task 1–2，纯数据与状态统计。
2. 交互子 Agent：Task 3–4，地图、任务和统一进度页联动。
3. 界面子 Agent：Task 5–7，CSS、响应式与可访问性。
4. 测试子 Agent：Task 8，独立全量测试和浏览器验收。
5. 主 Agent：逐任务审查接口与差异，解决跨模块冲突，执行最终构建和交付审查。

---

### Task 1: 统一进度键与全量条目登记

**Files:**
- Create: `八方旅人2/assets/progress.js`
- Create: `tests/octopath2-progress.test.js`

- [ ] **Step 1: 写真实数据上的失败测试**

```js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const ids = ['winterlands','wildlands','brightlands','harborlands','leaflands','crestlands','hinoeuma','totohaha','sundering_sea'];
function load(box, file) { vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), box, { filename:file }); }
function fixture() {
  const box = {}; box.window = box; vm.createContext(box);
  load(box, '八方旅人2/data/core.js');
  ids.forEach((id) => { load(box, `八方旅人2/data/${id}.js`); load(box, `八方旅人2/data/detail/${id}.js`); });
  load(box, '八方旅人2/data/global.js');
  load(box, '八方旅人2/assets/progress.js');
  return box;
}

test('所有任务与奖励进入清单且进度键唯一', () => {
  const box = fixture();
  const entries = box.OTProgress.collect(box.OT2.regions, box.OT2.global, box.OT2.details);
  assert.equal(new Set(entries.map((e) => e.key)).size, entries.length);
  ['story','sidequest','crossed','finale','exboss','item','treasure','npc','job'].forEach((kind) => {
    assert.ok(entries.some((e) => e.kind === kind), `缺少 ${kind}`);
  });
  assert.ok(entries.filter((e) => e.kind === 'npc').length > 100);
});

test('既有主线支线重点道具和宝箱键保持兼容', () => {
  const box = fixture();
  const r = box.OT2.regions.wildlands;
  const s = r.story[0], q = r.sidequests[0], item = r.items[0], loc = r.locations.find((l) => l.treasures.length);
  assert.equal(box.OTProgress.storyKey(r.id, s), `${r.id}|story|${s.title}`);
  assert.equal(box.OTProgress.sidequestKey(r.id, q), `${r.id}|sq|${q.name}`);
  assert.equal(box.OTProgress.itemKey(r.id, item), `${r.id}|item|${item.name}@${item.location || ''}`);
  assert.equal(box.OTProgress.treasureKey(r.id, loc.id, 0, loc.treasures[0]), `${r.id}|tr|${loc.id}#0:${loc.treasures[0].item}`);
});

test('地区与全局同名职业共用一键且只登记一次', () => {
  const box = fixture();
  const entries = box.OTProgress.collect(box.OT2.regions, box.OT2.global, box.OT2.details);
  const jobs = entries.filter((e) => e.kind === 'job');
  assert.equal(new Set(jobs.map((e) => `${e.rid}|${e.label}`)).size, jobs.length);
  jobs.forEach((job) => assert.equal(job.key, box.OTProgress.jobKey(job.rid, { name:job.label, region:job.rid })));
});

test('每个来源目标都指向真实地点图点或全局标签', () => {
  const box = fixture();
  const entries = box.OTProgress.collect(box.OT2.regions, box.OT2.global, box.OT2.details);
  entries.forEach((e) => {
    const s = e.source;
    if (s.view === 'location') {
      const loc = box.OT2.regions[s.rid].locations.find((l) => l.id === s.lid);
      assert.ok(loc, e.key);
      if (s.poi !== undefined) assert.ok(box.OT2.details[s.rid][s.lid].pois[s.poi], e.key);
    } else if (s.view === 'region') {
      assert.ok(box.OT2.regions[s.rid], e.key);
      assert.ok(s.anchor && s.tab, e.key);
    } else {
      assert.equal(s.view, 'global', e.key);
      assert.ok(['jobs','crossed','finale'].includes(s.tab), e.key);
      assert.ok(s.anchor, e.key);
    }
  });
});
```

- [ ] **Step 2: 运行测试并确认因模块不存在而失败**

Run: `node --test tests/octopath2-progress.test.js`
Expected: FAIL，错误包含 `assets/progress.js` 或 `ENOENT`；不得先创建空模块让测试变成其他错误。

- [ ] **Step 3: 实现完整登记模块**

```js
(function () {
  "use strict";
  const arr = (v) => Array.isArray(v) ? v : [];
  const key = (rid, kind, id) => `${rid}|${kind}|${id}`;
  const storyKey = (rid, s) => key(rid, 'story', s.title);
  const sidequestKey = (rid, q) => key(rid, 'sq', q.name);
  const itemKey = (rid, item) => key(rid, 'item', `${item.name}@${item.location || ''}`);
  const treasureKey = (rid, lid, i, t) => key(rid, 'tr', `${lid}#${i}:${t.item}`);
  const npcKey = (rid, lid, i, n) => key(rid, 'npc', `${lid}#${i}:${n.name}:${n.item || ''}`);
  const jobKey = (rid, j) => key(j.region || rid || 'global', 'job', j.name);
  const crossedKey = (c) => key('global', 'crossed', c.name);
  const finaleKey = (f) => key('global', 'finale', f.title || '最终章');
  const exBossKey = (b) => key(b.region || 'global', 'exboss', b.name);
  const labels = { story:'主线', sidequest:'支线', crossed:'交汇篇', finale:'最终章', exboss:'EX Boss', item:'重点道具', treasure:'宝箱', npc:'NPC', job:'职业证' };

  function collect(regions, global, details) {
    const entries = [], byKey = new Map();
    function add(entry) {
      if (byKey.has(entry.key)) return byKey.get(entry.key);
      const value = Object.assign({ global:false, kindLabel:labels[entry.kind] }, entry);
      byKey.set(value.key, value); entries.push(value); return value;
    }
    function poiFor(detail, field, index) {
      const poi = arr(detail && detail.pois).findIndex((p) => arr(p[field]).includes(index));
      return poi < 0 ? undefined : poi;
    }
    Object.values(regions || {}).forEach((r) => {
      arr(r.story).forEach((s) => add({ key:storyKey(r.id, s), kind:'story', label:s.title, rid:r.id, source:{ view:'region', rid:r.id, tab:'story', anchor:`story-${s.title}` } }));
      arr(r.sidequests).forEach((q) => add({ key:sidequestKey(r.id, q), kind:'sidequest', label:q.name, rid:r.id, lid:q.location, source:{ view:'region', rid:r.id, tab:'sidequests', anchor:`sq-${q.name}` } }));
      arr(r.items).forEach((item) => add({ key:itemKey(r.id, item), kind:'item', label:item.name, rid:r.id, lid:item.location, source:{ view:'region', rid:r.id, tab:'items', anchor:`item-${item.name}` } }));
      arr(r.jobs).forEach((j) => add({ key:jobKey(r.id, j), kind:'job', label:j.name, rid:j.region || r.id, lid:j.location, source:j.location ? { view:'location', rid:r.id, lid:j.location } : { view:'region', rid:r.id, tab:'overview', anchor:`job-${j.name}` } }));
      arr(r.locations).forEach((l) => {
        const d = details && details[r.id] && details[r.id][l.id];
        arr(l.treasures).forEach((t, i) => add({ key:treasureKey(r.id, l.id, i, t), kind:'treasure', label:t.item, rid:r.id, lid:l.id, source:{ view:'location', rid:r.id, lid:l.id, poi:poiFor(d, 'tr', i) } }));
        arr(l.npcs).forEach((n, i) => add({ key:npcKey(r.id, l.id, i, n), kind:'npc', label:n.item ? `${n.name}：${n.item}` : n.name, rid:r.id, lid:l.id, source:{ view:'location', rid:r.id, lid:l.id, poi:poiFor(d, 'npc', i) } }));
      });
    });
    arr(global && global.jobs).forEach((j) => add({ key:jobKey(j.region, j), kind:'job', label:j.name, rid:j.region || 'global', global:!j.region, source:{ view:'global', tab:'jobs', anchor:`job-${j.name}` } }));
    arr(global && global.crossedPaths).forEach((c) => add({ key:crossedKey(c), kind:'crossed', label:c.name, rid:'global', global:true, source:{ view:'global', tab:'crossed', anchor:`crossed-${c.name}` } }));
    if (global && global.finale) add({ key:finaleKey(global.finale), kind:'finale', label:global.finale.title || '最终章', rid:'global', global:true, source:{ view:'global', tab:'finale', anchor:'finale-main' } });
    arr(global && global.exBosses).forEach((b) => add({ key:exBossKey(b), kind:'exboss', label:b.name, rid:b.region || 'global', global:!b.region, source:{ view:'global', tab:'finale', anchor:`exboss-${b.name}` } }));
    return entries;
  }

  function filter(entries, progress, filters) {
    const f = Object.assign({ status:'all', region:'all', kind:'all' }, filters);
    return entries.filter((e) => {
      const done = !!progress[e.key];
      return (f.status === 'all' || (f.status === 'done' ? done : !done)) &&
        (f.region === 'all' || (f.region === 'global' ? e.global : e.rid === f.region)) &&
        (f.kind === 'all' || e.kind === f.kind);
    });
  }
  function count(entries, progress) {
    const done = entries.filter((e) => !!progress[e.key]).length;
    return { done, total:entries.length, percent:entries.length ? Math.round(done / entries.length * 100) : 0 };
  }
  function group(entries, progress, field) {
    const groups = new Map();
    entries.forEach((e) => {
      const id = field === 'kind' ? e.kind : (e.global ? 'global' : e.rid);
      if (!groups.has(id)) groups.set(id, []);
      groups.get(id).push(e);
    });
    return Array.from(groups, ([id, list]) => ({ id, ...count(list, progress) }));
  }
  window.OTProgress = { labels, storyKey, sidequestKey, itemKey, treasureKey, npcKey, jobKey, crossedKey, finaleKey, exBossKey, collect, filter, count, group };
})();
```

- [ ] **Step 4: 运行测试并确认通过**

Run: `node --test tests/octopath2-progress.test.js`
Expected: 4 PASS，0 FAIL。

- [ ] **Step 5: 运行既有测试检查数据兼容**

Run: `node --test tests/*.test.js`
Expected: 原有 37 项加新增 4 项全部 PASS。

---

### Task 2: 统一状态更新、统计口径与存储反馈

**Files:**
- Modify: `八方旅人2/assets/progress.js`
- Modify: `八方旅人2/assets/app.js:62-80,759-773,1059-1074,1164-1177`
- Test: `tests/octopath2-progress.test.js`

- [ ] **Step 1: 写筛选统计和存储文案失败测试**

```js
test('组合筛选与统计使用同一完成状态', () => {
  const P = fixture().OTProgress;
  const entries = [
    { key:'a', kind:'npc', rid:'wildlands', global:false },
    { key:'b', kind:'npc', rid:'wildlands', global:false },
    { key:'c', kind:'crossed', rid:'global', global:true }
  ];
  const progress = { a:1 };
  assert.deepEqual(Array.from(P.filter(entries, progress, { status:'undone', region:'wildlands', kind:'npc' }), (e) => e.key), ['b']);
  assert.deepEqual({ ...P.count(entries, progress) }, { done:1, total:3, percent:33 });
  assert.equal(P.group(entries, progress, 'kind').find((g) => g.id === 'npc').done, 1);
  assert.equal(P.group(entries, progress, 'region').find((g) => g.id === 'global').total, 1);
  assert.equal(P.progressText(1, 3, true), '完成进度 1/3（33%）· 勾选记录保存在本机浏览器');
  assert.equal(P.progressText(1, 3, false), '完成进度 1/3（33%）· 当前勾选仅在本次会话有效');
});
```

- [ ] **Step 2: 验证新增测试失败**

Run: `node --test tests/octopath2-progress.test.js`
Expected: 新测试 FAIL，提示 `P.progressText is not a function`。

- [ ] **Step 3: 添加纯文案函数并接入主应用**

在 `progress.js` 导出前加入：

```js
function progressText(done, total, persistent) {
  const percent = total ? Math.round(done / total * 100) : 0;
  return `完成进度 ${done}/${total}（${percent}%）· ${persistent ? '勾选记录保存在本机浏览器' : '当前勾选仅在本次会话有效'}`;
}
```

并把导出改为：

```js
window.OTProgress = { labels, storyKey, sidequestKey, itemKey, treasureKey, npcKey, jobKey, crossedKey, finaleKey, exBossKey, collect, filter, count, group, progressText };
```

在 `index.html` 的 `assets/detail.js` 前加入 `<script src="assets/progress.js"></script>`。

`app.js` 在 `const G = ...` 后建立一次登记：

```js
const trackables = window.OTProgress.collect(regions, G, DATA.details);
const trackableByKey = new Map(trackables.map((entry) => [entry.key, entry]));
```

用以下函数替代按类型分散的键与统计：

```js
const pkey = (rid, kind, name) => `${rid}|${kind}|${name}`;
let storagePersistent = true;
function saveProgress() {
  try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress)); storagePersistent = true; }
  catch (e) { storagePersistent = false; }
  return storagePersistent;
}
function regionTrackables(r) {
  return trackables.filter((e) => !e.global && e.rid === r.id).map((e) => e.key);
}
function regionProgress(r) {
  return window.OTProgress.count(regionTrackables(r).map((key) => trackableByKey.get(key)), progress);
}
function announceProgress(key, checked) {
  const entry = trackableByKey.get(key);
  const live = document.getElementById('progressStatus');
  if (live && entry) live.textContent = `${checked ? '已完成' : '已取消'}：${entry.label}`;
}
function setProgress(key, checked) {
  if (checked) progress[key] = 1; else delete progress[key];
  saveProgress();
  document.querySelectorAll('[data-pkey],[data-dp-key]').forEach((box) => {
    if (box.dataset.pkey === key || box.dataset.dpKey === key) box.checked = checked;
    const card = box.closest('.card,.progress-item,tr');
    if (card && (box.dataset.pkey === key || box.dataset.dpKey === key)) card.classList.toggle('done', checked);
  });
  if (window.OTDetail) window.OTDetail.onProgress();
  announceProgress(key, checked);
  if (state.globalTab === 'progress') {
    const scroll = document.getElementById('sidePane').scrollTop;
    renderPanel();
    document.getElementById('sidePane').scrollTop = scroll;
  } else refreshProgressSummaries();
}
function refreshProgressSummaries() {
  const head = document.querySelector('.p-head .progress');
  if (head && state.region) {
    const p = regionProgress(regions[state.region]);
    head.firstElementChild.style.width = `${p.percent}%`;
    head.nextElementSibling.textContent = window.OTProgress.progressText(p.done, p.total, storagePersistent);
  }
  document.querySelectorAll('[data-progress-total]').forEach((el) => {
    el.textContent = window.OTProgress.progressText(window.OTProgress.count(trackables, progress).done, trackables.length, storagePersistent);
  });
}
```

将 `checkbox(key)` 改为可访问名称：

```js
function checkbox(key, label) {
  const entry = trackableByKey.get(key);
  const name = label || (entry && entry.label) || '该条目';
  return `<input type="checkbox" class="check" data-pkey="${esc(key)}" ${progress[key] ? 'checked' : ''} aria-label="${esc(`标记${name}为已完成或已取得`)}">`;
}
```

`progressBar` 使用 `OTProgress.progressText`。面板与细节地图的 `change` 均只调用 `setProgress(key, checked)`；`OTDetail.init` 的 `setProgress` 也直接委托该函数，移除重复的局部进度更新。

在 `index.html` 的 `body` 末尾加入：

```html
<div id="progressStatus" class="sr-only" aria-live="polite" aria-atomic="true"></div>
```

- [ ] **Step 4: 运行测试并确认通过**

Run: `node --test tests/octopath2-progress.test.js`
Expected: 5 PASS。

- [ ] **Step 5: 浏览器记录状态同步的 RED/GREEN**

RED：在细节地图勾选一个宝箱，观察地区头部计数不变。
GREEN：重复同一操作，确认细节图、地点表格、地区头部及地图地区卡片全部同步；禁用站点存储后显示“仅在本次会话有效”。

---

### Task 3: NPC、职业与全局任务的全视图勾选

**Files:**
- Modify: `八方旅人2/assets/app.js:854-855,931-975,1006-1025`
- Modify: `八方旅人2/assets/detail.js:343-378,496-501`
- Test: `tests/octopath2-progress.test.js`

- [ ] **Step 1: 增加 NPC 键和图点关联失败测试**

```js
test('NPC键包含地点与原下标且清单定位到关联图点', () => {
  const box = fixture();
  const r = box.OT2.regions.wildlands;
  const loc = r.locations.find((l) => l.npcs.some((n, i) => box.OT2.details.wildlands[l.id].pois.some((p) => (p.npc || []).includes(i))));
  const index = loc.npcs.findIndex((n, i) => box.OT2.details.wildlands[l.id].pois.some((p) => (p.npc || []).includes(i)));
  const npc = loc.npcs[index];
  const entries = box.OTProgress.collect(box.OT2.regions, box.OT2.global, box.OT2.details);
  const entry = entries.find((e) => e.key === box.OTProgress.npcKey(r.id, loc.id, index, npc));
  assert.ok(entry);
  assert.ok(Number.isInteger(entry.source.poi));
  assert.ok(box.OT2.details.wildlands[loc.id].pois[entry.source.poi].npc.includes(index));
});
```

- [ ] **Step 2: 验证 NPC 测试状态**

Run: `node --test tests/octopath2-progress.test.js`
Expected: 若 Task 1 已正确实现则该测试会立即 PASS，说明它属于已有行为保护，不得伪称 RED；真正 RED 用浏览器确认 NPC 行和 NPC 信息层均没有复选框。

- [ ] **Step 3: 为所有缺失模板接入同键复选框**

地点 NPC 表格使用：

```js
html += `<h3>NPC 道具 / 地图指令</h3><table class="kv trackable-table"><tr><th style="width:32px"></th><th>NPC</th><th>物品 / 效果</th><th>方式</th></tr>` +
  l.npcs.map((n, i) => {
    const key = window.OTProgress.npcKey(r.id, l.id, i, n);
    return `<tr data-progress-key="${esc(key)}"><td>${checkbox(key, `${n.name} ${n.item || ''}`)}</td><td>${esc(n.name)}</td><td><b>${esc(n.item || '')}</b>${n.note ? `<div class="muted">${esc(n.note)}</div>` : ''}</td><td>${esc(n.method || '')}</td></tr>`;
  }).join('') + `</table>`;
```

细节地图把 NPC 信息改为同键复选框，并保留原下标：

```js
const npcs = arr(p.npc).map((i) => ({ n:ctx.loc.npcs[i], i })).filter((x) => x.n);
if (npcs.length) h += `<ul class="dpi-tr">` + npcs.map(({ n, i }) => {
  const key = window.OTProgress.npcKey(ctx.rid, ctx.loc.id, i, n);
  return `<li><label><input type="checkbox" class="check" data-dp-key="${esc(key)}" ${api.getProgress(key) ? 'checked' : ''}> <b>${esc(n.name)}</b>：${esc(n.item || '')}</label>${n.method ? `<span class="muted">（${esc(n.method)}）</span>` : ''}${n.note ? `<div class="muted">${esc(n.note)}</div>` : ''}</li>`;
}).join('') + `</ul>`;
```

把 `refreshChestStates` 泛化为同时处理 NPC 和宝箱；只有全部关联条目完成时才标记图点完成：

```js
function refreshTrackableStates(ctx) {
  ctx.poiEls.forEach(({ p, g }) => {
    const keys = arr(p.tr).map((i) => window.OTProgress.treasureKey(ctx.rid, ctx.loc.id, i, ctx.loc.treasures[i]))
      .concat(arr(p.npc).map((i) => window.OTProgress.npcKey(ctx.rid, ctx.loc.id, i, ctx.loc.npcs[i])));
    g.classList.toggle('done', keys.length > 0 && keys.every((key) => api.getProgress(key)));
  });
}
```

职业卡片、交汇篇、最终章和 EX Boss 分别调用 `jobKey`、`crossedKey`、`finaleKey`、`exBossKey`，给卡片添加 `data-anchor="job-名称"`、`crossed-名称`、`finale-main`、`exboss-名称`。主线卡片补 `data-anchor="story-标题"`。职业的所有视图只使用 `jobKey`，不再生成地区专用别名。

- [ ] **Step 4: 全量测试与浏览器 GREEN**

Run: `node --test tests/*.test.js`
Expected: 全部 PASS。
Browser GREEN：同一 NPC 在地点页、细节地图勾选后另一视图同步；职业在地区与全局页同步；交汇篇、最终章、EX Boss 均能保存完成状态。

---

### Task 4: 统一进度页、筛选、来源定位与返回

**Files:**
- Create: `tests/octopath2-progress-html.test.js`
- Modify: `八方旅人2/assets/progress.js`
- Modify: `八方旅人2/assets/app.js`
- Modify: `八方旅人2/assets/detail.js`
- Modify: `八方旅人2/index.html`

- [ ] **Step 1: 写清单 HTML 失败测试**

```js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
function load() {
  const box = {}; box.window = box; vm.createContext(box);
  vm.runInContext(fs.readFileSync(path.resolve(__dirname, '../八方旅人2/assets/progress.js'), 'utf8'), box);
  return box.OTProgress;
}
test('进度清单安全转义并输出同键勾选与来源按钮', () => {
  const P = load();
  const html = P.listHtml([{ key:'wildlands|npc|x', label:'<img onerror=x>', kind:'npc', kindLabel:'NPC', rid:'wildlands', source:{ view:'location', rid:'wildlands', lid:'oresrush' } }], {}, () => '欧兹拉修');
  assert.ok(html.includes('&lt;img'));
  assert.ok(!html.includes('<img'));
  assert.ok(html.includes('data-pkey="wildlands|npc|x"'));
  assert.ok(html.includes('data-progress-source="wildlands|npc|x"'));
});
test('空清单给出明确空态', () => {
  assert.ok(load().listHtml([], {}, '').includes('没有匹配的任务或奖励'));
});
```

- [ ] **Step 2: 运行并确认失败**

Run: `node --test tests/octopath2-progress-html.test.js`
Expected: FAIL，`P.listHtml is not a function`。

- [ ] **Step 3: 实现清单 HTML**

```js
function esc(value) {
  return String(value == null ? '' : value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function listHtml(entries, progress, regionName) {
  if (!entries.length) return '<p class="empty">没有匹配的任务或奖励，请清除筛选后查看。</p>';
  return `<div class="progress-list">${entries.map((e) => `<article class="progress-item ${progress[e.key] ? 'done' : ''}" data-progress-row="${esc(e.key)}"><label class="progress-check"><input type="checkbox" class="check" data-pkey="${esc(e.key)}" ${progress[e.key] ? 'checked' : ''}><span><b>${esc(e.label)}</b><small>${esc(e.kindLabel)} · ${esc(regionName(e))}</small></span></label><button type="button" class="btn source-link" data-progress-source="${esc(e.key)}">查看来源</button></article>`).join('')}</div>`;
}
```

将 `listHtml` 加入 `window.OTProgress` 导出。主应用新增：

```js
const progressView = { status:'all', region:'all', kind:'all', scroll:0 };
let progressReturn = null;
function progressRegionName(e) {
  if (e.global) return '全局';
  const r = regions[e.rid];
  const l = r && r.locById[e.lid];
  return `${r ? r.name : e.rid}${l ? ` / ${l.name}` : ''}`;
}
function gProgress() {
  const visible = window.OTProgress.filter(trackables, progress, progressView);
  const total = window.OTProgress.count(trackables, progress);
  const regionsSummary = window.OTProgress.group(trackables, progress, 'region').map((g) => `<span class="chip">${esc(g.id === 'global' ? '全局' : regions[g.id].name)} ${g.done}/${g.total}</span>`).join('');
  const kindsSummary = window.OTProgress.group(trackables, progress, 'kind').map((g) => `<span class="chip">${esc(window.OTProgress.labels[g.id])} ${g.done}/${g.total}</span>`).join('');
  return `<section class="progress-dashboard"><div class="progress-total" data-progress-total>${window.OTProgress.progressText(total.done, total.total, storagePersistent)}</div><div class="progress-groups" aria-label="按地区统计">${regionsSummary}</div><div class="progress-groups" aria-label="按类型统计">${kindsSummary}</div><div class="progress-filters"><label>状态<select data-progress-filter="status"><option value="all">全部</option><option value="undone">未完成</option><option value="done">已完成</option></select></label><label>地区<select data-progress-filter="region"><option value="all">全部地区</option>${REGION_ORDER.map((id) => `<option value="${id}">${esc(regions[id].name)}</option>`).join('')}<option value="global">全局</option></select></label><label>类型<select data-progress-filter="kind"><option value="all">全部类型</option>${Object.entries(window.OTProgress.labels).map(([id, label]) => `<option value="${id}">${esc(label)}</option>`).join('')}</select></label><button type="button" class="btn" data-progress-clear>清除筛选</button></div><p class="muted">匹配 ${visible.length}/${trackables.length}</p>${window.OTProgress.listHtml(visible, progress, progressRegionName)}</section>`;
}
function openProgress() { openGlobal('progress'); }
```

把 `progress` 加入 `GLOBAL_TABS` 和 `renderGlobal` 分发；顶部增加 `data-global-tab="progress"` 的“进度”按钮。渲染后同步三个筛选控件的值。筛选 `change` 只更新 `progressView` 并重绘面板；清除按钮恢复 `all`。

来源导航统一使用登记条目：

```js
function focusSourceAnchor(anchor) {
  requestAnimationFrame(() => {
    const el = Array.from(panel.querySelectorAll('[data-anchor]')).find((node) => node.dataset.anchor === anchor);
    if (!el) return;
    el.setAttribute('tabindex', '-1');
    el.scrollIntoView({ behavior:'instant', block:'center' });
    el.focus({ preventScroll:true });
    el.classList.add('source-highlight');
    setTimeout(() => el.classList.remove('source-highlight'), 1800);
  });
}
function openTrackable(key) {
  const e = trackableByKey.get(key);
  if (!e) return false;
  progressReturn = { filters:{ ...progressView }, scroll:document.getElementById('sidePane').scrollTop };
  const s = e.source;
  if (s.view === 'region') { focusRegion(s.rid, s.tab); focusSourceAnchor(s.anchor); return true; }
  if (s.view === 'global') { openGlobal(s.tab); focusSourceAnchor(s.anchor); return true; }
  openLocation(s.rid, s.lid);
  if (s.poi !== undefined && window.OTDetail && window.OTDetail.has(s.rid, s.lid)) {
    window.OTDetail.focusTarget(s.rid, s.lid, { poi:s.poi }, { type:'progress' });
  }
  return true;
}
function returnToProgress() {
  if (!progressReturn) return openProgress();
  Object.assign(progressView, progressReturn.filters);
  openProgress();
  requestAnimationFrame(() => { document.getElementById('sidePane').scrollTop = progressReturn.scroll; });
}
```

在面板点击委托中处理 `data-progress-source` 和 `data-progress-clear`。细节地图把 `questReturn` 泛化为 `sourceReturn`：支线仍恢复任务卡，`type:'progress'` 调用 `api.returnToProgress()`；按钮文字分别显示“返回支线”或“返回进度”。地点页和全局页在来源跳转后显示“返回进度”按钮。

- [ ] **Step 4: 测试并验收完整链路**

Run: `node --test tests/octopath2-progress*.test.js`
Expected: 全部 PASS。
Browser：筛选“荒野之地／NPC／未完成”→勾选→查看来源→图点聚焦且已勾选→返回进度→筛选和滚动位置恢复。

---

### Task 5: 统一视觉、完成状态和响应式顶栏

**Files:**
- Modify: `八方旅人2/assets/style.css`
- Modify: `八方旅人2/index.html`

- [ ] **Step 1: 建立界面失败检查**

RED：390 × 844 打开首页与进度页，记录顶栏多行挤占、复选框触控区域不足、完成卡片文字变淡的问题。检查 `document.documentElement.scrollWidth > innerWidth`，当前不应以隐藏横向溢出来冒充修复。

- [ ] **Step 2: 添加聚焦的样式块**

```css
:focus-visible { outline:3px solid #e7bb61; outline-offset:3px; }
.sr-only { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; border:0; }
.check { width:20px; height:20px; margin:0; accent-color:#7a5a1e; flex:0 0 auto; }
.progress-check { min-height:44px; display:flex; align-items:center; gap:10px; cursor:pointer; color:var(--ink); }
.card.done,.progress-item.done,tr.done { opacity:1; border-left:4px solid #6b7d3a; }
.card.done .ttl,.progress-item.done b { text-decoration:line-through; text-decoration-thickness:1px; }
.progress-dashboard { display:flex; flex-direction:column; gap:12px; }
.progress-total { padding:12px 14px; border:1px solid var(--gold-dark); border-radius:8px; background:#fff6df; font-weight:700; }
.progress-filters { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)) auto; gap:8px; align-items:end; }
.progress-filters label { display:flex; flex-direction:column; gap:4px; font-size:12px; color:var(--ink-soft); }
.progress-filters select { min-height:40px; padding:6px; border:1px solid var(--line); background:#fffaf0; color:var(--ink); }
.progress-list { display:flex; flex-direction:column; gap:6px; }
.progress-item { display:flex; align-items:center; gap:8px; padding:8px 10px; border:1px solid var(--line); border-radius:7px; background:rgba(255,250,238,.65); }
.progress-item .progress-check { flex:1; min-width:0; }
.progress-item small { display:block; margin-top:3px; color:var(--ink-soft); }
.source-link { flex:0 0 auto; color:#50340f; border-color:#8a6a24; background:#fff2cd; }
.source-highlight { outline:3px solid var(--gold) !important; }
.top-actions { overflow-x:auto; flex-wrap:nowrap; scrollbar-width:thin; }
.top-actions .btn { flex:0 0 auto; min-height:38px; }
@media (max-width:600px) {
  .topbar { display:grid; grid-template-columns:1fr; gap:8px; padding:8px 10px; }
  .brand-mark,.brand h1 small,.brand p { display:none; }
  .brand h1 { font-size:18px; }
  .search-wrap { width:100%; max-width:none; min-width:0; }
  .top-actions { width:100%; }
  .progress-filters { grid-template-columns:1fr 1fr; }
  .progress-filters label:nth-child(3) { grid-column:1/-1; }
  .progress-item { align-items:flex-start; flex-wrap:wrap; }
  .progress-item .source-link { margin-left:30px; }
}
@media (prefers-reduced-motion:reduce) {
  *,*::before,*::after { scroll-behavior:auto !important; animation-duration:.01ms !important; animation-iteration-count:1 !important; transition-duration:.01ms !important; }
}
```

- [ ] **Step 3: 浏览器 GREEN**

在 1280 × 900、1024 × 768、390 × 844 检查无横向溢出、进度筛选可用、复选框标签可点、完成文字清晰、焦点明显、窄屏导航单行横向滚动。

---

### Task 6: 细节地图全屏、目录切换与焦点管理

**Files:**
- Modify: `八方旅人2/assets/detail.js:454-501,630-653`
- Modify: `八方旅人2/assets/atlas.css`

- [ ] **Step 1: 记录 RED**

390 × 844 打开任一细节地图，确认地图并非全屏、工具栏拥挤、目录与地图争抢高度、POI 信息层缺少关闭按钮。1024 × 768 检查目录压缩地图。

- [ ] **Step 2: 添加明确控件与状态**

在细节图工具栏加入：

```html
<button class="btn" data-dp="catalog" aria-expanded="false">目录</button>
<button class="btn" data-dp="more" aria-expanded="false">更多</button>
```

信息层头部加入：

```html
<button type="button" class="btn icon dpi-close" data-dp="info-close" aria-label="关闭图点信息">×</button>
```

点击分支使用：

```js
if (a === 'catalog') {
  const shown = pane.classList.toggle('show-catalog');
  b.setAttribute('aria-expanded', String(shown));
}
if (a === 'more') {
  const shown = pane.classList.toggle('show-more');
  b.setAttribute('aria-expanded', String(shown));
}
if (a === 'info-close') hideInfo();
```

打开时保存来源焦点并设置对话框语义：

```js
pane.setAttribute('role', 'dialog');
pane.setAttribute('aria-modal', 'true');
pane.setAttribute('aria-label', `${loc.name}细节地图`);
cur.returnFocus = document.activeElement;
requestAnimationFrame(() => pane.querySelector('[data-dp="close"]').focus());
```

关闭时：

```js
function hide() {
  if (!pane) return;
  pane.hidden = true;
  if (toggleBtn) toggleBtn.classList.toggle('active', false);
  if (cur && cur.returnFocus && cur.returnFocus.isConnected) cur.returnFocus.focus({ preventScroll:true });
}
```

- [ ] **Step 3: 添加响应式工作区样式**

```css
.dpi-close { margin-left:auto; color:#4d3517; }
@media (max-width:1100px) and (min-width:901px) {
  .dp-browser { display:none; position:absolute; right:0; top:0; bottom:0; width:280px; z-index:4; }
  .detail-pane.show-catalog .dp-browser { display:flex; }
}
@media (max-width:600px) {
  .detail-pane,.detail-pane.expanded { position:fixed; inset:0; width:100%; height:100dvh; max-height:none; border-radius:0; z-index:60; padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left); }
  .dp-head { flex-wrap:nowrap; align-items:center; }
  .dp-titles { flex:1; min-width:0; white-space:nowrap; }
  .dp-tools { width:auto; flex-wrap:nowrap; }
  .dp-tools .btn { min-width:44px; min-height:44px; padding:7px; }
  .dp-tools [data-dp="roads"],.dp-tools [data-dp="legend"],.dp-tools [data-dp="expand"] { display:none; }
  .detail-pane.show-more .dp-tools [data-dp="roads"],.detail-pane.show-more .dp-tools [data-dp="legend"],.detail-pane.show-more .dp-tools [data-dp="expand"] { display:inline-block; }
  .dp-body { flex-direction:column; }
  .dp-canvas { flex:1; min-height:0; }
  .dp-browser { display:none; flex:1; min-height:0; border-top:1px solid #536074; }
  .detail-pane.show-catalog .dp-canvas { display:none; }
  .detail-pane.show-catalog .dp-browser { display:flex; }
  .atlas-results { grid-template-columns:1fr; }
  .dp-info { left:8px; right:8px; bottom:28px; max-width:none; max-height:58%; overflow:auto; }
}
```

- [ ] **Step 4: 浏览器 GREEN**

窄屏完成打开细节图→地图／目录切换→定位 NPC→勾选→关闭信息层→收起并归还焦点；确认所有按钮可点且无横向溢出。1024 宽度确认目录默认收起且可展开。

---

### Task 7: 搜索、筛选和键盘交互收尾

**Files:**
- Modify: `八方旅人2/index.html:19-29`
- Modify: `八方旅人2/assets/app.js:1075-1086,1111-1158`
- Modify: `八方旅人2/assets/atlas.js`
- Modify: `八方旅人2/assets/style.css`

- [ ] **Step 1: 记录键盘与输入法 RED**

仅使用键盘进入搜索、选择结果、打开进度页和切换标签；确认可点击卡片是否有键盘等价入口。触发 `compositionstart` 后的 `input`，记录当前是否重绘面板导致中文输入中断。

- [ ] **Step 2: 添加搜索语义与组合输入保护**

```html
<label class="sr-only" for="globalSearch">搜索地点、NPC、怪物、道具或支线</label>
<input id="globalSearch" type="search" placeholder="搜索地点 / NPC / 怪物 / 道具 / 支线…" autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="searchResults">
<div id="searchResults" class="search-results" hidden role="listbox"></div>
```

搜索结果项使用 `role="option"` 和稳定 `id="search-option-${i}"`。`runSearch` 同步 `aria-expanded`，方向键同步 `aria-activedescendant`。搜索和地区筛选统一使用：

```js
let searchComposing = false;
sInput.addEventListener('compositionstart', () => { searchComposing = true; });
sInput.addEventListener('compositionend', () => { searchComposing = false; runSearch(); });
sInput.addEventListener('input', () => { if (!searchComposing) runSearch(); });
```

面板筛选使用独立 `filterComposing` 标志，`compositionend` 后保存筛选值并重绘；普通 `input` 在组合期间直接返回。

可点击卡片统一补 `tabindex="0"`、`role="button"`，键盘委托：

```js
panel.addEventListener('keydown', (event) => {
  if (!['Enter',' '].includes(event.key)) return;
  const card = event.target.closest('[data-open-loc]');
  if (!card) return;
  event.preventDefault();
  const [rid, lid] = card.dataset.openLoc.split('/');
  openLocation(rid, lid);
});
```

标签页渲染时添加 `aria-selected`，全局导航添加 `aria-current="page"`。细节目录空态增加 `data-atlas-reset` 的“清除筛选”按钮，匹配计数继续使用真实 `all.length` 与筛选结果数。

- [ ] **Step 3: 运行测试与键盘 GREEN**

Run: `node --test tests/*.test.js`
Expected: 全部 PASS。
Browser：仅键盘完成搜索、结果选择、标签切换、地点卡片打开和细节图关闭；中文组合输入期间不发生重绘，结束后结果正确。

---

### Task 8: 独立全量验证、离线构建与交付审查

**Files:**
- Modify only when a failing verification exposes a confirmed defect.
- Rebuild: `八方旅人2/歧路旅人2-地图攻略.html`

- [ ] **Step 1: 运行完整自动化与构建**

```bash
node --test tests/*.test.js && node "八方旅人2/build.js" && git -c core.whitespace=cr-at-eol diff --check
```

Expected：所有测试 PASS；176／176 张细节地图、52 条“如何前往”、地区数据均 0 错误、0 警告；单文件构建成功；差异格式检查退出码 0。

- [ ] **Step 2: 启动临时预览并记录 PID**

```bash
python -c "from pathlib import Path; import subprocess,sys; root=Path(r'F:\switch\八方旅人2'); log=open(r'F:\switch\八方旅人2\.preview-test.log','wb'); p=subprocess.Popen([sys.executable,'-m','http.server','7100','--bind','127.0.0.1'],cwd=str(root),stdout=log,stderr=subprocess.STDOUT,creationflags=subprocess.CREATE_NEW_PROCESS_GROUP); Path(r'F:\switch\.preview-test.pid').write_text(str(p.pid)); print(p.pid)"
```

使用受控后台方式保存真实 PID 到 `F:\switch\.preview-test.pid`；不得使用 `nohup`、`disown`、`Start-Process` 或 shell 尾随 `&`。若端口被占用，先确认现有进程归属，不终止无关服务。

- [ ] **Step 3: 桌面端到端验收**

1280 × 900 实点：

1. 进度→荒野之地→NPC→未完成。
2. 勾选→核对总数与地区数。
3. 查看来源→细节图 POI 聚焦→勾选同步。
4. 返回进度→筛选和滚动位置恢复。
5. 分别勾选并定位主线、支线、宝箱、重点道具、职业、交汇篇、最终章、EX Boss。
6. 刷新后确认勾选保留。
7. 键盘完成搜索和细节图关闭。

- [ ] **Step 4: 窄屏端到端验收**

390 × 844 重复上述核心链路；检查 `document.documentElement.scrollWidth <= innerWidth`，细节图全屏、目录切换、44 像素触控目标、POI 信息关闭、焦点归还和导航横向滚动。1024 × 768 检查细节图默认折叠目录。

- [ ] **Step 5: 单文件离线版验收**

打开 `http://127.0.0.1:7100/歧路旅人2-地图攻略.html`，网络捕获应只有 HTML 文档请求，无外部 JS／CSS。重复一次“筛选未完成 NPC→勾选→来源定位→返回进度→刷新保留”。

- [ ] **Step 6: 清理与最终核对**

停止临时服务器，删除 `.preview-test.pid` 和 `.preview-test.log`，确认 7100 不再监听。核对最终 HTML 存在、工作区只含本任务与此前攻略改动，不执行 Git 提交。

最终报告必须给出实际测试数、数据校验结果、桌面／窄屏／单文件实点结果和最终文件路径；任何未完成项必须明确列出，不得宣称完成。

---

## 计划自审记录

- 规格覆盖：Task 1–4 覆盖所有勾选、统一进度、筛选、定位和返回；Task 5–7 覆盖视觉、响应式、触控、键盘、输入法和减少动画；Task 8 覆盖持久化、单文件及全量回归。
- 类型一致：`source.view` 仅使用 `region`、`location`、`global`；筛选状态仅使用 `all`、`undone`、`done`；键生成统一由 `OTProgress` 导出。
- 边界：不新增攻略资料、不引入依赖、不导入导出、不清空全部进度、不自动提交 Git。
