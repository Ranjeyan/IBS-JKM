/* ==========================================================================
   Iyengar's Bakery & Sweets — New Year 2027 Minimal Redesign
   - Live countdown to Jan 1, 2027 00:00 IST
   - Plum Cake: Fixed packs (1/4, 1/2, 1 kg) with quantity selector
   - Cream Cakes (incl. Red Velvet): Order by weight (0.5 – 10 kg), no qty
   - Multi-item Bag + 50% UPI advance preview + WhatsApp checkout
   - Strictly English OR Tamil toggle
   ========================================================================== */

const WHATSAPP_NUMBER = "918695421425";
const BAKERY_NAME = "Iyengar's Bakery and Sweets";
const CART_STORAGE_KEY = "iyengars-2027-bag-v1";
const LANG_STORAGE_KEY = "iyengars-2027-lang";
const NEW_YEAR_TARGET = new Date("2027-01-01T00:00:00+05:30").getTime();

const PRODUCTS = [
  {
    id: "plum-cake",
    category: "plum",
    mode: "pack",
    image: "images/plum-cake-branded.png",
    tagEn: "Festive Pack",
    tagTa: "சிறப்பு பேக்",
    nameEn: "Traditional Plum Cake",
    nameTa: "பாரம்பரிய பிளம் கேக்",
    descEn: "Rich spiced fruit & cashew plum cake baked fresh for New Year gifting.",
    descTa: "உலர் பழங்கள் & முந்திரி நிறைந்த பாரம்பரிய பிளம் கேக்.",
    defaultWeightIndex: 1, // 1/2 kg
    weights: [
      { label: "¼ kg", waLabel: "1/4 kg", price: 100 },
      { label: "½ kg", waLabel: "1/2 kg", price: 200 },
      { label: "1 kg", waLabel: "1 kg", price: 400 }
    ]
  },
  {
    id: "black-forest",
    category: "fresh",
    mode: "weight",
    image: "images/black-forest.jpg",
    tagEn: "Fresh Cream",
    tagTa: "ஃப்ரெஷ் கிரீம்",
    nameEn: "Black Forest",
    nameTa: "பிளாக் ஃபாரஸ்ட்",
    descEn: "Moist chocolate sponge layered with whipped fresh cream, dark curls & cherries.",
    descTa: "மென்மையான சாக்லேட் ஸ்பாஞ்ச், ஃப்ரெஷ் கிரீம் & செர்ரி பழங்களுடன்.",
    pricePerKg: 600,
    minWeightKg: 0.5,
    maxWeightKg: 10,
    defaultWeightKg: 0.5,
    quickWeights: [0.5, 1, 1.5, 2]
  },
  {
    id: "white-forest",
    category: "fresh",
    mode: "weight",
    image: "images/white-forest.jpg",
    tagEn: "Fresh Cream",
    tagTa: "ஃப்ரெஷ் கிரீம்",
    nameEn: "White Forest",
    nameTa: "ஒயிட் ஃபாரஸ்ட்",
    descEn: "Light vanilla sponge wrapped in fresh whipped cream, white chocolate shavings & cherries.",
    descTa: "வெண்ணிலா ஸ்பாஞ்ச், ஃப்ரெஷ் கிரீம், ஒயிட் சாக்லேட் & செர்ரி அலங்காரத்துடன்.",
    pricePerKg: 600,
    minWeightKg: 0.5,
    maxWeightKg: 10,
    defaultWeightKg: 0.5,
    quickWeights: [0.5, 1, 1.5, 2]
  },
  {
    id: "red-velvet",
    category: "fresh",
    mode: "weight",
    image: "images/red-velvet.jpg",
    tagEn: "Signature",
    tagTa: "சிறப்பு கேக்",
    nameEn: "Red Velvet",
    nameTa: "ரெட் வெல்வெட்",
    descEn: "Velvety cocoa-crimson sponge finished with silky cream cheese frosting & white chocolate.",
    descTa: "மென்மையான ரெட் வெல்வெட் ஸ்பாஞ்ச், கிரீம் சீஸ் & வெள்ளை சாக்லேட் அலங்காரத்துடன்.",
    pricePerKg: 700,
    minWeightKg: 0.5,
    maxWeightKg: 10,
    defaultWeightKg: 0.5,
    quickWeights: [0.5, 1, 1.5, 2]
  },
  {
    id: "chocolate-cream",
    category: "classic",
    mode: "weight",
    image: "images/chocolate-cream.jpg",
    tagEn: "Classic Cream",
    tagTa: "கிளாசிக் கிரீம்",
    nameEn: "Chocolate Cream",
    nameTa: "சாக்லேட் கிரீம்",
    descEn: "Smooth classic milk-chocolate cream frosting with glossy glaze loved by every generation.",
    descTa: "குழந்தைகள் முதல் பெரியவர்கள் வரை விரும்பும் சுவையான சாக்லேட் கிரீம் கேக்.",
    pricePerKg: 350,
    minWeightKg: 0.5,
    maxWeightKg: 10,
    defaultWeightKg: 0.5,
    quickWeights: [0.5, 1, 1.5, 2]
  },
  {
    id: "normal-cream",
    category: "classic",
    mode: "weight",
    image: "images/normal-cream.jpg",
    tagEn: "Since 1998",
    tagTa: "1998 பாரம்பரியம்",
    nameEn: "Normal Cream Cake",
    nameTa: "நார்மல் கிரீம் கேக்",
    descEn: "Our nostalgic classic vanilla-cream bakery cake crafted for Jayankondam families since 1998.",
    descTa: "1998 முதல் ஜெயங்கொண்டம் குடும்பங்கள் விரும்பும் பாரம்பரிய வெண்ணிலா கிரீம் கேக்.",
    pricePerKg: 300,
    minWeightKg: 0.5,
    maxWeightKg: 10,
    defaultWeightKg: 0.5,
    quickWeights: [0.5, 1, 1.5, 2]
  }
];

