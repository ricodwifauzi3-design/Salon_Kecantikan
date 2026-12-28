import { DRESSES, HAIR_COLORS, MAKEUP_PRESETS } from "./data.js";

export function renderAvatar(svg, state, showBefore = false) {
  const client = state.client;
  const view = showBefore ? state.initial : state.current;
  const dress = DRESSES.find((d) => d.id === view.dress) || DRESSES[0];
  const makeup = MAKEUP_PRESETS.find((m) => m.id === view.makeup) || MAKEUP_PRESETS[0];

  const hairId = view.hairStyle === "none" && !showBefore ? "bob" : view.hairStyle;
  const hairColor = showBefore
    ? "#4a3228"
    : HAIR_COLORS.find((h) => h.id === view.hairColor)?.id || "#231916";
  const glowOpacity = showBefore ? 0 : view.glow || 0;

  const backHair = showBefore
    ? `<path d="M104 186 C74 248, 94 330, 136 352 L284 352 C326 330, 346 248, 316 186 Z" fill="#4a3228" />`
    : hairId === "wave"
    ? `<path d="M98 186 C60 278, 72 372, 104 434 C82 482, 108 532, 152 542 L268 542 C312 532, 338 482, 316 434 C348 372, 360 278, 322 186 Z" fill="url(#hairGrad)" />`
    : hairId === "halfup"
    ? `<path d="M108 186 C80 274, 94 378, 146 446 L274 446 C326 378, 340 274, 312 186 Z" fill="url(#hairGrad)" />`
    : `<path d="M114 186 C88 262, 96 346, 134 388 C168 412, 252 412, 286 388 C324 346, 332 262, 306 186 Z" fill="url(#hairGrad)" />`;

  const frontHair = showBefore
    ? `<path d="M122 208 C126 108, 294 108, 298 208 C270 156, 240 186, 210 154 C180 186, 150 156, 122 208 Z" fill="#5c3d2e" />
       <ellipse cx="212" cy="132" rx="34" ry="10" fill="#eab308" transform="rotate(-10 212 132)" />`
    : `<path d="M118 212 C122 100, 298 100, 302 212 C272 152, 238 148, 210 178 C182 148, 148 152, 118 212 Z" fill="url(#hairGrad)" />
       <path d="M120 206 C100 284, 112 384, 150 456 C142 372, 142 284, 158 224 Z" fill="url(#hairGrad)" />
       <path d="M300 206 C320 284, 308 384, 270 456 C278 372, 278 284, 262 224 Z" fill="url(#hairGrad)" />
       <path d="M148 164 C184 126, 246 126, 278 168" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="11" stroke-linecap="round" />`;

  const accColor = view.accessory === "gold" || view.accessory === "hoop" ? "#facc15" : "#ffffff";
  const accessoriesSvg =
    showBefore || view.accessory === "none"
      ? ""
      : view.accessory === "hoop"
      ? `<circle cx="126" cy="260" r="18" fill="none" stroke="${accColor}" stroke-width="5" />
         <circle cx="294" cy="260" r="18" fill="none" stroke="${accColor}" stroke-width="5" />`
      : `<circle cx="130" cy="256" r="8" fill="${accColor}" stroke="#e2e8f0" stroke-width="1.5" />
         <circle cx="290" cy="256" r="8" fill="${accColor}" stroke="#e2e8f0" stroke-width="1.5" />
         <path d="M162 362 Q210 412 258 362" fill="none" stroke="${accColor}" stroke-width="6" stroke-linecap="round" />
         <circle cx="210" cy="398" r="6.5" fill="${accColor}" />`;

  const blemishes = showBefore
    ? `<circle cx="164" cy="262" r="5" fill="#e11d48" opacity="0.72" />
       <circle cx="254" cy="266" r="4.2" fill="#e11d48" opacity="0.65" />
       <circle cx="212" cy="246" r="3.5" fill="#be123c" opacity="0.58" />`
    : "";

  const spaOverlay =
    !showBefore && view.spaStep === "mask"
      ? `<path d="M146 188 Q210 164 274 188 L264 296 Q210 340 156 296 Z" fill="rgba(224,242,254,0.72)" />`
      : !showBefore && view.spaStep === "cleanse"
      ? `<circle cx="174" cy="238" r="16" fill="rgba(255,255,255,0.78)" />
         <circle cx="246" cy="244" r="14" fill="rgba(255,255,255,0.78)" />`
      : "";

  const winkRight = !showBefore && makeup.id === "glam";
  const irisColor = showBefore ? "#4b362d" : "#16a34a";

  svg.innerHTML = `
    <defs>
      <radialGradient id="faceGrad" cx="50%" cy="36%" r="64%">
        <stop offset="0%" stop-color="${client.skinHighlight}" />
        <stop offset="65%" stop-color="${client.skin}" />
        <stop offset="100%" stop-color="${client.skinShadow}" />
      </radialGradient>
      <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${client.skin}" />
        <stop offset="100%" stop-color="${client.skinShadow}" />
      </linearGradient>
      <linearGradient id="hairGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${hairColor}" />
        <stop offset="46%" stop-color="#ffffff" stop-opacity="0.26" />
        <stop offset="100%" stop-color="${hairColor}" />
      </linearGradient>
    </defs>

    ${backHair}

    <path d="M178 302 C178 340, 174 358, 146 372 C104 392, 70 416, 58 560 L362 560 C350 416, 316 392, 274 372 C246 358, 242 340, 242 302 Z" fill="url(#bodyGrad)" />
    <path d="M110 420 C146 398, 178 408, 210 420 C242 408, 274 398, 310 420 L348 560 L72 560 Z" fill="${showBefore ? "#e2e8f0" : dress.color}" />
    <path d="M156 412 Q210 458 264 412" fill="none" stroke="${showBefore ? "#cbd5e1" : dress.accent}" stroke-width="6.5" stroke-linecap="round" />

    <path d="M132 204 C132 110, 288 110, 288 204 C288 258, 274 298, 242 324 C222 340, 198 340, 178 324 C146 298, 132 258, 132 204 Z" fill="url(#faceGrad)" />
    <ellipse cx="210" cy="226" rx="70" ry="84" fill="rgba(255,255,255,${glowOpacity * 0.2})" />

    ${!showBefore ? `<ellipse cx="164" cy="258" rx="24" ry="13" fill="${makeup.blush}" />
    <ellipse cx="256" cy="258" rx="24" ry="13" fill="${makeup.blush}" />` : ""}
    ${blemishes}

    <path d="M148 200 C164 184, 184 186, 198 197" fill="none" stroke="${showBefore ? "#5c3d2e" : makeup.brow}" stroke-width="5.5" stroke-linecap="round" />
    <path d="M222 197 C236 186, 256 184, 272 200" fill="none" stroke="${showBefore ? "#5c3d2e" : makeup.brow}" stroke-width="5.5" stroke-linecap="round" />

    <path d="M152 226 C164 210, 188 210, 200 226 C188 241, 164 241, 152 226 Z" fill="#ffffff" />
    <circle cx="176" cy="226" r="10" fill="${irisColor}" />
    <circle cx="176" cy="226" r="5" fill="#111827" />
    <circle cx="171" cy="221" r="3.8" fill="#ffffff" />
    <path d="M150 225 C164 206, 189 207, 205 218" fill="none" stroke="#18121e" stroke-width="${showBefore ? 2.5 : 4.6}" stroke-linecap="round" />

    ${winkRight
      ? `<path d="M220 225 C234 240, 258 238, 268 222" fill="none" stroke="#18121e" stroke-width="4.6" stroke-linecap="round" />`
      : `<path d="M220 226 C232 210, 256 210, 268 226 C256 241, 232 241, 220 226 Z" fill="#ffffff" />
         <circle cx="244" cy="226" r="10" fill="${irisColor}" />
         <circle cx="244" cy="226" r="5" fill="#111827" />
         <circle cx="239" cy="221" r="3.8" fill="#ffffff" />
         <path d="M215 218 C231 207, 256 206, 270 225" fill="none" stroke="#18121e" stroke-width="${showBefore ? 2.5 : 4.6}" stroke-linecap="round" />`}

    <path d="M210 222 L207 258 C207 266, 218 268, 222 262" fill="none" stroke="${client.skinShadow}" stroke-width="2.8" stroke-linecap="round" />
    <path d="M186 290 C197 281, 206 284, 210 287 C214 284, 223 281, 234 290 C223 308, 197 308, 186 290 Z" fill="${showBefore ? "#b48a82" : makeup.lip}" />
    ${!showBefore ? `<ellipse cx="210" cy="297" rx="11" ry="2.6" fill="#ffffff" opacity="0.38" />` : ""}

    ${spaOverlay}
    ${accessoriesSvg}
    ${frontHair}
  `;
}
