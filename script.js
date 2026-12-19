/* ==========================================================================
   Iyengar's Bakery and Sweets — Product Catalog & WhatsApp Order Builder
   To update prices or add new cakes, simply edit the PRODUCTS array below.
   ========================================================================== */

const WHATSAPP_NUMBER = "918695421425"; // Country code 91 + 8695421425
const BAKERY_NAME = "Iyengar's Bakery and Sweets";

const PRODUCTS = [
  {
    id: "plum-cake",
    category: "plum",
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
    featured: false,
    image: "images/black-forest.jpg",
    badgeEn: "Fresh Cream",
    badgeTa: "ஃப்ரெஷ் கிரீம்",
    nameEn: "Black Forest Cake",
    nameTa: "பிளாக் ஃபாரஸ்ட் கேக்",
    descEn: "Soft chocolate sponge layered with fluffy whipped fresh cream, dark chocolate curls",
    descTa: "மென்மையான சாக்லேட் ஸ்பாஞ்ச், ஃப்ரெஷ் கிரீம் & செர்ரி பழங்களுடன்.",
    defaultWeightIndex: 0, // 1/2 kg
    weights: [
      { label: "½ kg", waLabel: "1/2 kg", price: 300 },
      { label: "1 kg", waLabel: "1 kg", price: 600 }
    ]
  },
  {
    id: "white-forest",
    category: "fresh",
    featured: false,
    image: "images/white-forest.jpg",
    badgeEn: "Fresh Cream",
    badgeTa: "ஃப்ரெஷ் கிரீம்",
    nameEn: "White Forest Cake",
    nameTa: "ஒயிட் ஃபாரஸ்ட் கேக்",
    descEn: "Light vanilla sponge finished with fresh whipped cream, white chocolate shavings & cherries.",
    descTa: "வெண்ணிலா ஸ்பாஞ்ச், ஃப்ரெஷ் கிரீம், ஒயிட் சாக்லேட் & செர்ரி அலங்காரத்துடன்.",
    defaultWeightIndex: 0, // 1/2 kg
    weights: [
      { label: "½ kg", waLabel: "1/2 kg", price: 300 },
      { label: "1 kg", waLabel: "1 kg", price: 600 }
    ]
  },
  {
    id: "chocolate-cream",
    category: "classic",
    featured: false,
    image: "images/chocolate-cream.jpg",
    badgeEn: "Crowd Favourite",
    badgeTa: "அனைவரின் விருப்பம்",
    nameEn: "Chocolate Cream Cake",
    nameTa: "சாக்லேட் கிரீம் கேக்",
    descEn: "Smooth classic chocolate cream frosting with a rich bakery finish loved by kids & adults.",
    descTa: "குழந்தைகள் முதல் பெரியவர்கள் வரை விரும்பும் சுவையான சாக்லேட் கிரீம் கேக்.",
    defaultWeightIndex: 0, // 1/2 kg
    weights: [
      { label: "½ kg", waLabel: "1/2 kg", price: 175 },
      { label: "1 kg", waLabel: "1 kg", price: 350 }
    ]
  },
  {
    id: "normal-cream",
    category: "classic",
    featured: false,
    image: "images/normal-cream.jpg",
    badgeEn: "Since 1998 Classic",
    badgeTa: "பாரம்பரிய சுவை",
    nameEn: "Normal Cream Cake",
    nameTa: "நார்மல் கிரீம் கேக்",
    descEn: "Our nostalgic classic bakery butter-cream cake that Jayankondam families grew up loving.",
    descTa: "1998 முதல் ஜெயங்கொண்டம் குடும்பங்கள் விரும்பி உண்ணும் பாரம்பரிய கிரீம் கேக்.",
    defaultWeightIndex: 0, // 1/2 kg
    weights: [
      { label: "½ kg", waLabel: "1/2 kg", price: 150 },
      { label: "1 kg", waLabel: "1 kg", price: 300 }
    ]
  }
];

const WA_ICON_SVG = `
  <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="currentColor">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.42 1.3-1.96 1.38-.51.08-1.14.11-1.84-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.21-4.96-4.4-.15-.19-1.19-1.58-1.19-3.01 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.82 2.02.9 2.17.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.3-.13.59.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.19.73-.85.93-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38z"/>
  </svg>
`;

// State
const selectedWeights = {};
PRODUCTS.forEach((p) => {
  selectedWeights[p.id] = p.defaultWeightIndex;
});

let activeFilter = "all";
let modalProduct = null;
let modalWeightIndex = 0;
let modalQty = 1;

