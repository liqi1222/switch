(function () {
  "use strict";

  const originalNames = new WeakMap();
  const originalFields = new WeakMap();
  const own = (value, key) => Object.hasOwn(value, key);
  const object = (value) => value && typeof value === "object" && !Array.isArray(value);
  const types = {
    region: { label: "地区名称" },
    location: { label: "地点名称" },
    story: { label: "主线任务", fields: { summary: "概要", tips: "要点" }, steps: true },
    quest: { label: "支线任务", fields: { trigger: "触发条件", reward: "奖励" }, steps: true },
    crossed: { label: "交汇篇", fields: { reward: "奖励" } },
    finale: { label: "终章任务", fields: { unlock: "解锁条件", rewards: "奖励" }, steps: true }
  };
  const keyPattern = /^(?:(?:region\/[a-z_0-9]+|location\/[a-z_0-9]+\/[a-z_0-9]+)|(?:story|quest)\/[a-z_0-9]+\/[^/]+|crossed\/[^/]+|finale)$/;

  function catalog(data) {
    const entries = [];
    function add(key, record, property = "name") {
      const name = record[property] || "最终章";
      entries.push({ key, record, property, name, ...types[key.split("/")[0]] });
      originalNames.set(record, name);
    }
    for (const [rid, region] of Object.entries(data.regions)) {
      add(`region/${rid}`, region);
      for (const loc of region.locations || []) add(`location/${rid}/${loc.id}`, loc);
      for (const s of region.story || []) add(`story/${rid}/${encodeURIComponent(s.title)}`, s, "title");
      for (const q of region.sidequests || []) add(`quest/${rid}/${encodeURIComponent(q.name)}`, q);
    }
    for (const c of data.global?.crossedPaths || []) add(`crossed/${encodeURIComponent(c.name)}`, c);
    if (data.global?.finale) add("finale", data.global.finale, "title");
    return entries;
  }

  function clean(book) {
    if (!object(book)) throw new Error("更正数据格式有误");
    const result = {};
    for (const [key, value] of Object.entries(book)) {
      if (key.length > 1200 || !keyPattern.test(key) || !object(value)) throw new Error("更正条目有误");
      const type = types[key.split("/")[0]];
      const edit = {};
      for (const [field, text] of Object.entries(value)) {
        if (field === "steps" && type.steps && object(text)) {
          edit.steps = {};
          for (const [index, step] of Object.entries(text)) {
            if (!/^(0|[1-9]\d{0,3})$/.test(index) || typeof step !== "string" || !step.trim() || step.length > 5000) {
              throw new Error("流程步骤有误");
            }
            edit.steps[index] = step.trim();
          }
        } else if ((field === "name" || own(type.fields || {}, field)) && typeof text === "string" && text.length <= (field === "name" ? 180 : 5000)) {
          if (field === "name" && (!text.trim() || /[\r\n]/.test(text))) throw new Error("名称必须是非空的单行文字");
          edit[field] = text.trim();
        } else {
          throw new Error("更正字段或文字有误");
        }
      }
      result[key] = edit;
    }
    return result;
  }

  function merge(book, changes) {
    const result = { ...book };
    for (const [key, edit] of Object.entries(changes)) {
      const previous = result[key] || {};
      result[key] = { ...previous, ...edit };
      if (edit.steps) result[key].steps = { ...previous.steps, ...edit.steps };
    }
    return result;
  }

  // Only display fields participate. Links, data IDs and source labels keep their original values.
  const prose = new Set(["name", "title", "location", "desc", "intro", "summary", "tips", "highlights", "starter",
    "start", "how", "where", "plan", "story", "steps", "text", "label", "note", "route", "walkthrough",
    "trigger", "prerequisites", "caution", "alternatives", "unlock", "detail", "systems",
    "character", "characters", "item", "reward", "rewards", "effect", "method", "shops",
    "features", "talent", "drop", "steal", "condition", "boss", "from", "to"]);
  const children = new Set(["regions", "global", "details", "access", "locations", "story", "sidequests", "items", "jobs",
    "treasures", "npcs", "shops", "characters", "chapters", "crossedPaths", "parts", "finale", "exBosses",
    "routes", "paths", "pois", "zones", "exits", "steps", "giver", "route", "boss", "encounters", "enemies",
    "crossings", "junctions", "pathDay", "pathNight"]);
  const dictionaries = new Set(["regions", "details", "access", "encounters"]);
  const progressFields = new Set(["name", "item"]);

  function apply(data, entries, book, terminology = {}) {
    const counts = new Map();
    for (const { name } of entries) counts.set(name, (counts.get(name) || 0) + 1);
    const aliases = new Map(Object.entries(terminology));
    for (const { key, name } of entries) {
      const next = book[key]?.name;
      if (next && next !== name && /[\p{Script=Han}]/u.test(name) && counts.get(name) === 1) aliases.set(name, next);
    }
    const originals = [...aliases.keys()].sort((a, b) => b.length - a.length);
    if (originals.length) {
      const pattern = new RegExp(originals.map((value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "g");
      function update(value, field, dictionary = 0) {
        if (typeof value === "string") return prose.has(field) ? value.replace(pattern, (match) => aliases.get(match)) : value;
        if (Array.isArray(value)) return value.map((entry) => update(entry, field, dictionary));
        if (!object(value)) return value;
        for (const [key, child] of Object.entries(value)) {
          if (!dictionary && !prose.has(key) && !children.has(key)) continue;
          const next = update(child, key, dictionary ? dictionary - 1 : dictionaries.has(key) ? (key === "regions" ? 1 : 2) : 0);
          if (typeof child === "string" && child !== next && progressFields.has(key)) {
            const previous = originalFields.get(value) || {};
            originalFields.set(value, { ...previous, [key]: child });
          }
          value[key] = next;
        }
        return value;
      }
      update(data);
    }
    for (const entry of entries) {
      const edit = book[entry.key];
      if (!edit) continue;
      const { record, property } = entry;
      if (edit.name) record[property] = edit.name;
      for (const field of Object.keys(entry.fields || {})) {
        if (own(edit, field)) record[field] = edit[field];
      }
      for (const [index, text] of Object.entries(edit.steps || {})) {
        const step = record.steps?.[index];
        if (typeof step === "string") record.steps[index] = text;
        else if (object(step)) step.text = text;
      }
    }
  }

  const original = (record, fallback) => originalNames.get(record) ?? originalFields.get(record)?.name ?? fallback;
  const originalItem = (record, fallback) => originalFields.get(record)?.item ?? fallback;
  const api = { catalog, clean, merge, apply, original, originalItem };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else window.OTCorrectionModel = api;
})();
