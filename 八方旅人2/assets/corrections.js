(function () {
  "use strict";

  const model = window.OTCorrectionModel;
  const storageKey = "ot2-guide-corrections-v1";
  const modeKey = "ot2-guide-editing";
  const noticeKey = "ot2-guide-edit-notice";
  const endpoint = "/__ot2-corrections";
  const entries = model.catalog(window.OT2);
  const byKey = new Map(entries.map((entry) => [entry.key, entry]));
  const byRecord = new WeakMap(entries.map((entry) => [entry.record, entry]));
  const project = model.clean(window.OT2_NAME_CORRECTIONS || {});
  const local = readLocal();
  const book = model.merge(project, local);
  model.apply(window.OT2, entries, book, window.OT2_ZH_CN_TERMS);

  const toggle = document.getElementById("correctionToggle");
  const dialog = document.getElementById("correctionDialog");
  const form = dialog.querySelector("form");
  const fields = form.querySelector(".correction-fields");
  const save = form.querySelector('[type="submit"]');
  const cancel = form.querySelector("[data-correction-cancel]");
  const error = form.querySelector("[role=alert]");
  const notice = document.getElementById("correctionNotice");
  const download = document.getElementById("correctionDownload");
  let current;
  let editedFields;
  let previousFocus;

  function readLocal() {
    try { return model.clean(JSON.parse(localStorage.getItem(storageKey) || "{}")); }
    catch { return {}; }
  }

  function session(key, value) {
    try {
      if (value === undefined) return sessionStorage.getItem(key);
      sessionStorage.setItem(key, value);
    } catch { /* The editor is still usable when session storage is unavailable. */ }
  }

  function setMode(enabled) {
    document.body.classList.toggle("correction-mode", enabled);
    toggle.setAttribute("aria-pressed", String(enabled));
    download.hidden = !enabled;
    session(modeKey, String(enabled));
  }

  function button(recordOrKey, label = "编辑") {
    const key = typeof recordOrKey === "string" ? recordOrKey : byRecord.get(recordOrKey)?.key;
    if (!byKey.has(key)) return "";
    return ` <button type="button" class="btn correction-edit" data-correction-edit="${key}">${label}</button>`;
  }

  function addField(id, label, text, singleLine) {
    const wrapper = document.createElement("label");
    wrapper.textContent = label;
    const input = document.createElement(singleLine ? "input" : "textarea");
    input.name = id;
    input.value = text;
    input.maxLength = singleLine ? 180 : 5000;
    input.required = singleLine || id.startsWith("step-");
    if (!singleLine) input.rows = 3;
    wrapper.append(input);
    fields.append(wrapper);
    editedFields.push({ id, input, before: text });
    return input;
  }

  function open(entry, opener) {
    current = entry;
    previousFocus = opener;
    editedFields = [];
    fields.replaceChildren();
    error.textContent = "";
    dialog.querySelector("h2").textContent = `编辑${entry.label}`;
    const nameInput = addField("name", "名称", entry.record[entry.property] || entry.name, true);
    for (const [key, label] of Object.entries(entry.fields || {})) {
      const value = entry.record[key];
      if (value == null || typeof value === "string") addField(key, label, value || "", false);
    }
    if (entry.steps) (entry.record.steps || []).forEach((step, index) => {
      const text = typeof step === "string" ? step : step?.text;
      if (typeof text === "string") addField(`step-${index}`, `步骤 ${index + 1}`, text, false);
    });
    dialog.showModal();
    nameInput.select();
  }

  async function saveToProject(change) {
    if (location.protocol === "file:") return false;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(change)
    });
    if (response.status === 404 || response.status === 405 || response.status === 501) return false;
    if (!response.ok) {
      const payload = await response.json().catch(() => null);
      throw new Error(payload?.error || "项目保存失败，请重试。");
    }
    if (!(await response.json()).saved) throw new Error("未收到项目保存确认。");
    return true;
  }

  function saveLocal(change) {
    try { localStorage.setItem(storageKey, JSON.stringify(model.merge(readLocal(), change))); }
    catch { throw new Error("浏览器无法保存更正。请通过本地预览打开攻略。"); }
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const edit = {};
    for (const { id, input, before } of editedFields) {
      const next = input.value.trim();
      if (next === before.trim()) continue;
      if (id.startsWith("step-")) {
        edit.steps ||= {};
        edit.steps[id.slice(5)] = next;
      } else {
        edit[id] = next;
      }
    }
    if (!Object.keys(edit).length) { dialog.close(); return; }
    try {
      const change = model.clean({ [current.key]: edit });
      save.disabled = cancel.disabled = true;
      error.textContent = "";
      const shared = await saveToProject(change);
      if (!shared) saveLocal(change);
      session(noticeKey, shared ? "更正已保存到项目" : "更正已保存在当前浏览器");
      location.reload();
    } catch (failure) {
      error.textContent = failure.message || "保存失败，请重试。";
      save.disabled = cancel.disabled = false;
    }
  });
  cancel.addEventListener("click", () => dialog.close());
  dialog.addEventListener("cancel", (event) => {
    if (save.disabled) event.preventDefault();
  });
  dialog.addEventListener("close", () => previousFocus?.focus());

  toggle.addEventListener("click", () => setMode(toggle.getAttribute("aria-pressed") !== "true"));
  document.addEventListener("click", (event) => {
    const opener = event.target.closest("[data-correction-edit]");
    if (!opener || toggle.getAttribute("aria-pressed") !== "true") return;
    const entry = byKey.get(opener.dataset.correctionEdit);
    if (entry) open(entry, opener);
  }, true);
  download.addEventListener("click", () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(book, null, 2) + "\n"], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "八方旅人2-攻略更正.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  notice.textContent = session(noticeKey) || "";
  session(noticeKey, "");
  setMode(session(modeKey) === "true");
  window.OTCorrections = { button, isOpen: () => dialog.open };
})();
