/* ==========================================================================
   Iyengar's Bakery and Sweets — Product Catalog, Cart & WhatsApp Checkout
   - Plum Cake: Fixed packs (1/4, 1/2, 1 kg) with quantity selector
   - Other Cakes: Order by weight (0.5 kg to 10 kg in 0.5 kg steps) — no qty
   To update prices or add new cakes, simply edit the PRODUCTS array below.
   ========================================================================== */

const WHATSAPP_NUMBER = "918695421425"; // Country code 91 + 8695421425
const BAKERY_NAME = "Iyengar's Bakery and Sweets";
const CART_STORAGE_KEY = "iyengars-cart-v2";
const LANG_STORAGE_KEY = "iyengars-lang";

const PRODUCTS = [
  {
    id: "plum-cake",
    category: "plum",
    mode: "pack",
    featured: true,
    image: "images/Plum cake.png",
    badgeEn: "Christmas Special",
    badgeTa: "கிறிஸ்துமஸ் சிறப்பு",
    nameEn: "Traditional Plum Cake",
    nameTa: "பாரம்பரிய பிளம் கேக்",
    descEn: "Rich spiced fruit & nut plum cake baked fresh for Christmas & New Year gifting.",
    descTa: "உலர் பழங்கள் & முந்திரி நிறைந்த பாரம்பரிய கிறிஸ்துமஸ் பிளம் கேக்.",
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
    featured: false,
    image: "images/black-forest.jpg",
    badgeEn: "Fresh Cream",
    badgeTa: "ஃப்ரெஷ் கிரீம்",
    nameEn: "Black Forest Cake",
    nameTa: "பிளாக் ஃபாரஸ்ட் கேக்",
    descEn: "Soft chocolate sponge layered with fluffy whipped fresh cream, dark chocolate curls & cherries.",
    descTa: "மென்மையான சாக்லேட் ஸ்பாஞ்ச், ஃப்ரெஷ் கிரீம் & செர்ரி பழங்களுடன்.",
    pricePerKg: 600,
    minWeightKg: 0.5,
    maxWeightKg: 10,
    stepKg: 0.5,
    defaultWeightKg: 0.5,
    quickWeights: [0.5, 1, 1.5, 2]
  },
  {
    id: "white-forest",
    category: "fresh",
    mode: "weight",
    featured: false,
    image: "images/white-forest.jpg",
    badgeEn: "Fresh Cream",
    badgeTa: "ஃப்ரெஷ் கிரீம்",
    nameEn: "White Forest Cake",
    nameTa: "ஒயிட் ஃபாரஸ்ட் கேக்",
    descEn: "Light vanilla sponge finished with fresh whipped cream, white chocolate shavings & cherries.",
    descTa: "வெண்ணிலா ஸ்பாஞ்ச், ஃப்ரெஷ் கிரீம், ஒயிட் சாக்லேட் & செர்ரி அலங்காரத்துடன்.",
    pricePerKg: 600,
    minWeightKg: 0.5,
    maxWeightKg: 10,
    stepKg: 0.5,
    defaultWeightKg: 0.5,
    quickWeights: [0.5, 1, 1.5, 2]
  },
  {
    id: "red-velvet",
    category: "fresh",
    mode: "weight",
    featured: false,
    image: "images/red-velvet.jpeg",
    badgeEn: "Fresh Cream",
    badgeTa: "ஃப்ரெஷ் கிரீம்",
    nameEn: "Red Velvet Cake",
    nameTa: "ரெட் வெல்வெட் கேக்",
    descEn: "Moist red velvet sponge layered with smooth cream cheese frosting, finished with fresh whipped cream, white chocolate shavings & a touch of elegance.",
    descTa: "மென்மையான ரெட் வெல்வெட் ஸ்பாஞ்ச் அடுக்குகளுடன், சுவையான ஃப்ரெஷ் விப்ட் க்ரீம், வெள்ளை சாக்லேட் துருவல்கள் மற்றும் செர்ரிகளால் அழகாக அலங்கரிக்கப்பட்டது.",
    pricePerKg: 700,
    minWeightKg: 0.5,
    maxWeightKg: 10,
    stepKg: 0.5,
    defaultWeightKg: 0.5,
    quickWeights: [0.5, 1, 1.5, 2]
  },
  {
    id: "chocolate-cream",
    category: "classic",
    mode: "weight",
    featured: false,
    image: "images/chocolate-cream.jpg",
    badgeEn: "Crowd Favourite",
    badgeTa: "அனைவரின் விருப்பம்",
    nameEn: "Chocolate Cream Cake",
    nameTa: "சாக்லேட் கிரீம் கேக்",
    descEn: "Smooth classic chocolate cream frosting with a rich bakery finish loved by kids & adults.",
    descTa: "குழந்தைகள் முதல் பெரியவர்கள் வரை விரும்பும் சுவையான சாக்லேட் கிரீம் கேக்.",
    pricePerKg: 350,
    minWeightKg: 0.5,
    maxWeightKg: 10,
    stepKg: 0.5,
    defaultWeightKg: 0.5,
    quickWeights: [0.5, 1, 1.5, 2]
  },
  {
    id: "normal-cream",
    category: "classic",
    mode: "weight",
    featured: false,
    image: "images/normal-cream.jpg",
    badgeEn: "Since 1998 Classic",
    badgeTa: "பாரம்பரிய சுவை",
    nameEn: "Normal Cream Cake",
    nameTa: "நார்மல் கிரீம் கேக்",
    descEn: "Our nostalgic classic bakery Vannila-cream cake that Jayankondam families grew up loving.",
    descTa: "1998 முதல் ஜெயங்கொண்டம் குடும்பங்கள் விரும்பி உண்ணும் பாரம்பரிய கிரீம் கேக்.",
    pricePerKg: 300,
    minWeightKg: 0.5,
    maxWeightKg: 10,
    stepKg: 0.5,
    defaultWeightKg: 0.5,
    quickWeights: [0.5, 1, 1.5, 2]
  }
];

