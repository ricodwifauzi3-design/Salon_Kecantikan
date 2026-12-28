import { ACCESSORIES, CLIENTS, DRESSES, HAIR_COLORS, HAIR_STYLES, MAKEUP_PRESETS, SPA_STEPS } from "./data.js";
import { SalonAudio } from "./audio.js";
import { renderAvatar } from "./avatar.js";

const audio = new SalonAudio();
const state = {
  clientIndex: 0,
  tab: "spa",
  showBefore: false,
  baMode: 0, // 0: normal, 1: split before/after, 2: full before
  initial: null,
  current: null,
  get client() { return CLIENTS[this.clientIndex]; }
};

const els = {
  clientSelect: document.getElementById("clientSelect"),
  clientSubtitle: document.getElementById("clientSubtitle"),
  clientBadge: document.getElementById("clientBadge"),
  scoreBadge: document.getElementById("scoreBadge"),
  avatarSvg: document.getElementById("avatarSvg"),
  avatarBeforeSvg: document.getElementById("avatarBeforeSvg"),
  splitDivider: document.getElementById("splitDivider"),
  fxLayer: document.getElementById("fxLayer"),
  beforeTag: document.getElementById("beforeTag"),
  stationTabs: document.getElementById("stationTabs"),
  stationContent: document.getElementById("stationContent"),
  resultModal: document.getElementById("resultModal"),
  resultTitle: document.getElementById("resultTitle"),
  resultScore: document.getElementById("resultScore"),
  resultNotes: document.getElementById("resultNotes")
};

function spawnSparkles() {
  const icons = ["✨", "💖", "🌸", "⭐"];
  for (let i = 0; i < 6; i++) {
    const el = document.createElement("span");
    el.className = "sparkle";
    el.textContent = icons[i % icons.length];
    el.style.left = `${22 + Math.random() * 56}%`;
    el.style.top = `${22 + Math.random() * 50}%`;
    els.fxLayer.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }
}

function computeScore() {
  const req = state.client.request;
  const cur = state.current;
  let score = 40;
  if (cur.spaStep === "serum") score += 15;
  else if (cur.spaStep === "mask" || cur.spaStep === "cleanse") score += 8;
  if (cur.hairStyle === req.hairStyle) score += 15;
  if (cur.makeup === req.makeup) score += 15;
  if (cur.dress === req.dress) score += 10;
  if (cur.accessory === req.accessory) score += 5;
  return Math.min(100, score);
}

function syncBeforeAfterView() {
  const mode = state.baMode;
  if (mode === 0) {
    state.showBefore = false;
    els.avatarSvg.classList.remove("hidden");
    els.avatarBeforeSvg.classList.add("hidden");
    els.splitDivider.classList.add("hidden");
    els.beforeTag.classList.add("hidden");
    renderAvatar(els.avatarSvg, state, false);
  } else if (mode === 1) {
    state.showBefore = false;
    els.avatarSvg.classList.remove("hidden");
    els.avatarBeforeSvg.classList.remove("hidden");
    els.splitDivider.classList.remove("hidden");
    els.beforeTag.textContent = "BEFORE | AFTER";
    els.beforeTag.classList.remove("hidden");
    renderAvatar(els.avatarSvg, state, false);
    renderAvatar(els.avatarBeforeSvg, state, true);
  } else {
    state.showBefore = true;
    els.avatarSvg.classList.remove("hidden");
    els.avatarBeforeSvg.classList.add("hidden");
    els.splitDivider.classList.add("hidden");
    els.beforeTag.textContent = "BEFORE (Awal Datang)";
    els.beforeTag.classList.remove("hidden");
    renderAvatar(els.avatarSvg, state, true);
  }
}

function loadClient(index) {
  state.clientIndex = index;
  const c = state.client;
  state.initial = { spaStep: "none", glow: 0, hairStyle: "none", hairColor: "#231916", makeup: "bare", dress: "tee", accessory: "none" };
  state.current = { ...state.initial };
  state.baMode = 0;
  els.clientSubtitle.textContent = `${c.name} — Request: ${c.occasion}`;
  els.clientBadge.textContent = `Klien #${index + 1}: ${c.name}`;
  renderAll();
}