// State
const selectedPackIndex = {};
const selectedWeightKg = {};
PRODUCTS.forEach((p) => {
  if (p.mode === "pack") {
    selectedPackIndex[p.id] = p.defaultWeightIndex;
  } else {
    selectedWeightKg[p.id] = p.defaultWeightKg;
  }
});

let activeFilter = "all";
let cart = loadCart();
let toastTimer = null;

// DOM Elements
const productGrid = document.getElementById("productGrid");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const headerCartCount = document.getElementById("headerCartCount");
const floatingCartBar = document.getElementById("floatingCartBar");
const fcbCount = document.getElementById("fcbCount");
const fcbTotal = document.getElementById("fcbTotal");
const floatingWaBtn = document.getElementById("floatingWaBtn");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartEmpty = document.getElementById("cartEmpty");
const cartItemsWrap = document.getElementById("cartItemsWrap");
const cartItemsEl = document.getElementById("cartItems");
const cartFooter = document.getElementById("cartFooter");
const clearCartBtn = document.getElementById("clearCartBtn");
const browseFromCartBtn = document.getElementById("browseFromCartBtn");
const addMoreCakesBtn = document.getElementById("addMoreCakesBtn");
const cartToast = document.getElementById("cartToast");
const cartToastText = document.getElementById("cartToastText");
const toastViewCartBtn = document.getElementById("toastViewCartBtn");
const pickupDate = document.getElementById("pickupDate");
const pickupTime = document.getElementById("pickupTime");
const customerName = document.getElementById("customerName");
const cakeNote = document.getElementById("cakeNote");
const summaryPrice = document.getElementById("summaryPrice");
const summaryAdvance = document.getElementById("summaryAdvance");
const summaryBalance = document.getElementById("summaryBalance");
const sendWaBtn = document.getElementById("sendWaBtn");

// Countdown Elements
const countdownBlock = document.getElementById("countdownBlock");
const countdownGrid = document.getElementById("countdownGrid");
const cdDays = document.getElementById("cdDays");
const cdHours = document.getElementById("cdHours");
const cdMins = document.getElementById("cdMins");
const cdSecs = document.getElementById("cdSecs");

