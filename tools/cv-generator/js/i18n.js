/**
 * Shared i18n, theme management, and CV document labels.
 * Syncs with existing site keys: app_language ("km" | "en") and app_theme ("light" | "dark").
 */
(function (global) {
  "use strict";

  const LANG_KEY = "app_language";
  const THEME_KEY = "app_theme";

  const UI = {
    km: {
      backToTools: "ត្រឡប់ទៅបញ្ជីឧបករណ៍",
      backToTemplates: "បញ្ជីគំរូ CV",
      galleryBadge: "ឧបករណ៍បង្កើត CV • រក្សាទុកក្នុង Browser",
      galleryTitle: "ជ្រើសរើសគំរូ CV ទំនើប",
      gallerySubtitle: "បំពេញព័ត៌មានតែម្ដង ប្ដូរគំរូ CV បានភ្លាមៗ។ ទិន្នន័យទាំងអស់ដំណើរការ 100% លើកុំព្យូទ័ររបស់អ្នក និងអាច Export/Import ទៅប្រើលើកុំព្យូទ័រផ្សេងបាន។",
      continueEditing: "បន្តកែសម្រួល",
      importJson: "នាំចូល JSON",
      exportJson: "នាំចេញ JSON",
      loadSample: "ដាក់គំរូ CV",
      filterAll: "ទាំងអស់",
      filterModern: "ទំនើប",
      filterExecutive: "ប្រតិបត្តិ",
      filterMinimal: "សាមញ្ញ",
      filterCorporate: "ក្រុមហ៊ុន",
      useTemplate: "ប្រើគំរូនេះ",
      previewA4: "មើល A4",
      close: "បិទ",
      localStorageNote: "ទិន្នន័យត្រូវបានរក្សាទុកក្នុង Browser LocalStorage ដោយស្វ័យប្រវត្តិ។ គំរូទាំងអស់ប្រើទិន្នន័យតែមួយ។",
      a4DefaultBadge: "ទំហំលំនាំដើម A4 (210 × 297 mm)",
      savedLocally: "បានរក្សាទុកក្នុង Local",
      saving: "កំពុងរក្សាទុក...",
      templateLabel: "គំរូ CV",
      accentLabel: "ពណ៌",
      docLangLabel: "ភាសាលើ CV",
      printPdf: "បោះពុម្ព / A4 PDF",
      downloadPdf: "ទាញយក PDF",
      generatingPdf: "កំពុងបង្កើត PDF...",
      actionsMenu: "ទិន្នន័យ",
      resetSample: "ដាក់គំរូ Nob Sin Hong វិញ",
      clearBlank: "សម្អាតទិន្នន័យទាំងអស់",
      tabEdit: "កែសម្រួលព័ត៌មាន",
      tabPreview: "មើល A4 Preview",
      zoomFit: "សមល្មម",
      secPersonal: "ព័ត៌មានផ្ទាល់ខ្លួន និងទំនាក់ទំនង",
      secAddress: "អាសយដ្ឋាន និងទីកន្លែងកំណើត (កម្ពុជា 2025)",
      secSummary: "សង្ខេបវិជ្ជាជីវៈ",
      secExperience: "តារាងបទពិសោធន៍ការងារ",
      secEducation: "ប្រវត្តិសិក្សា",
      secLanguages: "ភាសា (ជ្រើសរើសតាម Dropdown)",
      secSkills: "ជំនាញ",
      secInterests: "ចំណូលចិត្ត និងសកម្មភាព",
      secReferences: "អ្នកយោង (References)",
      uploadPhoto: "ដាក់រូបថត",
      removePhoto: "លុបរូប",
      showPhoto: "បង្ហាញរូបថត/Monogram",
      circlePhoto: "ស៊ុមរូបថតរាងរង្វង់",
      showBodyMetrics: "បង្ហាញកម្ពស់/ទម្ងន់",
      showReferences: "បង្ហាញផ្នែកអ្នកយោង",
      fullName: "គោត្តនាម និងនាម",
      position: "តំណែងដែលចង់ដាក់ពាក្យ",
      phone: "លេខទូរស័ព្ទ",
      email: "អ៊ីមែល",
      telegram: "Telegram / LinkedIn",
      website: "គេហទំព័រ / Portfolio",
      dob: "ថ្ងៃខែឆ្នាំកំណើត",
      gender: "ភេទ",
      maritalStatus: "ស្ថានភាពគ្រួសារ",
      nationality: "សញ្ជាតិ",
      heightCm: "កម្ពស់ (cm)",
      weightKg: "ទម្ងន់ (kg)",
      currentAddress: "អាសយដ្ឋានបច្ចុប្បន្ន",
      placeOfBirth: "ទីកន្លែងកំណើត",
      province: "ខេត្ត / រាជធានី",
      district: "ស្រុក / ខណ្ឌ / ក្រុង",
      commune: "ឃុំ / សង្កាត់",
      village: "ភូមិ",
      streetDetail: "ផ្ទះលេខ / ផ្លូវ (បន្ថែម)",
      formattedPreview: "ទម្រង់អាសយដ្ឋាន៖",
      addRow: "បន្ថែមជួរ",
      addLanguage: "បន្ថែមភាសា",
      addSkill: "បន្ថែមជំនាញ",
      addInterest: "បន្ថែម",
      addReference: "បន្ថែមអ្នកយោង",
      selectInterest: "ជ្រើសរើសចំណូលចិត្ត...",
      customInterestPlaceholder: "ឬវាយចំណូលចិត្តផ្ទាល់ខ្លួន...",
      colRole: "តំណែង / តួនាទី",
      colCompany: "ក្រុមហ៊ុន / ស្ថាប័ន",
      colPeriod: "រយៈពេល",
      colLocation: "ទីតាំង",
      colHighlights: "ភារកិច្ច និងសមិទ្ធផល",
      colDegree: "កម្រិតសញ្ញាបត្រ",
      colSchool: "សាលា / សាកលវិទ្យាល័យ",
      colDetails: "ព័ត៌មានបន្ថែម",
      colLanguage: "ភាសា",
      colSpeaking: "ការនិយាយ",
      colWriting: "ការសរសេរ",
      colReading: "ការអាន",
      colUnderstanding: "ការយល់ដឹង",
      colActions: "សកម្មភាព",
      colSkill: "ជំនាញ",
      colLevel: "កម្រិត",
      emptyRows: "មិនទាន់មានទិន្នន័យទេ។ ចុចប៊ូតុងបន្ថែមខាងលើ។",
      toastExported: "បានទាញយកឯកសារ Backup JSON រួចរាល់!",
      toastImported: "បាននាំចូលទិន្នន័យ CV ដោយជោគជ័យ!",
      toastImportError: "ឯកសារ JSON មិនត្រឹមត្រូវ៖ ",
      toastSampleLoaded: "បានផ្ទុកគំរូ CV ទំនើប (Nob Sin Hong)!",
      toastCleared: "បានសម្អាតទិន្នន័យ CV រួចរាល់!",
      toastPhotoTooBig: "រូបភាពមានទំហំធំពេក ឬមិនអាចអានបាន។",
      confirmResetSample: "តើអ្នកចង់ដាក់ទិន្នន័យគំរូ Nob Sin Hong ជំនួសទិន្នន័យបច្ចុប្បន្នមែនទេ?",
      confirmClearBlank: "តើអ្នកចង់សម្អាតទិន្នន័យ CV ទាំងអស់មែនទេ? សូម Export JSON ទុកជាមុនប្រសិនបើត្រូវការ។",
      pageFoldLabel: "បន្ទាត់ទំព័រ A4 ទី ១ (297mm)",
      noResults: "រកមិនឃើញ",
      searchTemplatesPlaceholder: "ស្វែងរកគំរូ 100 តាមឈ្មោះ ប្រទេស ឬស្ទីល...",
      allLayouts: "ទម្រង់ប្លង់ទាំងអស់ (12)",
      showingRange: "កំពុងបង្ហាញ",
      ofText: "នៃ",
      templatesUnit: "គំរូ",
      prevPage: "មុន",
      nextPage: "បន្ទាប់",
      browseAllTemplates: "មើលគំរូទាំង 100",
      signatureColor: "ពណ៌ដើម",
      noTemplatesMatch: "រកមិនឃើញគំរូដែលត្រូវនឹងការស្វែងរកទេ។",
      resetFilters: "សម្អាតតម្រង",
      perPage: "ក្នុងមួយទំព័រ",
      signatureFooterPlace: "ទីកន្លែង & កាលបរិច្ឆេទ",
      signatureFooterSign: "ហត្ថលេខា",
      modalTitleBrowser: "ជ្រើសរើសពីគំរូ CV ទាំង 100 ជុំវិញពិភពលោក",
      applyTemplate: "អនុវត្តគំរូនេះ",
      densityNormal: "ធម្មតា",
      densityCompact: "បង្រួម",
      pageUnit: "ទំព័រ",
      pagesUnit: "ទំព័រ",
      endOfPage: "ចុងទំព័រ A4 ទី",
      expStart: "ចាប់ផ្ដើម",
      expEnd: "បញ្ចប់",
      expPresent: "បច្ចុប្បន្ន",
      expAutoSortedHint: "តម្រៀបដោយស្វ័យប្រវត្តិ៖ ថ្មីបំផុត → ចាស់បំផុត"
    },
    en: {
      backToTools: "Back to Tools",
      backToTemplates: "CV Templates",
      galleryBadge: "Local-First CV Builder • Browser Storage",
      galleryTitle: "Choose a Modern CV Template",
      gallerySubtitle: "Fill in your information once and switch between modern templates anytime. Everything runs 100% locally in your browser with JSON export/import for other PCs.",
      continueEditing: "Continue Editing",
      importJson: "Import JSON",
      exportJson: "Export JSON",
      loadSample: "Load Sample CV",
      filterAll: "All",
      filterModern: "Modern",
      filterExecutive: "Executive",
      filterMinimal: "Minimal",
      filterCorporate: "Corporate",
      useTemplate: "Use Template",
      previewA4: "Preview A4",
      close: "Close",
      localStorageNote: "All CV data is automatically saved to browser localStorage. Every template shares the exact same data model.",
      a4DefaultBadge: "Default Size: A4 (210 × 297 mm)",
      savedLocally: "Saved locally",
      saving: "Saving...",
      templateLabel: "Template",
      accentLabel: "Accent",
      docLangLabel: "CV Language",
      printPdf: "Print / A4 PDF",
      downloadPdf: "Download PDF",
      generatingPdf: "Generating PDF...",
      actionsMenu: "Data",
      resetSample: "Reset to Sample (Nob Sin Hong)",
      clearBlank: "Clear to Blank CV",
      tabEdit: "Edit Form",
      tabPreview: "Live A4 Preview",
      zoomFit: "Fit",
      secPersonal: "Personal Info & Contact",
      secAddress: "Address & Place of Birth (Cambodia 2025)",
      secSummary: "Professional Summary",
      secExperience: "Work Experience Table",
      secEducation: "Education",
      secLanguages: "Languages (Dropdown Select)",
      secSkills: "Skills",
      secInterests: "Interests & Hobbies",
      secReferences: "References",
      uploadPhoto: "Upload Photo",
      removePhoto: "Remove",
      showPhoto: "Show Photo / Monogram",
      circlePhoto: "Circle Frame",
      showBodyMetrics: "Show Height / Weight",
      showReferences: "Show References",
      fullName: "Full Name",
      position: "Position Applied For",
      phone: "Phone Number",
      email: "Email Address",
      telegram: "Telegram / LinkedIn",
      website: "Website / Portfolio",
      dob: "Date of Birth",
      gender: "Gender",
      maritalStatus: "Marital Status",
      nationality: "Nationality",
      heightCm: "Height (cm)",
      weightKg: "Weight (kg)",
      currentAddress: "Current Address",
      placeOfBirth: "Place of Birth",
      province: "Province / Capital",
      district: "District / Khan",
      commune: "Commune / Sangkat",
      village: "Village",
      streetDetail: "House No. / Street (Optional)",
      formattedPreview: "Formatted address:",
      addRow: "Add Row",
      addLanguage: "Add Language",
      addSkill: "Add Skill",
      addInterest: "Add",
      addReference: "Add Reference",
      selectInterest: "Pick a preset interest...",
      customInterestPlaceholder: "Or type a custom interest...",
      colRole: "Position / Role",
      colCompany: "Company",
      colPeriod: "Duration / Period",
      colLocation: "Location",
      colHighlights: "Responsibilities / Highlights",
      colDegree: "Degree / Level",
      colSchool: "School / University",
      colDetails: "Details",
      colLanguage: "Language",
      colSpeaking: "Speaking",
      colWriting: "Writing",
      colReading: "Reading",
      colUnderstanding: "Understanding",
      colActions: "Actions",
      colSkill: "Skill",
      colLevel: "Level",
      emptyRows: "No entries yet. Click the add button above.",
      toastExported: "CV backup JSON exported!",
      toastImported: "CV backup imported successfully!",
      toastImportError: "Invalid JSON backup: ",
      toastSampleLoaded: "Enhanced sample CV (Nob Sin Hong) loaded!",
      toastCleared: "CV data cleared to blank template!",
      toastPhotoTooBig: "Could not process the selected image.",
      confirmResetSample: "Replace current CV data with the enhanced Nob Sin Hong sample?",
      confirmClearBlank: "Clear all CV data? Export a JSON backup first if you want to keep a copy.",
      pageFoldLabel: "End of A4 Page 1 (297mm)",
      noResults: "No results",
      searchTemplatesPlaceholder: "Search 100 templates by name, country, style, #...",
      allLayouts: "All Layouts (12)",
      showingRange: "Showing",
      ofText: "of",
      templatesUnit: "templates",
      prevPage: "Previous",
      nextPage: "Next",
      browseAllTemplates: "Browse 100 Templates",
      signatureColor: "Signature",
      noTemplatesMatch: "No templates match your current filter.",
      resetFilters: "Reset Filters",
      perPage: "per page",
      signatureFooterPlace: "Place & Date",
      signatureFooterSign: "Signature",
      modalTitleBrowser: "Switch Between 100 World CV Templates",
      applyTemplate: "Apply Template",
      densityNormal: "Normal",
      densityCompact: "Compact",
      pageUnit: "Page",
      pagesUnit: "Pages",
      endOfPage: "End of A4 Page",
      expStart: "Start",
      expEnd: "End",
      expPresent: "Present",
      expAutoSortedHint: "Auto-sorted in preview: Latest → Earliest"
    }
  };

  const DOC_LABELS = {
    en: {
      summary: "Profile Summary",
      experience: "Work Experience",
      education: "Education",
      skills: "Core Skills",
      languages: "Languages",
      personal: "Personal Details",
      contact: "Contact",
      interests: "Interests",
      references: "References",
      language: "Language",
      speaking: "Speaking",
      writing: "Writing",
      reading: "Reading",
      understanding: "Understanding",
      dob: "Date of Birth",
      pob: "Place of Birth",
      nationality: "Nationality",
      gender: "Gender",
      maritalStatus: "Marital Status",
      height: "Height",
      weight: "Weight",
      address: "Address",
      phone: "Phone",
      email: "Email",
      telegram: "Telegram / LinkedIn",
      website: "Website",
      period: "Period",
      roleCompany: "Role & Organization",
      highlights: "Key Highlights",
      degreeSchool: "Qualification & Institution",
      applyingFor: "Target Role",
      nowadays: "Nowadays"
    },
    km: {
      summary: "សង្ខេបវិជ្ជាជីវៈ",
      experience: "បទពិសោធន៍ការងារ",
      education: "ប្រវត្តិសិក្សា",
      skills: "ជំនាញសំខាន់ៗ",
      languages: "សមត្ថភាពភាសា",
      personal: "ព័ត៌មានផ្ទាល់ខ្លួន",
      contact: "ទំនាក់ទំនង",
      interests: "ចំណូលចិត្ត",
      references: "អ្នកយោង",
      language: "ភាសា",
      speaking: "ការនិយាយ",
      writing: "ការសរសេរ",
      reading: "ការអាន",
      understanding: "ការយល់ដឹង",
      dob: "ថ្ងៃខែឆ្នាំកំណើត",
      pob: "ទីកន្លែងកំណើត",
      nationality: "សញ្ជាតិ",
      gender: "ភេទ",
      maritalStatus: "ស្ថានភាពគ្រួសារ",
      height: "កម្ពស់",
      weight: "ទម្ងន់",
      address: "អាសយដ្ឋាន",
      phone: "ទូរស័ព្ទ",
      email: "អ៊ីមែល",
      telegram: "តេឡេក្រាម / LinkedIn",
      website: "គេហទំព័រ",
      period: "រយៈពេល",
      roleCompany: "តំណែង និងស្ថាប័ន",
      highlights: "ភារកិច្ច និងសមិទ្ធផល",
      degreeSchool: "កម្រិតសិក្សា និងគ្រឹះស្ថាន",
      applyingFor: "តំណែងដាក់ពាក្យ",
      nowadays: "បច្ចុប្បន្ន"
    },
    bi: {
      summary: "Profile Summary / សង្ខេបវិជ្ជាជីវៈ",
      experience: "Work Experience / បទពិសោធន៍ការងារ",
      education: "Education / ប្រវត្តិសិក្សា",
      skills: "Skills / ជំនាញ",
      languages: "Languages / សមត្ថភាពភាសា",
      personal: "Personal Details / ព័ត៌មានផ្ទាល់ខ្លួន",
      contact: "Contact / ទំនាក់ទំនង",
      interests: "Interests / ចំណូលចិត្ត",
      references: "References / អ្នកយោង",
      language: "Language / ភាសា",
      speaking: "Speaking / និយាយ",
      writing: "Writing / សរសេរ",
      reading: "Reading / អាន",
      understanding: "Listening / យល់",
      dob: "DOB / ថ្ងៃកំណើត",
      pob: "POB / កន្លែងកំណើត",
      nationality: "Nationality / សញ្ជាតិ",
      gender: "Gender / ភេទ",
      maritalStatus: "Status / ស្ថានភាព",
      height: "Height / កម្ពស់",
      weight: "Weight / ទម្ងន់",
      address: "Address / អាសយដ្ឋាន",
      phone: "Phone / ទូរស័ព្ទ",
      email: "Email / អ៊ីមែល",
      telegram: "Telegram / LinkedIn",
      website: "Website / គេហទំព័រ",
      period: "Period / រយៈពេល",
      roleCompany: "Role & Company / តំណែង និងក្រុមហ៊ុន",
      highlights: "Highlights / សមិទ្ធផល",
      degreeSchool: "Qualification / ការសិក្សា",
      applyingFor: "Target Role / តំណែង",
      nowadays: "Nowadays / បច្ចុប្បន្ន"
    }
  };

  function getLang() {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === "en" ? "en" : "km";
  }

  function setLang(lang) {
    const next = lang === "en" ? "en" : "km";
    localStorage.setItem(LANG_KEY, next);
    document.documentElement.setAttribute("lang", next);
    return next;
  }

  function getTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "dark" ? "dark" : "light";
  }

  function setTheme(theme) {
    const next = theme === "dark" ? "dark" : "light";
    localStorage.setItem(THEME_KEY, next);
    if (next === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    return next;
  }

  function applyTheme() {
    return setTheme(getTheme());
  }

  function t(key, lang) {
    const active = lang || getLang();
    return (UI[active] && UI[active][key]) || UI.en[key] || key;
  }

  function getDocLabels(docLang) {
    return DOC_LABELS[docLang] || DOC_LABELS.en;
  }

  function applyUiText(lang) {
    const active = setLang(lang || getLang());
    const dict = UI[active] || UI.en;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      if (dict[key] !== undefined) el.setAttribute("title", dict[key]);
    });
    // Button shows NEXT language (matching site convention)
    const flagEl = document.getElementById("language-flag");
    const labelEl = document.getElementById("language-label");
    if (flagEl && labelEl) {
      if (active === "km") {
        flagEl.textContent = "🇺🇸";
        labelEl.textContent = "English";
      } else {
        flagEl.textContent = "🇰🇭";
        labelEl.textContent = "ខ្មែរ";
      }
    }
    const themeIcon = document.getElementById("theme-icon");
    if (themeIcon) {
      themeIcon.className = getTheme() === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
    }
    return active;
  }

  global.CVI18n = {
    UI,
    DOC_LABELS,
    getLang,
    setLang,
    getTheme,
    setTheme,
    applyTheme,
    t,
    getDocLabels,
    applyUiText
  };
})(window);
