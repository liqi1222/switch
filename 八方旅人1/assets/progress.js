(function () {
  "use strict";

  const arr = (value) => Array.isArray(value) ? value : (value == null ? [] : [value]);
  const key = (rid, kind, id) => `${rid}|${kind}|${id}`;
  const storyKey = (rid, story) => key(rid, "story", story.title);
  const sidequestKey = (rid, quest) => key(rid, "sq", quest.name);
  const itemKey = (rid, item) => key(rid, "item", `${item.name}@${item.location || ""}`);
  const treasureKey = (rid, lid, index, treasure) => key(rid, "tr", `${lid}#${index}:${treasure.item}`);
  const npcKey = (rid, lid, index, npc) => key(rid, "npc", `${lid}#${index}:${npc.name}:${npc.item || ""}`);
  const jobName = (job) => {
    const name = String(job && job.name || "").replace(/\s*[（(].*$/, "");
    return ({ 占星师: "咏星者" })[name] || name;
  };
  const jobKey = (rid, job) => key("global", "job", jobName(job));
  const finaleKey = (finale) => key("global", "finale", finale.title || "最终章");
  const exBossKey = (boss) => key(boss.region || "global", "exboss", boss.name);
  const labels = { story: "主线", sidequest: "支线", finale: "终章", exboss: "EX Boss", item: "重点道具", treasure: "宝箱", npc: "NPC", job: "职业" };

  function collect(regions, global, details) {
    const entries = [];
    const byKey = new Map();
    const globalJobs = arr(global && global.jobs);

    function add(entry) {
      if (byKey.has(entry.key)) return byKey.get(entry.key);
      const value = Object.assign({ global: false, kindLabel: labels[entry.kind] }, entry);
      byKey.set(value.key, value);
      entries.push(value);
      return value;
    }

    function poiFor(detail, field, index) {
      const poi = arr(detail && detail.pois).findIndex((item) => arr(item[field]).includes(index));
      return poi < 0 ? undefined : poi;
    }

    Object.values(regions || {}).forEach((region) => {
      const rid = region.id;
      arr(region.story).forEach((story) => add({
        key: storyKey(rid, story), kind: "story", label: story.title, rid,
        source: { view: "region", rid, tab: "story", anchor: `story-${story.title}` }
      }));
      arr(region.sidequests).forEach((quest) => add({
        key: sidequestKey(rid, quest), kind: "sidequest", label: quest.name, rid, lid: quest.location,
        source: { view: "region", rid, tab: "sidequests", anchor: `sq-${quest.name}` }
      }));
      arr(region.items).forEach((item) => add({
        key: itemKey(rid, item), kind: "item", label: item.name, rid, lid: item.location,
        source: { view: "region", rid, tab: "items", anchor: `item-${item.name}` }
      }));
      arr(region.jobs).forEach((job) => {
        const globalJob = globalJobs.find((candidate) => jobName(candidate) === jobName(job));
        const jobRid = (globalJob && globalJob.region) || job.region || rid;
        add({
          key: jobKey(jobRid, job), kind: "job", label: jobName(job), rid: jobRid, lid: job.location,
          source: job.location
            ? { view: "location", rid, lid: job.location, anchor: `job-${jobName(job)}` }
            : { view: "region", rid, tab: "overview", anchor: `job-${jobName(job)}` }
        });
      });
      arr(region.locations).forEach((location) => {
        const detail = details && details[rid] && details[rid][location.id];
        arr(location.treasures).forEach((treasure, index) => add({
          key: treasureKey(rid, location.id, index, treasure), kind: "treasure", label: treasure.item, rid, lid: location.id,
          source: { view: "location", rid, lid: location.id, poi: poiFor(detail, "tr", index) }
        }));
        arr(location.npcs).forEach((npc, index) => add({
          key: npcKey(rid, location.id, index, npc), kind: "npc", label: npc.item ? `${npc.name}：${npc.item}` : npc.name, rid, lid: location.id,
          source: { view: "location", rid, lid: location.id, poi: poiFor(detail, "npc", index) }
        }));
      });
    });

    globalJobs.forEach((job) => add({
      key: jobKey(job.region, job), kind: "job", label: jobName(job), rid: job.region || "global", global: !job.region,
      source: { view: "global", tab: "jobs", anchor: `job-${jobName(job)}` }
    }));
    if (global && global.finale) add({
      key: finaleKey(global.finale), kind: "finale", label: global.finale.title || "终章", rid: "global", global: true,
      source: { view: "global", tab: "finale", anchor: "finale-main" }
    });
    arr(global && global.exBosses).forEach((boss) => add({
      key: exBossKey(boss), kind: "exboss", label: boss.name, rid: boss.region || "global", global: !boss.region,
      source: { view: "global", tab: "finale", anchor: `exboss-${boss.name}` }
    }));
    return entries;
  }

  function filter(entries, progress, filters) {
    const selected = Object.assign({ status: "all", region: "all", kind: "all" }, filters);
    return entries.filter((entry) => {
      const done = !!progress[entry.key];
      return (selected.status === "all" || (selected.status === "done" ? done : !done)) &&
        (selected.region === "all" || (selected.region === "global" ? entry.global : entry.rid === selected.region)) &&
        (selected.kind === "all" || entry.kind === selected.kind);
    });
  }

  function count(entries, progress) {
    const done = entries.filter((entry) => !!progress[entry.key]).length;
    return { done, total: entries.length, percent: entries.length ? Math.round(done / entries.length * 100) : 0 };
  }

  function group(entries, progress, field) {
    const groups = new Map();
    entries.forEach((entry) => {
      const id = field === "kind" ? entry.kind : (entry.global ? "global" : entry.rid);
      if (!groups.has(id)) groups.set(id, []);
      groups.get(id).push(entry);
    });
    return Array.from(groups, ([id, list]) => ({ id, ...count(list, progress) }));
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function listHtml(entries, progress, regionName) {
    if (!entries.length) return '<p class="empty">没有匹配的任务或奖励，请清除筛选后查看。</p>';
    return `<div class="progress-list">${entries.map((entry) => `<article class="progress-item ${progress[entry.key] ? "done" : ""}" data-progress-row="${esc(entry.key)}"><label class="progress-check"><input type="checkbox" class="check" data-pkey="${esc(entry.key)}" ${progress[entry.key] ? "checked" : ""}><span><b>${esc(entry.label)}</b><small>${esc(entry.kindLabel)} · ${esc(regionName(entry))}</small></span></label><button type="button" class="btn source-link" data-progress-source="${esc(entry.key)}">查看来源</button></article>`).join("")}</div>`;
  }

  function progressText(done, total, persistent) {
    const percent = total ? Math.round(done / total * 100) : 0;
    return `完成进度 ${done}/${total}（${percent}%）· ${persistent ? "勾选记录保存在本机浏览器" : "当前勾选仅在本次会话有效"}`;
  }

  function migrateProgress(current, legacy, entries) {
    const result = Object.assign({}, current || {});
    const allowed = new Set(entries.map((entry) => entry.key));
    Object.keys(legacy || {}).forEach((key) => {
      if (allowed.has(key) && result[key] === undefined && legacy[key]) result[key] = legacy[key];
    });
    return result;
  }

  window.OTProgress = { labels, storyKey, sidequestKey, itemKey, treasureKey, npcKey, jobKey, finaleKey, exBossKey, collect, filter, count, group, listHtml, progressText, migrateProgress };
})();