function renderOptions(title, items, selectedId, onPick, colorKey = null) {
  const wrap = document.createElement("div");
  wrap.innerHTML = `<div class="group-title">${title}</div><div class="option-grid"></div>`;
  const grid = wrap.querySelector(".option-grid");
  for (const item of items) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `opt-btn ${item.id === selectedId ? "selected" : ""}`;
    btn.innerHTML = `${colorKey ? `<span class="swatch" style="background:${item[colorKey]}"></span>` : ""}<span>${item.label}</span>`;
    btn.addEventListener("click", () => {
      audio.unlock();
      audio.play(680, 0.12);
      onPick(item);
      spawnSparkles();
      renderAll();
    });
    grid.appendChild(btn);
  }
  return wrap;
}

function renderStation() {
  els.stationContent.innerHTML = "";
  const cur = state.current;
  if (state.tab === "spa") {
    els.stationContent.appendChild(renderOptions("Perawatan Wajah", SPA_STEPS, cur.spaStep, (step) => {
      cur.spaStep = step.id;
      cur.glow = step.glow;
    }));
  } else if (state.tab === "hair") {
    els.stationContent.appendChild(renderOptions("Model Rambut", HAIR_STYLES, cur.hairStyle, (h) => { cur.hairStyle = h.id; }));
    els.stationContent.appendChild(renderOptions("Warna Cat Rambut", HAIR_COLORS, cur.hairColor, (c) => { cur.hairColor = c.id; }, "id"));
  } else if (state.tab === "makeup") {
    els.stationContent.appendChild(renderOptions("Gaya Makeup", MAKEUP_PRESETS, cur.makeup, (m) => { cur.makeup = m.id; }, "lip"));
  } else if (state.tab === "wardrobe") {
    els.stationContent.appendChild(renderOptions("Dress & Outfit", DRESSES, cur.dress, (d) => { cur.dress = d.id; }, "color"));
    els.stationContent.appendChild(renderOptions("Aksesori", ACCESSORIES, cur.accessory, (a) => { cur.accessory = a.id; }));
  }
}

function renderAll() {
  syncBeforeAfterView();
  els.scoreBadge.textContent = `Skor: ${computeScore()}`;
  renderStation();
}

function saveSnapshotPng() {
  const sourceSvg = state.showBefore ? els.avatarBeforeSvg : els.avatarSvg;
  const xml = new XMLSerializer().serializeToString(sourceSvg);
  const svgBlob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(svgBlob);
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 840; canvas.height = 1120;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffe4f3";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);
    const link = document.createElement("a");
    link.download = `glowup-${state.client.id}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };
  img.src = url;
}

CLIENTS.forEach((c, i) => {
  const opt = document.createElement("option");
  opt.value = i;
  opt.textContent = `${c.name} (${c.occasion})`;
  els.clientSelect.appendChild(opt);
});

els.clientSelect.addEventListener("change", (e) => loadClient(Number(e.target.value)));
els.stationTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab");
  if (!btn) return;
  document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
  btn.classList.add("active");
  state.tab = btn.dataset.tab;
  renderStation();
});

document.getElementById("beforeAfterBtn").addEventListener("click", () => {
  state.baMode = (state.baMode + 1) % 3;
  syncBeforeAfterView();
});
document.getElementById("soundBtn").addEventListener("click", (e) => {
  const on = audio.toggle();
  e.target.textContent = on ? "🔊 SFX" : "🔇 Mute";
});
document.getElementById("snapBtn").addEventListener("click", saveSnapshotPng);
document.getElementById("resetBtn").addEventListener("click", () => loadClient(state.clientIndex));
document.getElementById("finishBtn").addEventListener("click", () => {
  const score = computeScore();
  const req = state.client.request;
  els.resultTitle.textContent = score >= 85 ? `🌟 Wow, ${state.client.name} Memukau!` : `✨ Makeover ${state.client.name} Selesai`;
  els.resultScore.textContent = `${score} / 100`;
  els.resultNotes.textContent = `Target acara (${state.client.occasion}): rambut ${req.hairStyle}, makeup ${req.makeup}, dress ${req.dress}, aksesori ${req.accessory}.`;
  els.resultModal.classList.remove("hidden");
  audio.play(880, 0.25, "triangle");
});
document.getElementById("closeModalBtn").addEventListener("click", () => els.resultModal.classList.add("hidden"));
document.getElementById("nextClientBtn").addEventListener("click", () => {
  els.resultModal.classList.add("hidden");
  const next = (state.clientIndex + 1) % CLIENTS.length;
  els.clientSelect.value = next;
  loadClient(next);
});

loadClient(0);
