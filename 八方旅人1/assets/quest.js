(function () {
  "use strict";

  const stepText = (step) => typeof step === "string" ? step : String(step && step.text || "");

  function strings(value) {
    if (typeof value === "string") return [value];
    if (Array.isArray(value)) return value.flatMap(strings);
    if (value && typeof value === "object") return Object.values(value).flatMap(strings);
    return [];
  }

  function searchText(quest) {
    return strings(quest).join(" ");
  }

  function targetOf(ref, currentRid) {
    if (!ref || typeof ref.location !== "string" || !ref.location) return null;
    const parts = ref.location.split("/");
    if (parts.length > 2 || parts.some((part) => !part)) return null;
    return {
      rid: parts.length === 2 ? parts[0] : currentRid,
      lid: parts[parts.length - 1],
      path: Number.isInteger(ref.path) ? ref.path : undefined,
      poi: Number.isInteger(ref.poi) ? ref.poi : undefined
    };
  }

  const esc = (value) => String(value == null ? "" : value)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  function stepHtml(step, rid) {
    if (typeof step === "string") return `<li>${esc(step)}</li>`;
    const target = targetOf(step, rid);
    const attrs = target ? ` data-quest-target="${esc(target.rid)}/${esc(target.lid)}"${target.path === undefined ? "" : ` data-quest-path="${target.path}"`}${target.poi === undefined ? "" : ` data-quest-poi="${target.poi}"`}` : "";
    const main = target ? `<button type="button" class="quest-target"${attrs}>${esc(step.text)}</button>` : esc(step.text);
    const alternatives = Array.isArray(step.alternatives) ? step.alternatives : [];
    return `<li>${main}${step.caution ? `<div class="quest-caution">注意：${esc(step.caution)}</div>` : ""}${alternatives.length ? `<div class="quest-alt">替代：${alternatives.map(esc).join("；")}</div>` : ""}</li>`;
  }

  window.OTQuest = { stepText, searchText, targetOf, stepHtml };
})();
