/* EA Technic Garage — Site Yapılandırması & Etkileşim Mantığı */

const SITE_CONFIG = {
  whatsappNumber: "905435038857",
  instagramUrl: "https://www.instagram.com/eatechnicgarage?gwpx=NzVtMnQwc3EwdHYw",
  freeShippingThreshold: 1500,
  shippingFee: 119
};

const CATEGORIES = [
  { id: "Motor", name: "Motor", desc: "Triger, buji, conta, kayış" },
  { id: "Fren Sistemi", name: "Fren Sistemi", desc: "Balata, disk, sensör" },
  { id: "Filtreler", name: "Filtreler", desc: "Yağ, hava, polen, yakıt" },
  { id: "Elektrik", name: "Elektrik", desc: "Far, akü, alternatör, ampul" },
  { id: "Süspansiyon", name: "Süspansiyon", desc: "Amortisör, salıncak, rulman" },
  { id: "Debriyaj", name: "Debriyaj", desc: "Baskı balata, volan, bilya" },
  { id: "Soğutma", name: "Soğutma", desc: "Radyatör, termostat, devirdaim" },
  { id: "Aksesuar", name: "Aksesuar", desc: "Silecek, paspas, bakım ürünleri" }
];

const BRANDS = [
  "BOSCH",
  "MANN-FILTER",
  "VALEO",
  "SACHS",
  "FEBI",
  "OSRAM",
  "MAHLE",
  "NGK",
  "SKF",
  "CONTINENTAL",
  "LUK",
  "INA"
];

const VEHICLE_DATA = {
  BMW: {
    models: ["3 Serisi", "5 Serisi", "1 Serisi", "X3"],
    engines: ["1.5 Benzin", "2.0d Dizel", "2.0i Benzin"]
  },
  "Mercedes-Benz": {
    models: ["C Serisi", "E Serisi", "A Serisi"],
    engines: ["1.5 dCi", "1.6 Benzin", "2.0d Dizel"]
  },
  Volkswagen: {
    models: ["Golf", "Passat", "Polo", "Tiguan"],
    engines: ["1.0 TSI", "1.4 TSI", "1.6 TDI", "2.0 TDI"]
  },
  Audi: {
    models: ["A3", "A4", "Q3"],
    engines: ["1.4 TFSI", "1.6 TDI", "2.0 TDI"]
  },
  Renault: {
    models: ["Megane", "Clio", "Taliant"],
    engines: ["1.0 TCe", "1.3 TCe", "1.5 dCi"]
  },
  Ford: {
    models: ["Focus", "Fiesta", "Courier"],
    engines: ["1.0 EcoBoost", "1.5 TDCi", "1.6 TDCi"]
  },
  Fiat: {
    models: ["Egea", "Doblo", "500"],
    engines: ["1.3 Multijet", "1.4 Fire", "1.6 Multijet"]
  },
  Toyota: {
    models: ["Corolla", "Yaris", "C-HR"],
    engines: ["1.5 Benzin", "1.6 Benzin", "1.8 Hybrid"]
  }
};

const VIN_WMI_MAP = {
  WBA: "BMW",
  WBS: "BMW",
  WDD: "Mercedes-Benz",
  WDB: "Mercedes-Benz",
  WVW: "Volkswagen",
  WAU: "Audi",
  VF1: "Renault",
  WF0: "Ford",
  ZFA: "Fiat",
  NM0: "Ford",
  JTD: "Toyota",
  SB1: "Toyota"
};