const CART_ICON_SVG = `
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="9" cy="21" r="1"></circle>
    <circle cx="20" cy="21" r="1"></circle>
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
  </svg>
`;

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
// Cart entries:
// - pack:   { mode: "pack", productId, weightIndex, qty }
// - weight: { mode: "weight", productId, weightKg }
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
const floatingWaBtn = document.querySelector(".floating-wa");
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
const summarySub = document.getElementById("summarySub");
const summaryPrice = document.getElementById("summaryPrice");
const sendWaBtn = document.getElementById("sendWaBtn");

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
  const clamped = Math.min(product.maxWeightKg, Math.max(product.minWeightKg, roundHalf(num)));
  return clamped;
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
  }, 3200);
}

function bumpCartBadge() {
  headerCartCount.classList.remove("bump");
  void headerCartCount.offsetWidth;
  headerCartCount.classList.add("bump");
}

// Cart actions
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
  bumpCartBadge();
  showToast(
    `✓ Added ${product.nameEn} (${wLabel}) to cart`,
    `✓ ${product.nameTa} (${wLabel}) கார்ட்டில் சேர்க்கப்பட்டது`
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
  bumpCartBadge();
  if (updated) {
    showToast(
      `✓ Updated ${product.nameEn} to ${wLabel}`,
      `✓ ${product.nameTa} எடை ${wLabel} ஆக மாற்றப்பட்டது`
    );
  } else {
    showToast(
      `✓ Added ${product.nameEn} (${wLabel}) to cart`,
      `✓ ${product.nameTa} (${wLabel}) கார்ட்டில் சேர்க்கப்பட்டது`
    );
  }
}