// Live Countdown to New Year 2027 (IST)
function updateCountdown() {
  const now = Date.now();
  const diff = NEW_YEAR_TARGET - now;

  if (diff <= 0) {
    countdownGrid.innerHTML = `<div class="countdown-arrived">${
      isTamilMode()
        ? "இனிய புத்தாண்டு 2027 நல்வாழ்த்துகள் ✨"
        : "Happy New Year 2027 ✨"
    }</div>`;
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  if (cdDays) cdDays.textContent = String(days).padStart(2, "0");
  if (cdHours) cdHours.textContent = String(hours).padStart(2, "0");
  if (cdMins) cdMins.textContent = String(mins).padStart(2, "0");
  if (cdSecs) cdSecs.textContent = String(secs).padStart(2, "0");
}

// Helpers
function isTamilMode() {
  return document.body.dataset.lang === "ta";
}

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function roundHalf(val) {
  return Math.round(val * 2) / 2;
}

function clampWeight(product, val) {
  const num = Number(val);
  if (!Number.isFinite(num)) return product.defaultWeightKg;
  return Math.min(product.maxWeightKg, Math.max(product.minWeightKg, roundHalf(num)));
}

function formatWeightKg(kg) {
  if (kg === 0.5) return "½ kg";
  return Number.isInteger(kg) ? `${kg} kg` : `${kg.toFixed(1)} kg`;
}

function formatWeightKgWa(kg) {
  if (kg === 0.5) return "1/2 kg";
  return Number.isInteger(kg) ? `${kg} kg` : `${kg.toFixed(1)} kg`;
}

function calcWeightPrice(product, kg) {
  return Math.round(product.pricePerKg * kg);
}

function calcAdvance(total) {
  return Math.round(total * 0.5);
}

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => {
      const p = getProductById(item.productId);
      if (!p) return false;
      if (p.mode === "pack") {
        return item.mode === "pack" && p.weights[item.weightIndex] && item.qty > 0;
      }
      return item.mode === "weight" && Number(item.weightKg) >= p.minWeightKg;
    });
  } catch (_) {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (_) {
    // Ignore storage errors
  }
}

function getPackQtyInCart(productId, weightIndex) {
  const found = cart.find(
    (item) => item.mode === "pack" && item.productId === productId && item.weightIndex === weightIndex
  );
  return found ? found.qty : 0;
}

function getWeightItemInCart(productId) {
  return cart.find((item) => item.mode === "weight" && item.productId === productId) || null;
}

function getCartTotals() {
  let totalCount = 0;
  let totalPrice = 0;
  cart.forEach((item) => {
    const p = getProductById(item.productId);
    if (!p) return;
    if (p.mode === "pack") {
      const w = p.weights[item.weightIndex];
      if (!w) return;
      totalCount += item.qty;
      totalPrice += w.price * item.qty;
    } else {
      totalCount += 1;
      totalPrice += calcWeightPrice(p, item.weightKg);
    }
  });
  return { totalCount, totalPrice };
}

function formatDisplayDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function showToast(textEn, textTa) {
  cartToastText.textContent = isTamilMode() ? textTa : textEn;
  cartToast.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    cartToast.hidden = true;
  }, 3000);
}

function bumpBadge() {
  headerCartCount.classList.remove("bump");
  void headerCartCount.offsetWidth;
  headerCartCount.classList.add("bump");
}

// Cart Actions
function addPackToCart(productId, weightIndex) {
  const product = getProductById(productId);
  if (!product || product.mode !== "pack" || !product.weights[weightIndex]) return;

  const existing = cart.find(
    (item) => item.mode === "pack" && item.productId === productId && item.weightIndex === weightIndex
  );
  if (existing) {
    existing.qty = Math.min(25, existing.qty + 1);
  } else {
    cart.push({ mode: "pack", productId, weightIndex, qty: 1 });
  }

  const wLabel = product.weights[weightIndex].label;
  saveCart();
  renderProducts();
  renderCart();
  bumpBadge();
  showToast(
    `Added ${product.nameEn} (${wLabel})`,
    `${product.nameTa} (${wLabel}) சேர்க்கப்பட்டது`
  );
}