const PRODUCTS = [
  {
    id: "brk-bosch-01",
    name: "Ön Fren Balata Takımı (Sensörlü)",
    brand: "BOSCH",
    category: "Fren Sistemi",
    oem: "0 986 494 612",
    price: 1490,
    vehicles: ["BMW", "Volkswagen", "Audi", "Mercedes-Benz"],
    engines: ["1.6 TDI", "2.0 TDI", "2.0d Dizel", "1.4 TSI"],
    years: [2015, 2026],
    inStock: true
  },
  {
    id: "flt-mann-02",
    name: "Periyodik Bakım 4'lü Filtre Seti",
    brand: "MANN-FILTER",
    category: "Filtreler",
    oem: "HU 7020 z / C 30 005",
    price: 1250,
    vehicles: ["Volkswagen", "Audi", "Ford", "Renault"],
    engines: ["1.5 dCi", "1.6 TDI", "1.5 TDCi", "1.0 TSI"],
    years: [2014, 2026],
    inStock: true
  },
  {
    id: "clt-luk-03",
    name: "Debriyaj Baskı Balata & Bilya Seti",
    brand: "LUK",
    category: "Debriyaj",
    oem: "623 3544 00",
    price: 5450,
    vehicles: ["Volkswagen", "Fiat", "Renault", "Ford"],
    engines: ["1.5 dCi", "1.3 Multijet", "1.6 TDI", "1.5 TDCi"],
    years: [2013, 2025],
    inStock: true
  },
  {
    id: "elc-osram-04",
    name: "Night Breaker Laser H7 Halojen Ampul (2'li)",
    brand: "OSRAM",
    category: "Elektrik",
    oem: "64210NL-HCB",
    price: 890,
    vehicles: ["BMW", "Mercedes-Benz", "Volkswagen", "Audi", "Renault", "Ford", "Fiat", "Toyota"],
    engines: [],
    years: [2010, 2026],
    inStock: true
  },
  {
    id: "eng-ngk-05",
    name: "Laser Iridium Buji Takımı (4 Adet)",
    brand: "NGK",
    category: "Motor",
    oem: "ILZKAR7B11",
    price: 1780,
    vehicles: ["BMW", "Toyota", "Volkswagen", "Fiat"],
    engines: ["1.4 TSI", "1.4 Fire", "1.6 Benzin", "1.5 Benzin", "1.8 Hybrid"],
    years: [2012, 2026],
    inStock: true
  },
  {
    id: "sus-sachs-06",
    name: "Ön Gazlı Amortisör Takımı (Sağ/Sol)",
    brand: "SACHS",
    category: "Süspansiyon",
    oem: "315 867",
    price: 3650,
    vehicles: ["BMW", "Mercedes-Benz", "Audi", "Volkswagen"],
    engines: ["2.0d Dizel", "2.0 TDI", "1.6 TDI", "2.0i Benzin"],
    years: [2014, 2026],
    inStock: true
  },
  {
    id: "eng-conti-07",
    name: "Triger Kayış & Devirdaim Seti",
    brand: "CONTINENTAL",
    category: "Motor",
    oem: "CT1139WP2",
    price: 3290,
    vehicles: ["Volkswagen", "Audi", "Renault", "Ford"],
    engines: ["1.6 TDI", "2.0 TDI", "1.5 dCi", "1.5 TDCi"],
    years: [2013, 2025],
    inStock: true
  },
  {
    id: "cool-mahle-08",
    name: "Motor Termostatı & Gövde Komple",
    brand: "MAHLE",
    category: "Soğutma",
    oem: "TM 36 87",
    price: 1640,
    vehicles: ["BMW", "Mercedes-Benz", "Volkswagen", "Audi"],
    engines: ["2.0d Dizel", "1.6 Benzin", "1.4 TSI", "2.0 TDI"],
    years: [2014, 2026],
    inStock: true
  },
  {
    id: "sus-skf-09",
    name: "Ön Tekerlek Porya & Rulman Kiti",
    brand: "SKF",
    category: "Süspansiyon",
    oem: "VKBA 6556",
    price: 1920,
    vehicles: ["Ford", "Fiat", "Renault", "Toyota"],
    engines: ["1.5 TDCi", "1.3 Multijet", "1.5 dCi", "1.6 Benzin"],
    years: [2013, 2026],
    inStock: true
  },
  {
    id: "acc-valeo-10",
    name: "Silencio Flat Ön Silecek Takımı",
    brand: "VALEO",
    category: "Aksesuar",
    oem: "VF814",
    price: 760,
    vehicles: ["BMW", "Mercedes-Benz", "Volkswagen", "Audi", "Renault", "Ford", "Fiat", "Toyota"],
    engines: [],
    years: [2012, 2026],
    inStock: true
  },
  {
    id: "cool-ina-11",
    name: "V Kayış Gergi Rulman & Devirdaim Kiti",
    brand: "INA",
    category: "Soğutma",
    oem: "530 0550 32",
    price: 2480,
    vehicles: ["BMW", "Audi", "Volkswagen", "Mercedes-Benz"],
    engines: ["2.0d Dizel", "1.6 TDI", "2.0 TDI", "1.4 TFSI"],
    years: [2015, 2026],
    inStock: true
  },
  {
    id: "sus-febi-12",
    name: "Ön Alt Salıncak & Rotil Takımı",
    brand: "FEBI",
    category: "Süspansiyon",
    oem: "45218",
    price: 2150,
    vehicles: ["BMW", "Mercedes-Benz", "Fiat", "Ford"],
    engines: ["2.0d Dizel", "1.6 Multijet", "1.5 TDCi", "1.4 Fire"],
    years: [2013, 2026],
    inStock: true
  }
];

const CATEGORY_IMAGES = {
  Motor: "part-engine.jpg",
  "Fren Sistemi": "part-brake.jpg",
  Filtreler: "part-filter.jpg",
  Elektrik: "part-electric.jpg",
  "Süspansiyon": "part-suspension.jpg",
  Debriyaj: "part-clutch.jpg",
  "Soğutma": "part-cooling.jpg",
  Aksesuar: "part-accessory.jpg"
};

