/* ---------------------------------------------------------
   STYLE WORLDS
   Each world defines its accent color and which garment
   "slots" exist for that tradition — worlds are NOT forced
   into the same shirt/jacket/trousers template.
--------------------------------------------------------- */
const STYLE_WORLDS = [
  {
    id: "italian",
    name: "Italian tailoring",
    tagline: "Sartorial ease from the Amalfi coast to Milan ateliers.",
    description: "Soft-shouldered jackets, open collars, trousers cut to break just once. Built for a slower, warmer register of formality.",
    accent: "#6B2737",
    accentSoft: "#F1E1E1",
    slots: [
      { id: "jacket", label: "Jacket" },
      { id: "shirt", label: "Shirt" },
      { id: "trousers", label: "Trousers" }
    ]
  },
  {
    id: "arabic",
    name: "Arabic elegance",
    tagline: "Flowing silhouettes cut from souk-born tradition.",
    description: "Floor-length thobes and open bishts in fine wool and cotton, finished with hand-worked trim along the collar and cuff.",
    accent: "#A9762F",
    accentSoft: "#F3E9D7",
    slots: [
      { id: "thobe", label: "Thobe" },
      { id: "bisht", label: "Bisht" },
      { id: "ghutrah", label: "Ghutrah" }
    ]
  },
  {
    id: "mandarin",
    name: "Mandarin heritage",
    tagline: "Structured collars and quiet ceremony.",
    description: "Stand-collar jackets and frog-buttoned tunics, cut close through the body in the Tang-suit tradition.",
    accent: "#2E6B58",
    accentSoft: "#E1EAE5",
    slots: [
      { id: "tangJacket", label: "Tang jacket" },
      { id: "mandarinShirt", label: "Mandarin shirt" },
      { id: "trousers", label: "Trousers" }
    ]
  }
];

/* ---------------------------------------------------------
   GARMENTS
   Each garment belongs to one world + one slot, and carries
   a color used both for its swatch and its avatar overlay.
--------------------------------------------------------- */
const GARMENTS = [
  // Italian
  { id: "it-jkt-01", world: "italian", slot: "jacket", name: "Portofino unstructured blazer", price: 42000, color: "#6B2737" },
  { id: "it-jkt-02", world: "italian", slot: "jacket", name: "Como linen jacket", price: 38500, color: "#3E4C59" },
  { id: "it-shirt-01", world: "italian", slot: "shirt", name: "Capri open-collar shirt", price: 9800, color: "#E7E0CF" },
  { id: "it-shirt-02", world: "italian", slot: "shirt", name: "Positano linen shirt", price: 10200, color: "#C9D2CB" },
  { id: "it-trs-01", world: "italian", slot: "trousers", name: "Milano pleated trouser", price: 15600, color: "#2C2A26" },
  { id: "it-trs-02", world: "italian", slot: "trousers", name: "Sorrento chino", price: 13400, color: "#B7A788" },

  // Arabic
  { id: "ar-tho-01", world: "arabic", slot: "thobe", name: "Riyadh formal thobe", price: 28000, color: "#F4F1E8" },
  { id: "ar-tho-02", world: "arabic", slot: "thobe", name: "Muscat wool thobe", price: 31000, color: "#5B4636" },
  { id: "ar-bis-01", world: "arabic", slot: "bisht", name: "Ceremonial gold-trim bisht", price: 52000, color: "#A9762F" },
  { id: "ar-bis-02", world: "arabic", slot: "bisht", name: "Midnight wool bisht", price: 47000, color: "#20242B" },
  { id: "ar-ght-01", world: "arabic", slot: "ghutrah", name: "Classic white ghutrah", price: 4200, color: "#FBFAF6" },
  { id: "ar-ght-02", world: "arabic", slot: "ghutrah", name: "Shemagh check ghutrah", price: 4600, color: "#8B3A3A" },

  // Mandarin
  { id: "mn-tj-01", world: "mandarin", slot: "tangJacket", name: "Jade-frog Tang jacket", price: 33500, color: "#2E6B58" },
  { id: "mn-tj-02", world: "mandarin", slot: "tangJacket", name: "Lacquer red Tang jacket", price: 34500, color: "#8C2A2A" },
  { id: "mn-ms-01", world: "mandarin", slot: "mandarinShirt", name: "Stand-collar silk shirt", price: 12800, color: "#EDE3C8" },
  { id: "mn-ms-02", world: "mandarin", slot: "mandarinShirt", name: "Ink-grey mandarin shirt", price: 12000, color: "#3B3B3B" },
  { id: "mn-trs-01", world: "mandarin", slot: "trousers", name: "Straight silk trouser", price: 16200, color: "#20242B" },
  { id: "mn-trs-02", world: "mandarin", slot: "trousers", name: "Jade straight trouser", price: 15800, color: "#3E5C4E" }
];

function getWorld(id) {
  return STYLE_WORLDS.find(w => w.id === id);
}

function getGarmentsFor(worldId, slotId) {
  return GARMENTS.filter(g => g.world === worldId && g.slot === slotId);
}

function formatPrice(paise) {
  return "₹" + paise.toLocaleString("en-IN");
}