function updatePackQtyInCart(productId, weightIndex, delta) {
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

function removePackFromCart(productId, weightIndex) {
  cart = cart.filter(
    (item) => !(item.mode === "pack" && item.productId === productId && item.weightIndex === weightIndex)
  );
  saveCart();
  renderProducts();
  renderCart();
}

function removeWeightFromCart(productId) {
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

// Render product cards
function renderProducts() {
  const list =
    activeFilter === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeFilter);

  productGrid.innerHTML = list
    .map((p) => {
      if (p.mode === "pack") {
        // Plum Cake: Fixed packs with quantity support in cart
        const wIdx = selectedPackIndex[p.id] ?? 0;
        const activeW = p.weights[wIdx];
        const inCartQty = getPackQtyInCart(p.id, wIdx);

        const weightsHtml = p.weights
          .map(
            (w, idx) => `
            <button
              type="button"
              class="weight-btn ${idx === wIdx ? "active" : ""}"
              data-pack-id="${p.id}"
              data-pack-index="${idx}"
              aria-pressed="${idx === wIdx}"
            >
              <span class="w-name">${w.label}</span>
              <span class="w-price">₹${w.price}</span>
            </button>
          `
          )
          .join("");

        const hintHtml =
          inCartQty > 0
            ? `<span class="card-in-cart-hint">
                 <span class="lang-en">${inCartQty} in cart</span>
                 <span class="lang-ta">கார்ட்டில்: ${inCartQty}</span>
               </span>`
            : "";

        return `
          <article class="product-card ${p.featured ? "featured" : ""}">
            <div class="card-media">
              <img src="${p.image}" alt="${p.nameEn} - ${BAKERY_NAME}" loading="lazy" />
              <span class="card-badge">
                <span class="lang-en">${p.badgeEn}</span>
                <span class="lang-ta">${p.badgeTa}</span>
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
              <div class="weight-label">
                <span class="lang-en">Select Pack Size</span>
                <span class="lang-ta">பேக் அளவை தேர்வு செய்க</span>
              </div>
              <div class="weight-options">
                ${weightsHtml}
              </div>
              <div class="card-footer">
                <div class="price-block">
                  <span class="price-current">₹${activeW.price}</span>
                  <span class="price-weight">${activeW.label} pack • Pickup</span>
                  ${hintHtml}
                </div>
                <button
                  type="button"
                  class="card-wa-btn ${inCartQty > 0 ? "in-cart" : ""}"
                  data-add-pack="${p.id}"
                  data-add-pack-index="${wIdx}"
                >
                  ${CART_ICON_SVG}
                  <span class="lang-en">${inCartQty > 0 ? "Add More" : "Add to Cart"}</span>
                  <span class="lang-ta">${inCartQty > 0 ? "மேலும் சேர்" : "கார்ட்டில் சேர்"}</span>
                </button>
              </div>
            </div>
          </article>
        `;
      }

      // Other cakes: Weight-based only (0.5 kg to 10 kg in 0.5 kg steps) — no quantity selector
      const kg = selectedWeightKg[p.id] ?? p.defaultWeightKg;
      const price = calcWeightPrice(p, kg);
      const inCartItem = getWeightItemInCart(p.id);
      const inCartMatches = inCartItem && inCartItem.weightKg === kg;

      const quickChipsHtml = p.quickWeights
        .map(
          (qw) => `
          <button
            type="button"
            class="weight-btn weight-chip-sm ${qw === kg ? "active" : ""}"
            data-weight-product="${p.id}"
            data-weight-val="${qw}"
            aria-pressed="${qw === kg}"
          >
            <span class="w-name">${formatWeightKg(qw)}</span>
            <span class="w-price">₹${calcWeightPrice(p, qw)}</span>
          </button>
        `
        )
        .join("");

      const hintHtml = inCartItem
        ? `<span class="card-in-cart-hint">
             <span class="lang-en">In cart: ${formatWeightKg(inCartItem.weightKg)}</span>
             <span class="lang-ta">கார்ட்டில்: ${formatWeightKg(inCartItem.weightKg)}</span>
           </span>`
        : "";

      const btnLabelEn = inCartItem
        ? inCartMatches
          ? "Added ✓"
          : "Update Weight"
        : "Add to Cart";
      const btnLabelTa = inCartItem
        ? inCartMatches
          ? "சேர்க்கப்பட்டது ✓"
          : "எடை மாற்று"
        : "கார்ட்டில் சேர்";

      return `
        <article class="product-card">
          <div class="card-media">
            <img src="${p.image}" alt="${p.nameEn} - ${BAKERY_NAME}" loading="lazy" />
            <span class="card-badge">
              <span class="lang-en">${p.badgeEn}</span>
              <span class="lang-ta">${p.badgeTa}</span>
            </span>
            <span class="card-rate-pill">₹${p.pricePerKg}/kg</span>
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
            <div class="weight-label">
              <span class="lang-en">Select Weight (₹${p.pricePerKg}/kg)</span>
              <span class="lang-ta">எடையை தேர்வு செய்க (₹${p.pricePerKg}/கிலோ)</span>
            </div>
            <div class="weight-options">
              ${quickChipsHtml}
            </div>
            <div class="custom-weight-row">
              <span class="custom-weight-lbl">
                <span class="lang-en">Custom weight</span>
                <span class="lang-ta">விருப்ப எடை</span>
              </span>
              <div class="weight-stepper">
                <button
                  type="button"
                  data-wstep-product="${p.id}"
                  data-wstep-delta="-0.5"
                  aria-label="Decrease weight by 0.5 kg"
                  ${kg <= p.minWeightKg ? "disabled" : ""}
                >−</button>
                <span class="weight-stepper-val">${formatWeightKg(kg)}</span>
                <button
                  type="button"
                  data-wstep-product="${p.id}"
                  data-wstep-delta="0.5"
                  aria-label="Increase weight by 0.5 kg"
                  ${kg >= p.maxWeightKg ? "disabled" : ""}
                >+</button>
              </div>
            </div>
            <div class="card-footer">
              <div class="price-block">
                <span class="price-current">₹${price}</span>
                <span class="price-weight">${formatWeightKg(kg)} • Pickup</span>
                ${hintHtml}
              </div>
              <button
                type="button"
                class="card-wa-btn ${inCartItem ? "in-cart" : ""}"
                data-add-weight-cake="${p.id}"
              >
                ${CART_ICON_SVG}
                <span class="lang-en">${btnLabelEn}</span>
                <span class="lang-ta">${btnLabelTa}</span>
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// Render cart badge, floating bar, drawer items & WhatsApp checkout link
function renderCart() {
  const { totalCount, totalPrice } = getCartTotals();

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
            <div class="cart-item-info">
              <div class="cart-item-top">
                <h4 class="cart-item-name">
                  <span class="lang-en">${p.nameEn}</span>
                  <span class="lang-ta">${p.nameTa}</span>
                </h4>
                <button
                  type="button"
                  class="cart-item-remove"
                  data-remove-pack="${p.id}"
                  data-remove-pack-index="${item.weightIndex}"
                  aria-label="Remove ${p.nameEn}"
                >&times;</button>
              </div>
              <div class="cart-item-meta">${w.label} pack • ₹${w.price} each</div>
              <div class="cart-item-bottom">
                <div class="cart-qty">
                  <button
                    type="button"
                    data-pack-qty-id="${p.id}"
                    data-pack-qty-index="${item.weightIndex}"
                    data-pack-qty-delta="-1"
                    aria-label="Decrease quantity"
                  >−</button>
                  <span>${item.qty}</span>
                  <button
                    type="button"
                    data-pack-qty-id="${p.id}"
                    data-pack-qty-index="${item.weightIndex}"
                    data-pack-qty-delta="1"
                    aria-label="Increase quantity"
                  >+</button>
                </div>
                <span class="cart-item-subtotal">₹${lineTotal}</span>
              </div>
            </div>
          </div>
        `;
      }

      // Weight-based cake row in cart (adjust weight directly, no quantity!)
      const lineTotal = calcWeightPrice(p, item.weightKg);
      return `
        <div class="cart-item">
          <img class="cart-item-img" src="${p.image}" alt="${p.nameEn}" />
          <div class="cart-item-info">
            <div class="cart-item-top">
              <h4 class="cart-item-name">
                <span class="lang-en">${p.nameEn}</span>
                <span class="lang-ta">${p.nameTa}</span>
              </h4>
              <button
                type="button"
                class="cart-item-remove"
                data-remove-weight="${p.id}"
                aria-label="Remove ${p.nameEn}"
              >&times;</button>
            </div>
            <div class="cart-item-meta">₹${p.pricePerKg}/kg • ${isTamilMode() ? "எடையை மாற்றவும்" : "Adjust weight"}</div>
            <div class="cart-item-bottom">
              <div class="cart-qty cart-weight-ctrl">
                <button
                  type="button"
                  data-cart-w-id="${p.id}"
                  data-cart-w-delta="-0.5"
                  aria-label="Decrease weight"
                >−</button>
                <span>${formatWeightKg(item.weightKg)}</span>
                <button
                  type="button"
                  data-cart-w-id="${p.id}"
                  data-cart-w-delta="0.5"
                  aria-label="Increase weight"
                >+</button>
              </div>
              <span class="cart-item-subtotal">₹${lineTotal}</span>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  summarySub.textContent = isTamilMode()
    ? `${cart.length} வகை கேக் • கடையில் பெற்றுக்கொள்ள`
    : `${totalCount} item${totalCount === 1 ? "" : "s"} • Store Pickup`;
  summaryPrice.textContent = `₹${totalPrice}`;
  sendWaBtn.href = buildWhatsAppUrl();
}

function buildWhatsAppUrl() {
  const { totalCount, totalPrice } = getCartTotals();
  if (cart.length === 0) {
    return `https://wa.me/${WHATSAPP_NUMBER}`;
  }

  const ta = isTamilMode();
  const dateText = formatDisplayDate(pickupDate.value);
  const name = customerName.value.trim();
  const note = cakeNote.value.trim();

  const lines = ta
    ? [
        `வணக்கம் ஐயங்கார் பேக்கரி & ஸ்வீட்ஸ்!`,
        `நான் *கடையில் பெற்றுக்கொள்ள* கீழ்க்காணும் கேக்குகளை ஆர்டர் செய்ய விரும்புகிறேன்:`,
        ``
      ]
    : [
        `Hello ${BAKERY_NAME}!`,
        `I would like to place a *Store Pickup* order:`,
        ``
      ];

  cart.forEach((item, index) => {
    const p = getProductById(item.productId);
    const itemName = ta ? `${p.nameTa} (${p.nameEn})` : p.nameEn;

    if (item.mode === "pack") {
      const w = p.weights[item.weightIndex];
      const lineTotal = w.price * item.qty;
      lines.push(`${index + 1}. ${itemName} — ${w.waLabel} pack × ${item.qty} = ₹${lineTotal}`);
    } else {
      const lineTotal = calcWeightPrice(p, item.weightKg);
      lines.push(`${index + 1}. ${itemName} — ${formatWeightKgWa(item.weightKg)} (₹${p.pricePerKg}/kg) = ₹${lineTotal}`);
    }
  });

  lines.push(``);
  lines.push(
    ta
      ? `*மொத்தத் தொகை: ₹${totalPrice}*`
      : `*Estimated Total (${totalCount} item${totalCount === 1 ? "" : "s"}): ₹${totalPrice}*`
  );

  if (dateText) lines.push(ta ? `• பெறும் தேதி: ${dateText}` : `• Pickup Date: ${dateText}`);
  if (pickupTime.value) lines.push(ta ? `• நேரம்: ${pickupTime.value}` : `• Preferred Time: ${pickupTime.value}`);
  if (name) lines.push(ta ? `• பெயர்: ${name}` : `• Name: ${name}`);
  if (note) lines.push(ta ? `• குறிப்பு: ${note}` : `• Cake Message / Note: ${note}`);

  lines.push(``);
  lines.push(
    ta
      ? `ஆர்டர் மற்றும் நேரத்தை உறுதி செய்யவும். நன்றி!`
      : `Please confirm availability & pickup time. Thank you!`
  );

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

// Drawer controls
function openCartDrawer() {
  if (!pickupDate.value) {
    pickupDate.value = "2026-12-25";
  }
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

// Event Listeners — Product Grid
productGrid.addEventListener("click", (e) => {
  // Plum cake pack selector
  const packBtn = e.target.closest("[data-pack-id]");
  if (packBtn) {
    selectedPackIndex[packBtn.dataset.packId] = Number(packBtn.dataset.packIndex);
    renderProducts();
    return;
  }

  // Add Plum cake pack to cart
  const addPackBtn = e.target.closest("[data-add-pack]");
  if (addPackBtn) {
    addPackToCart(addPackBtn.dataset.addPack, Number(addPackBtn.dataset.addPackIndex));
    return;
  }

  // Weight cake quick chip
  const chipBtn = e.target.closest("[data-weight-product]");
  if (chipBtn) {
    const p = getProductById(chipBtn.dataset.weightProduct);
    if (p) {
      selectedWeightKg[p.id] = clampWeight(p, Number(chipBtn.dataset.weightVal));
      renderProducts();
    }
    return;
  }

  // Weight cake custom stepper (− / + 0.5 kg)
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

  // Add / update weight cake in cart
  const addWeightBtn = e.target.closest("[data-add-weight-cake]");
  if (addWeightBtn) {
    const pid = addWeightBtn.dataset.addWeightCake;
    setWeightCakeInCart(pid, selectedWeightKg[pid]);
  }
});

// Event Listeners — Cart Drawer
cartItemsEl.addEventListener("click", (e) => {
  const packQtyBtn = e.target.closest("[data-pack-qty-id]");
  if (packQtyBtn) {
    updatePackQtyInCart(
      packQtyBtn.dataset.packQtyId,
      Number(packQtyBtn.dataset.packQtyIndex),
      Number(packQtyBtn.dataset.packQtyDelta)
    );
    return;
  }

  const cartWeightBtn = e.target.closest("[data-cart-w-id]");
  if (cartWeightBtn) {
    adjustWeightInCart(
      cartWeightBtn.dataset.cartWId,
      Number(cartWeightBtn.dataset.cartWDelta)
    );
    return;
  }

  const removePackBtn = e.target.closest("[data-remove-pack]");
  if (removePackBtn) {
    removePackFromCart(
      removePackBtn.dataset.removePack,
      Number(removePackBtn.dataset.removePackIndex)
    );
    return;
  }

  const removeWeightBtn = e.target.closest("[data-remove-weight]");
  if (removeWeightBtn) {
    removeWeightFromCart(removeWeightBtn.dataset.removeWeight);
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

// Category filter buttons
document.querySelectorAll(".filter-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    activeFilter = pill.dataset.filter;
    document.querySelectorAll(".filter-pill").forEach((btn) => {
      const isActive = btn === pill;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    renderProducts();
  });
});

// Language switcher (English or Tamil only)
function setLanguage(lang) {
  const safeLang = lang === "ta" ? "ta" : "en";
  document.body.dataset.lang = safeLang;
  document.documentElement.lang = safeLang;
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.setLang === safeLang);
  });
  try {
    localStorage.setItem(LANG_STORAGE_KEY, safeLang);
  } catch (_) {
    // Ignore storage errors
  }
  renderCart();
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.setLang));
});