const CATEGORY_ICONS = {
  Motor: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10h10v7H7z"/><path d="M4 12h3"/><path d="M17 12h3"/><path d="M10 10V7h4v3"/><path d="M9 7h6"/><path d="M4 9v6"/><path d="M20 9v6"/></svg>`,
  "Fren Sistemi": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3"/><path d="M21 12h-3"/></svg>`,
  Filtreler: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>`,
  Elektrik: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  "Süspansiyon": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4"/><path d="M12 18v4"/><path d="M8 6h8l-8 4h8l-8 4h8l-8 4h8"/></svg>`,
  Debriyaj: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/><path d="M12 4v2"/><path d="M12 18v2"/><path d="M4 12h2"/><path d="M18 12h2"/></svg>`,
  "Soğutma": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"/><path d="m17 7-5 5-5-5"/><path d="m17 17-5-5-5 5"/><path d="M2 12h20"/></svg>`,
  Aksesuar: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`
};

const state = {
  category: "",
  brand: "",
  query: "",
  vehicle: { brand: "", model: "", year: "", engine: "" },
  cart: loadCart()
};

function loadCart() {
  try {
    const raw = localStorage.getItem("ea_technic_cart");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem("ea_technic_cart", JSON.stringify(state.cart));
  } catch {
    // ignore storage errors
  }
}

function formatPrice(amount) {
  return new Intl.NumberFormat("tr-TR").format(amount) + " ₺";
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

const ADMIN_EMAIL = "burakkaya5459@gmail.com";
let currentUser = null;
let currentProfile = { full_name: "", phone: "", province: "", district: "", neighborhood: "", city: "", address: "" };
let checkoutAddressSelector = null;

/* Firebase Auth Initialization */
function initFirebaseAuth() {
  const fb = window.eaFirebase;
  if (!fb || !fb.auth) return;

  fb.auth.onAuthStateChanged(async (user) => {
    if (!user) {
      currentUser = null;
      currentProfile = { full_name: "", phone: "", city: "", address: "" };
      return;
    }

    try {
      await user.reload();
    } catch {
      // ignore offline reload error
    }

    const freshUser = fb.auth.currentUser || user;
    const isAdmin = (freshUser.email || "").toLowerCase() === ADMIN_EMAIL;

    if (freshUser.emailVerified || isAdmin) {
      currentUser = {
        id: freshUser.uid,
        email: freshUser.email || "",
        name: freshUser.displayName || (freshUser.email ? freshUser.email.split("@")[0] : "Hesabım")
      };
      renderLoggedInAccount(currentUser, fb.auth);
      maybeOpenCheckoutFromUrl();

      await loadUserProfile(freshUser.uid);
      renderLoggedInAccount(currentUser, fb.auth);
    } else {
      currentUser = null;
      currentProfile = { full_name: "", phone: "", city: "", address: "" };
    }
  });
}

async function loadUserProfile(uid) {
  const fb = window.eaFirebase;
  if (!fb || !fb.db || !uid) return;
  try {
    const doc = await fb.db.collection("users").doc(uid).get();
    if (doc.exists) {
      const d = doc.data() || {};
      currentProfile = {
        full_name: d.full_name || currentUser?.name || "",
        phone: d.phone || "",
        province: d.province || "",
        district: d.district || "",
        neighborhood: d.neighborhood || "",
        city: d.city || "",
        address: d.address || ""
      };
      if (currentProfile.full_name && currentUser) {
        currentUser.name = currentProfile.full_name;
      }
    }
  } catch {
    // ignore read errors
  }
}

function maybeOpenCheckoutFromUrl() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("checkout") === "1" && state.cart.length > 0) {
    window.history.replaceState({}, "", window.location.pathname);
    openCheckoutModal();
  }
}

function renderLoggedInAccount(user, auth) {
  const slot = document.getElementById("accountButton");
  if (!slot) return;
  const label = user.name || (user.email || "Hesabım").split("@")[0];
  slot.innerHTML = `
    <div class="account-dropdown" id="accountDropdown">
      <button type="button" class="account-trigger" id="accountMenuToggle" aria-expanded="false">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        <span class="action-label">${label}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
      </button>
      <div class="account-menu" id="accountMenu" hidden>
        <div class="account-menu-header">
          <strong>${label}</strong>
          <small>${user.email || ""}</small>
        </div>
        <a href="hesabim.html" class="account-menu-item">Hesap Bilgilerim</a>
        <a href="siparislerim.html" class="account-menu-item">Siparişlerim</a>
        <button type="button" class="account-menu-item danger" id="logoutBtn">Çıkış Yap</button>
      </div>
    </div>
  `;

  const dropdown = document.getElementById("accountDropdown");
  const toggleBtn = document.getElementById("accountMenuToggle");
  const menu = document.getElementById("accountMenu");

  let closeTimer = null;
  const openMenu = () => {
    clearTimeout(closeTimer);
    if (menu) menu.hidden = false;
    toggleBtn?.setAttribute("aria-expanded", "true");
  };
  const closeMenu = () => {
    clearTimeout(closeTimer);
    if (menu) menu.hidden = true;
    toggleBtn?.setAttribute("aria-expanded", "false");
  };

  toggleBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (menu.hidden) openMenu();
    else closeMenu();
  });

  dropdown?.addEventListener("mouseenter", () => {
    if (window.innerWidth > 720) openMenu();
  });
  dropdown?.addEventListener("mouseleave", () => {
    if (window.innerWidth > 720) {
      closeTimer = setTimeout(closeMenu, 220);
    }
  });

  document.addEventListener("click", (e) => {
    if (dropdown && !dropdown.contains(e.target)) closeMenu();
  });

  document.getElementById("logoutBtn")?.addEventListener("click", async () => {
    if (auth) await auth.signOut();
    window.location.reload();
  });
}

function openProfileModal(focusAddress) {
  const modal = document.getElementById("profileModal");
  const backdrop = document.getElementById("profileBackdrop");
  const msg = document.getElementById("profileMsg");
  if (!modal || !backdrop) return;

  document.getElementById("profName").value = currentProfile.full_name || currentUser?.name || "";
  document.getElementById("profPhone").value = currentProfile.phone || "";
  document.getElementById("profEmail").value = currentUser?.email || "";
  document.getElementById("profCity").value = currentProfile.city || "";
  document.getElementById("profAddress").value = currentProfile.address || "";
  if (msg) msg.hidden = true;

  backdrop.hidden = false;
  modal.hidden = false;
  if (focusAddress) {
    document.getElementById("profAddress")?.focus();
  }
}

function closeProfileModal() {
  const modal = document.getElementById("profileModal");
  const backdrop = document.getElementById("profileBackdrop");
  if (modal) modal.hidden = true;
  if (backdrop) backdrop.hidden = true;
}

function initProfileModal() {
  document.getElementById("profileCloseBtn")?.addEventListener("click", closeProfileModal);
  document.getElementById("profileBackdrop")?.addEventListener("click", closeProfileModal);

  document.getElementById("profileForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    const btn = document.getElementById("saveProfileBtn");
    const msg = document.getElementById("profileMsg");

    const updated = {
      full_name: document.getElementById("profName").value.trim(),
      phone: document.getElementById("profPhone").value.trim(),
      city: document.getElementById("profCity").value.trim(),
      address: document.getElementById("profAddress").value.trim(),
      email: currentUser.email,
      updated_at: new Date().toISOString()
    };

    btn.disabled = true;
    btn.textContent = "Kaydediliyor...";
    if (msg) msg.hidden = true;

    const fb = window.eaFirebase;
    try {
      if (fb && fb.db) {
        await fb.db.collection("users").doc(currentUser.id).set(updated, { merge: true });
      }
      if (fb && fb.auth && fb.auth.currentUser && updated.full_name) {
        await fb.auth.currentUser.updateProfile({ displayName: updated.full_name });
      }
      currentProfile = updated;
      currentUser.name = updated.full_name || currentUser.name;
      renderLoggedInAccount(currentUser, fb?.auth);
      if (msg) {
        msg.hidden = false;
        msg.className = "status-banner";
        msg.textContent = "Hesap ve adres bilgileriniz başarıyla kaydedildi.";
      }
    } catch {
      if (msg) {
        msg.hidden = false;
        msg.className = "status-banner is-error";
        msg.textContent = "Bilgiler kaydedilirken bir hata oluştu.";
      }
    } finally {
      btn.disabled = false;
      btn.textContent = "Bilgilerimi Kaydet";
    }
  });
}

/* Renderers */
function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  if (!grid) return;

  grid.innerHTML = CATEGORIES.map((cat) => {
    const count = PRODUCTS.filter((p) => p.category === cat.id).length;
    const isActive = state.category === cat.id;
    return `
      <button type="button" class="category-card ${isActive ? "active" : ""}" data-category="${cat.id}">
        <span class="cat-icon">${CATEGORY_ICONS[cat.id] || ""}</span>
        <span class="cat-meta">
          <strong>${cat.name}</strong>
          <span>${count} ürün • ${cat.desc}</span>
        </span>
      </button>
    `;
  }).join("");

  grid.querySelectorAll(".category-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.category;
      state.category = state.category === cat ? "" : cat;
      renderCategories();
      renderProducts();
      document.getElementById("urunler")?.scrollIntoView({ behavior: "smooth" });
    });
  });
}

function renderBrands() {
  const grid = document.getElementById("brandGrid");
  if (!grid) return;

  grid.innerHTML = BRANDS.map((brand) => {
    const isActive = state.brand === brand;
    return `
      <button type="button" class="brand-btn ${isActive ? "active" : ""}" data-brand="${brand}">
        ${brand}
      </button>
    `;
  }).join("");

  grid.querySelectorAll(".brand-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const brand = btn.dataset.brand;
      state.brand = state.brand === brand ? "" : brand;
      renderBrands();
      renderProducts();
      document.getElementById("urunler")?.scrollIntoView({ behavior: "smooth" });
    });
  });
}

function getFilteredProducts() {
  return PRODUCTS.filter((p) => {
    if (state.category && p.category !== state.category) return false;
    if (state.brand && p.brand !== state.brand) return false;

    if (state.query) {
      const q = state.query.toLowerCase();
      const hay = `${p.name} ${p.brand} ${p.category} ${p.oem} ${p.vehicles.join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }

    if (state.vehicle.brand && !p.vehicles.includes(state.vehicle.brand)) {
      return false;
    }

    if (state.vehicle.year) {
      const y = Number(state.vehicle.year);
      if (y < p.years[0] || y > p.years[1]) return false;
    }

    if (
      state.vehicle.engine &&
      p.engines.length > 0 &&
      !p.engines.includes(state.vehicle.engine)
    ) {
      return false;
    }

    return true;
  });
}