// DOM Elements
const productGrid = document.getElementById("productGrid");
const orderModal = document.getElementById("orderModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalTitle = document.getElementById("modalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");
const modalWeights = document.getElementById("modalWeights");
const qtyDisplay = document.getElementById("qtyDisplay");
const qtyMinus = document.getElementById("qtyMinus");
const qtyPlus = document.getElementById("qtyPlus");
const pickupDate = document.getElementById("pickupDate");
const pickupTime = document.getElementById("pickupTime");
const customerName = document.getElementById("customerName");
const cakeNote = document.getElementById("cakeNote");
const summarySub = document.getElementById("summarySub");
const summaryPrice = document.getElementById("summaryPrice");
const sendWaBtn = document.getElementById("sendWaBtn");

// Format date cleanly for WhatsApp message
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

// Render product cards
function renderProducts() {
  const list =
    activeFilter === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeFilter);

  productGrid.innerHTML = list
    .map((p) => {
      const wIdx = selectedWeights[p.id] ?? 0;
      const activeW = p.weights[wIdx];

      const weightsHtml = p.weights
        .map(
          (w, idx) => `
          <button
            type="button"
            class="weight-btn ${idx === wIdx ? "active" : ""}"
            data-product-id="${p.id}"
            data-weight-index="${idx}"
            aria-pressed="${idx === wIdx}"
          >
            <span class="w-name">${w.label}</span>
            <span class="w-price">₹${w.price}</span>
          </button>
        `
        )
        .join("");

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
              <span class="lang-en">Select Weight</span>
              <span class="lang-ta">எடையை தேர்வு செய்க</span>
            </div>
            <div class="weight-options">
              ${weightsHtml}
            </div>
            <div class="card-footer">
              <div class="price-block">
                <span class="price-current">₹${activeW.price}</span>
                <span class="price-weight">${activeW.label} • Pickup</span>
              </div>
              <button
                type="button"
                class="card-wa-btn"
                data-order-id="${p.id}"
              >
                ${WA_ICON_SVG}
                <span class="lang-en">Order on WhatsApp</span>
                <span class="lang-ta">ஆர்டர்</span>
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// Product grid interactions (delegated)
productGrid.addEventListener("click", (e) => {
  const weightBtn = e.target.closest(".weight-btn");
  if (weightBtn) {
    const pid = weightBtn.dataset.productId;
    const wIdx = Number(weightBtn.dataset.weightIndex);
    selectedWeights[pid] = wIdx;
    renderProducts();
    return;
  }

  const orderBtn = e.target.closest("[data-order-id]");
  if (orderBtn) {
    openOrderModal(orderBtn.dataset.orderId);
  }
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

// Language switcher
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const lang = btn.dataset.setLang;
    document.body.dataset.lang = lang;
    document.documentElement.lang = lang === "ta" ? "ta" : "en";
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b === btn);
    });
    try {
      localStorage.setItem("iyengars-lang", lang);
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
  });
});

// Restore saved language if available (English or Tamil only)
try {
  const savedLang = localStorage.getItem("iyengars-lang");
  if (savedLang && ["en", "ta"].includes(savedLang)) {
    document.body.dataset.lang = savedLang;
    document.documentElement.lang = savedLang === "ta" ? "ta" : "en";
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.setLang === savedLang);
    });
  } else if (savedLang) {
    localStorage.setItem("iyengars-lang", "en");
  }
} catch (_) {
  // Ignore
}

// Modal logic
function openOrderModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  modalProduct = product;
  modalWeightIndex = selectedWeights[productId] ?? 0;
  modalQty = 1;
  qtyDisplay.textContent = "1";

  // Pre-select Christmas Dec 25 if today is before Dec 25, else default blank/today
  if (!pickupDate.value) {
    pickupDate.value = "2026-12-25";
  }
  syncDateChips();

  modalTitle.innerHTML = `
    <span class="lang-en">${product.nameEn}</span>
    <span class="lang-ta">${product.nameTa}</span>
  `;
  modalSubtitle.innerHTML = `
    <span class="lang-en">${BAKERY_NAME} • Jayankondam (Store Pickup)</span>
    <span class="lang-ta">ஐயங்கார் பேக்கரி &amp; ஸ்வீட்ஸ் • ஜெயங்கொண்டம் (கடையில் பெறலாம்)</span>
  `;

  renderModalWeights();
  updateModalSummary();

  orderModal.hidden = false;
  orderModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeOrderModal() {
  orderModal.hidden = true;
  orderModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function renderModalWeights() {
  if (!modalProduct) return;
  modalWeights.innerHTML = modalProduct.weights
    .map(
      (w, idx) => `
      <button
        type="button"
        class="weight-btn ${idx === modalWeightIndex ? "active" : ""}"
        data-modal-weight="${idx}"
      >
        <span class="w-name">${w.label}</span>
        <span class="w-price">₹${w.price}</span>
      </button>
    `
    )
    .join("");
}

function syncDateChips() {
  document.querySelectorAll(".date-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.date === pickupDate.value);
  });
}

