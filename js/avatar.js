import { DRESSES, HAIR_COLORS, MAKEUP_PRESETS } from "./data.js";

export function renderAvatar(svg, state, showBefore = false) {
  const client = state.client;
  const view = showBefore ? state.initial : state.current;
  const dress = DRESSES.find((d) => d.id === view.dress) || DRESSES[0];
  const makeup = MAKEUP_PRESETS.find((m) => m.id === view.makeup) || MAKEUP_PRESETS[0];
  const hairColor = HAIR_COLORS.find((h) => h.id === view.hairColor)?.id || "#231916";
  const glowOpacity = showBefore ? 0 : (view.glow || 0);

  const backHair =
    view.hairStyle === "wave"
      ? `<path d="M118 185 C98 285, 96 405, 126 470 L294 470 C324 405, 322 285, 302 185 Z" fill="${hairColor}" />`
      : view.hairStyle === "bob"
      ? `<path d="M126 185 C112 255, 118 320, 140 342 L280 342 C302 320, 308 255, 294 185 Z" fill="${hairColor}" />`
      : view.hairStyle === "halfup"
      ? `<path d="M132 185 C116 260, 124 345, 152 385 L268 385 C296 345, 304 260, 288 185 Z" fill="${hairColor}" />`
      : "";

  const frontHair =
    view.hairStyle === "none"
      ? `<path d="M142 188 C146 118, 274 118, 278 188 C252 152, 168 152, 142 188 Z" fill="${hairColor}" />`
      : `<path d="M136 196 C142 110, 278 110, 284 196 C265 154, 232 145, 210 166 C188 145, 155 154, 136 196 Z" fill="${hairColor}" />`;

  const accColor = view.accessory === "gold" || view.accessory === "hoop" ? "#facc15" : "#f8fafc";
  const accessoriesSvg =
    view.accessory === "none"
      ? ""
      : view.accessory === "hoop"
      ? `<circle cx="136" cy="252" r="14" fill="none" stroke="${accColor}" stroke-width="4" />
         <circle cx="284" cy="252" r="14" fill="none" stroke="${accColor}" stroke-width="4" />`
      : `<circle cx="140" cy="248" r="6" fill="${accColor}" />
         <circle cx="280" cy="248" r="6" fill="${accColor}" />
         <path d="M168 342 Q210 382 252 342" fill="none" stroke="${accColor}" stroke-width="5" stroke-linecap="round" />`;

  const spaOverlay =
    !showBefore && view.spaStep === "mask"
      ? `<path d="M150 185 Q210 165 270 185 L262 288 Q210 318 158 288 Z" fill="rgba(224,242,254,0.68)" />`
      : !showBefore && view.spaStep === "cleanse"
      ? `<circle cx="176" cy="235" r="14" fill="rgba(255,255,255,0.65)" />
         <circle cx="244" cy="242" r="12" fill="rgba(255,255,255,0.65)" />
         <circle cx="210" cy="276" r="10" fill="rgba(255,255,255,0.6)" />`
      : "";

  svg.innerHTML = `
    <defs>
      <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${client.skinHighlight}" />
        <stop offset="55%" stop-color="${client.skin}" />
        <stop offset="100%" stop-color="${client.skinShadow}" />
      </linearGradient>
    </defs>

    ${backHair}

    <!-- Leher & Bahu proporsional -->
    <path d="M184 296 L184 352 Q132 362 96 408 L96 560 L324 560 L324 408 Q288 362 236 352 L236 296 Z" fill="url(#skinGrad)" />

    <!-- Dress / Outfit -->
    <path d="M118 395 Q165 372 210 384 Q255 372 302 395 L322 560 L98 560 Z" fill="${dress.color}" />
    <path d="M168 380 Q210 425 252 380" fill="none" stroke="${dress.accent}" stroke-width="5" />

    <!-- Kepala dengan rahang tapered -->
    <path d="M142 192 C142 124, 278 124, 278 192 C278 242, 266 280, 236 306 Q210 326 184 306 C154 280, 142 242, 142 192 Z" fill="url(#skinGrad)" />

    <!-- Glass skin glow -->
    <ellipse cx="210" cy="218" rx="64" ry="74" fill="rgba(255,255,255,${glowOpacity * 0.16})" />

    <!-- Blush -->
    <ellipse cx="171" cy="246" rx="18" ry="10" fill="${makeup.blush}" />
    <ellipse cx="249" cy="246" rx="18" ry="10" fill="${makeup.blush}" />

    <!-- Alis -->
    <path d="M156 202 Q176 192 195 201" fill="none" stroke="${makeup.brow}" stroke-width="4.5" stroke-linecap="round" />
    <path d="M225 201 Q244 192 264 202" fill="none" stroke="${makeup.brow}" stroke-width="4.5" stroke-linecap="round" />

    <!-- Mata + Iris + Catchlight -->
    <ellipse cx="176" cy="222" rx="16" ry="9" fill="#ffffff" />
    <circle cx="176" cy="222" r="7.5" fill="#3b2f2f" />
    <circle cx="173" cy="219" r="2.8" fill="#ffffff" />
    ${makeup.liner ? `<path d="M158 221 Q176 209 194 220" fill="none" stroke="#18121e" stroke-width="3.2" stroke-linecap="round" />` : ""}

    <ellipse cx="244" cy="222" rx="16" ry="9" fill="#ffffff" />
    <circle cx="244" cy="222" r="7.5" fill="#3b2f2f" />
    <circle cx="241" cy="219" r="2.8" fill="#ffffff" />
    ${makeup.liner ? `<path d="M226 220 Q244 209 262 221" fill="none" stroke="#18121e" stroke-width="3.2" stroke-linecap="round" />` : ""}

    <!-- Hidung halus -->
    <path d="M210 222 L206 252 Q211 257 217 254" fill="none" stroke="${client.skinShadow}" stroke-width="2.6" stroke-linecap="round" />

    <!-- Bibir -->
    <path d="M192 278 Q210 272 228 278 Q210 295 192 278 Z" fill="${makeup.lip}" />

    ${spaOverlay}
    ${accessoriesSvg}
    ${frontHair}
  `;
}