function renderActiveFilters() {
  const container = document.getElementById("activeFilters");
  if (!container) return;

  const chips = [];
  if (state.category) chips.push(`Kategori: ${state.category}`);
  if (state.brand) chips.push(`Marka: ${state.brand}`);
  if (state.query) chips.push(`Arama: "${state.query}"`);
  if (state.vehicle.brand) {
    const parts = [
      state.vehicle.brand,
      state.vehicle.model,
      state.vehicle.year,
      state.vehicle.engine
    ].filter(Boolean);
    chips.push(`Araç: ${parts.join(" ")}`);
  }

  if (chips.length === 0) {
    container.hidden = true;
    container.innerHTML = "";
    return;
  }

  container.hidden = false;
  container.innerHTML = chips
    .map((label) => `<span class="filter-chip">${label}</span>`)
    .join("");
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const countEl = document.getElementById("resultCount");
  if (!grid) return;

  const items = getFilteredProducts();
  if (countEl) {
    countEl.textContent = `${items.length} ürün gösteriliyor`;
  }
  renderActiveFilters();

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>Seçtiğiniz kriterlere uygun ürün bulunamadı</h3>
        <p>Filtreleri temizleyebilir veya aradığınız parçayı şasi numaranızla WhatsApp'tan doğrudan sorabilirsiniz.</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button type="button" class="btn-secondary" id="emptyResetBtn">Filtreleri Temizle</button>
          <a href="https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent("Merhaba, aradığım yedek parça için destek alabilir miyim?")}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp">WhatsApp'tan Sor</a>
        </div>
      </div>
    `;
    document.getElementById("emptyResetBtn")?.addEventListener("click", resetAllFilters);
    return;
  }

  grid.innerHTML = items
    .map(
      (p) => `
      <article class="product-card" data-category="${p.category}" data-brand="${p.brand}">
        <div class="product-visual">
          <span class="product-brand-pill">${p.brand}</span>
          <span class="product-stock-pill">${p.inStock ? "Stokta" : "Tükendi"}</span>
          <img src="${CATEGORY_IMAGES[p.category] || "part-engine.jpg"}" alt="${p.brand} ${p.name}" loading="lazy" class="product-img">
        </div>
        <div class="product-body">
          <span class="product-cat">${p.category}</span>
          <h3 class="product-title">${p.name}</h3>
          <div class="product-oem">OEM: ${p.oem}</div>
          <div class="product-compat">Uyumlu: ${p.vehicles.slice(0, 4).join(", ")}${p.vehicles.length > 4 ? " +" : ""}</div>
          <div class="product-footer">
            <span class="product-price">${formatPrice(p.price)}</span>
            <button type="button" class="btn-primary btn-sm" data-add-id="${p.id}">Sepete Ekle</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll("[data-add-id]").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(btn.dataset.addId));
  });
}

