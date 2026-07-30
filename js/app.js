/* ---------------------------------------------------------
   STATE
--------------------------------------------------------- */
const app = document.getElementById("app");
const cartCountEl = document.getElementById("cart-count");

function loadCart() {
  try { return JSON.parse(localStorage.getItem("trivara_cart")) || []; }
  catch (e) { return []; }
}
function saveCart(cart) {
  localStorage.setItem("trivara_cart", JSON.stringify(cart));
  updateCartCount();
}
function updateCartCount() {
  cartCountEl.textContent = loadCart().length;
}

function loadLooks() {
  try { return JSON.parse(localStorage.getItem("trivara_looks")) || []; }
  catch (e) { return []; }
}
function saveLooks(looks) {
  localStorage.setItem("trivara_looks", JSON.stringify(looks));
}

/* ---------------------------------------------------------
   ROUTER
--------------------------------------------------------- */
function router() {
  const hash = location.hash || "#/";
  const parts = hash.replace(/^#\//, "").split("/").filter(Boolean);

  if (parts.length === 0) return renderHome();
  if (parts[0] === "world" && parts[1]) return renderWorld(parts[1]);
  if (parts[0] === "studio" && parts[1]) return renderStudio(parts[1]);
  if (parts[0] === "cart") return renderCart();

  renderHome();
}
window.addEventListener("hashchange", router);
window.addEventListener("DOMContentLoaded", () => {
  router();
  updateCartCount();
});

/* ---------------------------------------------------------
   HOME PAGE
--------------------------------------------------------- */
function renderHome() {
  document.body.removeAttribute("data-world");

  app.innerHTML = `
    <section class="hero">
      <p class="eyebrow">Menswear, three traditions</p>
      <h1>Three tailoring<br>traditions.<br><em>One wardrobe.</em></h1>
      <p class="hero-sub">Choose a style world, build the outfit piece by piece, and watch the full
      combination take shape on the figure before you buy a single item.</p>
    </section>

    <section class="world-grid">
      ${STYLE_WORLDS.map(w => `
        <a class="world-card" href="#/world/${w.id}" style="--card-accent:${w.accent}; --card-accent-soft:${w.accentSoft}">
          <div class="world-card-figure">${renderAvatarSVG(w.id, sampleSelection(w.id))}</div>
          <div class="world-card-body">
            <h2>${w.name}</h2>
            <p>${w.tagline}</p>
            <span class="link-arrow">Explore the world →</span>
          </div>
        </a>
      `).join("")}
    </section>
  `;
}

function sampleSelection(worldId) {
  const world = getWorld(worldId);
  const selection = {};
  world.slots.forEach(slot => {
    const options = getGarmentsFor(worldId, slot.id);
    if (options.length) selection[slot.id] = options[0];
  });
  return selection;
}

/* ---------------------------------------------------------
   STYLE WORLD PAGE — product grid for one tradition
--------------------------------------------------------- */
function renderWorld(worldId) {
  const world = getWorld(worldId);
  if (!world) return renderHome();
  document.body.setAttribute("data-world", world.id);

  app.innerHTML = `
    <section class="world-header" style="--card-accent:${world.accent}; --card-accent-soft:${world.accentSoft}">
      <p class="eyebrow">Style world</p>
      <h1>${world.name}</h1>
      <p class="world-desc">${world.description}</p>
      <a class="btn btn-primary" href="#/studio/${world.id}">Open the Style Studio →</a>
    </section>

    ${world.slots.map(slot => `
      <section class="product-section">
        <h2>${slot.label}</h2>
        <div class="product-grid">
          ${getGarmentsFor(world.id, slot.id).map(g => `
            <div class="product-card">
              <div class="product-swatch" style="background:${g.color}"></div>
              <p class="product-name">${g.name}</p>
              <p class="product-price">${formatPrice(g.price)}</p>
            </div>
          `).join("")}
        </div>
      </section>
    `).join("")}
  `;
}

/* ---------------------------------------------------------
   STYLE STUDIO — the mix-and-match animator
--------------------------------------------------------- */
let studioSelection = {};
let studioWorldId = null;

function renderStudio(worldId) {
  const world = getWorld(worldId);
  if (!world) return renderHome();
  document.body.setAttribute("data-world", world.id);

  studioWorldId = world.id;
  studioSelection = sampleSelection(world.id);

  app.innerHTML = `
    <section class="studio" style="--card-accent:${world.accent}; --card-accent-soft:${world.accentSoft}">
      <p class="eyebrow">Style Studio</p>
      <h1>${world.name}</h1>

      <div class="studio-tabs">
        ${STYLE_WORLDS.map(w => `
          <a href="#/studio/${w.id}" class="tab ${w.id === world.id ? "tab-active" : ""}">${w.name}</a>
        `).join("")}
      </div>

      <div class="studio-layout">
        <div class="avatar-stage">
          <div id="avatar-mount" class="avatar-mount"></div>
          <div class="avatar-controls">
            <button id="btn-rotate" aria-label="Rotate figure"><i class="icon">⟳</i></button>
            <button id="btn-sway" aria-label="Play idle motion"><i class="icon">▶</i></button>
            <button id="btn-reset" aria-label="Reset pose"><i class="icon">↺</i></button>
          </div>
          <p class="stage-caption">Composed look — click controls to rotate or animate</p>
        </div>

        <div class="picker-panel">
          ${world.slots.map(slot => `
            <div class="picker-group">
              <p class="picker-label">${slot.label}</p>
              <div class="swatch-row" data-slot="${slot.id}">
                ${getGarmentsFor(world.id, slot.id).map(g => `
                  <button class="swatch ${studioSelection[slot.id] && studioSelection[slot.id].id === g.id ? "swatch-active" : ""}"
                          style="background:${g.color}"
                          data-slot="${slot.id}" data-garment="${g.id}"
                          title="${g.name} — ${formatPrice(g.price)}"></button>
                `).join("")}
              </div>
            </div>
          `).join("")}

          <div class="studio-summary">
            <p id="studio-total">Total: ${formatPrice(currentTotal())}</p>
            <div class="studio-actions">
              <button id="btn-save-look" class="btn btn-secondary">Save this look</button>
              <button id="btn-add-cart" class="btn btn-primary">Add outfit to cart →</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  mountAvatar();
  wireStudioEvents();
}

function currentTotal() {
  return Object.values(studioSelection).reduce((sum, g) => sum + (g ? g.price : 0), 0);
}

function mountAvatar() {
  document.getElementById("avatar-mount").innerHTML = renderAvatarSVG(studioWorldId, studioSelection);
}

function wireStudioEvents() {
  document.querySelectorAll(".swatch").forEach(btn => {
    btn.addEventListener("click", () => {
      const slot = btn.dataset.slot;
      const garment = GARMENTS.find(g => g.id === btn.dataset.garment);
      studioSelection[slot] = garment;

      document.querySelectorAll(`.swatch-row[data-slot="${slot}"] .swatch`).forEach(s => s.classList.remove("swatch-active"));
      btn.classList.add("swatch-active");

      mountAvatar();
      document.getElementById("studio-total").textContent = "Total: " + formatPrice(currentTotal());
    });
  });

  const stage = document.getElementById("avatar-mount");
  document.getElementById("btn-rotate").addEventListener("click", () => {
    stage.classList.toggle("is-flipped");
  });
  document.getElementById("btn-sway").addEventListener("click", () => {
    stage.classList.toggle("is-swaying");
  });
  document.getElementById("btn-reset").addEventListener("click", () => {
    stage.classList.remove("is-flipped", "is-swaying");
  });

  document.getElementById("btn-save-look").addEventListener("click", () => {
    const looks = loadLooks();
    looks.push({ world: studioWorldId, selection: studioSelection, savedAt: Date.now() });
    saveLooks(looks);
    flashButton("btn-save-look", "Saved ✓");
  });

  document.getElementById("btn-add-cart").addEventListener("click", () => {
    const cart = loadCart();
    Object.values(studioSelection).forEach(g => { if (g) cart.push(g); });
    saveCart(cart);
    flashButton("btn-add-cart", "Added ✓");
  });
}

function flashButton(id, text) {
  const btn = document.getElementById(id);
  const original = btn.textContent;
  btn.textContent = text;
  setTimeout(() => { btn.textContent = original; }, 1200);
}

/* ---------------------------------------------------------
   CART PAGE
--------------------------------------------------------- */
function renderCart() {
  document.body.removeAttribute("data-world");
  const cart = loadCart();
  const total = cart.reduce((sum, g) => sum + g.price, 0);

  app.innerHTML = `
    <section class="cart-page">
      <p class="eyebrow">Your selection</p>
      <h1>Cart</h1>

      ${cart.length === 0 ? `<p class="empty-state">Nothing here yet. Visit a <a href="#/">style world</a> to start building a look.</p>` : `
        <div class="cart-list">
          ${cart.map((g, i) => `
            <div class="cart-row">
              <div class="cart-swatch" style="background:${g.color}"></div>
              <div class="cart-info">
                <p class="product-name">${g.name}</p>
                <p class="product-price">${formatPrice(g.price)}</p>
              </div>
              <button class="btn btn-text" data-index="${i}">Remove</button>
            </div>
          `).join("")}
        </div>
        <div class="cart-total">
          <p>Total</p>
          <p>${formatPrice(total)}</p>
        </div>
        <button class="btn btn-primary" id="btn-checkout">Checkout →</button>
      `}
    </section>
  `;

  document.querySelectorAll(".cart-row button[data-index]").forEach(btn => {
    btn.addEventListener("click", () => {
      const cart = loadCart();
      cart.splice(Number(btn.dataset.index), 1);
      saveCart(cart);
      renderCart();
    });
  });

  const checkoutBtn = document.getElementById("btn-checkout");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      alert("This is a prototype — plug in your real checkout flow here.");
    });
  }
}
