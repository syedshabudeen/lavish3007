# Trivara — style-world ecommerce prototype

A working prototype of the concept we discussed: a menswear site organized around
cultural **style worlds** (Italian tailoring, Arabic elegance, Mandarin heritage),
each with a **Style Studio** where a buyer mixes garments and watches the full
combination render on an animated figure — no AI, no photo shoot per combination.
It's a plain HTML/CSS/JS site, so there's nothing to install or build.

## 1. Run it (30 seconds)

**Easiest option** — just open the file:

1. Unzip the project.
2. Double-click `index.html`. It opens in your default browser and works fully —
   routing, the Style Studio, and the cart all run client-side.

**If you'd rather serve it over a local URL** (optional, useful for testing on
your phone over the same Wi-Fi, or before deploying):

```bash
cd trivara
python3 -m http.server 8080
# then open http://localhost:8080
```

or, with Node installed:

```bash
npx serve trivara
```

No build step, no `npm install`, no framework — it's intentionally dependency-free
so you (or your dev team) can read every line.

## 2. What's in the box

```
trivara/
├── index.html          Page shell: nav, fonts, script includes
├── css/
│   └── styles.css       All design tokens, layout, and animation
└── js/
    ├── data.js          Style worlds + garment catalog (edit this to add products)
    ├── avatar.js         The "animator" — base figure + garment shape layering
    └── app.js            Routing, page rendering, cart and studio logic
```

There's no backend and no database — the cart and saved looks persist in the
browser's `localStorage`, which is enough to demo and test the full flow. When
you're ready for production you'll swap `data.js` for real API calls and
`localStorage` for a real cart/session service (see section 5).

## 3. How the pages work

- **Home (`#/`)** — hero + three style-world cards, each showing a live sample
  outfit rendered on the mini avatar.
- **World page (`#/world/italian`)** — product grid for one tradition, grouped
  by garment slot (jacket / shirt / trousers, or thobe / bisht / ghutrah, etc).
  Each world defines its *own* slots in `data.js` — Arabic wear isn't forced
  into a Western jacket-shirt-trousers template.
- **Style Studio (`#/studio/italian`)** — the mix-and-match animator. Click a
  swatch to swap that garment; the figure updates instantly. Rotate/idle-motion
  buttons are pure CSS (`transform: scaleX(-1)` and a small keyframe sway) —
  there's no video or AI generation happening.
- **Cart (`#/cart`)** — line items added from any Style Studio, with remove and
  a stub checkout button.

## 4. How the "animator" actually works

This is the part worth understanding before you hand it to a dev team:

1. `avatar.js` defines one **base figure** — a simple line-art croquis (head,
   torso, arms, legs) drawn once as an SVG `<path>` set.
2. Each garment has a **shape** keyed by `world:slot` (e.g. `"arabic:bisht"`),
   defined as its own SVG path.
3. `renderAvatarSVG(worldId, selection)` layers the base figure plus whichever
   garment shapes are currently selected, in a fixed front-to-back order per
   world (see `GARMENT_LAYER_ORDER`).
4. Swapping a garment = swapping which shape is drawn in that slot. No
   inference, no photo compositing, no model calls — it's the same idea as a
   video-game character customizer.

**This prototype uses flat vector shapes as a stand-in for real garment art.**
For production you'd replace the `GARMENT_SHAPES` strings with either:
- higher-fidelity SVG illustrations per garment (still just files, an
  illustrator can produce these), or
- a 3D model per garment (glTF) rendered with Three.js on a rigged mannequin,
  for true rotation instead of the CSS flip trick used here.

The slot system, layering order, and swap logic stay identical either way —
only the asset format changes.

## 5. Extending it

**Add a new garment** — open `js/data.js` and add an object to `GARMENTS`:
```js
{ id: "it-jkt-03", world: "italian", slot: "jacket", name: "Venice wool blazer", price: 45000, color: "#4A5D52" }
```
It appears automatically in the world page grid and the Style Studio swatches.

**Add a new style world** — add an entry to `STYLE_WORLDS` with its own
`slots`, add matching entries to `GARMENT_SHAPES` and `GARMENT_LAYER_ORDER` in
`avatar.js`, then add garments for it in `GARMENTS`. The router, nav, and
studio tabs pick it up with no other code changes.

**Wire up a real backend** — replace the arrays in `data.js` with `fetch()`
calls to your product API, and replace the `localStorage` cart calls in
`app.js` with calls to your cart/session service.

**Deploy it** — since it's static files, it deploys as-is to Netlify, Vercel,
GitHub Pages, or any static host. Drag the folder into Netlify's dashboard and
it's live.

## 6. Known limitations (it's a prototype)

- Garment shapes are simplified vector silhouettes, not final art — swap these
  before shipping to customers.
- Checkout is a stub `alert()` — connect it to your real payment flow.
- No accessibility audit beyond basic focus states and alt text on the SVG —
  do a full pass before production.
- Prices are in INR (`₹`) — change `formatPrice()` in `data.js` for other
  currencies.