/* Vehicle Selector */
function initVehicleSelector() {
  const brandSel = document.getElementById("vehicleBrand");
  const modelSel = document.getElementById("vehicleModel");
  const yearSel = document.getElementById("vehicleYear");
  const engineSel = document.getElementById("vehicleEngine");
  const form = document.getElementById("vehicleForm");
  const msg = document.getElementById("vehicleMessage");
  const resetBtn = document.getElementById("resetVehicleBtn");

  if (!brandSel || !modelSel || !yearSel || !engineSel || !form) return;

  Object.keys(VEHICLE_DATA).forEach((b) => {
    brandSel.insertAdjacentHTML("beforeend", `<option value="${b}">${b}</option>`);
  });

  for (let y = 2026; y >= 2010; y--) {
    yearSel.insertAdjacentHTML("beforeend", `<option value="${y}">${y}</option>`);
  }

  brandSel.addEventListener("change", () => {
    const selected = brandSel.value;
    modelSel.innerHTML = `<option value="">Tüm Modeller</option>`;
    engineSel.innerHTML = `<option value="">Tüm Motorlar</option>`;

    if (!selected || !VEHICLE_DATA[selected]) {
      modelSel.disabled = true;
      modelSel.innerHTML = `<option value="">Önce Marka Seçiniz</option>`;
      return;
    }

    modelSel.disabled = false;
    VEHICLE_DATA[selected].models.forEach((m) => {
      modelSel.insertAdjacentHTML("beforeend", `<option value="${m}">${m}</option>`);
    });
    VEHICLE_DATA[selected].engines.forEach((e) => {
      engineSel.insertAdjacentHTML("beforeend", `<option value="${e}">${e}</option>`);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!brandSel.value) {
      msg.hidden = false;
      msg.className = "status-banner is-error";
      msg.textContent = "Lütfen önce bir araç markası seçiniz.";
      return;
    }

    state.vehicle = {
      brand: brandSel.value,
      model: modelSel.value,
      year: yearSel.value,
      engine: engineSel.value
    };

    const label = [
      state.vehicle.brand,
      state.vehicle.model,
      state.vehicle.year,
      state.vehicle.engine
    ]
      .filter(Boolean)
      .join(" ");

    renderProducts();
    const matchCount = getFilteredProducts().length;

    msg.hidden = false;
    msg.className = "status-banner";
    msg.innerHTML = `<span><strong>${label}</strong> için ${matchCount} uyumlu parça listelendi.</span>`;
    document.getElementById("urunler")?.scrollIntoView({ behavior: "smooth" });
  });

  resetBtn?.addEventListener("click", () => {
    form.reset();
    modelSel.disabled = true;
    modelSel.innerHTML = `<option value="">Önce Marka Seçiniz</option>`;
    engineSel.innerHTML = `<option value="">Tüm Motorlar</option>`;
    state.vehicle = { brand: "", model: "", year: "", engine: "" };
    msg.hidden = true;
    renderProducts();
  });
}

/* VIN / Chassis Search */
function initVinSearch() {
  const form = document.getElementById("vinForm");
  const input = document.getElementById("vinInput");
  const msg = document.getElementById("vinMessage");
  if (!form || !input || !msg) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const vin = input.value.trim().toUpperCase();
    const vinRegex = /^[A-HJ-NPR-Z0-9]{17}$/;

    if (!vinRegex.test(vin)) {
      msg.hidden = false;
      msg.className = "status-banner is-error";
      msg.textContent = "Geçerli bir 17 haneli şasi numarası giriniz (I, O, Q harfleri içermez).";
      return;
    }

    const wmi = vin.slice(0, 3);
    const detectedBrand = VIN_WMI_MAP[wmi] || "";

    if (detectedBrand) {
      state.vehicle = { brand: detectedBrand, model: "", year: "", engine: "" };
      renderProducts();
      msg.hidden = false;
      msg.className = "status-banner";
      msg.innerHTML = `
        <span>Şasi doğrulandı: <strong>${detectedBrand}</strong> (${vin}). Uyumlu parçalar aşağıda listelendi.</span>
        <a href="https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(`Merhaba, ${vin} şasi numaralı ${detectedBrand} aracım için parça sorgulamak istiyorum.`)}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp btn-sm">WhatsApp ile Doğrula</a>
      `;
      document.getElementById("urunler")?.scrollIntoView({ behavior: "smooth" });
    } else {
      msg.hidden = false;
      msg.className = "status-banner";
      msg.innerHTML = `
        <span>Şasi numaranız (<strong>${vin}</strong>) alındı. Tam uyumlu parça tespiti için uzman ekibimize tek tıkla iletebilirsiniz.</span>
        <a href="https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(`Merhaba, ${vin} şasi numaralı aracım için parça sorgulamak istiyorum.`)}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp btn-sm">WhatsApp'tan Gönder</a>
      `;
    }
  });
}

/* Search Forms */
function initSearchForms() {
  const headerForm = document.getElementById("headerSearchForm");
  const headerInput = document.getElementById("headerSearchInput");
  const heroForm = document.getElementById("heroSearchForm");
  const heroInput = document.getElementById("heroSearchInput");

  function runSearch(value) {
    state.query = value.trim();
    if (headerInput) headerInput.value = state.query;
    if (heroInput) heroInput.value = state.query;
    renderProducts();
    document.getElementById("urunler")?.scrollIntoView({ behavior: "smooth" });
  }

  headerForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    runSearch(headerInput.value);
  });

  heroForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    runSearch(heroInput.value);
  });
}

function resetAllFilters() {
  state.category = "";
  state.brand = "";
  state.query = "";
  state.vehicle = { brand: "", model: "", year: "", engine: "" };

  const headerInput = document.getElementById("headerSearchInput");
  const heroInput = document.getElementById("heroSearchInput");
  if (headerInput) headerInput.value = "";
  if (heroInput) heroInput.value = "";

  const vMsg = document.getElementById("vehicleMessage");
  if (vMsg) vMsg.hidden = true;

  renderCategories();
  renderBrands();
  renderProducts();
}

