/**
 * Cambodia Geographical List 2025 helper & cascading dropdown controller.
 * Expects window.CAMBODIA_GEO_2025 loaded from ./data/cambodia-geo-2025.js.
 */
(function (global) {
  "use strict";

  const rawData = Array.isArray(global.CAMBODIA_GEO_2025) ? global.CAMBODIA_GEO_2025 : [];

  const provinces = [];
  const provinceMap = new Map();
  const districtsByProv = new Map();
  const districtMap = new Map();
  const communesByDist = new Map();
  const communeMap = new Map();
  const villagesByComm = new Map();
  const villageMap = new Map();

  for (const p of rawData) {
    const [pc, pk, pe, dList] = p;
    const pObj = { code: pc, kh: pk, en: pe };
    provinces.push(pObj);
    provinceMap.set(pc, pObj);

    const dists = [];
    districtsByProv.set(pc, dists);

    if (Array.isArray(dList)) {
      for (const d of dList) {
        const [dc, dk, de, cList] = d;
        const dObj = { code: dc, kh: dk, en: de, provinceCode: pc };
        dists.push(dObj);
        districtMap.set(`${pc}|${dc}`, dObj);

        const comms = [];
        communesByDist.set(`${pc}|${dc}`, comms);

        if (Array.isArray(cList)) {
          for (const c of cList) {
            const [cc, ck, ce, vList] = c;
            const cObj = { code: cc, kh: ck, en: ce, provinceCode: pc, districtCode: dc };
            comms.push(cObj);
            communeMap.set(`${pc}|${dc}|${cc}`, cObj);

            const vills = [];
            villagesByComm.set(`${pc}|${dc}|${cc}`, vills);

            if (Array.isArray(vList)) {
              for (const v of vList) {
                const [vid, vk, ve] = v;
                const vObj = { id: vid, code: vid.split("_")[0], kh: vk, en: ve, provinceCode: pc, districtCode: dc, communeCode: cc };
                vills.push(vObj);
                villageMap.set(`${pc}|${dc}|${cc}|${vid}`, vObj);
              }
            }
          }
        }
      }
    }
  }

  function getProvinces() {
    return provinces.slice();
  }

  function getDistricts(provinceCode) {
    if (!provinceCode) return [];
    return (districtsByProv.get(String(provinceCode)) || []).slice();
  }

  function getCommunes(provinceCode, districtCode) {
    if (!provinceCode || !districtCode) return [];
    return (communesByDist.get(`${provinceCode}|${districtCode}`) || []).slice();
  }

  function getVillages(provinceCode, districtCode, communeCode) {
    if (!provinceCode || !districtCode || !communeCode) return [];
    return (villagesByComm.get(`${provinceCode}|${districtCode}|${communeCode}`) || []).slice();
  }

  function resolveAddress(addr) {
    if (!addr || typeof addr !== "object") {
      return { province: null, district: null, commune: null, village: null };
    }
    const pc = addr.provinceCode ? String(addr.provinceCode) : "";
    const dc = addr.districtCode ? String(addr.districtCode) : "";
    const cc = addr.communeCode ? String(addr.communeCode) : "";
    const vid = addr.villageId ? String(addr.villageId) : (addr.villageCode ? String(addr.villageCode) : "");

    const province = pc ? (provinceMap.get(pc) || null) : null;
    const district = province && dc ? (districtMap.get(`${pc}|${dc}`) || null) : null;
    const commune = district && cc ? (communeMap.get(`${pc}|${dc}|${cc}`) || null) : null;
    let village = null;
    if (commune && vid) {
      village = villageMap.get(`${pc}|${dc}|${cc}|${vid}`) || null;
      if (!village) {
        const list = villagesByComm.get(`${pc}|${dc}|${cc}`) || [];
        village = list.find((v) => v.code === vid) || null;
      }
    }

    return { province, district, commune, village };
  }

  function formatSingle(addr, resolved, lang) {
    const { province, district, commune, village } = resolved;
    const street = (addr && typeof addr.streetDetail === "string") ? addr.streetDetail.trim() : "";
    const isPhnomPenh = province && province.code === "12";

    if (lang === "km") {
      const parts = [];
      if (street) parts.push(street);
      if (village) {
        const name = village.kh || village.en;
        parts.push(name.startsWith("ភូមិ") ? name : `ភូមិ${name}`);
      }
      if (commune) {
        const name = commune.kh || commune.en;
        const prefix = isPhnomPenh ? "សង្កាត់" : "ឃុំ";
        parts.push(name.startsWith(prefix) ? name : `${prefix}${name}`);
      }
      if (district) {
        const name = district.kh || district.en;
        const prefix = isPhnomPenh ? "ខណ្ឌ" : (name.startsWith("ក្រុង") ? "" : "ស្រុក");
        parts.push(prefix && !name.startsWith(prefix) ? `${prefix}${name}` : name);
      }
      if (province) {
        const name = province.kh || province.en;
        if (isPhnomPenh) {
          parts.push(name.includes("រាជធានី") ? name : `រាជធានី${name}`);
        } else {
          parts.push(name.startsWith("ខេត្ត") ? name : `ខេត្ត${name}`);
        }
      }
      return parts.join(" ").trim();
    }

    // English
    const parts = [];
    if (street) parts.push(street);
    if (village) {
      const name = village.en || village.kh;
      parts.push(/village$/i.test(name) ? name : `${name} Village`);
    }
    if (commune) {
      const name = commune.en || commune.kh;
      parts.push(isPhnomPenh ? `Sangkat ${name}` : `${name} Commune`);
    }
    if (district) {
      const name = district.en || district.kh;
      parts.push(isPhnomPenh ? `Khan ${name}` : `${name} District`);
    }
    if (province) {
      const name = province.en || province.kh;
      parts.push(isPhnomPenh ? name : `${name} Province`);
    }
    return parts.join(", ").trim();
  }

  function formatAddress(addr, lang) {
    if (!addr || typeof addr !== "object") return "";
    const resolved = resolveAddress(addr);
    const hasGeo = Boolean(resolved.province || resolved.district || resolved.commune || resolved.village);
    const street = typeof addr.streetDetail === "string" ? addr.streetDetail.trim() : "";

    if (!hasGeo && !street) return "";

    if (lang === "km") {
      return formatSingle(addr, resolved, "km");
    }
    if (lang === "bi") {
      const en = formatSingle(addr, resolved, "en");
      const km = formatSingle(addr, resolved, "km");
      if (en && km && en !== km) return `${en} / ${km}`;
      return en || km;
    }
    return formatSingle(addr, resolved, "en");
  }

  function formatOptionLabel(item, uiLang) {
    if (!item) return "";
    const kh = item.kh || "";
    const en = item.en || "";
    if (uiLang === "km") {
      return en && en !== kh ? `${kh} (${en})` : kh;
    }
    return kh && kh !== en ? `${en} (${kh})` : en;
  }

  const PLACEHOLDERS = {
    en: {
      province: "Select Province / Capital...",
      district: "Select District / Khan...",
      commune: "Select Commune / Sangkat...",
      village: "Select Village..."
    },
    km: {
      province: "ជ្រើសរើសខេត្ត / រាជធានី...",
      district: "ជ្រើសរើសស្រុក / ខណ្ឌ / ក្រុង...",
      commune: "ជ្រើសរើសឃុំ / សង្កាត់...",
      village: "ជ្រើសរើសភូមិ..."
    }
  };

  function createCascadingSelects(opts) {
    const {
      provinceEl,
      districtEl,
      communeEl,
      villageEl,
      onChange
    } = opts || {};

    let uiLang = opts && opts.uiLang === "km" ? "km" : "en";
    const useTomSelect = typeof global.TomSelect === "function";

    const elements = {
      province: provinceEl,
      district: districtEl,
      commune: communeEl,
      village: villageEl
    };

    const tsInstances = {};
    let state = {
      provinceCode: "",
      districtCode: "",
      communeCode: "",
      villageId: ""
    };
    let isHydrating = false;

    function buildOptions(items) {
      return items.map((item) => ({
        value: item.id !== undefined ? item.id : item.code,
        text: formatOptionLabel(item, uiLang),
        kh: item.kh || "",
        en: item.en || ""
      }));
    }

    function setSelectOptions(key, items, selectedValue) {
      const el = elements[key];
      if (!el) return;

      const options = buildOptions(items);
      const val = selectedValue ? String(selectedValue) : "";

      if (useTomSelect && tsInstances[key]) {
        const ts = tsInstances[key];
        ts.clear(true);
        ts.clearOptions();
        if (options.length > 0) {
          ts.addOptions(options);
          ts.enable();
        } else if (key !== "province") {
          ts.disable();
        }
        ts.refreshOptions(false);
        if (val && options.some((o) => o.value === val)) {
          ts.setValue(val, true);
        }
        const ph = (PLACEHOLDERS[uiLang] || PLACEHOLDERS.en)[key];
        if (ts.settings) {
          ts.settings.placeholder = ph;
          if (ts.control_input) ts.control_input.setAttribute("placeholder", ph);
        }
      } else {
        const ph = (PLACEHOLDERS[uiLang] || PLACEHOLDERS.en)[key];
        el.innerHTML = "";
        const emptyOpt = document.createElement("option");
        emptyOpt.value = "";
        emptyOpt.textContent = ph;
        el.appendChild(emptyOpt);

        for (const opt of options) {
          const optionEl = document.createElement("option");
          optionEl.value = opt.value;
          optionEl.textContent = opt.text;
          el.appendChild(optionEl);
        }
        el.disabled = key !== "province" && options.length === 0;
        el.value = options.some((o) => o.value === val) ? val : "";
      }
    }

    function emitChange() {
      if (isHydrating) return;
      if (typeof onChange === "function") {
        onChange({ ...state });
      }
    }

    function handleProvinceChange(val) {
      if (isHydrating) return;
      state.provinceCode = val ? String(val) : "";
      state.districtCode = "";
      state.communeCode = "";
      state.villageId = "";

      setSelectOptions("district", getDistricts(state.provinceCode), "");
      setSelectOptions("commune", [], "");
      setSelectOptions("village", [], "");
      emitChange();
    }

    function handleDistrictChange(val) {
      if (isHydrating) return;
      state.districtCode = val ? String(val) : "";
      state.communeCode = "";
      state.villageId = "";

      setSelectOptions("commune", getCommunes(state.provinceCode, state.districtCode), "");
      setSelectOptions("village", [], "");
      emitChange();
    }

    function handleCommuneChange(val) {
      if (isHydrating) return;
      state.communeCode = val ? String(val) : "";
      state.villageId = "";

      setSelectOptions("village", getVillages(state.provinceCode, state.districtCode, state.communeCode), "");
      emitChange();
    }

    function handleVillageChange(val) {
      if (isHydrating) return;
      state.villageId = val ? String(val) : "";
      emitChange();
    }

    const changeHandlers = {
      province: handleProvinceChange,
      district: handleDistrictChange,
      commune: handleCommuneChange,
      village: handleVillageChange
    };

    const nativeListeners = {};

    function initSelect(key) {
      const el = elements[key];
      if (!el) return;

      if (useTomSelect) {
        const ph = (PLACEHOLDERS[uiLang] || PLACEHOLDERS.en)[key];
        const ts = new global.TomSelect(el, {
          valueField: "value",
          labelField: "text",
          searchField: ["text", "en", "kh"],
          maxOptions: 500,
          allowEmptyOption: true,
          create: false,
          dropdownParent: "body",
          placeholder: ph,
          plugins: ["clear_button"],
          render: {
            no_results: function () {
              const msg = uiLang === "km" ? "រកមិនឃើញ" : "No matches found";
              return `<div class="no-results px-3 py-2 text-xs text-slate-500">${msg}</div>`;
            }
          },
          onChange: function (value) {
            changeHandlers[key](value);
          }
        });
        tsInstances[key] = ts;
      } else {
        const listener = function (e) {
          changeHandlers[key](e.target.value);
        };
        nativeListeners[key] = listener;
        el.addEventListener("change", listener);
      }
    }

    initSelect("province");
    initSelect("district");
    initSelect("commune");
    initSelect("village");

    // Populate initial provinces
    setSelectOptions("province", getProvinces(), "");
    setSelectOptions("district", [], "");
    setSelectOptions("commune", [], "");
    setSelectOptions("village", [], "");

    function setValue(addrObj) {
      isHydrating = true;
      try {
        const pc = addrObj && addrObj.provinceCode ? String(addrObj.provinceCode) : "";
        const dc = addrObj && addrObj.districtCode ? String(addrObj.districtCode) : "";
        const cc = addrObj && addrObj.communeCode ? String(addrObj.communeCode) : "";
        let vid = addrObj && addrObj.villageId ? String(addrObj.villageId) : (addrObj && addrObj.villageCode ? String(addrObj.villageCode) : "");

        const pValid = pc && provinceMap.has(pc) ? pc : "";
        const dValid = pValid && dc && districtMap.has(`${pValid}|${dc}`) ? dc : "";
        const cValid = dValid && cc && communeMap.has(`${pValid}|${dValid}|${cc}`) ? cc : "";
        let vValid = "";
        if (cValid && vid) {
          if (villageMap.has(`${pValid}|${dValid}|${cValid}|${vid}`)) {
            vValid = vid;
          } else {
            const list = villagesByComm.get(`${pValid}|${dValid}|${cValid}`) || [];
            const match = list.find((v) => v.code === vid);
            if (match) vValid = match.id;
          }
        }

        state = {
          provinceCode: pValid,
          districtCode: dValid,
          communeCode: cValid,
          villageId: vValid
        };

        setSelectOptions("province", getProvinces(), pValid);
        setSelectOptions("district", getDistricts(pValid), dValid);
        setSelectOptions("commune", getCommunes(pValid, dValid), cValid);
        setSelectOptions("village", getVillages(pValid, dValid, cValid), vValid);
      } finally {
        isHydrating = false;
      }
    }

    function getValue() {
      return { ...state };
    }

    function setUiLang(lang) {
      uiLang = lang === "km" ? "km" : "en";
      setValue(state);
    }

    function destroy() {
      for (const key of Object.keys(tsInstances)) {
        try {
          tsInstances[key].destroy();
        } catch (_) {}
      }
      for (const key of Object.keys(nativeListeners)) {
        const el = elements[key];
        if (el) el.removeEventListener("change", nativeListeners[key]);
      }
    }

    return { setValue, getValue, setUiLang, destroy };
  }

  global.CambodiaGeo = {
    getProvinces,
    getDistricts,
    getCommunes,
    getVillages,
    resolveAddress,
    formatAddress,
    createCascadingSelects,
    counts: {
      provinces: provinces.length,
      districts: districtMap.size,
      communes: communeMap.size,
      villages: villageMap.size
    }
  };
})(window);