function setWeightCakeInCart(productId, weightKg) {
  const product = getProductById(productId);
  if (!product || product.mode !== "weight") return;

  const safeKg = clampWeight(product, weightKg);
  const existing = getWeightItemInCart(productId);
  let updated = false;

  if (existing) {
    existing.weightKg = safeKg;
    updated = true;
  } else {
    cart.push({ mode: "weight", productId, weightKg: safeKg });
  }

  const wLabel = formatWeightKg(safeKg);
  saveCart();
  renderProducts();
  renderCart();
  bumpBadge();
  if (updated) {
    showToast(
      `Updated ${product.nameEn} to ${wLabel}`,
      `${product.nameTa} எடை ${wLabel} ஆக மாற்றப்பட்டது`
    );
  } else {
    showToast(
      `Added ${product.nameEn} (${wLabel})`,
      `${product.nameTa} (${wLabel}) சேர்க்கப்பட்டது`
    );
  }
}

function updatePackQty(productId, weightIndex, delta) {
  const idx = cart.findIndex(
    (item) => item.mode === "pack" && item.productId === productId && item.weightIndex === weightIndex
  );
  if (idx === -1) return;

  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  } else if (cart[idx].qty > 25) {
    cart[idx].qty = 25;
  }

  saveCart();
  renderProducts();
  renderCart();
}

function adjustWeightInCart(productId, deltaKg) {
  const idx = cart.findIndex((item) => item.mode === "weight" && item.productId === productId);
  if (idx === -1) return;
  const p = getProductById(productId);
  if (!p) return;

  const nextKg = roundHalf(cart[idx].weightKg + deltaKg);
  if (nextKg < p.minWeightKg) {
    cart.splice(idx, 1);
  } else {
    cart[idx].weightKg = Math.min(p.maxWeightKg, nextKg);
    selectedWeightKg[productId] = cart[idx].weightKg;
  }

  saveCart();
  renderProducts();
  renderCart();
}

function removePack(productId, weightIndex) {
  cart = cart.filter(
    (item) => !(item.mode === "pack" && item.productId === productId && item.weightIndex === weightIndex)
  );
  saveCart();
  renderProducts();
  renderCart();
}

function removeWeight(productId) {
  cart = cart.filter((item) => !(item.mode === "weight" && item.productId === productId));
  saveCart();
  renderProducts();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  renderProducts();
  renderCart();
}