// Restore saved language if available
try {
  const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
  if (savedLang && ["en", "ta"].includes(savedLang)) {
    setLanguage(savedLang);
  } else if (savedLang) {
    localStorage.setItem(LANG_STORAGE_KEY, "en");
  }
} catch (_) {
  // Ignore
}

// Initial render
if (!pickupDate.value) pickupDate.value = "2026-12-25";
syncDateChips();
renderProducts();
renderCart();

/* Greeting popup with confetti */
(function () {
  var pop = document.getElementById('greetPop');
  if (!pop) return;

  // Only show until 5 Jan 2027
  if (new Date() >= new Date(2027, 0, 6)) return;

  var KEY = 'ibsGreet2027';
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var closeBtn = document.getElementById('greetClose');
  var popper = document.getElementById('greetPopper');
  var cta = document.getElementById('greetCta');
  var lastFocus = null;

  /* ---------- Confetti ---------- */
  var cv, ctx, W, H, parts = [], raf = null, showerUntil = 0;
  var COLORS = ['#D7263D', '#F4B63E', '#2E9E5B', '#FFE9A8', '#E8618C', '#3AA6D9', '#ffffff'];

  function ensureCanvas() {
    if (cv) return;
    cv = document.createElement('canvas');
    cv.className = 'greet-confetti';
    cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    ctx = cv.getContext('2d');
    sizeCanvas();
    window.addEventListener('resize', sizeCanvas);
  }
  function sizeCanvas() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function piece(x, y, vx, vy) {
    return {
      x: x, y: y, vx: vx, vy: vy,
      w: 6 + Math.random() * 6, h: 4 + Math.random() * 5,
      rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.35,
      ph: Math.random() * 6.28,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
      round: Math.random() < 0.25
    };
  }

  function burst() {
    var s = Math.max(0.7, Math.min(1.3, H / 800));
    for (var side = 0; side < 2; side++) {
      var x = side === 0 ? 0 : W;
      var base = side === 0 ? -Math.PI / 3 : -2 * Math.PI / 3;  // aim up and toward the centre
      for (var i = 0; i < 70; i++) {
        var a = base + (Math.random() - 0.5) * 0.7;
        var sp = (11 + Math.random() * 11) * s;
        parts.push(piece(x, H, Math.cos(a) * sp, Math.sin(a) * sp));
      }
    }
  }

  function fire() {
    if (reduce) return;
    ensureCanvas();
    burst();
    showerUntil = Math.max(showerUntil, Date.now() + 4000);
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function tick() {
    ctx.clearRect(0, 0, W, H);
    if (Date.now() < showerUntil) {
      for (var n = 0; n < 2; n++) {
        parts.push(piece(Math.random() * W, -12, (Math.random() - 0.5) * 1.5, 2 + Math.random() * 2.5));
      }
    }
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i];
      p.vy += 0.16;
      p.vx *= 0.992;
      if (p.vy > 6) p.vy *= 0.97;          // air drag, so pieces drift down
      p.ph += 0.06;
      p.x += p.vx + Math.sin(p.ph) * 0.7;
      p.y += p.vy;
      p.rot += p.vr;
      if (p.y > H + 20) { parts.splice(i, 1); continue; }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.c;
      if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.w / 2.2, 0, 6.2832); ctx.fill(); }
      else { ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); }
      ctx.restore();
    }
    if (parts.length || Date.now() < showerUntil) raf = requestAnimationFrame(tick);
    else { raf = null; ctx.clearRect(0, 0, W, H); }
  }

  /* ---------- Popup ---------- */
  function openPop() {
    lastFocus = document.activeElement;
    pop.hidden = false;
    pop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('greet-lock');
    requestAnimationFrame(function () { pop.classList.add('is-open'); });
    closeBtn.focus();
    document.addEventListener('keydown', onKey);
    setTimeout(fire, 350);
  }

  function closePop() {
    pop.classList.remove('is-open');
    pop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('greet-lock');
    try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
    setTimeout(function () { pop.hidden = true; }, 250);
    document.removeEventListener('keydown', onKey);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function onKey(e) {
    if (e.key === 'Escape') { closePop(); return; }
    if (e.key !== 'Tab') return;
    var f = [closeBtn, popper, cta];
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  closeBtn.addEventListener('click', closePop);
  cta.addEventListener('click', closePop);
  popper.addEventListener('click', fire);
  pop.addEventListener('click', function (e) { if (e.target === pop) closePop(); });

  setTimeout(openPop, 800);
})();

