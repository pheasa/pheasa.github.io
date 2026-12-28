/**
 * Shared CV Data Model, Dropdown Catalogs, localStorage Persistence, and JSON Backup Export/Import.
 */
(function (global) {
  "use strict";

  const DATA_KEY = "cv_builder_data_v1";
  const SETTINGS_KEY = "cv_builder_settings_v1";
  const EXPORT_FORMAT = "pheasa-cv-builder-backup";
  const SCHEMA_VERSION = 1;

  const LANGUAGES = [
    { value: "Khmer", en: "Khmer", km: "ភាសាខ្មែរ" },
    { value: "English", en: "English", km: "អង់គ្លេស" },
    { value: "Chinese (Mandarin)", en: "Chinese (Mandarin)", km: "ចិន (កុកងឺ)" },
    { value: "Chinese (Cantonese)", en: "Chinese (Cantonese)", km: "ចិន (កាតាំង)" },
    { value: "Thai", en: "Thai", km: "ថៃ" },
    { value: "Vietnamese", en: "Vietnamese", km: "វៀតណាម" },
    { value: "French", en: "French", km: "បារាំង" },
    { value: "Japanese", en: "Japanese", km: "ជប៉ុន" },
    { value: "Korean", en: "Korean", km: "កូរ៉េ" },
    { value: "Lao", en: "Lao", km: "ឡាវ" },
    { value: "German", en: "German", km: "អាល្លឺម៉ង់" },
    { value: "Spanish", en: "Spanish", km: "អេស្ប៉ាញ" },
    { value: "Russian", en: "Russian", km: "រុស្ស៊ី" },
    { value: "Arabic", en: "Arabic", km: "អារ៉ាប់" },
    { value: "Malay", en: "Malay", km: "ម៉ាឡេ" },
    { value: "Indonesian", en: "Indonesian", km: "ឥណ្ឌូណេស៊ី" },
    { value: "Hindi", en: "Hindi", km: "ហិណ្ឌូ" },
    { value: "Portuguese", en: "Portuguese", km: "ព័រទុយហ្គាល់" },
    { value: "Italian", en: "Italian", km: "អ៊ីតាលី" },
    { value: "Dutch", en: "Dutch", km: "ហូឡង់" },
    { value: "Tagalog", en: "Tagalog", km: "តាហ្គាឡុក" },
    { value: "Burmese", en: "Burmese", km: "ភូមា" },
    { value: "Tamil", en: "Tamil", km: "តាមីល" },
    { value: "Turkish", en: "Turkish", km: "ទួរគី" },
    { value: "Polish", en: "Polish", km: "ប៉ូឡូញ" },
    { value: "Swedish", en: "Swedish", km: "ស៊ុយអែត" },
    { value: "Bengali", en: "Bengali", km: "បង់ក្លាដែស" },
    { value: "Other", en: "Other", km: "ផ្សេងៗ" }
  ];

  const PROFICIENCY_LEVELS = [
    { value: "Native", en: "Native", km: "ភាសាកំណើត", score: 100 },
    { value: "Fluent", en: "Fluent", km: "ស្ទាត់ជំនាញ", score: 92 },
    { value: "Very Good", en: "Very Good", km: "ល្អណាស់", score: 85 },
    { value: "Good", en: "Good", km: "ល្អ", score: 75 },
    { value: "Medium", en: "Medium", km: "មធ្យម", score: 60 },
    { value: "Fair", en: "Fair", km: "បង្គួរ", score: 45 },
    { value: "Basic", en: "Basic", km: "មូលដ្ឋាន", score: 30 },
    { value: "None", en: "None", km: "មិនចេះ", score: 0 }
  ];

  const SKILL_LEVELS = [
    { value: "Expert", en: "Expert", km: "ជំនាញខ្ពស់", score: 100 },
    { value: "Advanced", en: "Advanced", km: "កម្រិតខ្ពស់", score: 85 },
    { value: "Good", en: "Good", km: "ល្អ", score: 75 },
    { value: "Intermediate", en: "Intermediate", km: "មធ្យម", score: 60 },
    { value: "Basic", en: "Basic", km: "មូលដ្ឋាន", score: 35 }
  ];

  const EDUCATION_DEGREES = [
    { value: "High School Diploma (Grade 12)", en: "High School Diploma (Grade 12)", km: "សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ (បាក់ឌុប)" },
    { value: "Vocational / Technical Certificate", en: "Vocational / Technical Certificate", km: "វិញ្ញាបនបត្របច្ចេកទេស/វិជ្ជាជីវៈ" },
    { value: "Associate Degree", en: "Associate Degree", km: "បរិញ្ញាបត្ររង" },
    { value: "Bachelor's Degree", en: "Bachelor's Degree", km: "បរិញ្ញាបត្រ" },
    { value: "Postgraduate Diploma", en: "Postgraduate Diploma", km: "សញ្ញាបត្រក្រោយឧត្តមសិក្សា" },
    { value: "Master's Degree", en: "Master's Degree", km: "អនុបណ្ឌិត" },
    { value: "Doctorate (PhD)", en: "Doctorate (PhD)", km: "បណ្ឌិត" },
    { value: "Professional Certification", en: "Professional Certification", km: "វិញ្ញាបនបត្រវិជ្ជាជីវៈ" },
    { value: "Other", en: "Other", km: "ផ្សេងៗ" }
  ];

  const GENDERS = [
    { value: "Male", en: "Male", km: "ប្រុស" },
    { value: "Female", en: "Female", km: "ស្រី" },
    { value: "Other", en: "Other", km: "ផ្សេងៗ" },
    { value: "Prefer not to say", en: "Prefer not to say", km: "មិនបញ្ជាក់" }
  ];

  const MARITAL_STATUSES = [
    { value: "Single", en: "Single", km: "នៅលីវ" },
    { value: "Married", en: "Married", km: "រៀបការហើយ" },
    { value: "Divorced", en: "Divorced", km: "លែងលះ" },
    { value: "Widowed", en: "Widowed", km: "មេម៉ាយ/ពោះម៉ាយ" }
  ];

  const NATIONALITIES = [
    { value: "Cambodian", en: "Cambodian", km: "ខ្មែរ" },
    { value: "Thai", en: "Thai", km: "ថៃ" },
    { value: "Vietnamese", en: "Vietnamese", km: "វៀតណាម" },
    { value: "Chinese", en: "Chinese", km: "ចិន" },
    { value: "Lao", en: "Lao", km: "ឡាវ" },
    { value: "American", en: "American", km: "អាមេរិក" },
    { value: "British", en: "British", km: "អង់គ្លេស" },
    { value: "French", en: "French", km: "បារាំង" },
    { value: "Australian", en: "Australian", km: "អូស្ត្រាលី" },
    { value: "Canadian", en: "Canadian", km: "កាណាដា" },
    { value: "Japanese", en: "Japanese", km: "ជប៉ុន" },
    { value: "Korean", en: "Korean", km: "កូរ៉េ" },
    { value: "Singaporean", en: "Singaporean", km: "សិង្ហបុរី" },
    { value: "Malaysian", en: "Malaysian", km: "ម៉ាឡេស៊ី" },
    { value: "German", en: "German", km: "អាល្លឺម៉ង់" },
    { value: "Other", en: "Other", km: "ផ្សេងៗ" }
  ];

  const INTEREST_PRESETS = [
    "Reading",
    "Sharing Experience with Friends",
    "Writing",
    "Active Listening",
    "Internet Research",
    "Sports",
    "Digital Marketing Trends",
    "Photography",
    "Traveling",
    "Music",
    "Volunteering",
    "Technology & Gaming",
    "Cooking",
    "Fitness"
  ];

  const ACCENT_PRESETS = [
    { name: "Royal Blue", hex: "#2563eb" },
    { name: "Deep Teal", hex: "#0f766e" },
    { name: "Indigo", hex: "#4f46e5" },
    { name: "Executive Slate", hex: "#1e293b" },
    { name: "Crimson Rose", hex: "#be123c" },
    { name: "Warm Amber", hex: "#b45309" }
  ];

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function getDefaultSettings() {
    return {
      templateId: "modern-sidebar",
      accentColor: "#2563eb",
      docLang: "en",
      showPhoto: true,
      showBodyMetrics: true,
      showReferences: false,
      density: "normal",
      pageSize: "A4"
    };
  }

  function getDefaultSampleData() {
    return {
      fullName: "Nob Sin Hong",
      position: "Online Marketing Specialist",
      phone: "097-235-7117",
      email: "",
      telegram: "",
      website: "",
      photoDataUrl: "",
      dateOfBirth: "1990-07-03",
      nationality: "Cambodian",
      gender: "Male",
      maritalStatus: "Single",
      weight: "59",
      height: "168",
      address: {
        provinceCode: "24",
        districtCode: "2402",
        communeCode: "240203",
        villageId: "24020312",
        streetDetail: ""
      },
      placeOfBirth: {
        provinceCode: "08",
        districtCode: "",
        communeCode: "",
        villageId: ""
      },
      summary:
        "Results-driven professional with 5+ years of hospitality supervision and CCTV security operations experience, transitioning into Online Marketing. Skilled in team coordination, guest engagement, real-time monitoring, and multilingual communication across Khmer, English, and Chinese. Committed to supporting digital growth through attentive customer service, clear reporting, and disciplined execution.",
      experience: [
        {
          id: "exp-1",
          role: "Operations Supervisor",
          company: "Diamond Crown & Hotel",
          period: "3 Years",
          location: "Pailin, Cambodia",
          highlights:
            "Supervised daily floor operations and coordinated shift schedules to ensure consistent service standards.\nManaged guest inquiries professionally, resolving issues quickly to strengthen satisfaction and retention.\nCollaborated with management and front-line staff to support promotional activities and smooth venue operations."
        },
        {
          id: "exp-2",
          role: "CCTV Surveillance Operator",
          company: "The God of Wealth Casino",
          period: "2 Years",
          location: "Pailin, Cambodia",
          highlights:
            "Monitored multi-camera security feeds in real time to maintain venue safety and operational compliance.\nDocumented incidents accurately and delivered timely escalation reports to supervisors.\nWorked closely with security and hospitality teams with high attention to detail and confidentiality."
        }
      ],
      education: [
        {
          id: "edu-1",
          degree: "High School Diploma (Grade 12)",
          school: "Hun Sen Kampong Tralach High School",
          period: "Graduated",
          location: "Kampong Chhnang, Cambodia",
          details: "Completed General Secondary Education."
        }
      ],
      skills: [
        { id: "sk-1", name: "Online Marketing & Social Engagement", level: "Good" },
        { id: "sk-2", name: "Team Supervision & Shift Coordination", level: "Advanced" },
        { id: "sk-3", name: "Customer Service & Communication", level: "Advanced" },
        { id: "sk-4", name: "CCTV Monitoring & Security Compliance", level: "Advanced" },
        { id: "sk-5", name: "Gaming & Online Platforms", level: "Good" }
      ],
      languages: [
        {
          id: "lng-1",
          language: "Khmer",
          speaking: "Good",
          writing: "Good",
          reading: "Good",
          understanding: "Good"
        },
        {
          id: "lng-2",
          language: "English",
          speaking: "Medium",
          writing: "Medium",
          reading: "Medium",
          understanding: "Medium"
        },
        {
          id: "lng-3",
          language: "Chinese (Mandarin)",
          speaking: "Medium",
          writing: "Medium",
          reading: "Medium",
          understanding: "Medium"
        }
      ],
      interests: [
        "Reading",
        "Sharing Experience with Friends",
        "Writing",
        "Active Listening",
        "Internet Research",
        "Sports"
      ],
      references: [
        {
          id: "ref-1",
          name: "Available upon request",
          position: "",
          company: "",
          contact: ""
        }
      ],
      updatedAt: new Date().toISOString()
    };
  }

  function getBlankData() {
    return {
      fullName: "",
      position: "",
      phone: "",
      email: "",
      telegram: "",
      website: "",
      photoDataUrl: "",
      dateOfBirth: "",
      nationality: "Cambodian",
      gender: "Male",
      maritalStatus: "Single",
      weight: "",
      height: "",
      address: {
        provinceCode: "",
        districtCode: "",
        communeCode: "",
        villageId: "",
        streetDetail: ""
      },
      placeOfBirth: {
        provinceCode: "",
        districtCode: "",
        communeCode: "",
        villageId: ""
      },
      summary: "",
      experience: [],
      education: [],
      skills: [],
      languages: [
        {
          id: uid("lng"),
          language: "Khmer",
          speaking: "Native",
          writing: "Native",
          reading: "Native",
          understanding: "Native"
        }
      ],
      interests: [],
      references: [],
      updatedAt: new Date().toISOString()
    };
  }

  function str(v, fallback) {
    return typeof v === "string" ? v : (fallback !== undefined ? fallback : "");
  }

  function normalizeAddress(addr, includeStreet) {
    const src = addr && typeof addr === "object" ? addr : {};
    const out = {
      provinceCode: str(src.provinceCode),
      districtCode: str(src.districtCode),
      communeCode: str(src.communeCode),
      villageId: str(src.villageId || src.villageCode)
    };
    if (includeStreet) {
      out.streetDetail = str(src.streetDetail);
    }
    return out;
  }

  function normalizeData(raw) {
    if (!raw || typeof raw !== "object") return getDefaultSampleData();

    const experience = Array.isArray(raw.experience)
      ? raw.experience.map((item) => ({
          id: str(item && item.id) || uid("exp"),
          role: str(item && item.role),
          company: str(item && item.company),
          period: str(item && item.period),
          location: str(item && item.location),
          highlights: str(item && item.highlights)
        }))
      : [];

    const education = Array.isArray(raw.education)
      ? raw.education.map((item) => ({
          id: str(item && item.id) || uid("edu"),
          degree: str(item && item.degree, "High School Diploma (Grade 12)"),
          school: str(item && item.school),
          period: str(item && item.period),
          location: str(item && item.location),
          details: str(item && item.details)
        }))
      : [];

    const skills = Array.isArray(raw.skills)
      ? raw.skills.map((item) => ({
          id: str(item && item.id) || uid("sk"),
          name: str(item && item.name),
          level: str(item && item.level, "Good")
        }))
      : [];

    const languages = Array.isArray(raw.languages)
      ? raw.languages.map((item) => ({
          id: str(item && item.id) || uid("lng"),
          language: str(item && item.language, "Khmer"),
          speaking: str(item && item.speaking, "Good"),
          writing: str(item && item.writing, "Good"),
          reading: str(item && item.reading, "Good"),
          understanding: str(item && item.understanding, "Good")
        }))
      : [];

    const interests = Array.isArray(raw.interests)
      ? raw.interests.map((x) => str(x).trim()).filter(Boolean)
      : [];

    const references = Array.isArray(raw.references)
      ? raw.references.map((item) => ({
          id: str(item && item.id) || uid("ref"),
          name: str(item && item.name),
          position: str(item && item.position),
          company: str(item && item.company),
          contact: str(item && item.contact)
        }))
      : [];

    const photo = str(raw.photoDataUrl);
    const safePhoto = /^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(photo) ? photo : "";

    return {
      fullName: str(raw.fullName),
      position: str(raw.position),
      phone: str(raw.phone),
      email: str(raw.email),
      telegram: str(raw.telegram),
      website: str(raw.website),
      photoDataUrl: safePhoto,
      dateOfBirth: str(raw.dateOfBirth),
      nationality: str(raw.nationality, "Cambodian"),
      gender: str(raw.gender, "Male"),
      maritalStatus: str(raw.maritalStatus, "Single"),
      weight: str(raw.weight),
      height: str(raw.height),
      address: normalizeAddress(raw.address, true),
      placeOfBirth: normalizeAddress(raw.placeOfBirth, false),
      summary: str(raw.summary),
      experience,
      education,
      skills,
      languages,
      interests,
      references,
      updatedAt: str(raw.updatedAt, new Date().toISOString())
    };
  }

  function normalizeSettings(raw) {
    const def = getDefaultSettings();
    if (!raw || typeof raw !== "object") return def;
    const hex = str(raw.accentColor, def.accentColor);
    const docLang = ["en", "km", "bi"].includes(raw.docLang) ? raw.docLang : def.docLang;
    const density = raw.density === "compact" ? "compact" : "normal";
    return {
      templateId: str(raw.templateId, def.templateId),
      accentColor: /^#[0-9a-fA-F]{6}$/.test(hex) ? hex : def.accentColor,
      docLang,
      showPhoto: raw.showPhoto !== false,
      showBodyMetrics: raw.showBodyMetrics !== false,
      showReferences: Boolean(raw.showReferences),
      density,
      pageSize: "A4"
    };
  }

  function loadData() {
    try {
      const raw = localStorage.getItem(DATA_KEY);
      if (!raw) {
        const sample = getDefaultSampleData();
        saveData(sample);
        return sample;
      }
      return normalizeData(JSON.parse(raw));
    } catch (_) {
      return getDefaultSampleData();
    }
  }

  function saveData(data) {
    const clean = normalizeData(data);
    clean.updatedAt = new Date().toISOString();
    localStorage.setItem(DATA_KEY, JSON.stringify(clean));
    return clean;
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) {
        const def = getDefaultSettings();
        saveSettings(def);
        return def;
      }
      return normalizeSettings(JSON.parse(raw));
    } catch (_) {
      return getDefaultSettings();
    }
  }

  function saveSettings(settings) {
    const clean = normalizeSettings(settings);
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(clean));
    return clean;
  }

  function resetToSample() {
    return saveData(getDefaultSampleData());
  }

  function resetToBlank() {
    return saveData(getBlankData());
  }

  function slugify(text) {
    return (text || "cv")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "cv";
  }

  function exportBackup() {
    const cvData = loadData();
    const settings = loadSettings();
    const payload = {
      exportFormat: EXPORT_FORMAT,
      schemaVersion: SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      settings,
      cvData
    };
    const dateStr = new Date().toISOString().slice(0, 10);
    const filename = `cv-backup-${slugify(cvData.fullName)}-${dateStr}.json`;
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return filename;
  }

  function importBackup(jsonText) {
    let parsed;
    try {
      parsed = JSON.parse(jsonText);
    } catch (_) {
      throw new Error("File is not valid JSON.");
    }
    if (!parsed || typeof parsed !== "object") {
      throw new Error("Backup object is empty or invalid.");
    }

    let rawData = null;
    let rawSettings = null;
    if (parsed.exportFormat === EXPORT_FORMAT && parsed.cvData) {
      rawData = parsed.cvData;
      rawSettings = parsed.settings;
    } else if (parsed.cvData && typeof parsed.cvData === "object") {
      rawData = parsed.cvData;
      rawSettings = parsed.settings;
    } else if ("fullName" in parsed || "experience" in parsed || "languages" in parsed) {
      rawData = parsed;
    } else {
      throw new Error("Unrecognized CV backup format.");
    }

    const data = saveData(rawData);
    const settings = rawSettings ? saveSettings(rawSettings) : loadSettings();
    return { data, settings };
  }

  function compressPhotoFile(file, maxSize) {
    const limit = maxSize || 360;
    return new Promise((resolve, reject) => {
      if (!file || !file.type || !file.type.startsWith("image/")) {
        reject(new Error("Please select an image file."));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Failed to read image."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Invalid image data."));
        img.onload = () => {
          const scale = Math.min(1, limit / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", 0.85));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function lookupLabel(list, value, docLang) {
    const item = list.find((x) => x.value === value);
    if (!item) return value || "";
    if (docLang === "km") return item.km || item.en;
    if (docLang === "bi") return item.km && item.km !== item.en ? `${item.en} / ${item.km}` : item.en;
    return item.en;
  }

  function lookupScore(list, value) {
    const item = list.find((x) => x.value === value);
    return item && typeof item.score === "number" ? item.score : 60;
  }

  global.CVModel = {
    DATA_KEY,
    SETTINGS_KEY,
    EXPORT_FORMAT,
    SCHEMA_VERSION,
    LANGUAGES,
    PROFICIENCY_LEVELS,
    SKILL_LEVELS,
    EDUCATION_DEGREES,
    GENDERS,
    MARITAL_STATUSES,
    NATIONALITIES,
    INTEREST_PRESETS,
    ACCENT_PRESETS,
    uid,
    getDefaultSettings,
    getDefaultSampleData,
    getBlankData,
    normalizeData,
    normalizeSettings,
    loadData,
    saveData,
    loadSettings,
    saveSettings,
    resetToSample,
    resetToBlank,
    exportBackup,
    importBackup,
    compressPhotoFile,
    lookupLabel,
    lookupScore
  };
})(window);