/* Cart Logic */
function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      brand: product.brand,
      oem: product.oem,
      price: product.price,
      qty: 1
    });
  }

  saveCart();
  renderCart();
  showToast(`${product.brand} — ${product.name} sepete eklendi.`);
}

function updateCartQty(productId, delta) {
  const item = state.cart.find((i) => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.id !== productId);
  }
  saveCart();
  renderCart();
}

function renderCart() {
  const countEl = document.getElementById("cartCount");
  const itemsEl = document.getElementById("cartItems");
  const subtotalEl = document.getElementById("cartSubtotal");
  const shippingEl = document.getElementById("cartShipping");
  const totalEl = document.getElementById("cartTotal");
  const progressEl = document.getElementById("shippingProgress");
  const footerEl = document.getElementById("cartFooter");

  const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal === 0 ? 0 : SITE_CONFIG.shippingFee;
  const grandTotal = subtotal + shipping;

  if (countEl) countEl.textContent = String(totalQty);
  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (shippingEl) shippingEl.textContent = shipping === 0 ? "0 ₺" : formatPrice(shipping);
  if (totalEl) totalEl.textContent = formatPrice(grandTotal);

  if (progressEl) {
    progressEl.hidden = true;
  }

  if (!itemsEl) return;
  if (state.cart.length === 0) {
    itemsEl.innerHTML = `<div class="cart-empty">Sepetiniz şu an boş. Ürün eklediğinizde burada görünecektir.</div>`;
    if (footerEl) footerEl.style.display = "none";
    return;
  }

  if (footerEl) footerEl.style.display = "flex";
  itemsEl.innerHTML = state.cart
    .map(
      (item) => `
      <div class="cart-item">
        <div class="cart-item-top">
          <div>
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-sub">${item.brand} • OEM: ${item.oem}</div>
          </div>
          <strong>${formatPrice(item.price * item.qty)}</strong>
        </div>
        <div class="cart-item-bottom">
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty-dec="${item.id}" aria-label="Azalt">−</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-qty-inc="${item.id}" aria-label="Artır">+</button>
          </div>
          <button type="button" class="btn-link" data-qty-rem="${item.id}">Kaldır</button>
        </div>
      </div>
    `
    )
    .join("");

  itemsEl.querySelectorAll("[data-qty-dec]").forEach((b) =>
    b.addEventListener("click", () => updateCartQty(b.dataset.qtyDec, -1))
  );
  itemsEl.querySelectorAll("[data-qty-inc]").forEach((b) =>
    b.addEventListener("click", () => updateCartQty(b.dataset.qtyInc, 1))
  );
  itemsEl.querySelectorAll("[data-qty-rem]").forEach((b) =>
    b.addEventListener("click", () => {
      state.cart = state.cart.filter((i) => i.id !== b.dataset.qtyRem);
      saveCart();
      renderCart();
    })
  );
}

function openCart() {
  const drawer = document.getElementById("cartDrawer");
  const backdrop = document.getElementById("cartBackdrop");
  document.getElementById("toast")?.classList.remove("show");
  if (!drawer || !backdrop) return;
  backdrop.hidden = false;
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  const drawer = document.getElementById("cartDrawer");
  const backdrop = document.getElementById("cartBackdrop");
  if (!drawer || !backdrop) return;
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  backdrop.hidden = true;
}

function initCartDrawer() {
  document.getElementById("cartToggleBtn")?.addEventListener("click", openCart);
  document.getElementById("footerCartBtn")?.addEventListener("click", openCart);
  document.getElementById("cartCloseBtn")?.addEventListener("click", closeCart);
  document.getElementById("cartBackdrop")?.addEventListener("click", closeCart);

  document.getElementById("clearCartBtn")?.addEventListener("click", () => {
    state.cart = [];
    saveCart();
    renderCart();
    showToast("Sepet temizlendi.");
  });

  document.getElementById("checkoutOpenBtn")?.addEventListener("click", openCheckoutModal);
  document.getElementById("footerOrdersBtn")?.addEventListener("click", openOrdersModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCart();
      closeCheckoutModal();
      closeOrdersModal();
      closeProfileModal();
    }
  });
}