/* Christmas decorations: snow, lights and baubles */
(function () {
  // Only show from Dec 1 to Jan 5. Delete this block to keep it on all year.
  var now = new Date(), m = now.getMonth(), d = now.getDate();
  if (!(m === 11 || (m === 0 && d <= 5))) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var COLORS = ['#D7263D', '#F4B63E', '#2E9E5B', '#FFE9A8', '#E8618C'];

  /* ---- Lights and baubles under the header ---- */
  var header = document.querySelector('.site-header');
  var lights;
  if (header) {
    lights = document.createElement('div');
    lights.className = 'xmas-lights';
    lights.setAttribute('aria-hidden', 'true');
    header.appendChild(lights);
  }

  function buildLights() {
    if (!lights) return;
    lights.innerHTML = '';
    var w = window.innerWidth;
    var gap = w < 700 ? 34 : 46;
    var count = Math.floor(w / gap);
    var i, el;
    for (i = 0; i < count; i++) {
      el = document.createElement('span');
      el.className = 'xl-bulb';
      el.style.left = (i * gap + gap / 2 - 5) + 'px';
      el.style.top = (i % 2 ? 14 : 6) + 'px';
      el.style.setProperty('--c', COLORS[i % COLORS.length]);
      el.style.setProperty('--len', (i % 2 ? 14 : 6) + 'px');
      el.style.animationDelay = ((i * 0.37) % 2).toFixed(2) + 's';
      lights.appendChild(el);
    }
    if (w >= 700) {
      var n = w >= 1100 ? 5 : 3;
      for (i = 0; i < n; i++) {
        el = document.createElement('span');
        el.className = 'xl-bauble';
        el.style.left = (((i + 0.5) / n) * w - 17) + 'px';
        el.style.setProperty('--len', (26 + (i % 3) * 14) + 'px');
        el.style.animationDelay = (-i * 0.9) + 's';
        var ball = document.createElement('span');
        ball.className = 'xl-ball';
        ball.style.setProperty('--c', COLORS[(i * 2) % 3]); // red, gold, green
        el.appendChild(ball);
        lights.appendChild(el);
      }
    }
  }
  buildLights();
  var rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt); rt = setTimeout(buildLights, 200);
  });

  /* ---- Snowfall ---- */
  if (reduce) return;

  var canvas = document.createElement('canvas');
  canvas.className = 'xmas-snow-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  var ctx = canvas.getContext('2d');

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'xmas-toggle';
  btn.textContent = '❄';
  btn.title = 'Snow on / off';
  btn.setAttribute('aria-label', 'Turn snow on or off');

  var on = true;
  try { if (localStorage.getItem('ibsSnow') === 'off') on = false; } catch (e) {}
  btn.setAttribute('aria-pressed', String(on));
  document.body.appendChild(btn);

  var W, H, flakes = [], raf = null;

  function size() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var target = Math.max(35, Math.min(90, Math.round(W / 16)));
    while (flakes.length < target) flakes.push(makeFlake(true));
    flakes.length = target;
  }

  function makeFlake(randomY) {
    var r = 1.5 + Math.random() * 3;
    return {
      x: Math.random() * (W || 1000),
      y: randomY ? Math.random() * (H || 800) : -10,
      r: r,
      vy: 0.5 + r * 0.28,
      amp: 10 + Math.random() * 20,
      ph: Math.random() * 6.28,
      sp: 0.004 + Math.random() * 0.01
    };
  }

  function frame() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.strokeStyle = 'rgba(110,140,180,0.5)';
    ctx.lineWidth = 0.8;
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.vy;
      f.ph += f.sp * 16;
      var x = f.x + Math.sin(f.ph) * f.amp * 0.3;
      if (f.y > H + 10) { flakes[i] = makeFlake(false); continue; }
      ctx.beginPath();
      ctx.arc(x, f.y, f.r, 0, 6.2832);
      ctx.fill();
      ctx.stroke();
    }
    raf = requestAnimationFrame(frame);
  }

  function start() { if (!raf) raf = requestAnimationFrame(frame); canvas.style.display = ''; }
  function stop()  { if (raf) cancelAnimationFrame(raf); raf = null; ctx.clearRect(0, 0, W, H); canvas.style.display = 'none'; }

  size();
  window.addEventListener('resize', size);
  if (on) start(); else stop();

  btn.addEventListener('click', function () {
    on = !on;
    btn.setAttribute('aria-pressed', String(on));
    try { localStorage.setItem('ibsSnow', on ? 'on' : 'off'); } catch (e) {}
    if (on) start(); else stop();
  });
})();