// Render Product Cards
function renderProducts() {
  const list =
    activeFilter === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeFilter);

  productGrid.innerHTML = list
    .map((p) => {
      if (p.mode === "pack") {
        const wIdx = selectedPackIndex[p.id] ?? 0;
        const activeW = p.weights[wIdx];
        const inCartQty = getPackQtyInCart(p.id, wIdx);

        const optionsHtml = p.weights
          .map(
            (w, idx) => `
            <button
              type="button"
              class="option-chip ${idx === wIdx ? "active" : ""}"
              data-pack-id="${p.id}"
              data-pack-index="${idx}"
              aria-pressed="${idx === wIdx}"
            >
              <span class="o-wt">${w.label}</span>
              <span class="o-pr">₹${w.price}</span>
            </button>
          `
          )
          .join("");

        return `
          <article class="product-card">
            <div class="card-media">
              <img src="${p.image}" alt="${p.nameEn} - ${BAKERY_NAME}" loading="lazy" />
              <span class="card-tag">
                <span class="lang-en">${p.tagEn}</span>
                <span class="lang-ta">${p.tagTa}</span>
              </span>
            </div>
            <div class="card-body">
              <h3 class="card-title">
                <span class="lang-en">${p.nameEn}</span>
                <span class="lang-ta">${p.nameTa}</span>
              </h3>
              <p class="card-desc">
                <span class="lang-en">${p.descEn}</span>
                <span class="lang-ta">${p.descTa}</span>
              </p>
              <div class="selector-label">
                <span class="lang-en">Pack Size</span>
                <span class="lang-ta">பேக் அளவு</span>
              </div>
              <div class="option-row">${optionsHtml}</div>
              <div class="card-foot">
                <div class="price-wrap">
                  <span class="price-main">₹${activeW.price}</span>
                  <span class="price-note ${inCartQty > 0 ? "price-in-bag" : ""}">
                    ${
                      inCartQty > 0
                        ? `<span class="lang-en">${inCartQty} in bag</span><span class="lang-ta">கார்ட்டில்: ${inCartQty}</span>`
                        : `<span class="lang-en">${activeW.label} pack</span><span class="lang-ta">${activeW.label} பேக்</span>`
                    }
                  </span>
                </div>
                <button
                  type="button"
                  class="add-btn ${inCartQty > 0 ? "added" : ""}"
                  data-add-pack="${p.id}"
                  data-add-pack-index="${wIdx}"
                >
                  <span class="lang-en">${inCartQty > 0 ? "+ Add More" : "Add to Bag"}</span>
                  <span class="lang-ta">${inCartQty > 0 ? "+ மேலும்" : "சேர்க்க"}</span>
                </button>
              </div>
            </div>
          </article>
        `;
      }

      // Weight-only cake (no quantity selector)
      const kg = selectedWeightKg[p.id] ?? p.defaultWeightKg;
      const price = calcWeightPrice(p, kg);
      const inCartItem = getWeightItemInCart(p.id);
      const matchesCart = inCartItem && inCartItem.weightKg === kg;

      const quickHtml = p.quickWeights
        .map(
          (qw) => `
          <button
            type="button"
            class="option-chip ${qw === kg ? "active" : ""}"
            data-weight-product="${p.id}"
            data-weight-val="${qw}"
            aria-pressed="${qw === kg}"
          >
            <span class="o-wt">${formatWeightKg(qw)}</span>
            <span class="o-pr">₹${calcWeightPrice(p, qw)}</span>
          </button>
        `
        )
        .join("");

      const btnEn = inCartItem ? (matchesCart ? "In Bag ✓" : "Update") : "Add to Bag";
      const btnTa = inCartItem ? (matchesCart ? "சேர்ந்தது ✓" : "மாற்றுக") : "சேர்க்க";

      return `
        <article class="product-card">
          <div class="card-media">
            <img src="${p.image}" alt="${p.nameEn} - ${BAKERY_NAME}" loading="lazy" />
            <span class="card-tag">
              <span class="lang-en">${p.tagEn}</span>
              <span class="lang-ta">${p.tagTa}</span>
            </span>
            <span class="card-rate">₹${p.pricePerKg} / kg</span>
          </div>
          <div class="card-body">
            <h3 class="card-title">
              <span class="lang-en">${p.nameEn}</span>
              <span class="lang-ta">${p.nameTa}</span>
            </h3>
            <p class="card-desc">
              <span class="lang-en">${p.descEn}</span>
              <span class="lang-ta">${p.descTa}</span>
            </p>
            <div class="selector-label">
              <span class="lang-en">Choose Weight</span>
              <span class="lang-ta">எடையை தேர்வு செய்க</span>
            </div>
            <div class="option-row">${quickHtml}</div>
            <div class="weight-row">
              <span class="weight-row-lbl">
                <span class="lang-en">Custom weight</span>
                <span class="lang-ta">விருப்ப எடை</span>
              </span>
              <div class="stepper">
                <button
                  type="button"
                  data-wstep-product="${p.id}"
                  data-wstep-delta="-0.5"
                  aria-label="Decrease weight"
                  ${kg <= p.minWeightKg ? "disabled" : ""}
                >−</button>
                <span class="stepper-val">${formatWeightKg(kg)}</span>
                <button
                  type="button"
                  data-wstep-product="${p.id}"
                  data-wstep-delta="0.5"
                  aria-label="Increase weight"
                  ${kg >= p.maxWeightKg ? "disabled" : ""}
                >+</button>
              </div>
            </div>
            <div class="card-foot">
              <div class="price-wrap">
                <span class="price-main">₹${price}</span>
                <span class="price-note ${inCartItem ? "price-in-bag" : ""}">
                  ${
                    inCartItem
                      ? `<span class="lang-en">In bag: ${formatWeightKg(inCartItem.weightKg)}</span><span class="lang-ta">கார்ட்டில்: ${formatWeightKg(inCartItem.weightKg)}</span>`
                      : `<span>${formatWeightKg(kg)}</span>`
                  }
                </span>
              </div>
              <button
                type="button"
                class="add-btn ${inCartItem ? "added" : ""}"
                data-add-weight-cake="${p.id}"
              >
                <span class="lang-en">${btnEn}</span>
                <span class="lang-ta">${btnTa}</span>
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// Render Bag Drawer & WhatsApp Checkout Link
function renderCart() {
  const { totalCount, totalPrice } = getCartTotals();
  const advance = calcAdvance(totalPrice);
  const balance = totalPrice - advance;

  headerCartCount.textContent = String(totalCount);
  fcbCount.textContent = String(totalCount);
  fcbTotal.textContent = `₹${totalPrice}`;

  if (cart.length > 0) {
    floatingCartBar.hidden = false;
    if (floatingWaBtn) floatingWaBtn.style.display = "none";
    cartEmpty.hidden = true;
    cartItemsWrap.hidden = false;
    cartFooter.hidden = false;
  } else {
    floatingCartBar.hidden = true;
    if (floatingWaBtn) floatingWaBtn.style.display = "";
    cartEmpty.hidden = false;
    cartItemsWrap.hidden = true;
    cartFooter.hidden = true;
  }

  cartItemsEl.innerHTML = cart
    .map((item) => {
      const p = getProductById(item.productId);
      if (item.mode === "pack") {
        const w = p.weights[item.weightIndex];
        const lineTotal = w.price * item.qty;

        return `
          <div class="cart-item">
            <img class="cart-item-img" src="${p.image}" alt="${p.nameEn}" />
            <div>
              <div class="cart-item-top">
                <h4 class="cart-item-name">
                  <span class="lang-en">${p.nameEn}</span>
                  <span class="lang-ta">${p.nameTa}</span>
                </h4>
                <button
                  type="button"
                  class="cart-remove"
                  data-remove-pack="${p.id}"
                  data-remove-pack-index="${item.weightIndex}"
                  aria-label="Remove ${p.nameEn}"
                >&times;</button>
              </div>
              <div class="cart-item-meta">${w.label} pack · ₹${w.price} each</div>
              <div class="cart-item-bottom">
                <div class="stepper">
                  <button type="button" data-pack-qty-id="${p.id}" data-pack-qty-index="${item.weightIndex}" data-pack-qty-delta="-1" aria-label="Decrease quantity">−</button>
                  <span class="stepper-val">${item.qty}</span>
                  <button type="button" data-pack-qty-id="${p.id}" data-pack-qty-index="${item.weightIndex}" data-pack-qty-delta="1" aria-label="Increase quantity">+</button>
                </div>
                <span class="cart-item-subtotal">₹${lineTotal}</span>
              </div>
            </div>
          </div>
        `;
      }

      const lineTotal = calcWeightPrice(p, item.weightKg);
      return `
        <div class="cart-item">
          <img class="cart-item-img" src="${p.image}" alt="${p.nameEn}" />
          <div>
            <div class="cart-item-top">
              <h4 class="cart-item-name">
                <span class="lang-en">${p.nameEn}</span>
                <span class="lang-ta">${p.nameTa}</span>
              </h4>
              <button
                type="button"
                class="cart-remove"
                data-remove-weight="${p.id}"
                aria-label="Remove ${p.nameEn}"
              >&times;</button>
            </div>
            <div class="cart-item-meta">₹${p.pricePerKg}/kg · ${isTamilMode() ? "எடையை மாற்றவும்" : "Adjust weight"}</div>
            <div class="cart-item-bottom">
              <div class="stepper">
                <button type="button" data-cart-w-id="${p.id}" data-cart-w-delta="-0.5" aria-label="Decrease weight">−</button>
                <span class="stepper-val">${formatWeightKg(item.weightKg)}</span>
                <button type="button" data-cart-w-id="${p.id}" data-cart-w-delta="0.5" aria-label="Increase weight">+</button>
              </div>
              <span class="cart-item-subtotal">₹${lineTotal}</span>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  summaryPrice.textContent = `₹${totalPrice}`;
  summaryAdvance.textContent = `₹${advance}`;
  summaryBalance.textContent = `₹${balance}`;
  sendWaBtn.href = buildWhatsAppUrl();
}

function buildWhatsAppUrl() {
  const { totalCount, totalPrice } = getCartTotals();
  if (cart.length === 0) return `https://wa.me/${WHATSAPP_NUMBER}`;

  const advance = calcAdvance(totalPrice);
  const balance = totalPrice - advance;
  const ta = isTamilMode();
  const dateText = formatDisplayDate(pickupDate.value);
  const name = customerName.value.trim();
  const note = cakeNote.value.trim();

  const lines = ta
    ? [
        `வணக்கம் ஐயங்கார் பேக்கரி & ஸ்வீட்ஸ்!`,
        `*புத்தாண்டு 2027* — கடையில் பெற்றுக்கொள்ள ஆர்டர்:`,
        ``
      ]
    : [
        `Hello ${BAKERY_NAME}!`,
        `*New Year 2027* — Store Pickup Order:`,
        ``
      ];

  cart.forEach((item, i) => {
    const p = getProductById(item.productId);
    const label = ta ? `${p.nameTa} (${p.nameEn})` : p.nameEn;
    if (item.mode === "pack") {
      const w = p.weights[item.weightIndex];
      const sub = w.price * item.qty;
      lines.push(`${i + 1}. ${label} — ${w.waLabel} pack × ${item.qty} = ₹${sub}`);
    } else {
      const sub = calcWeightPrice(p, item.weightKg);
      lines.push(`${i + 1}. ${label} — ${formatWeightKgWa(item.weightKg)} (₹${p.pricePerKg}/kg) = ₹${sub}`);
    }
  });

  lines.push(``);
  if (ta) {
    lines.push(`*மொத்தம்: ₹${totalPrice}*`);
    lines.push(`• உறுதி செய்ய 50% முன்பணம்: ₹${advance}`);
    lines.push(`• கடையில் மீதித் தொகை: ₹${balance}`);
  } else {
    lines.push(`*Estimated Total (${totalCount} item${totalCount === 1 ? "" : "s"}): ₹${totalPrice}*`);
    lines.push(`• 50% Advance to Confirm: ₹${advance}`);
    lines.push(`• Balance at Pickup: ₹${balance}`);
  }

  if (dateText) lines.push(ta ? `• பெறும் தேதி: ${dateText}` : `• Pickup Date: ${dateText}`);
  if (pickupTime.value) lines.push(ta ? `• நேரம்: ${pickupTime.value}` : `• Preferred Time: ${pickupTime.value}`);
  if (name) lines.push(ta ? `• பெயர்: ${name}` : `• Name: ${name}`);
  if (note) lines.push(ta ? `• குறிப்பு: ${note}` : `• Cake Message / Note: ${note}`);

  lines.push(``);
  lines.push(
    ta
      ? `தயவுசெய்து இருப்பு & UPI விவரங்களை பகிரவும். நன்றி!`
      : `Please confirm availability and share your UPI details for the advance. Thank you!`
  );

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

// Drawer Controls
function openCartDrawer() {
  if (!pickupDate.value) pickupDate.value = "2026-12-31";
  syncDateChips();
  renderCart();

  cartBackdrop.hidden = false;
  cartBackdrop.setAttribute("aria-hidden", "false");
  openCartBtn.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
  cartToast.hidden = true;
}

function closeCartDrawer() {
  cartBackdrop.hidden = true;
  cartBackdrop.setAttribute("aria-hidden", "true");
  openCartBtn.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

function syncDateChips() {
  document.querySelectorAll(".date-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.date === pickupDate.value);
  });
}

// Listeners — Product Grid
productGrid.addEventListener("click", (e) => {
  const packBtn = e.target.closest("[data-pack-id]");
  if (packBtn) {
    selectedPackIndex[packBtn.dataset.packId] = Number(packBtn.dataset.packIndex);
    renderProducts();
    return;
  }

  const addPackBtn = e.target.closest("[data-add-pack]");
  if (addPackBtn) {
    addPackToCart(addPackBtn.dataset.addPack, Number(addPackBtn.dataset.addPackIndex));
    return;
  }

  const chipBtn = e.target.closest("[data-weight-product]");
  if (chipBtn) {
    const p = getProductById(chipBtn.dataset.weightProduct);
    if (p) {
      selectedWeightKg[p.id] = clampWeight(p, Number(chipBtn.dataset.weightVal));
      renderProducts();
    }
    return;
  }

  const stepBtn = e.target.closest("[data-wstep-product]");
  if (stepBtn) {
    const p = getProductById(stepBtn.dataset.wstepProduct);
    if (p) {
      const current = selectedWeightKg[p.id] ?? p.defaultWeightKg;
      selectedWeightKg[p.id] = clampWeight(p, current + Number(stepBtn.dataset.wstepDelta));
      renderProducts();
    }
    return;
  }

  const addWeightBtn = e.target.closest("[data-add-weight-cake]");
  if (addWeightBtn) {
    const pid = addWeightBtn.dataset.addWeightCake;
    setWeightCakeInCart(pid, selectedWeightKg[pid]);
  }
});

// Listeners — Bag Drawer
cartItemsEl.addEventListener("click", (e) => {
  const pq = e.target.closest("[data-pack-qty-id]");
  if (pq) {
    updatePackQty(pq.dataset.packQtyId, Number(pq.dataset.packQtyIndex), Number(pq.dataset.packQtyDelta));
    return;
  }

  const cw = e.target.closest("[data-cart-w-id]");
  if (cw) {
    adjustWeightInCart(cw.dataset.cartWId, Number(cw.dataset.cartWDelta));
    return;
  }

  const rp = e.target.closest("[data-remove-pack]");
  if (rp) {
    removePack(rp.dataset.removePack, Number(rp.dataset.removePackIndex));
    return;
  }

  const rw = e.target.closest("[data-remove-weight]");
  if (rw) {
    removeWeight(rw.dataset.removeWeight);
  }
});

openCartBtn.addEventListener("click", openCartDrawer);
floatingCartBar.addEventListener("click", openCartDrawer);
toastViewCartBtn.addEventListener("click", openCartDrawer);
closeCartBtn.addEventListener("click", closeCartDrawer);
clearCartBtn.addEventListener("click", clearCart);
browseFromCartBtn.addEventListener("click", closeCartDrawer);
addMoreCakesBtn.addEventListener("click", closeCartDrawer);

cartBackdrop.addEventListener("click", (e) => {
  if (e.target === cartBackdrop) closeCartDrawer();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !cartBackdrop.hidden) closeCartDrawer();
});

document.querySelectorAll(".date-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    pickupDate.value = chip.dataset.date;
    syncDateChips();
    renderCart();
  });
});