/* Site-Based Checkout & Supabase Orders */
function loadLocalOrders() {
  try {
    const raw = localStorage.getItem("ea_technic_orders");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalOrder(order) {
  const existing = loadLocalOrders();
  existing.unshift(order);
  try {
    localStorage.setItem("ea_technic_orders", JSON.stringify(existing.slice(0, 30)));
  } catch {
    // ignore storage quota errors
  }
}

function generateOrderCode() {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `EA-${new Date().getFullYear()}-${rand}`;
}

function openCheckoutModal() {
  if (state.cart.length === 0) {
    showToast("Sepetinizde ürün bulunmuyor.");
    return;
  }
  closeCart();

  const modal = document.getElementById("checkoutModal");
  const backdrop = document.getElementById("checkoutBackdrop");
  const authGate = document.getElementById("checkoutAuthGate");
  const formWrap = document.getElementById("checkoutFormWrap");
  const successBox = document.getElementById("checkoutSuccess");
  const errBox = document.getElementById("checkoutError");
  const listEl = document.getElementById("checkoutItemsList");
  const subEl = document.getElementById("checkoutSubtotal");
  const shipEl = document.getElementById("checkoutShipping");
  const totEl = document.getElementById("checkoutTotal");

  if (!modal || !backdrop) return;

  if (!currentUser) {
    if (authGate) authGate.hidden = false;
    if (formWrap) formWrap.hidden = true;
    if (successBox) successBox.hidden = true;
    backdrop.hidden = false;
    modal.hidden = false;
    return;
  }

  if (authGate) authGate.hidden = true;

  const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = SITE_CONFIG.shippingFee;
  const total = subtotal + shipping;

  if (listEl) {
    listEl.innerHTML = state.cart
      .map(
        (i) => `
      <div class="checkout-item-row">
        <div>
          <strong>${i.qty}x ${i.name}</strong>
          <small>${i.brand} • OEM: ${i.oem}</small>
        </div>
        <strong>${formatPrice(i.price * i.qty)}</strong>
      </div>
    `
      )
      .join("");
  }

  if (subEl) subEl.textContent = formatPrice(subtotal);
  if (shipEl) shipEl.textContent = shipping === 0 ? "Ücretsiz" : formatPrice(shipping);
  if (totEl) totEl.textContent = formatPrice(total);

  if (currentUser.email) {
    const emailInput = document.getElementById("orderEmail");
    if (emailInput && !emailInput.value) emailInput.value = currentUser.email;
  }
  if (currentUser.name || currentProfile.full_name) {
    const nameInput = document.getElementById("orderName");
    if (nameInput && !nameInput.value) nameInput.value = currentProfile.full_name || currentUser.name;
  }
  if (currentProfile.phone) {
    const phoneInput = document.getElementById("orderPhone");
    if (phoneInput && !phoneInput.value) {
      phoneInput.value = window.eaTrHelpers
        ? window.eaTrHelpers.formatTurkishPhone(currentProfile.phone)
        : currentProfile.phone;
    }
  }
  if (currentProfile.province && checkoutAddressSelector) {
    checkoutAddressSelector.setValues(
      currentProfile.province,
      currentProfile.district || "",
      currentProfile.neighborhood || ""
    );
  }
  if (currentProfile.address) {
    const addrInput = document.getElementById("orderAddress");
    if (addrInput && !addrInput.value) addrInput.value = currentProfile.address;
  }

  syncPaymentMethodUI();

  if (formWrap) formWrap.hidden = false;
  if (successBox) successBox.hidden = true;
  if (errBox) errBox.hidden = true;

  backdrop.hidden = false;
  modal.hidden = false;
}

function closeCheckoutModal() {
  const modal = document.getElementById("checkoutModal");
  const backdrop = document.getElementById("checkoutBackdrop");
  if (modal) modal.hidden = true;
  if (backdrop) backdrop.hidden = true;
}

function syncPaymentMethodUI() {
  const method = document.getElementById("orderPayment")?.value || "";
  const cardBox = document.getElementById("cardPaymentBox");
  const ibanBox = document.getElementById("ibanPaymentBox");
  const isCard = method === "Kredi / Banka Kartı";

  if (cardBox) cardBox.hidden = !isCard;
  if (ibanBox) ibanBox.hidden = method !== "Havale / EFT";

  ["cardHolder", "cardNumber", "cardExpiry", "cardCvv"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.required = isCard;
  });
}

function isValidLuhn(cardNum) {
  let sum = 0;
  let shouldDouble = false;
  for (let i = cardNum.length - 1; i >= 0; i--) {
    let digit = parseInt(cardNum[i], 10);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

function isValidExpiry(exp) {
  const match = /^(\d{2})\/(\d{2})$/.exec(exp);
  if (!match) return false;
  const mm = Number(match[1]);
  const yy = 2000 + Number(match[2]);
  if (mm < 1 || mm > 12) return false;
  const now = new Date();
  const expDate = new Date(yy, mm, 0, 23, 59, 59);
  return expDate >= now;
}

function initCheckoutModal() {
  window.eaTrHelpers?.bindTurkishPhoneInput(document.getElementById("orderPhone"));
  checkoutAddressSelector = window.eaTrHelpers?.createAddressSelector({
    provinceEl: document.getElementById("orderProvince"),
    districtEl: document.getElementById("orderDistrict"),
    neighborhoodEl: document.getElementById("orderNeighborhood")
  });

  document.getElementById("checkoutCloseBtn")?.addEventListener("click", closeCheckoutModal);
  document.getElementById("checkoutBackdrop")?.addEventListener("click", closeCheckoutModal);
  document.getElementById("closeSuccessBtn")?.addEventListener("click", closeCheckoutModal);
  document.getElementById("viewMyOrdersAfterSuccess")?.addEventListener("click", () => {
    closeCheckoutModal();
    openOrdersModal();
  });

  document.getElementById("orderPayment")?.addEventListener("change", syncPaymentMethodUI);

  document.getElementById("cardNumber")?.addEventListener("input", (e) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 16);
    e.target.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  });

  document.getElementById("cardExpiry")?.addEventListener("input", (e) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 4);
    e.target.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  });

  const form = document.getElementById("checkoutForm");
  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!currentUser) {
      openCheckoutModal();
      return;
    }
    if (state.cart.length === 0) return;

    const paymentMethod = document.getElementById("orderPayment").value;
    const errBox = document.getElementById("checkoutError");
    if (errBox) errBox.hidden = true;

    let paymentLabel = paymentMethod;
    if (paymentMethod === "Kredi / Banka Kartı") {
      const cardDigits = (document.getElementById("cardNumber")?.value || "").replace(/\D/g, "");
      const expiry = (document.getElementById("cardExpiry")?.value || "").trim();
      const cvv = (document.getElementById("cardCvv")?.value || "").replace(/\D/g, "");

      if (cardDigits.length < 16 || !isValidLuhn(cardDigits)) {
        if (errBox) {
          errBox.hidden = false;
          errBox.textContent = "Geçersiz kart numarası. Lütfen geçerli 16 haneli bir kart numarası girin.";
        }
        return;
      }
      if (!isValidExpiry(expiry) || cvv.length < 3) {
        if (errBox) {
          errBox.hidden = false;
          errBox.textContent = "Son kullanma tarihi (AA/YY) veya CVV kodu geçersiz.";
        }
        return;
      }
      paymentLabel = `Kredi / Banka Kartı (**** ${cardDigits.slice(-4)})`;
    }

    const placeBtn = document.getElementById("placeOrderBtn");
    if (placeBtn) {
      placeBtn.disabled = true;
      placeBtn.textContent = "Sipariş Kaydediliyor...";
    }

    const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const shipping = SITE_CONFIG.shippingFee;
    const total = subtotal + shipping;
    const orderCode = generateOrderCode();

    const locSummary = checkoutAddressSelector ? checkoutAddressSelector.getSummary() : "";
    const orderPayload = {
      order_code: orderCode,
      user_id: currentUser ? currentUser.id : null,
      customer_name: document.getElementById("orderName").value.trim(),
      customer_phone: document.getElementById("orderPhone").value.trim(),
      customer_email: document.getElementById("orderEmail").value.trim(),
      city: locSummary,
      address: document.getElementById("orderAddress").value.trim(),
      vehicle_vin: document.getElementById("orderVin").value.trim() || null,
      cargo_company: document.getElementById("orderCargoCompany")?.value || "Yurtiçi Kargo",
      tracking_number: "",
      payment_method: paymentLabel,
      note: document.getElementById("orderNote").value.trim() || null,
      items: state.cart,
      subtotal,
      shipping_fee: shipping,
      total_amount: total,
      status: "Alındı",
      created_at: new Date().toISOString()
    };

    let savedToCloud = false;
    const fb = window.eaFirebase;
    if (fb && fb.db) {
      try {
        await fb.db.collection("orders").add(orderPayload);
        savedToCloud = true;
      } catch {
        // Fallback to local order record if Firestore rules/network not ready
      }
    }

    saveLocalOrder({ ...orderPayload, synced: savedToCloud });
    state.cart = [];
    saveCart();
    renderCart();
    form.reset();

    if (placeBtn) {
      placeBtn.disabled = false;
      placeBtn.textContent = "Siparişi Onayla";
    }

    const formWrap = document.getElementById("checkoutFormWrap");
    const successBox = document.getElementById("checkoutSuccess");
    const codeEl = document.getElementById("orderSuccessCode");
    const textEl = document.getElementById("orderSuccessText");

    if (codeEl) codeEl.textContent = orderCode;
    if (textEl) {
      textEl.textContent = savedToCloud
        ? `Siparişiniz başarıyla kaydedildi (${formatPrice(total)}). En kısa sürede sizinle iletişime geçeceğiz.`
        : `Siparişiniz oluşturuldu (${formatPrice(total)}). Siparişlerim bölümünden takip edebilirsiniz.`;
    }
    if (formWrap) formWrap.hidden = true;
    if (successBox) successBox.hidden = false;
  });
}