function buildWhatsAppUrl() {
  if (!modalProduct) return `https://wa.me/${WHATSAPP_NUMBER}`;
  const w = modalProduct.weights[modalWeightIndex];
  const total = w.price * modalQty;
  const dateText = formatDisplayDate(pickupDate.value);
  const name = customerName.value.trim();
  const note = cakeNote.value.trim();

  const isTamil = document.body.dataset.lang === "ta";
  const lines = isTamil
    ? [
        `வணக்கம் ஐயங்கார் பேக்கரி & ஸ்வீட்ஸ்!`,
        `நான் *கடையில் பெற்றுக்கொள்ள* கேக் ஆர்டர் செய்ய விரும்புகிறேன்:`,
        ``,
        `• கேக்: ${modalProduct.nameTa} (${modalProduct.nameEn})`,
        `• எடை: ${w.waLabel}`,
        `• எண்ணிக்கை: ${modalQty}`,
        `• மொத்தத் தொகை: ₹${total}`,
      ]
    : [
        `Hello ${BAKERY_NAME}!`,
        `I would like to place a *Store Pickup* order:`,
        ``,
        `• Cake: ${modalProduct.nameEn}`,
        `• Weight: ${w.waLabel}`,
        `• Quantity: ${modalQty}`,
        `• Estimated Total: ₹${total}`,
      ];

  if (dateText) lines.push(isTamil ? `• பெறும் தேதி: ${dateText}` : `• Pickup Date: ${dateText}`);
  if (pickupTime.value) lines.push(isTamil ? `• நேரம்: ${pickupTime.value}` : `• Preferred Time: ${pickupTime.value}`);
  if (name) lines.push(isTamil ? `• பெயர்: ${name}` : `• Name: ${name}`);
  if (note) lines.push(isTamil ? `• குறிப்பு: ${note}` : `• Note / Message: ${note}`);

  lines.push(``);
  lines.push(
    isTamil
      ? `ஆர்டர் மற்றும் நேரத்தை உறுதி செய்யவும். நன்றி!`
      : `Please confirm availability & pickup. Thank you!`
  );

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function updateModalSummary() {
  if (!modalProduct) return;
  const w = modalProduct.weights[modalWeightIndex];
  const total = w.price * modalQty;
  summarySub.textContent = `${w.label} × ${modalQty} (₹${w.price} each) • Store Pickup`;
  summaryPrice.textContent = `₹${total}`;
  sendWaBtn.href = buildWhatsAppUrl();
}

// Modal events
modalWeights.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-modal-weight]");
  if (!btn) return;
  modalWeightIndex = Number(btn.dataset.modalWeight);
  selectedWeights[modalProduct.id] = modalWeightIndex;
  renderModalWeights();
  renderProducts();
  updateModalSummary();
});

qtyMinus.addEventListener("click", () => {
  if (modalQty > 1) {
    modalQty -= 1;
    qtyDisplay.textContent = String(modalQty);
    updateModalSummary();
  }
});

qtyPlus.addEventListener("click", () => {
  if (modalQty < 25) {
    modalQty += 1;
    qtyDisplay.textContent = String(modalQty);
    updateModalSummary();
  }
});

document.querySelectorAll(".date-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    pickupDate.value = chip.dataset.date;
    syncDateChips();
    updateModalSummary();
  });
});

[pickupDate, pickupTime, customerName, cakeNote].forEach((el) => {
  el.addEventListener("input", () => {
    if (el === pickupDate) syncDateChips();
    updateModalSummary();
  });
  el.addEventListener("change", () => {
    if (el === pickupDate) syncDateChips();
    updateModalSummary();
  });
});

closeModalBtn.addEventListener("click", closeOrderModal);

orderModal.addEventListener("click", (e) => {
  if (e.target === orderModal) closeOrderModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !orderModal.hidden) closeOrderModal();
});

// Initial render
renderProducts();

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