[pickupDate, pickupTime, customerName, cakeNote].forEach((el) => {
  el.addEventListener("input", () => {
    if (el === pickupDate) syncDateChips();
    sendWaBtn.href = buildWhatsAppUrl();
  });
  el.addEventListener("change", () => {
    if (el === pickupDate) syncDateChips();
    sendWaBtn.href = buildWhatsAppUrl();
  });
});

// Category Tabs
document.querySelectorAll(".filter-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    activeFilter = tab.dataset.filter;
    document.querySelectorAll(".filter-tab").forEach((t) => {
      const isActive = t === tab;
      t.classList.toggle("active", isActive);
      t.setAttribute("aria-selected", String(isActive));
    });
    renderProducts();
  });
});

// Language Switcher (English or Tamil only)
function setLanguage(lang) {
  const safe = lang === "ta" ? "ta" : "en";
  document.body.dataset.lang = safe;
  document.documentElement.lang = safe;
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.setLang === safe);
  });
  try {
    localStorage.setItem(LANG_STORAGE_KEY, safe);
  } catch (_) {
    // Ignore
  }
  updateCountdown();
  renderCart();
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.setLang));
});

try {
  const saved = localStorage.getItem(LANG_STORAGE_KEY);
  if (saved && ["en", "ta"].includes(saved)) {
    setLanguage(saved);
  }
} catch (_) {
  // Ignore
}

// Initial Render
if (!pickupDate.value) pickupDate.value = "2026-12-31";
syncDateChips();
updateCountdown();
setInterval(updateCountdown, 1000);
renderProducts();
renderCart();