async function openOrdersModal() {
  const modal = document.getElementById("ordersModal");
  const backdrop = document.getElementById("ordersBackdrop");
  const body = document.getElementById("ordersListBody");
  if (!modal || !backdrop || !body) return;

  backdrop.hidden = false;
  modal.hidden = false;
  body.innerHTML = `<div class="cart-empty">Siparişler yükleniyor...</div>`;

  let orders = loadLocalOrders();
  const fb = window.eaFirebase;
  if (fb && fb.db && currentUser) {
    try {
      const snap = await fb.db
        .collection("orders")
        .where("user_id", "==", currentUser.id)
        .get();
      if (!snap.empty) {
        orders = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (b.created_at || "").localeCompare(a.created_at || ""));
      }
    } catch {
      // keep local orders
    }
  }

  if (orders.length === 0) {
    body.innerHTML = `<div class="cart-empty">Henüz oluşturulmuş bir siparişiniz yok.</div>`;
    return;
  }

  body.innerHTML = orders
    .map((o) => {
      const dateStr = o.created_at
        ? new Date(o.created_at).toLocaleString("tr-TR")
        : "";
      const itemsSummary = Array.isArray(o.items)
        ? o.items.map((i) => `${i.qty}x ${i.brand} ${i.name}`).join(" • ")
        : "";
      return `
        <div class="order-history-card">
          <div class="order-history-head">
            <strong>${o.order_code || "Sipariş"}</strong>
            <span class="order-status-badge">${o.status || "Alındı"}</span>
          </div>
          <div class="order-history-meta">${dateStr} • ${o.payment_method || ""} • <strong>${formatPrice(o.total_amount || 0)}</strong></div>
          <div style="font-size:0.86rem;">${itemsSummary}</div>
        </div>
      `;
    })
    .join("");
}

function closeOrdersModal() {
  const modal = document.getElementById("ordersModal");
  const backdrop = document.getElementById("ordersBackdrop");
  if (modal) modal.hidden = true;
  if (backdrop) backdrop.hidden = true;
}

function initOrdersModal() {
  document.getElementById("ordersCloseBtn")?.addEventListener("click", closeOrdersModal);
  document.getElementById("ordersBackdrop")?.addEventListener("click", closeOrdersModal);
}

function initMobileMenu() {
  const btn = document.getElementById("mobileMenuBtn");
  const nav = document.getElementById("mainNav");
  if (!btn || !nav) return;

  btn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    });
  });
}

function syncSocialLinks() {
  document.querySelectorAll('[data-social="instagram"]').forEach((el) => {
    el.setAttribute("href", SITE_CONFIG.instagramUrl);
  });
}

/* Bootstrap */
document.addEventListener("DOMContentLoaded", () => {
  if (window.location.pathname.endsWith("/index.html")) {
    window.history.replaceState({}, "", "/" + window.location.search + window.location.hash);
  }
  syncSocialLinks();
  renderCategories();
  renderBrands();
  renderProducts();
  renderCart();
  initVehicleSelector();
  initVinSearch();
  initSearchForms();
  initCartDrawer();
  initCheckoutModal();
  initOrdersModal();
  initProfileModal();
  initMobileMenu();
  initFirebaseAuth();

  document.getElementById("resetFiltersBtn")?.addEventListener("click", resetAllFilters);
  document.getElementById("showAllFromCat")?.addEventListener("click", () => {
    state.category = "";
    renderCategories();
    renderProducts();
  });
});
