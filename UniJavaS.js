/* UNI Scripting Docs: navigation, sidebar, modal panels and media controls. */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const HOME = "guide/introduction";
const SUFFIX = " | UNI Scripting Docs";
const routes = new Map();
const aliases = new Map();
let pendingScrollId = null;

function indexRoutes() {
  const add = (key, page, el) => {
    if (!key) return;
    if (routes.has(key)) console.warn("[docs] duplicate route:", key);
    else routes.set(key, { page, el });
  };

  $$(".page[data-route]").forEach(page => {
    add(page.dataset.route.toLowerCase(), page, page);
    $$("[data-route]", page).forEach(el => add(el.dataset.route.toLowerCase(), page, el));
  });

  $$("[data-alias][data-route]").forEach(el => {
    el.dataset.alias.split(/\s+/).filter(Boolean).forEach(alias => {
      aliases.set(alias.toLowerCase(), el.dataset.route.toLowerCase());
    });
  });

  $$("a[href^='#/']").forEach(link => {
    const key = link.getAttribute("href").slice(2).toLowerCase();
    if (!routes.has(key) && !aliases.has(key)) {
      console.warn("[docs] link target not found:", key);
    }
  });
}

function closeAllModals() {
  $$(".floating-panel").forEach(panel => { panel.hidden = true; });
  const backdrop = $("#modalBackdrop");
  if (backdrop) backdrop.hidden = true;
  document.body.classList.remove("modal-open");
}

function openModal(name) {
  const panel = $(`#${name}Panel`);
  if (!panel) return;
  closeAllModals();
  panel.hidden = false;
  if ($("#modalBackdrop")) $("#modalBackdrop").hidden = false;
  document.body.classList.add("modal-open");
  const close = $("[data-modal-close]", panel);
  close?.focus();
}

function closeModal(name) {
  const panel = name ? $(`#${name}Panel`) : null;
  if (panel) panel.hidden = true;
  else closeAllModals();
  if (!$(".floating-panel:not([hidden])")) {
    if ($("#modalBackdrop")) $("#modalBackdrop").hidden = true;
    document.body.classList.remove("modal-open");
  }
}

