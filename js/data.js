export const CLIENTS = [
  {
    id: "nadia",
    name: "Nadia",
    occasion: "Pesta Gala Malam",
    skin: "#f3c6a5",
    skinShadow: "#d59d7a",
    skinHighlight: "#ffe3cf",
    request: { hairStyle: "wave", makeup: "glam", dress: "gown", accessory: "pearl" }
  },
  {
    id: "sara",
    name: "Sara",
    occasion: "Wisuda Kampus",
    skin: "#e0a982",
    skinShadow: "#b87d58",
    skinHighlight: "#f6c9a8",
    request: { hairStyle: "halfup", makeup: "soft", dress: "midi", accessory: "gold" }
  },
  {
    id: "maya",
    name: "Maya",
    occasion: "Kencan Kafe Sore",
    skin: "#8d583b",
    skinShadow: "#693c24",
    skinHighlight: "#b37756",
    request: { hairStyle: "bob", makeup: "berry", dress: "blazer", accessory: "hoop" }
  }
];

export const SPA_STEPS = [
  { id: "cleanse", label: "Cuci Wajah Busa", glow: 0.25 },
  { id: "mask", label: "Masker Kolagen", glow: 0.55 },
  { id: "serum", label: "Serum Glass Skin", glow: 0.9 }
];

export const HAIR_STYLES = [
  { id: "none", label: "Natural Pendek" },
  { id: "bob", label: "Sleek Bob" },
  { id: "halfup", label: "Half-Up Ribbon" },
  { id: "wave", label: "Long Hollywood Wave" }
];

export const HAIR_COLORS = [
  { id: "#231916", label: "Espresso" },
  { id: "#5c3824", label: "Chestnut" },
  { id: "#9e476a", label: "Rose Mahogany" },
  { id: "#d4a857", label: "Honey Blonde" }
];

export const MAKEUP_PRESETS = [
  { id: "bare", label: "Polos", blush: "transparent", lip: "#c98a7e", brow: "#3b2820", liner: false },
  { id: "soft", label: "Soft Peach", blush: "rgba(255,143,163,0.45)", lip: "#e5738a", brow: "#4a3228", liner: true },
  { id: "glam", label: "Glam Rose", blush: "rgba(244,114,182,0.52)", lip: "#be185d", brow: "#2a1b16", liner: true },
  { id: "berry", label: "Berry Bold", blush: "rgba(190,24,93,0.42)", lip: "#831843", brow: "#241714", liner: true }
];

export const DRESSES = [
  { id: "tee", label: "Kaos Santai", color: "#64748b", accent: "#94a3b8" },
  { id: "midi", label: "Dress Silk Midi", color: "#f472b6", accent: "#fbcfe8" },
  { id: "gown", label: "Evening Gown", color: "#7c3aed", accent: "#fde047" },
  { id: "blazer", label: "Chic Blazer Set", color: "#0f766e", accent: "#99f6e4" }
];

export const ACCESSORIES = [
  { id: "none", label: "Tanpa Aksesori" },
  { id: "pearl", label: "Kalung & Anting Mutiara" },
  { id: "gold", label: "Set Emas Minimalis" },
  { id: "hoop", label: "Hoop Earrings" }
];
