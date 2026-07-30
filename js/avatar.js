/* ---------------------------------------------------------
   AVATAR COMPOSITOR
   The "animator" is not AI — it's a fixed line-art croquis
   (base figure) with garment shapes layered on top at fixed
   anchor points. Swapping a garment just swaps which <path>
   is drawn in that slot's layer. Rotation/idle motion is
   handled purely with CSS (see styles.css .avatar-figure).
--------------------------------------------------------- */

const BASE_FIGURE_PATHS = `
  <circle cx="100" cy="38" r="20" />
  <line x1="100" y1="58" x2="100" y2="72" />
  <path d="M70,90 C70,80 130,80 130,90 L138,225 L62,225 Z" />
  <path d="M70,92 C55,140 50,190 55,225" />
  <path d="M130,92 C145,140 150,190 145,225" />
  <path d="M85,225 L78,405 L92,405" />
  <path d="M115,225 L122,405 L108,405" />
`;

const GARMENT_LAYER_ORDER = {
  italian: ["trousers", "shirt", "jacket"],
  arabic: ["thobe", "bisht", "ghutrah"],
  mandarin: ["trousers", "mandarinShirt", "tangJacket"]
};

const GARMENT_SHAPES = {
  "italian:jacket": "M64,86 L88,100 L100,90 L112,100 L136,86 L142,222 L58,222 Z",
  "italian:shirt": "M68,90 L100,102 L132,90 L136,222 L64,222 Z",
  "italian:trousers": "M64,222 L60,408 L86,408 L92,235 L108,235 L114,408 L140,408 L136,222 Z",

  "arabic:thobe": "M66,86 L100,102 L134,86 L146,408 L54,408 Z",
  "arabic:bisht": "M52,84 L92,100 L92,300 L46,320 Z M148,84 L108,100 L108,300 L154,320 Z",
  "arabic:ghutrah": "M76,20 L124,20 L134,60 L120,110 L100,90 L80,110 L66,60 Z",

  "mandarin:tangJacket": "M70,88 L100,96 L130,88 L136,222 L64,222 Z M92,86 L108,86 L108,98 L92,98 Z",
  "mandarin:mandarinShirt": "M74,92 L100,98 L126,92 L130,222 L70,222 Z M93,90 L107,90 L107,100 L93,100 Z",
  "mandarin:trousers": "M64,222 L60,408 L86,408 L92,235 L108,235 L114,408 L140,408 L136,222 Z"
};

function garmentShapeFor(world, slot) {
  return GARMENT_SHAPES[`${world}:${slot}`] || GARMENT_SHAPES["italian:trousers"];
}

/**
 * selection: { [slotId]: garmentObject | null }
 * Returns an <svg> markup string composing the base figure
 * with whichever garments are currently selected, in the
 * correct front-to-back order for that style world.
 */
function renderAvatarSVG(worldId, selection) {
  const order = GARMENT_LAYER_ORDER[worldId] || [];
  let layers = "";

  order.forEach(slotId => {
    const garment = selection[slotId];
    if (!garment) return;
    const d = garmentShapeFor(worldId, slotId);
    layers += `<path d="${d}" fill="${garment.color}" fill-opacity="0.92" stroke="var(--ink)" stroke-width="2" />`;
  });

  return `
    <svg class="avatar-figure" viewBox="0 0 200 420" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Composed outfit preview">
      ${BASE_FIGURE_PATHS}
      ${layers}
    </svg>
  `;
}