function route() {
  if (!document.querySelector(".page[data-route]")) return;

  let key;
  try {
    key = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
  } catch {
    key = location.hash.replace(/^#\/?/, "");
  }
  key = key.toLowerCase().replace(/\/+$/, "") || HOME;
  key = aliases.get(key) || key;

  const hit = routes.get(key) || { page: $("#notfound"), el: $("#notfound") };
  $$(".page").forEach(page => { page.hidden = page !== hit.page; });
  if (hit.page) {
    document.title = (hit.page.dataset.title || "Documentation") + SUFFIX;
  }

  $$("#sidebar a").forEach(link => {
    const active = link.getAttribute("href") === "#/" + key;
    if (active) {
      link.setAttribute("aria-current", "page");
      for (let d = link.closest("details"); d; d = d.parentElement?.closest("details")) d.setAttribute("open", "");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  closeAllModals();
  const target = pendingScrollId
    ? hit.page?.querySelector(`#${CSS.escape(pendingScrollId)}`)
    : hit.el;
  pendingScrollId = null;
  if (target && target !== hit.page) {
    requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
  } else {
    window.scrollTo({ top: 0, behavior: "auto" });
  }
  if (window.innerWidth <= 768) setSidebar(false);
}

function setSidebar(open) {
  const sidebar = $("#sidebar");
  const backdrop = $("#backdrop");
  if (!sidebar) return;
  sidebar.classList.toggle("sidebar-closed", !open);
  $("#menuBtn")?.setAttribute("aria-expanded", String(open));
  backdrop?.classList.toggle("active", open && window.innerWidth <= 768);
}
function toggleSidebar() {
  setSidebar($("#sidebar")?.classList.contains("sidebar-closed") ?? true);
}

function setMediaVisibility(selector, button, visible, noun) {
  $$(selector).forEach(media => { media.hidden = !visible; });
  if (button) {
    button.setAttribute("aria-pressed", String(visible));
    const count = $$(selector).length;
    button.textContent = `${visible ? "Hide" : "Show"} ${count} ${noun}`;
  }
}
function toggleMedia(selector, buttonId, noun) {
  const button = $("#" + buttonId);
  const currentlyVisible = button?.getAttribute("aria-pressed") === "true";
  setMediaVisibility(selector, button, !currentlyVisible, noun);
}

document.addEventListener("click", event => {
  const open = event.target.closest("[data-modal-open]");
  if (open) {
    openModal(open.dataset.modalOpen);
    return;
  }

  const toggleModal = event.target.closest("[data-modal-toggle]");
  if (toggleModal) {
    const panel = $(`#${toggleModal.dataset.modalToggle}Panel`);
    if (panel && !panel.hidden) closeModal(toggleModal.dataset.modalToggle);
    else openModal(toggleModal.dataset.modalToggle);
    return;
  }

  const close = event.target.closest("[data-modal-close]");
  if (close) {
    closeModal(close.dataset.modalClose);
    return;
  }

  if (event.target.id === "modalBackdrop") {
    closeAllModals();
    return;
  }

  const toggle = event.target.closest("[data-toggle-target]");
  if (toggle) {
    const target = $("#" + CSS.escape(toggle.dataset.toggleTarget));
    if (target) target.hidden = !target.hidden;
    return;
  }

  const navigate = event.target.closest("[data-navigate]");
  if (navigate && document.querySelector(".page[data-route]")) {
    event.preventDefault();
    pendingScrollId = navigate.dataset.scrollId || null;
    const next = navigate.dataset.navigate;
    if (location.hash === next) route();
    else location.hash = next;
    return;
  }

  if (event.target.closest("#menuBtn")) {
    toggleSidebar();
    return;
  }

  if (event.target.closest("#backdrop")) {
    setSidebar(false);
    return;
  }

  if (event.target.closest("#scriptImagesToggle")) {
    toggleMedia(".script-media", "scriptImagesToggle", "Images");
    return;
  }

  if (event.target.closest("#demoVideosToggle")) {
    toggleMedia(".demoVideo", "demoVideosToggle", "Videos");
    return;
  }

  const copy = event.target.closest(".copy-link");
  if (copy && navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(location.href).catch(err => console.warn("[docs] copy failed:", err));
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeAllModals();
});

window.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector(".page[data-route]")) {
    indexRoutes();
    setMediaVisibility(".script-media", $("#scriptImagesToggle"), false, "Images");
    setMediaVisibility(".demoVideo", $("#demoVideosToggle"), false, "Videos");
    if (window.innerWidth <= 768) setSidebar(false);
    route();
  }
});
window.addEventListener("hashchange", route);

const THEMES = {
  eclipse: {
    name: "Eclipse", mode: "dark",
    bg: "#0A0A1A", panel: "#2E1A6A", panel2: "#3A1A5A",
    text: "#FFF3C2", muted: "#D9CFA8", accent: "#FFB347",
    "on-accent": "#0A0A1A", line: "rgba(255,243,194,.2)",
    bar1: "#2E1A6A", bar2: "#FF3D5A", bar3: "#FFB347", bar4: "#FFF3C2"
  },
  tetsusabi: {
    name: "Tetsusabi", mode: "dark",
    bg: "#1F262B", panel: "#323B42", panel2: "#3B464E",
    text: "#FFFFFF", muted: "#C9D1D6", accent: "#E4C5AA",
    "on-accent": "#1F262B", line: "rgba(255,255,255,.2)",
    bar1: "#323B42", bar2: "#8C6D53", bar3: "#E4C5AA", bar4: "#FFFFFF"
  },
  ambassador: {
    name: "Ambassador Blue", mode: "dark",
    bg: "#121F38", panel: "#0C325A", panel2: "#1E4B7E",
    text: "#FFFFFF", muted: "#C5D0E2", accent: "#DABB8D",
    "on-accent": "#121F38", line: "rgba(255,255,255,.22)",
    bar1: "#0C325A", bar2: "#2563EB", bar3: "#DABB8D", bar4: "#FFFFFF"
  },
  steel: {
    name: "Steel Sky", mode: "light",
    bg: "#E2E8F0", panel: "#CBD5E1", panel2: "#F1F5F9",
    text: "#0F172A", muted: "#475569", accent: "#475569",
    "on-accent": "#FFFFFF", line: "rgba(15,23,42,.22)",
    bar1: "#F1F5F9", bar2: "#94A3B8", bar3: "#475569", bar4: "#0F172A"
  },
  dawn: {
    name: "News Dawn", mode: "light",
    bg: "#E8E9EE", panel: "#D7DFEA", panel2: "#F4F6F9",
    text: "#102A56", muted: "#254E80", accent: "#102A56",
    "on-accent": "#F4F6F9", line: "rgba(16,42,86,.20)",
    bar1: "#3B6CA8", bar2: "#7FA6D6", bar3: "#F2C572", bar4: "#F28C3A"
  },
  coffee: {
    name: "Coffee Roast", mode: "light",
    bg: "#E8D2B8", panel: "#E0C4A0", panel2: "#B6885D",
    text: "#452815", muted: "#73411F", accent: "#452815",
    "on-accent": "#E8D2B8", line: "rgba(69,40,21,.22)",
    bar1: "#E8D2B8", bar2: "#E0C4A0", bar3: "#B6885D", bar4: "#452815"
  }
};
const TEXTS = { default: null, white: "#FFFFFF", warm: "#F5F1EA", cream: "#FFF3C2" };
const DEFAULTS = { v: 1, theme: "eclipse", text: "default", size: 1, sb: 272, media: "show" };
const KEY = "unidocs.settings";
let S;
try { S = Object.assign({}, DEFAULTS, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { S = Object.assign({}, DEFAULTS); }
if (!THEMES[S.theme]) S.theme = DEFAULTS.theme;

function colors() {
  const t = THEMES[S.theme], c = Object.assign({}, t);
  if (t.mode === "dark" && TEXTS[S.text]) c.text = TEXTS[S.text];
  return c;
}
function apply() {
  const root = document.documentElement, c = colors();
  for (const k of [
    "bg", "panel", "panel2", "text", "muted", "accent", "on-accent", "line",
    "bar1", "bar2", "bar3", "bar4"
  ]) {
    if (c[k] !== undefined) root.style.setProperty("--" + k, c[k]);
  }
  root.style.setProperty("--fs", S.size);
  root.style.setProperty("--sb", S.sb + "px");
  root.dataset.theme = S.theme;
  root.dataset.mode = THEMES[S.theme].mode;
  root.dataset.media = S.media;
  root.style.colorScheme = THEMES[S.theme].mode;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
apply();

/* ---- kontras (rumus WCAG) ---- */
const lum = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(c => c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
function readout() {
  const ratiosEl = document.getElementById("ratios");
  if (!ratiosEl) return;
  const c = colors();
  const rows = [["Text on page", c.text, c.bg], ["Text on panel", c.text, c.panel], ["Muted text on page", c.muted, c.bg], ["Accent on page", c.accent, c.bg], ["Button text", c["on-accent"], c.accent]];
  ratiosEl.innerHTML = rows.map(([n, f, b]) => { const r = ratio(f, b); return `<tr><td>${n}</td><td>${r.toFixed(1)}</td><td class="${r >= 4.5 ? "ok" : "bad"}">${r >= 4.5 ? "OK" : "Below 4.5"}</td></tr>`; }).join("");
}
function sync() {
  const themeInput = document.querySelector(`input[name=theme][value=${S.theme}]`);
  const sizeInput = document.querySelector(`input[name=size][value="${S.size}"]`);
  const sbInput = document.querySelector(`input[name=sb][value="${S.sb}"]`);
  const textInput = document.getElementById("textcolor");
  const mediaInput = document.getElementById("media");
  if (themeInput) themeInput.checked = true;
  if (sizeInput) sizeInput.checked = true;
  if (sbInput) sbInput.checked = true;
  if (textInput) {
    textInput.value = S.text;
    textInput.disabled = THEMES[S.theme].mode === "light";
  }
  if (mediaInput) mediaInput.checked = S.media === "show";
  readout();
}
function change(k, v) { S[k] = v; apply(); save(); sync(); }

window.addEventListener("DOMContentLoaded", () => {
  const themesBox = document.getElementById("themes");
  if (themesBox) {
    themesBox.innerHTML = Object.entries(THEMES).map(([id, t]) => `<label><input type="radio" name="theme" value="${id}"> ${t.name}</label>`).join("");
  }
  const dlg = document.getElementById("settings");
  const openBtn = document.getElementById("open");
  if (openBtn && dlg) openBtn.onclick = () => { sync(); dlg.showModal(); };
  if (dlg) {
    dlg.addEventListener("change", e => {
      const n = e.target.name || e.target.id, v = e.target.value;
      if (n === "theme") change("theme", v);
      else if (n === "size") change("size", parseFloat(v));
      else if (n === "sb") change("sb", parseInt(v, 10));
      else if (n === "textcolor") change("text", v);
      else if (n === "media") change("media", e.target.checked ? "show" : "hide");
    });
  }
  const resetBtn = document.getElementById("reset");
  if (resetBtn) resetBtn.onclick = () => { S = Object.assign({}, DEFAULTS); apply(); save(); sync(); };
  sync();
});

document.addEventListener("DOMContentLoaded", () => {
  if (location.protocol === "file:") return;
  document.querySelectorAll("img.SidebarIcon_Class, img.HeaderIcon_Class").forEach(img => {
    const s = document.createElement("span");
    s.className = img.className + " icon-mask";
    s.setAttribute("aria-hidden", "true");
    s.style.setProperty("--icon", 'url("' + img.getAttribute("src") + '")');
    img.replaceWith(s);
  });
});

/* search.js */
(() => {
  const FIELDS = ["section", "route", "tag", "status", "text"];
  const STATUS = { "s-official": "official", "s-tested": "tested", "s-reported": "reported", "s-unverified": "unverified", "s-partial": "partial" };
  const MAX = 30, DELAY = 120;
  let entries = null, active = -1, timer, dlg, input, list, info;

  function isDisabled() {
    return document.body.classList.contains("changelog-page")
      || document.body.dataset.noSearch === "true"
      || !document.querySelector(".page[data-route]");
  }

  function parse(q) {
    const words = [], filters = [], re = /(-?)(?:([a-z]+):)?(?:"([^"]*)"|(\S+))/gi;
    let m;
    while ((m = re.exec(q))) {
      const neg = m[1] === "-", field = (m[2] || "").toLowerCase(), val = (m[3] ?? m[4] ?? "").toLowerCase();
      if (!val) continue;
      if (FIELDS.includes(field)) filters.push({ field, val, neg });
      else words.push({ val: field ? field + ":" + val : val, neg });
    }
    return { words, filters };
  }

  const clean = el => { const c = el.cloneNode(true); c.querySelectorAll(".chip, docs-tag").forEach(n => n.remove()); return c.textContent.replace(/\s+/g, " ").trim(); };
  function build() {
    entries = [];
    document.querySelectorAll(".page[data-route]").forEach(page => {
      const pageTitle = page.dataset.title || clean(page.querySelector("h1") || page);
      const tags = [...page.querySelectorAll("docs-tag")].map(t => (t.getAttribute("tagtype") || "").toLowerCase());
      const nodes = [page, ...page.querySelectorAll("[data-route]")];
      nodes.forEach((el, i) => {
        const r = document.createRange();
        if (i === 0) r.setStart(page, 0); else r.setStartBefore(el);
        if (nodes[i + 1]) r.setEndBefore(nodes[i + 1]); else r.setEnd(page, page.childNodes.length);
        const text = r.toString().replace(/\s+/g, " ").trim();
        const status = new Set();
        r.cloneContents().querySelectorAll(".chip").forEach(c => { for (const k in STATUS) if (c.classList.contains(k)) status.add(STATUS[k]); });
        const h = el.matches("h1,h2,h3,h4,h5,h6") ? el : el.querySelector("h1,h2,h3,h4,h5,h6");
        const title = i === 0 ? pageTitle : clean(h || el).slice(0, 90);
        entries.push({ route: el.dataset.route, title, parent: pageTitle, text, tl: title.toLowerCase(),
          rl: el.dataset.route.toLowerCase(), tx: text.toLowerCase(), tags, status });
      });
    });
  }

  function run(q) {
    const { words, filters } = parse(q);
    if (!words.length && !filters.length) return { hits: [], words, filters };
    const hits = [];
    for (const e of entries) {
      let ok = true, score = 0;
      for (const f of filters) {
        const hit = f.field === "section" ? e.tl.includes(f.val) : f.field === "route" ? e.rl.includes(f.val)
          : f.field === "tag" ? e.tags.some(t => t.includes(f.val)) : f.field === "status" ? e.status.has(f.val) : e.tx.includes(f.val);
        if (hit === f.neg) { ok = false; break; }
        if (!f.neg) score += 3;
      }
      if (!ok) continue;
      for (const w of words) {
        const inT = e.tl.includes(w.val), inR = e.rl.includes(w.val), inG = e.tags.some(t => t.includes(w.val)), inX = e.tx.includes(w.val);
        if ((inT || inR || inG || inX) === w.neg) { ok = false; break; }
        if (!w.neg) score += (inT ? (e.tl.startsWith(w.val) ? 15 : 10) : 0) + (inR ? 4 : 0) + (inG ? 3 : 0) + (inX ? 1 : 0);
      }
      if (ok) hits.push({ e, score });
    }
    hits.sort((a, b) => b.score - a.score || a.e.title.length - b.e.title.length);
    return { hits: hits.slice(0, MAX), total: hits.length, words, filters };
  }

  function mark(parent, str, terms) {
    if (!terms.length) { parent.append(str); return; }
    const re = new RegExp("(" + terms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "gi");
    str.split(re).forEach((part, i) => {
      if (i % 2) { const m = document.createElement("mark"); m.textContent = part; parent.append(m); } else parent.append(part);
    });
  }
  function snippet(e, terms) {
    const i = terms.map(t => e.tx.indexOf(t)).filter(x => x >= 0).sort((a, b) => a - b)[0];
    if (i === undefined) return e.text.slice(0, 140);
    const s = Math.max(0, i - 50);
    return (s ? "…" : "") + e.text.slice(s, s + 150) + (s + 150 < e.text.length ? "…" : "");
  }
  function setActive(i) {
    const items = [...list.children];
    active = Math.max(-1, Math.min(i, items.length - 1));
    items.forEach((a, k) => { a.classList.toggle("on", k === active); a.setAttribute("aria-selected", k === active); });
    if (active >= 0) { input.setAttribute("aria-activedescendant", items[active].id); items[active].scrollIntoView({ block: "nearest" }); }
    else input.removeAttribute("aria-activedescendant");
  }
  function render() {
    const q = input.value.trim();
    list.replaceChildren();
    if (!q) { info.textContent = "Type to search. Filters: section: route: tag: status: text:   Exclude: -word   Phrase: \"two words\""; return; }
    const { hits, total, words, filters } = run(q);
    const terms = [...words.filter(w => !w.neg).map(w => w.val), ...filters.filter(f => f.field === "text" && !f.neg).map(f => f.val)];
    info.textContent = hits.length ? total + (total > MAX ? " results, showing " + MAX : " results") : "No results";
    hits.forEach(({ e }, k) => {
      const a = document.createElement("a");
      a.id = "sr-" + k; a.href = "#/" + e.route; a.setAttribute("role", "option");
      const t = document.createElement("div"); t.className = "sr-title"; mark(t, e.title, terms);
      const p = document.createElement("div"); p.className = "sr-path"; p.textContent = e.parent !== e.title ? e.parent + "  ·  " + e.route : e.route;
      const s = document.createElement("div"); s.className = "sr-snip"; mark(s, snippet(e, terms), terms);
      a.append(t, p, s); a.addEventListener("click", () => dlg.close()); list.append(a);
    });
    setActive(hits.length ? 0 : -1);
  }

  function open() {
    if (isDisabled()) return;
    if (!entries) build();
    if (!dlg.open) dlg.showModal();
    input.focus(); input.select(); render();
  }
  function init() {
    if (isDisabled()) return;

    dlg = document.createElement("dialog"); dlg.id = "searchDialog"; dlg.setAttribute("aria-label", "Search documentation");
    dlg.innerHTML = '<input id="searchInput" type="search" placeholder="Search the documentation" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="searchList">' +
      '<div id="searchInfo" aria-live="polite"></div><div id="searchList" role="listbox"></div>';
    document.body.append(dlg);
    input = dlg.querySelector("#searchInput"); list = dlg.querySelector("#searchList"); info = dlg.querySelector("#searchInfo");

    const btn = document.createElement("button");
    btn.id = "searchOpen"; btn.type = "button"; btn.setAttribute("aria-label", "Search"); btn.title = "Search ( / )";
    btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';
    const bar = document.querySelector(".topbar");
    (bar || document.body).append(btn);
    btn.addEventListener("click", open);

    input.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(render, DELAY); });
    input.addEventListener("keydown", e => {
      if (e.key === "ArrowDown") { e.preventDefault(); setActive(active + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setActive(active - 1); }
      else if (e.key === "Enter" && active >= 0) { e.preventDefault(); list.children[active].click(); }
    });
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
    document.addEventListener("keydown", e => {
      if (isDisabled()) return;
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
      if ((e.key === "/" && !typing) || (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey))) { e.preventDefault(); open(); }
    });
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
  window.docsSearch = { parse, run: q => { if (!entries) build(); return run(q); } };
})();

/* hierarchy marker */
(() => {
  const BLOCK = "p, ul, ol, dl, pre, table, .table-container, .card, details, blockquote, figure";
  const SKIP = ".info, .see-also";

  function mark(page) {
    let lvl = 0;
    (function walk(node, inside) {
      for (const el of node.children) {
        if (/^H[1-6]$/.test(el.tagName)) {
          const n = +el.tagName[1];
          lvl = Math.min(3, Math.max(0, n - 1));
          if (!inside) el.dataset.lvl = Math.max(0, n - 2);
        } else if (el.matches(SKIP)) {
          lvl = 0;
        } else if (el.matches("details")) {
          const saved = lvl;
          if (!inside) el.dataset.lvl = lvl;
          walk(el, true);
          lvl = saved;
        } else if (el.matches(BLOCK)) {
          if (!inside) el.dataset.lvl = lvl;
        } else {
          walk(el, inside);
        }
      }
    })(page, false);
  }

  const run = () => document.querySelectorAll(".page").forEach(mark);
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", run) : run();
})();

const TREE_KEY = "uni_data_tree";
const treeToggle = document.getElementById("treeToggle");

function applyTreeState(enabled) {
  if (enabled) {
    document.documentElement.setAttribute("data-tree", "on");
  } else {
    document.documentElement.removeAttribute("data-tree");
  }
  if (treeToggle) {
    treeToggle.checked = Boolean(enabled);
  }
}

const savedTree = localStorage.getItem(TREE_KEY) === "true";
applyTreeState(savedTree);

treeToggle?.addEventListener("change", (e) => {
  const checked = e.target.checked;
  localStorage.setItem(TREE_KEY, String(checked));
  applyTreeState(checked);
});

document.getElementById("reset")?.addEventListener("click", () => {
  localStorage.removeItem(TREE_KEY);
  applyTreeState(false);
});

document.addEventListener("click", event => {
  const btn = event.target.closest("[data-tree-toggle]");
  if (!btn) return;
  const open = btn.dataset.treeToggle === "open";
  btn.closest(".tree-wrap")?.querySelectorAll("details").forEach(d => { d.open = open; });
});

/* timeline gap calculation */
(() => {
  const wrap = document.querySelector(".center-timeline") || document.querySelector("#changelogPanel .tl-wrap");
  if (!wrap) return;

  const isCenter = wrap.classList.contains("center-timeline");
  const itemSel = isCenter ? ".ct-item[data-date]" : ".tl-item[data-date]";
  const badgeCls = isCenter ? "ct-day-gap" : "tl-day-gap";

  wrap.querySelectorAll(`.${badgeCls}`).forEach((el) => el.remove());

  const items = [...wrap.querySelectorAll(itemSel)];
  const minGap = 32;
  const pxPerDay = 10;
  const maxGap = 240;

  for (let i = 0; i < items.length - 1; i++) {
    const curr = items[i];
    const next = items[i + 1];

    const d1 = new Date(`${curr.dataset.date}T00:00:00`);
    const d2 = new Date(`${next.dataset.date}T00:00:00`);
    const diffDays = Math.max(0, Math.round(Math.abs(d1 - d2) / 86400000));

    const gap = Math.min(maxGap, minGap + diffDays * pxPerDay);
    curr.style.setProperty("--gap-after", `${gap}px`);

    if (diffDays >= 1) {
      const badge = document.createElement("div");
      badge.className = badgeCls;
      badge.style.top = `calc(100% + ${Math.round(gap / 2)}px)`;
      badge.textContent = `${diffDays}d`;
      curr.appendChild(badge);
    }
  }
})();

/* banner.js - banner event: tampil otomatis antara start dan end, hilang sendiri sesudahnya.
   Banner baru: tambahkan satu objek ke BANNERS dan ganti id.
   Uji coba di luar tanggal: buka URL dengan  ?banner=ID_BANNER   (contoh: index.html?banner=ny2027) */
(() => {
  /* ===================== PENGATURAN ===================== */
  const local = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const plusDays = (s, n) => { const d = local(s); d.setDate(d.getDate() + n); return d; };

  const BANNERS = [
    {
      id: "ny2027",
      image: "new-year-banner.JPEG",
      alt: "New Year 2027 banner",
      credit: "©NEXON Games & Yostar",
      start: local("2026-12-30"),
      end: plusDays("2027-01-01", 7),        // tampil sampai 7 Jan, hilang mulai 8 Jan 00:00
      speed: 22,                             // kecepatan geser (piksel per detik)
      maxHeight: 130                         // tinggi area banner (px)
    }
  ];
  const HOST = document.body.classList.contains("changelog-page")
  ? ".center-timeline-wrap"
  : "main.content";;               // banner dipasang sebagai anak pertama wadah ini
  const GAP = { left: 12, right: 12 };       // jarak dari sidebar dan dari tepi kanan (px)
  const FLAT_MEDIA_BAR = true;               // true: bar media tidak sticky, supaya tidak menimpa banner
  /* ======================================================= */

  const preview = new URLSearchParams(location.search).get("banner");
  const now = new Date();
  const cfg = BANNERS.find(b => preview ? b.id === preview : now >= b.start && now < b.end);
  if (!cfg) return;

  const KEY = "unidocs.banner." + cfg.id;
  const readHidden = () => { try { return localStorage.getItem(KEY) === "hidden"; } catch (e) { return false; } };
  const saveHidden = v => { try { v ? localStorage.setItem(KEY, "hidden") : localStorage.removeItem(KEY); } catch (e) { } };

  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let host, box, view, img, btn, anim, collapsed = false;

  /* lebar banner: dari tepi kanan sidebar (+ jarak) sampai tepi kanan area isi (- jarak) */
    const fit = () => {
    if (!box || !host) return;

    const sb = document.getElementById("sidebar");
    const area = host.parentElement || host;
    const areaRect = area.getBoundingClientRect();

    let left = areaRect.left + GAP.left;

    if (sb) {
      const sbRect = sb.getBoundingClientRect();
      const sbStyle = getComputedStyle(sb);

      // Sidebar overlay tidak perlu diperhitungkan sebagai ruang layout.
      const isOverlay =
        sbStyle.position === "fixed" ||
        sbStyle.position === "absolute";

      if (!isOverlay && sbRect.right > areaRect.left) {
        left = Math.max(left, sbRect.right + GAP.left);
      }
    }

    const right = areaRect.right - GAP.right;

    box.style.marginLeft = "0px";
    box.style.width = "auto";

    const currentLeft = box.getBoundingClientRect().left;

    box.style.marginLeft = (left - currentLeft) + "px";
    box.style.width = Math.max(0, right - left) + "px";
  };

  const play = () => {
    if (anim) { anim.cancel(); anim = null; }
    if (!view || !img || collapsed || reduce.matches) return;
    const dist = img.clientHeight - view.clientHeight;
    if (dist < 2) return;
    anim = img.animate(
      [{ transform: "translateY(0)" }, { transform: `translateY(${-dist}px)` }],
      { duration: dist / (cfg.speed || 18) * 1000, direction: "alternate", iterations: Infinity, easing: "cubic-bezier(0.15, 0, 0.85, 1)" }
    );
  };

  const setCollapsed = (v, save = true) => {
    collapsed = v;
    if (save) saveHidden(v);
    box.classList.toggle("is-collapsed", v);
    btn.textContent = v ? "▼" : "▲";
    btn.setAttribute("aria-label", v ? "Show banner" : "Hide banner");
    btn.setAttribute("aria-expanded", String(!v));
    requestAnimationFrame(() => { fit(); play(); });
  };

  const init = () => {
    host = document.querySelector(HOST) || document.body;

    if (FLAT_MEDIA_BAR) {
      const t = document.getElementById("scriptImagesToggle");
      if (t && t.parentElement) t.parentElement.setAttribute("data-eb-flat", "");
    }

    box = document.createElement("div");
    box.id = "eventBanner"; box.setAttribute("role", "region"); box.setAttribute("aria-label", "Announcement banner");

    view = document.createElement("div");
    view.className = "eb-view"; view.style.maxHeight = (cfg.maxHeight || 130) + "px";
    img = new Image();
    img.src = cfg.image; img.alt = cfg.alt || ""; img.draggable = false; img.decoding = "async";
    view.append(img);
    if (cfg.credit) {
      const credit = document.createElement("span");
      credit.className = "eb-credit"; credit.textContent = cfg.credit;
      view.append(credit);
    }

    const strip = document.createElement("span");
    strip.className = "eb-strip"; strip.textContent = "Banner hidden";

    btn = document.createElement("button");
    btn.type = "button"; btn.className = "eb-toggle";
    btn.addEventListener("click", () => setCollapsed(!collapsed));

    box.append(view, strip, btn);
    host.prepend(box);                                   // anak pertama main.content, di atas bar media dan #pages

    const watch = new ResizeObserver(fit);
    watch.observe(host); if (host.parentElement) watch.observe(host.parentElement);
    new ResizeObserver(play).observe(view);
    const sbEl = document.getElementById("sidebar");
    if (sbEl) {
      new MutationObserver(fit).observe(sbEl, { attributes: true, attributeFilter: ["class"] });
      sbEl.addEventListener("transitionend", fit);
    }
    window.addEventListener("resize", fit);
    img.addEventListener("load", () => { fit(); play(); });
    if (reduce.addEventListener) reduce.addEventListener("change", play);

    setCollapsed(!preview && readHidden(), false);
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();

/* Gate: peringatan untuk halaman berstatus Unclear. Ubah daftar GATED untuk menambah atau mengurangi halaman. */
(() => {
  const GATED = ["api/image", "api/audio", "api/clothing", "api/prop", "api/color", "api/material"];
  const HOME_HASH = "#/guide/introduction";
  const SKEY = "unidocs.gate.ok";
  const keyOf = () => {
    let k;
    try { k = decodeURIComponent(location.hash.replace(/^#\/?/, "")); } catch (e) { k = location.hash.replace(/^#\/?/, ""); }
    return k.toLowerCase().replace(/\/+$/, "");
  };
  const baseOf = k => GATED.find(g => k === g || k.startsWith(g + "/"));
  const accepted = () => { try { return JSON.parse(sessionStorage.getItem(SKEY) || "[]"); } catch (e) { return []; } };
  const accept = g => { try { const a = accepted(); if (!a.includes(g)) { a.push(g); sessionStorage.setItem(SKEY, JSON.stringify(a)); } } catch (e) { } };

  let dlg, current = null, lastSafe = HOME_HASH;

  const goBack = () => { if (dlg.open) dlg.close(); location.hash = lastSafe; };

  const build = () => {
    dlg = document.createElement("dialog");
    dlg.id = "gateDialog"; dlg.setAttribute("aria-labelledby", "gateTitle");
    const h = document.createElement("h2"); h.id = "gateTitle"; h.textContent = "This page is still Unclear";
    const p = document.createElement("p");
    p.textContent = "The information on this page has not been fully tested and may be incomplete or wrong. It needs more testing before you rely on it.";
    const row = document.createElement("div"); row.className = "gate-actions";
    const back = document.createElement("button"); back.type = "button"; back.textContent = "Go back";
    const go = document.createElement("button"); go.type = "button"; go.className = "gate-continue"; go.textContent = "Continue";
    back.addEventListener("click", goBack);
    go.addEventListener("click", () => { accept(current); dlg.close(); });
    dlg.addEventListener("cancel", e => { e.preventDefault(); goBack(); });   // tombol Esc = kembali
    row.append(back, go); dlg.append(h, p, row);
    document.body.append(dlg);
  };

  const check = () => {
    const g = baseOf(keyOf());
    if (!g) { if (dlg && dlg.open) dlg.close(); if (location.hash) lastSafe = location.hash; return; }
    if (accepted().includes(g)) return;
    if (!dlg) build();
    current = g;
    if (!dlg.open) dlg.showModal();
  };

  window.addEventListener("hashchange", check);
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", check) : check();
})();