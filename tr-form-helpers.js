/* EA Technic Garage — Türk Telefon Formatı & 81 İl / İlçe / Mahalle Seçici */

(function () {
  const API_BASES = [
    "https://api.turkiyeapi.dev/v1",
    "https://turkiyeapi.dev/api/v1"
  ];

  const FALLBACK_PROVINCES = [
    "Adana","Adıyaman","Afyonkarahisar","Ağrı","Aksaray","Amasya","Ankara","Antalya","Ardahan","Artvin",
    "Aydın","Balıkesir","Bartın","Batman","Bayburt","Bilecik","Bingöl","Bitlis","Bolu","Burdur",
    "Bursa","Çanakkale","Çankırı","Çorum","Denizli","Diyarbakır","Düzce","Edirne","Elazığ","Erzincan",
    "Erzurum","Eskişehir","Gaziantep","Giresun","Gümüşhane","Hakkâri","Hatay","Iğdır","Isparta","İstanbul",
    "İzmir","Kahramanmaraş","Karabük","Karaman","Kars","Kastamonu","Kayseri","Kırıkkale","Kırklareli","Kırşehir",
    "Kilis","Kocaeli","Konya","Kütahya","Malatya","Manisa","Mardin","Mersin","Muğla","Muş",
    "Nevşehir","Niğde","Ordu","Osmaniye","Rize","Sakarya","Samsun","Siirt","Sinop","Sivas",
    "Şanlıurfa","Şırnak","Tekirdağ","Tokat","Trabzon","Tunceli","Uşak","Van","Yalova","Yozgat","Zonguldak"
  ];

  let provincesCache = null;
  const neighborhoodsCache = new Map();

  function formatTurkishPhone(raw) {
    let digits = String(raw || "").replace(/\D/g, "");
    if (!digits) return "";
    if (digits.startsWith("90") && digits.length > 10) {
      digits = "0" + digits.slice(2);
    } else if (digits.startsWith("5")) {
      digits = "0" + digits;
    }
    digits = digits.slice(0, 11);

    const p0 = digits.slice(0, 1);
    const p1 = digits.slice(1, 4);
    const p2 = digits.slice(4, 7);
    const p3 = digits.slice(7, 9);
    const p4 = digits.slice(9, 11);

    let out = p0;
    if (p1) out += " (" + p1 + (p1.length === 3 ? ")" : "");
    if (p2) out += " " + p2;
    if (p3) out += " " + p3;
    if (p4) out += " " + p4;
    return out;
  }

  function bindTurkishPhoneInput(input) {
    if (!input || input.dataset.trPhoneBound === "1") return;
    input.dataset.trPhoneBound = "1";
    input.setAttribute("maxlength", "17");
    input.setAttribute("placeholder", "0 (5XX) XXX XX XX");
    input.setAttribute("inputmode", "tel");

    if (input.value) {
      input.value = formatTurkishPhone(input.value);
    }

    input.addEventListener("input", () => {
      input.value = formatTurkishPhone(input.value);
    });
  }

  async function fetchJsonWithFallback(path) {
    for (const base of API_BASES) {
      try {
        const res = await fetch(base + path);
        if (res.ok) {
          const json = await res.json();
          if (json && json.data) return json.data;
        }
      } catch {
        // try next endpoint
      }
    }
    return null;
  }

  async function loadProvinces() {
    if (provincesCache) return provincesCache;
    const data = await fetchJsonWithFallback("/provinces?limit=100");
    if (Array.isArray(data) && data.length > 0) {
      provincesCache = data
        .slice()
        .sort((a, b) => a.name.localeCompare(b.name, "tr"));
      return provincesCache;
    }
    provincesCache = FALLBACK_PROVINCES.map((name, idx) => ({
      id: idx + 1,
      name,
      districts: []
    }));
    return provincesCache;
  }

  async function loadNeighborhoods(districtId) {
    if (!districtId) return [];
    if (neighborhoodsCache.has(districtId)) {
      return neighborhoodsCache.get(districtId);
    }

    let list = await fetchJsonWithFallback(`/neighborhoods?districtId=${encodeURIComponent(districtId)}&limit=1000`);
    if (!Array.isArray(list) || list.length === 0) {
      const distDetail = await fetchJsonWithFallback(`/districts/${encodeURIComponent(districtId)}`);
      if (distDetail && Array.isArray(distDetail.neighborhoods)) {
        list = distDetail.neighborhoods;
      }
    }

    const sorted = Array.isArray(list)
      ? list.slice().sort((a, b) => a.name.localeCompare(b.name, "tr"))
      : [];
    neighborhoodsCache.set(districtId, sorted);
    return sorted;
  }

  function createAddressSelector({ provinceEl, districtEl, neighborhoodEl }) {
    if (!provinceEl || !districtEl || !neighborhoodEl) {
      return { setValues: async () => {}, getSummary: () => "" };
    }

    let provinces = [];

    function resetSelect(el, placeholder, disabled = true) {
      el.innerHTML = `<option value="">${placeholder}</option>`;
      el.disabled = disabled;
    }

    async function populateDistricts(provinceName, preselectDistrict = "", preselectNeighborhood = "") {
      resetSelect(districtEl, "İlçe Seçiniz", true);
      resetSelect(neighborhoodEl, "Önce İlçe Seçiniz", true);
      if (!provinceName) return;

      const prov = provinces.find((p) => p.name === provinceName);
      if (!prov || !Array.isArray(prov.districts) || prov.districts.length === 0) {
        return;
      }

      const sortedDistricts = prov.districts
        .slice()
        .sort((a, b) => a.name.localeCompare(b.name, "tr"));

      districtEl.disabled = false;
      sortedDistricts.forEach((d) => {
        const opt = document.createElement("option");
        opt.value = d.name;
        opt.dataset.districtId = String(d.id);
        opt.textContent = d.name;
        districtEl.appendChild(opt);
      });

      if (preselectDistrict) {
        districtEl.value = preselectDistrict;
        const selectedOpt = districtEl.selectedOptions[0];
        const distId = selectedOpt ? selectedOpt.dataset.districtId : "";
        if (distId) {
          await populateNeighborhoods(distId, preselectNeighborhood);
        }
      }
    }

    async function populateNeighborhoods(districtId, preselectNeighborhood = "") {
      resetSelect(neighborhoodEl, "Mahalleler yükleniyor...", true);
      if (!districtId) {
        resetSelect(neighborhoodEl, "Önce İlçe Seçiniz", true);
        return;
      }

      const list = await loadNeighborhoods(districtId);
      resetSelect(neighborhoodEl, "Mahalle Seçiniz", list.length === 0);

      list.forEach((n) => {
        const opt = document.createElement("option");
        opt.value = n.name;
        opt.textContent = n.name;
        neighborhoodEl.appendChild(opt);
      });

      if (preselectNeighborhood) {
        neighborhoodEl.value = preselectNeighborhood;
      }
    }

    provinceEl.addEventListener("change", () => {
      populateDistricts(provinceEl.value);
    });

    districtEl.addEventListener("change", () => {
      const selectedOpt = districtEl.selectedOptions[0];
      const distId = selectedOpt ? selectedOpt.dataset.districtId : "";
      populateNeighborhoods(distId);
    });

    const readyPromise = (async () => {
      resetSelect(provinceEl, "İller yükleniyor...", true);
      resetSelect(districtEl, "Önce İl Seçiniz", true);
      resetSelect(neighborhoodEl, "Önce İlçe Seçiniz", true);

      provinces = await loadProvinces();
      resetSelect(provinceEl, "İl Seçiniz (81 İl)", false);
      provinces.forEach((p) => {
        const opt = document.createElement("option");
        opt.value = p.name;
        opt.dataset.provinceId = String(p.id);
        opt.textContent = p.name;
        provinceEl.appendChild(opt);
      });
    })();

    return {
      ready: readyPromise,
      async setValues(prov, dist, neigh) {
        await readyPromise;
        if (!prov) return;
        provinceEl.value = prov;
        await populateDistricts(prov, dist || "", neigh || "");
      },
      getValues() {
        return {
          province: provinceEl.value || "",
          district: districtEl.value || "",
          neighborhood: neighborhoodEl.value || ""
        };
      },
      getSummary() {
        return [provinceEl.value, districtEl.value, neighborhoodEl.value]
          .filter(Boolean)
          .join(" / ");
      }
    };
  }

  window.eaTrHelpers = {
    formatTurkishPhone,
    bindTurkishPhoneInput,
    createAddressSelector
  };
})();
