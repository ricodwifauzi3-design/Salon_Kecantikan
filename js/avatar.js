import { DRESSES, HAIR_COLORS, MAKEUP_PRESETS } from "./data.js";

export function renderAvatar(svg, state, showBefore = false) {
  const client = state.client;
  const view = showBefore ? state.initial : state.current;
  const dress = DRESSES.find((d) => d.id === view.dress) || DRESSES[0];
  const makeup = MAKEUP_PRESETS.find((m) => m.id === view.makeup) || MAKEUP_PRESETS[0];
  const hairColor = showBefore ? "#4a3228" : (HAIR_COLORS.find((h) => h.id === view.hairColor)?.id || "#231916");
  const glowOpacity = showBefore ? 0 : (view.glow || 0);

  const backHair = showBefore
    ? `<path d="M112 182 C84 235, 102 315, 134 335 L286 335 C318 310, 332 230, 306 180 Z" fill="#4a3228" />`
    : view.hairStyle === "wave"
    ? `<path d="M112 185 C86 285, 86 415, 126 485 L294 485 C334 415, 334 285, 308 185 Z" fill="url(#hairGrad)" />`
    : view.hairStyle === "bob"
    ? `<path d="M124 185 C106 258, 114 328, 140 348 L280 348 C306 328, 314 258, 296 185 Z" fill="url(#hairGrad)" />`
    : view.hairStyle === "halfup"
    ? `<path d="M126 185 C106 265, 118 355, 152 396 L268 396 C302 355, 314 265, 294 185 Z" fill="url(#hairGrad)" />`
    : "";

  const frontHair = showBefore
    ? `<path d="M132 198 C136 116, 284 116, 288 198 C258 158, 232 182, 210 154 C188 184, 160 156, 132 198 Z" fill="#5c3d2e" />
       <ellipse cx="210" cy="136" rx="34" ry="11" fill="#eab308" transform="rotate(-12 210 136)" />`
    : `<path d="M132 198 C140 104, 280 104, 288 198 C266 150, 232 142, 210 166 C188 142, 154 150, 132 198 Z" fill="url(#hairGrad)" />
       <path d="M156 178 C178 142, 242 142, 264 178" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="7" stroke-linecap="round" />`;

  const accColor = view.accessory === "gold" || view.accessory === "hoop" ? "#facc15" : "#ffffff";
  const accessoriesSvg = showBefore || view.accessory === "none"
    ? ""
    : view.accessory === "hoop"
    ? `<circle cx="134" cy="254" r="16" fill="none" stroke="${accColor}" stroke-width="4.5" />
       <circle cx="286" cy="254" r="16" fill="none" stroke="${accColor}" stroke-width="4.5" />`
    : `<circle cx="138" cy="250" r="7" fill="${accColor}" stroke="#e2e8f0" stroke-width="1.5" />
       <circle cx="282" cy="250" r="7" fill="${accColor}" stroke="#e2e8f0" stroke-width="1.5" />
       <path d="M166 344 Q210 388 254 344" fill="none" stroke="${accColor}" stroke-width="6" stroke-linecap="round" />`;

  const blemishes = showBefore
    ? `<circle cx="168" cy="254" r="4.2" fill="#e11d48" opacity="0.72" />
       <circle cx="248" cy="258" r="3.6" fill="#e11d48" opacity="0.65" />
       <circle cx="212" cy="240" r="3.2" fill="#be123c" opacity="0.6" />
       <circle cx="188" cy="286" r="3" fill="#e11d48" opacity="0.55" />`
    : "";

  const spaOverlay = !showBefore && view.spaStep === "mask"
    ? `<path d="M150 185 Q210 165 270 185 L262 288 Q210 318 158 288 Z" fill="rgba(224,242,254,0.72)" />`
    : !showBefore && view.spaStep === "cleanse"
    ? `<circle cx="176" cy="235" r="14" fill="rgba(255,255,255,0.75)" />
       <circle cx="244" cy="242" r="12" fill="rgba(255,255,255,0.75)" />
       <circle cx="210" cy="276" r="10" fill="rgba(255,255,255,0.7)" />`
    : "";

  const winkRight = !showBefore && makeup.id === "glam";

  svg.innerHTML = `
    <defs>
      <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${client.skinHighlight}" />
        <stop offset="55%" stop-color="${client.skin}" />
        <stop offset="100%" stop-color="${client.skinShadow}" />
      </linearGradient>
      <linearGradient id="hairGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${hairColor}" />
        <stop offset="48%" stop-color="#ffffff" stop-opacity="0.28" />
        <stop offset="100%" stop-color="${hairColor}" />
      </linearGradient>
    </defs>

    ${backHair}

    <path d="M184 296 L184 352 Q132 362 96 408 L96 560 L324 560 L324 408 Q288 362 236 352 L236 296 Z" fill="url(#skinGrad)" />
    <path d="M118 395 Q165 372 210 384 Q255 372 302 395 L322 560 L98 560 Z" fill="${showBefore ? "#e2e8f0" : dress.color}" />
    <path d="M168 380 Q210 425 252 380" fill="none" stroke="${showBefore ? "#cbd5e1" : dress.accent}" stroke-width="5" />

    <path d="M142 192 C142 124, 278 124, 278 192 C278 242, 266 280, 236 306 Q210 326 184 306 C154 280, 142 242, 142 192 Z" fill="url(#skinGrad)" />
    <ellipse cx="210" cy="218" rx="64" ry="74" fill="rgba(255,255,255,${glowOpacity * 0.2})" />

    ${!showBefore ? `<ellipse cx="171" cy="246" rx="19" ry="10" fill="${makeup.blush}" />
    <ellipse cx="249" cy="246" rx="19" ry="10" fill="${makeup.blush}" />` : ""}
    ${blemishes}

    <path d="M156 202 Q176 192 195 201" fill="none" stroke="${showBefore ? "#5c3d2e" : makeup.brow}" stroke-width="4.5" stroke-linecap="round" />
    <path d="M225 201 Q244 192 264 202" fill="none" stroke="${showBefore ? "#5c3d2e" : makeup.brow}" stroke-width="4.5" stroke-linecap="round" />

    <ellipse cx="176" cy="222" rx="16.5" ry="9.5" fill="#ffffff" />
    <circle cx="176" cy="222" r="8" fill="${showBefore ? "#3b2f2f" : "#16a34a"}" />
    <circle cx="172" cy="218" r="3.2" fill="#ffffff" />
    ${!showBefore && makeup.liner ? `<path d="M156 221 Q176 206 198 217" fill="none" stroke="#18121e" stroke-width="3.6" stroke-linecap="round" />` : ""}

    ${winkRight
      ? `<path d="M226 222 Q244 234 262 220" fill="none" stroke="#18121e" stroke-width="4" stroke-linecap="round" />`
      : `<ellipse cx="244" cy="222" rx="16.5" ry="9.5" fill="#ffffff" />
         <circle cx="244" cy="222" r="8" fill="${showBefore ? "#3b2f2f" : "#16a34a"}" />
         <circle cx="240" cy="218" r="3.2" fill="#ffffff" />
         ${!showBefore && makeup.liner ? `<path d="M222 217 Q244 206 264 221" fill="none" stroke="#18121e" stroke-width="3.6" stroke-linecap="round" />` : ""}`}

    <path d="M210 222 L206 252 Q211 257 217 254" fill="none" stroke="${client.skinShadow}" stroke-width="2.6" stroke-linecap="round" />
    <path d="M192 278 Q210 272 228 278 Q210 296 192 278 Z" fill="${showBefore ? "#b48a82" : makeup.lip}" />

    ${spaOverlay}
    ${accessoriesSvg}
    ${frontHair}
  `;
}
