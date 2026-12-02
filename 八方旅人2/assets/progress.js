(function () {
  "use strict";

  const arr = (value) => Array.isArray(value) ? value : (value == null ? [] : [value]);
  const key = (rid, kind, id) => `${rid}|${kind}|${id}`;
  const original = (record, name) => window.OTCorrectionModel?.original(record, name) || name;
  const originalItem = (record) => window.OTCorrectionModel?.originalItem(record, record.item) ?? record.item;
  const storyKey = (rid, story) => key(rid, 'story', original(story, story.title));
  const sidequestKey = (rid, quest) => key(rid, 'sq', original(quest, quest.name));
  const itemKey = (rid, item) => key(rid, 'item', `${original(item, item.name)}@${item.location || ''}`);
  const treasureKey = (rid, lid, index, treasure) => key(rid, 'tr', `${lid}#${index}:${originalItem(treasure)}`);
  const npcKey = (rid, lid, index, npc) => key(rid, 'npc', `${lid}#${index}:${original(npc, npc.name)}:${originalItem(npc) || ''}`);
  const jobName = (job) => String(job && job.name || '').replace(/\s*[（(].*$/, '');
  // 职业在各地区追加证、素材与全局页之间共享状态；地区归属由条目 rid 表示。
  const jobKey = (rid, job) => key('global', 'job', original(job, jobName(job)).replace(/\s*[（(].*$/, ''));
  const crossedKey = (crossed) => key('global', 'crossed', original(crossed, crossed.name));
  const finaleKey = (finale) => key('global', 'finale', original(finale, finale.title || '最终章'));
  const exBossKey = (boss) => key(boss.region || 'global', 'exboss', original(boss, boss.name));
  const labels = { story: '主线', sidequest: '支线', crossed: '交汇篇', finale: '最终章', exboss: 'EX Boss', item: '重点道具', treasure: '宝箱', npc: 'NPC', job: '职业证' };

  function normalizeItemName(value) {
    return String(value == null ? '' : value)
      .replace(/^隐藏物[:：]\s*/, '')
      .replace(/[×xX*]\s*\d+\s*$/, '')
      .replace(/\s+/g, '')
      .trim();
  }

  function itemNames(value) {
    return Array.from(new Set(String(value == null ? '' : value).split(/[、，,；;]/).map(normalizeItemName).filter(Boolean)));
  }

  // 只接受获取文本中明确写出的“支线「…」…奖励”，不把任务解锁的 NPC 等当作直接奖励。
  function rewardQuestName(how) {
    const match = String(how || '').match(/支线「([^」]+)」[^；。]*奖励/);
    return match ? match[1] : '';
  }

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
      const poi = arr(detail && detail.pois).findIndex((p) => arr(p[field]).includes(index));
      return poi < 0 ? undefined : poi;
    }

    Object.values(regions || {}).forEach((region) => {
      const rid = region.id;
      arr(region.story).forEach((story) => add({
        key: storyKey(rid, story), kind: 'story', label: story.title, rid,
        source: { view: 'region', rid, tab: 'story', anchor: `story-${original(story, story.title)}` }
      }));
      arr(region.sidequests).forEach((quest) => add({
        key: sidequestKey(rid, quest), kind: 'sidequest', label: quest.name, originalLabel: original(quest, quest.name), rid, lid: quest.location,
        source: { view: 'region', rid, tab: 'sidequests', anchor: `sq-${original(quest, quest.name)}` }
      }));
      arr(region.items).forEach((item) => add({
        key: itemKey(rid, item), kind: 'item', label: item.name, rid, lid: item.location,
        itemNames: [normalizeItemName(item.name)], rewardQuest: rewardQuestName(item.how),
        source: { view: 'region', rid, tab: 'items', anchor: `item-${original(item, item.name)}` }
      }));
      arr(region.jobs).forEach((job) => {
        const globalJob = globalJobs.find((candidate) => jobName(candidate) === jobName(job));
        const jobRid = (globalJob && globalJob.region) || job.region || rid;
        add({
          key: jobKey(jobRid, job), kind: 'job', label: jobName(job), rid: jobRid, lid: job.location,
          source: job.location
            ? { view: 'location', rid, lid: job.location, anchor: `job-${jobName(job)}` }
            : { view: 'region', rid, tab: 'overview', anchor: `job-${jobName(job)}` }
        });
      });
      arr(region.locations).forEach((location) => {
        const detail = details && details[rid] && details[rid][location.id];
        arr(location.treasures).forEach((treasure, index) => add({
          key: treasureKey(rid, location.id, index, treasure), kind: 'treasure', label: treasure.item, rid, lid: location.id,
          itemNames: itemNames(treasure.item),
          source: { view: 'location', rid, lid: location.id, poi: poiFor(detail, 'tr', index) }
        }));
        arr(location.npcs).forEach((npc, index) => add({
          key: npcKey(rid, location.id, index, npc), kind: 'npc', label: npc.item ? `${npc.name}：${npc.item}` : npc.name, rid, lid: location.id,
          itemNames: itemNames(npc.item),
          source: { view: 'location', rid, lid: location.id, poi: poiFor(detail, 'npc', index) }
        }));
      });
    });

    globalJobs.forEach((job) => add({
      key: jobKey(job.region, job), kind: 'job', label: jobName(job), rid: job.region || 'global', global: !job.region,
      source: { view: 'global', tab: 'jobs', anchor: `job-${jobName(job)}` }
    }));
    arr(global && global.crossedPaths).forEach((crossed) => add({
      key: crossedKey(crossed), kind: 'crossed', label: crossed.name, rid: 'global', global: true,
      source: { view: 'global', tab: 'crossed', anchor: `crossed-${original(crossed, crossed.name)}` }
    }));
    if (global && global.finale) add({
      key: finaleKey(global.finale), kind: 'finale', label: global.finale.title || '最终章', rid: 'global', global: true,
      source: { view: 'global', tab: 'finale', anchor: 'finale-main' }
    });
    arr(global && global.exBosses).forEach((boss) => add({
      key: exBossKey(boss), kind: 'exboss', label: boss.name, rid: boss.region || 'global', global: !boss.region,
      source: { view: 'global', tab: 'finale', anchor: `exboss-${boss.name}` }
    }));
    return entries;
  }

  // 关联图不依赖勾选状态：同一地点的同名取得项双向同步；任务仅在完成时单向带出明确奖励。
  function relations(entries) {
    const groups = {};
    const rewards = {};
    const kinds = {};
    const itemIndex = new Map();
    const questsByName = new Map();
    arr(entries).forEach((entry) => {
      kinds[entry.key] = entry.kind;
      if (entry.kind === 'sidequest') {
        new Set([entry.label, entry.originalLabel].filter(Boolean)).forEach((name) => {
          if (!questsByName.has(name)) questsByName.set(name, []);
          questsByName.get(name).push(entry.key);
        });
      }
      if (!['item', 'treasure', 'npc'].includes(entry.kind) || !entry.rid || !entry.lid) return;
      arr(entry.itemNames).map(normalizeItemName).filter(Boolean).forEach((name) => {
        const id = JSON.stringify([entry.rid, entry.lid, name]);
        if (!itemIndex.has(id)) itemIndex.set(id, []);
        itemIndex.get(id).push(entry.key);
      });
    });
    itemIndex.forEach((keys) => keys.forEach((entryKey) => {
      // 一个 NPC 可能列出多个道具；先合并直接同名边，再求连通分量闭包。
      groups[entryKey] = Array.from(new Set([entryKey].concat(groups[entryKey] || [], keys)));
    }));
    const closed = new Set();
    Object.keys(groups).forEach((start) => {
      if (closed.has(start)) return;
      const component = [];
      const queue = [start];
      closed.add(start);
      for (let i = 0; i < queue.length; i++) {
        const member = queue[i];
        component.push(member);
        groups[member].forEach((linkedKey) => {
          if (closed.has(linkedKey)) return;
          closed.add(linkedKey);
          queue.push(linkedKey);
        });
      }
      component.sort();
      component.forEach((member) => { groups[member] = component.slice(); });
    });
    arr(entries).forEach((entry) => {
      if (entry.kind !== 'item' || !entry.rewardQuest) return;
      const quests = questsByName.get(entry.rewardQuest) || [];
      if (quests.length !== 1) return;
      if (!rewards[quests[0]]) rewards[quests[0]] = [];
      rewards[quests[0]].push(entry.key);
    });
    return { groups, rewards, kinds };
  }

  function applyProgress(progress, graph, key, checked) {
    const targets = new Set([key]);
    function addGroup(entryKey) {
      ((graph && graph.groups[entryKey]) || []).forEach((linkedKey) => targets.add(linkedKey));
    }
    if (graph && graph.kinds[key] === 'sidequest') {
      if (checked) (graph.rewards[key] || []).forEach((rewardKey) => {
        targets.add(rewardKey);
        addGroup(rewardKey);
      });
    } else addGroup(key);
    const changed = [];
    targets.forEach((entryKey) => {
      if (!!progress[entryKey] !== !!checked) changed.push(entryKey);
      if (checked) progress[entryKey] = 1; else delete progress[entryKey];
    });
    return { keys: Array.from(targets), changed };
  }

  function filter(entries, progress, filters) {
    const f = Object.assign({ status: 'all', region: 'all', kind: 'all' }, filters);
    return entries.filter((entry) => {
      const done = !!progress[entry.key];
      return (f.status === 'all' || (f.status === 'done' ? done : !done)) &&
        (f.region === 'all' || (f.region === 'global' ? entry.global : entry.rid === f.region)) &&
        (f.kind === 'all' || entry.kind === f.kind);
    });
  }

  function count(entries, progress) {
    const done = entries.filter((entry) => !!progress[entry.key]).length;
    return { done, total: entries.length, percent: entries.length ? Math.round(done / entries.length * 100) : 0 };
  }

  function group(entries, progress, field) {
    const groups = new Map();
    entries.forEach((entry) => {
      const id = field === 'kind' ? entry.kind : (entry.global ? 'global' : entry.rid);
      if (!groups.has(id)) groups.set(id, []);
      groups.get(id).push(entry);
    });
    return Array.from(groups, ([id, list]) => ({ id, ...count(list, progress) }));
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function listHtml(entries, progress, regionName) {
    if (!entries.length) return '<p class="empty">没有匹配的任务或奖励，请清除筛选后查看。</p>';
    return `<div class="progress-list">${entries.map((entry) => `<article class="progress-item ${progress[entry.key] ? 'done' : ''}" data-progress-row="${esc(entry.key)}"><label class="progress-check"><input type="checkbox" class="check" data-pkey="${esc(entry.key)}" ${progress[entry.key] ? 'checked' : ''}><span><b>${esc(entry.label)}</b><small>${esc(entry.kindLabel)} · ${esc(regionName(entry))}</small></span></label><button type="button" class="btn source-link" data-progress-source="${esc(entry.key)}">查看来源</button></article>`).join('')}</div>`;
  }

  function progressText(done, total, persistent) {
    const percent = total ? Math.round(done / total * 100) : 0;
    return `完成进度 ${done}/${total}（${percent}%）· ${persistent ? '勾选记录保存在本机浏览器' : '当前勾选仅在本次会话有效'}`;
  }

  window.OTProgress = { labels, storyKey, sidequestKey, itemKey, treasureKey, npcKey, jobKey, crossedKey, finaleKey, exBossKey, collect, normalizeItemName, relations, applyProgress, filter, count, group, listHtml, progressText };
})();
