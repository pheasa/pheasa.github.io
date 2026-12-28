/**
 * 100 Distinct World-Inspired A4 CV Template Catalog
 * 10 global regions/traditions x 10 templates each = 100 templates.
 * Preserves the 5 original template IDs for seamless backward compatibility.
 */
(function (global) {
  "use strict";

  const REGIONS = [
    { id: "SEA", en: "Cambodia & Southeast Asia", km: "កម្ពុជា និងអាស៊ីអាគ្នេយ៍", icon: "fa-solid fa-earth-asia" },
    { id: "EastAsia", en: "East Asia (JP / KR / CN)", km: "អាស៊ីបូព៌ា (ជប៉ុន/កូរ៉េ/ចិន)", icon: "fa-solid fa-torii-gate" },
    { id: "Europe", en: "Western & Central Europe", km: "អឺរ៉ុបខាងលិច និងកណ្តាល", icon: "fa-solid fa-landmark" },
    { id: "NordicMed", en: "Nordic & Mediterranean", km: "ណ័រឌិក និងមេឌីទែរ៉ាណេ", icon: "fa-solid fa-compass" },
    { id: "NorthAmerica", en: "North America", km: "អាមេរិកខាងជើង", icon: "fa-solid fa-flag-usa" },
    { id: "MEASA", en: "Middle East, Africa & South Asia", km: "មជ្ឈិមបូព៌ា អាហ្វ្រិក និងអាស៊ីខាងត្បូង", icon: "fa-solid fa-sun" },
    { id: "OceaniaLatAm", en: "Oceania & Latin America", km: "អូសេអានី និងអាមេរិកឡាទីន", icon: "fa-solid fa-globe" },
    { id: "TechLaTeX", en: "Tech, Dev & LaTeX Classics", km: "បច្ចេកវិទ្យា និង LaTeX", icon: "fa-solid fa-code" },
    { id: "Creative", en: "Creative, Marketing & Hospitality", km: "ច្នៃប្រឌិត ទីផ្សារ និងបដិសណ្ឋារកិច្ច", icon: "fa-solid fa-palette" },
    { id: "ExecutiveCorp", en: "Executive, Legal & Academic", km: "ប្រតិបត្តិ ច្បាប់ និងសិក្សាធិការ", icon: "fa-solid fa-building-columns" }
  ];

  const ENGINE_LABELS = [
    { id: "sidebar-left-dark", en: "Dark Left Sidebar", km: "របារឆ្វេងពណ៌ងងឹត" },
    { id: "sidebar-left-light", en: "Light Left Sidebar", km: "របារឆ្វេងពណ៌ស្រាល" },
    { id: "sidebar-right", en: "Right Sidebar", km: "របារចំហៀងស្តាំ" },
    { id: "banner-two-col", en: "Hero Banner 2-Col", km: "បដា + ២ជួរឈរ" },
    { id: "banner-single-col", en: "Hero Banner 1-Col", km: "បដា + ១ជួរឈរ" },
    { id: "single-classic", en: "Classic Single Column", km: "១ជួរឈរស្តង់ដារ ATS" },
    { id: "swiss-split-dates", en: "Chronological Date Rail", km: "កាលបរិច្ឆេទចំហៀង" },
    { id: "bento-cards", en: "Modern Bento Cards", km: "កាតទំនើប Bento" },
    { id: "structured-tables", en: "Structured Formal Grid", km: "តារាងផ្លូវការ" },
    { id: "editorial-magazine", en: "Editorial Magazine", km: "ទស្សនាវដ្តីវិចារណកថា" },
    { id: "tech-terminal", en: "Tech & Developer Grid", km: "បច្ចេកវិទ្យា / Dev" },
    { id: "framed-border", en: "Framed Diplomatic Border", km: "ស៊ុមប្រណីតផ្លូវការ" }
  ];

  function t(num, id, nameEn, nameKm, region, country, category, descEn, descKm, badges, defaultAccent, spec) {
    return {
      num,
      id,
      name: { en: nameEn, km: nameKm },
      region,
      country,
      category,
      description: { en: descEn, km: descKm },
      badges,
      defaultAccent,
      spec
    };
  }

  const CATALOG = [
    /* ============================================================
       1. Cambodia & Southeast Asia (SEA) — #01..#10
       ============================================================ */
    t(1, "phnom-penh-modern", "Phnom Penh Modern", "ភ្នំពេញទំនើប", "SEA", "Cambodia", "Modern",
      "Clean bilingual-ready Cambodian corporate layout with bold royal-blue left rail and clear language matrix.",
      "ទម្រង់ CV ភ្នំពេញទំនើប មានរបារឆ្វេងពណ៌ខៀវ និងតារាងភាសាច្បាស់លាស់។",
      ["Cambodia", "2-Column", "A4"], "#1d4ed8",
      { engine: "sidebar-left-dark", fontPair: "inter-jakarta", headerStyle: "left", sectionStyle: "icon-badge", expStyle: "timeline", skillStyle: "bars", langStyle: "matrix-pills", avatarShape: "rounded", surface: "pure-white", sidebarTheme: "navy", signatureFooter: false }),

    t(2, "angkor-heritage-gold", "Angkor Heritage Gold", "មរតកអង្គរមាស", "SEA", "Cambodia", "Executive",
      "Warm ivory A4 sheet framed by a refined double gold border and monogram crest inspired by Cambodian hospitality.",
      "ក្រដាសពណ៌ Ivory មានស៊ុមមាសទ្វេ និងនិមិត្តសញ្ញាបែបប្រណីត។",
      ["Cambodia", "Framed", "A4"], "#b45309",
      { engine: "framed-border", fontPair: "playfair-inter", headerStyle: "monogram-crest", sectionStyle: "double-rule", expStyle: "accent-border", skillStyle: "dots", langStyle: "matrix-shaded", avatarShape: "portrait-id", surface: "warm-ivory", sidebarTheme: "white-ruled", signatureFooter: true }),

    t(3, "mekong-commerce", "Mekong Commerce Grid", "ពាណិជ្ជកម្មមេគង្គ", "SEA", "Cambodia", "Corporate",
      "Formal ASEAN-friendly tabular CV highlighting personal details, work history table, and multilingual skills.",
      "ទម្រង់តារាងផ្លូវការសមស្របសម្រាប់ក្រុមហ៊ុនពាណិជ្ជកម្មក្នុងតំបន់។",
      ["ASEAN", "Tables", "A4"], "#0f766e",
      { engine: "structured-tables", fontPair: "ibmplex", headerStyle: "split", sectionStyle: "shaded-band", expStyle: "table", skillStyle: "pills", langStyle: "matrix-bordered", avatarShape: "portrait-id", surface: "pure-white", sidebarTheme: "soft-tint", signatureFooter: false }),

    t(4, "singapore-fintech", "Singapore Fintech", "សិង្ហបុរី Fintech", "SEA", "Singapore", "Executive",
      "Sharp financial-hub single-column banner design balancing executive summary with clean quantified highlights.",
      "ប្លង់ហិរញ្ញវត្ថុសិង្ហបុរី ស្អាតម៉ត់ចត់ សមស្របសម្រាប់តួនាទីធំៗ។",
      ["Singapore", "Fintech", "A4"], "#0e7490",
      { engine: "banner-single-col", fontPair: "space-inter", headerStyle: "split", sectionStyle: "left-bar", expStyle: "clean-list", skillStyle: "grid-cards", langStyle: "matrix-clean", avatarShape: "circle", surface: "pure-white", sidebarTheme: "accent-deep", signatureFooter: false }),

    t(5, "bangkok-hospitality", "Bangkok Hospitality", "បដិសណ្ឋារកិច្ចបាងកក", "SEA", "Thailand", "Creative",
      "Welcoming Bangkok hotel & resort layout featuring soft tinted left rail, dot meters, and guest-service polish.",
      "ទម្រង់សណ្ឋាគារ និងទេសចរណ៍ មានរបារស្រាល និងចំណុចកម្រិតជំនាញ។",
      ["Thailand", "Hotel", "A4"], "#be185d",
      { engine: "sidebar-left-light", fontPair: "lora-nunito", headerStyle: "centered", sectionStyle: "dot-accent", expStyle: "timeline", skillStyle: "dots", langStyle: "matrix-pills", avatarShape: "circle", surface: "warm-ivory", sidebarTheme: "soft-tint", signatureFooter: false }),

    t(6, "saigon-digital-spark", "Saigon Digital Spark", "ឌីជីថលសៃហ្គន", "SEA", "Vietnam", "Modern",
      "Energetic Vietnamese startup Bento-card CV ideal for marketing, e-commerce, and digital product roles.",
      "រចនាជាកាតទំនើប សមស្របសម្រាប់ការងារទីផ្សារឌីជីថល និង Startup។",
      ["Vietnam", "Startup", "A4"], "#ea580c",
      { engine: "bento-cards", fontPair: "montserrat-opensans", headerStyle: "accent-bar", sectionStyle: "pill-tag", expStyle: "cards", skillStyle: "progress-thin", langStyle: "compact-cards", avatarShape: "rounded", surface: "cool-tint", sidebarTheme: "accent-solid", signatureFooter: false }),

    t(7, "kuala-lumpur-tower", "Kuala Lumpur Tower", "គូឡាឡាំពួទំនើប", "SEA", "Malaysia", "Corporate",
      "Refined Malaysian enterprise banner with right-side credentials rail and clean emerald accent system.",
      "បដាប្រតិបត្តិម៉ាឡេស៊ី មានរបារព័ត៌មានខាងស្តាំ និងពណ៌បៃតងត្បូង។",
      ["Malaysia", "Corporate", "A4"], "#047857",
      { engine: "sidebar-right", fontPair: "dmserif-dmsans", headerStyle: "left", sectionStyle: "underline", expStyle: "accent-border", skillStyle: "bars", langStyle: "matrix-clean", avatarShape: "square", surface: "pure-white", sidebarTheme: "forest", signatureFooter: false }),

    t(8, "jakarta-startup", "Jakarta Startup Wave", "ហ្សាការតា Startup", "SEA", "Indonesia", "Modern",
      "Diagonal gradient hero header paired with modern two-column layout suited for fast-growing tech teams.",
      "ក្បាល CV បែបជម្រាលអង្កត់ទ្រូង ទាន់សម័យសម្រាប់ក្រុមហ៊ុនបច្ចេកវិទ្យា។",
      ["Indonesia", "Modern", "A4"], "#4f46e5",
      { engine: "banner-two-col", fontPair: "inter-jakarta", headerStyle: "diagonal", sectionStyle: "numbered", expStyle: "cards", skillStyle: "pills", langStyle: "matrix-pills", avatarShape: "circle", surface: "pure-white", sidebarTheme: "accent-deep", signatureFooter: false }),

    t(9, "manila-global-bpo", "Manila Global BPO", "ម៉ានីលសេវាកម្មសកល", "SEA", "Philippines", "Modern",
      "High-clarity communication-focused CV highlighting languages, shift supervision, and customer care metrics.",
      "ផ្តោតលើសមត្ថភាពភាសា និងសេវាកម្មអតិថិជនយ៉ាងច្បាស់។",
      ["Philippines", "BPO", "A4"], "#0284c7",
      { engine: "sidebar-left-dark", fontPair: "montserrat-opensans", headerStyle: "accent-bar", sectionStyle: "left-bar", expStyle: "clean-list", skillStyle: "progress-thin", langStyle: "matrix-shaded", avatarShape: "circle", surface: "cool-tint", sidebarTheme: "accent-deep", signatureFooter: false }),

    t(10, "asean-diplomatic", "ASEAN Diplomatic", "ការទូតអាស៊ាន", "SEA", "Regional", "Executive",
      "Distinguished regional embassy and NGO format with formal borders, date rail, and clean endorsement footer.",
      "ទម្រង់ផ្លូវការសម្រាប់ស្ថានទូត អង្គការអន្តរជាតិ និងស្ថាប័នតំបន់។",
      ["Diplomatic", "Formal", "A4"], "#1e3a8a",
      { engine: "swiss-split-dates", fontPair: "cormorant-lato", headerStyle: "centered", sectionStyle: "double-rule", expStyle: "date-rail", skillStyle: "compact-inline", langStyle: "matrix-bordered", avatarShape: "portrait-id", surface: "paper-cream", sidebarTheme: "navy", signatureFooter: true }),

    /* ============================================================
       2. East Asia — Japan, Korea & China (EastAsia) — #11..#20
       ============================================================ */
    t(11, "tokyo-rirekisho-modern", "Tokyo Rirekisho Modern", "តូក្យូ រីរ៉េគីសូ", "EastAsia", "Japan", "Corporate",
      "Modernized Japanese Rirekisho form with ID photo slot, clean personal ledger, and chronological history table.",
      "ទម្រង់ Rirekisho ជប៉ុនទំនើប មានប្រអប់រូបថត និងតារាងប្រវត្តិរូបច្បាស់។",
      ["Japan", "Rirekisho", "A4"], "#334155",
      { engine: "structured-tables", fontPair: "ibmplex", headerStyle: "boxed", sectionStyle: "shaded-band", expStyle: "table", skillStyle: "compact-inline", langStyle: "matrix-bordered", avatarShape: "portrait-id", surface: "pure-white", sidebarTheme: "white-ruled", signatureFooter: true }),

    t(12, "shibuya-shokumu", "Shibuya Shokumu Pro", "ស៊ីប៊ូយ៉ា សូគូមុ", "EastAsia", "Japan", "Modern",
      "Career-history Shokumu Keirekisho layout balancing crisp left date rail with detailed project achievements.",
      "ទម្រង់ប្រវត្តិការងារជប៉ុន ផ្តោតលើសមិទ្ធផល និងរយៈពេល។",
      ["Japan", "Shokumu", "A4"], "#dc2626",
      { engine: "swiss-split-dates", fontPair: "inter-jakarta", headerStyle: "minimal-line", sectionStyle: "left-bar", expStyle: "date-rail", skillStyle: "bars", langStyle: "matrix-clean", avatarShape: "square", surface: "pure-white", sidebarTheme: "charcoal", signatureFooter: false }),

    t(13, "kyoto-zen-minimal", "Kyoto Zen Minimal", "ក្យូតូ ហ្សេន សាមញ្ញ", "EastAsia", "Japan", "Minimal",
      "Serene Kyoto-inspired editorial typography with generous paper-cream whitespace and understated sage accent.",
      "រចនាស្រាលស្រទន់បែបជប៉ុន ផ្តោតលើលំហទំនេរ និងអក្សរស្អាត។",
      ["Japan", "Minimal", "A4"], "#4d7c0f",
      { engine: "editorial-magazine", fontPair: "cormorant-lato", headerStyle: "editorial-rule", sectionStyle: "small-caps-rule", expStyle: "clean-list", skillStyle: "dots", langStyle: "matrix-clean", avatarShape: "square", surface: "paper-cream", sidebarTheme: "white-ruled", signatureFooter: false }),

    t(14, "osaka-commerce-grid", "Osaka Commerce Grid", "អូសាកា ពាណិជ្ជកម្ម", "EastAsia", "Japan", "Corporate",
      "Structured Osaka trading-firm single-column banner with crisp bordered tables and high readability.",
      "ទម្រង់ក្រុមហ៊ុនជប៉ុនអូសាកា មានតារាង និងប្លង់ច្បាស់លាស់។",
      ["Japan", "Trading", "A4"], "#1e40af",
      { engine: "banner-single-col", fontPair: "merriweather-source", headerStyle: "boxed", sectionStyle: "underline", expStyle: "table", skillStyle: "pills", langStyle: "matrix-bordered", avatarShape: "portrait-id", surface: "pure-white", sidebarTheme: "navy", signatureFooter: false }),

    t(15, "seoul-iryeokseo-pro", "Seoul Iryeokseo Pro", "សេអ៊ូល អ៊ីរ៉កសូ", "EastAsia", "South Korea", "Corporate",
      "Modern Korean Iryeokseo layout with formal ID portrait, neat biographical table, and structured credentials.",
      "ទម្រង់ Iryeokseo កូរ៉េទំនើប មានប្រអប់ព័ត៌មានផ្ទាល់ខ្លួន និងតារាង។",
      ["Korea", "Iryeokseo", "A4"], "#2563eb",
      { engine: "structured-tables", fontPair: "inter-jakarta", headerStyle: "left", sectionStyle: "left-bar", expStyle: "table", skillStyle: "bars", langStyle: "matrix-shaded", avatarShape: "portrait-id", surface: "soft-gray", sidebarTheme: "soft-tint", signatureFooter: true }),

    t(16, "gangnam-tech-sleek", "Gangnam Tech Sleek", "ហ្គាំងណាម បច្ចេកវិទ្យា", "EastAsia", "South Korea", "Modern",
      "Sleek Seoul innovation CV with crisp right sidebar, cool-tinted surface, and minimalist thin progress bars.",
      "ទម្រង់ទាន់សម័យកូរ៉េ មានរបារស្តាំ និងក្រាហ្វជំនាញស្តើងស្អាត។",
      ["Korea", "Tech", "A4"], "#6d28d9",
      { engine: "sidebar-right", fontPair: "space-inter", headerStyle: "accent-bar", sectionStyle: "numbered", expStyle: "cards", skillStyle: "progress-thin", langStyle: "compact-cards", avatarShape: "rounded", surface: "cool-tint", sidebarTheme: "obsidian", signatureFooter: false }),

    t(17, "shanghai-jianli-exec", "Shanghai Jianli Exec", "សៀងហៃ ចៀនលី", "EastAsia", "China", "Executive",
      "Crisp Chinese Jianli executive single-page layout placing credentials, ID photo, and bilingual languages front.",
      "ទម្រង់ Jianli ចិនប្រតិបត្តិ សង្ខេបខ្លឹម និងមានរូបថតផ្លូវការ។",
      ["China", "Jianli", "A4"], "#991b1b",
      { engine: "banner-two-col", fontPair: "playfair-inter", headerStyle: "split", sectionStyle: "left-bar", expStyle: "accent-border", skillStyle: "grid-cards", langStyle: "matrix-pills", avatarShape: "portrait-id", surface: "pure-white", sidebarTheme: "burgundy", signatureFooter: false }),

    t(18, "beijing-academic-elite", "Beijing Academic Elite", "ប៉េកាំង សិក្សាធិការ", "EastAsia", "China", "Corporate",
      "Authoritative academic and research-oriented Jianli design with crisp rules and formal typography.",
      "ទម្រង់សិក្សាធិការ និងស្រាវជ្រាវបែបប៉េកាំង ស្អាត និងច្បាស់លាស់។",
      ["China", "Academic", "A4"], "#1e293b",
      { engine: "single-classic", fontPair: "merriweather-source", headerStyle: "centered", sectionStyle: "double-rule", expStyle: "clean-list", skillStyle: "compact-inline", langStyle: "matrix-bordered", avatarShape: "portrait-id", surface: "pure-white", sidebarTheme: "white-ruled", signatureFooter: false }),

    t(19, "taipei-hardware-eng", "Taipei Hardware Eng", "តៃប៉ិ វិស្វកម្ម", "EastAsia", "Taiwan", "Tech",
      "High-precision semiconductor & hardware engineering layout with bracketed headers and structured matrix.",
      "ទម្រង់វិស្វកម្មតៃវ៉ាន់ មានរបារបច្ចេកទេស និងព័ត៌មានលម្អិត។",
      ["Taiwan", "Engineering", "A4"], "#0f766e",
      { engine: "tech-terminal", fontPair: "jetbrains-inter", headerStyle: "split", sectionStyle: "bracket", expStyle: "accent-border", skillStyle: "pills", langStyle: "matrix-clean", avatarShape: "square", surface: "cool-tint", sidebarTheme: "charcoal", signatureFooter: false }),

    t(20, "hong-kong-banking", "Hong Kong Banking", "ហុងកុង ធនាគារ", "EastAsia", "Hong Kong", "Executive",
      "Polished international finance CV modeled on Hong Kong banking standards with restrained monochrome navy.",
      "ទម្រង់ធនាគារអន្តរជាតិហុងកុង ស្អាតថ្លៃថ្នូរ និងATS-friendly។",
      ["Hong Kong", "Finance", "A4"], "#0f172a",
      { engine: "banner-single-col", fontPair: "dmserif-dmsans", headerStyle: "minimal-line", sectionStyle: "small-caps-rule", expStyle: "clean-list", skillStyle: "compact-inline", langStyle: "matrix-shaded", avatarShape: "portrait-id", surface: "pure-white", sidebarTheme: "charcoal", signatureFooter: false }),

    /* ============================================================
       3. Western & Central Europe (Europe) — #21..#30
       ============================================================ */
    t(21, "minimal-editorial", "Swiss Editorial Minimal", "សាមញ្ញបែបវិចារណកថា", "Europe", "Switzerland", "Minimal",
      "High-whitespace single-column typography with serif masthead and crisp horizontal section rules.",
      "រចនាសាមញ្ញថ្លៃថ្នូរ ផ្តោតលើអក្សរ និងភាពងាយអានបំផុត។",
      ["Switzerland", "Editorial", "A4"], "#4f46e5",
      { engine: "editorial-magazine", fontPair: "playfair-inter", headerStyle: "editorial-rule", sectionStyle: "underline", expStyle: "date-rail", skillStyle: "compact-inline", langStyle: "matrix-clean", avatarShape: "rounded", surface: "pure-white", sidebarTheme: "white-ruled", signatureFooter: false }),

    t(22, "zurich-precision-grid", "Zurich Precision Grid", "ហ្សូរិច ក្រឡាច្បាស់", "Europe", "Switzerland", "Executive",
      "Ultra-clean Swiss international typographic style with exact date rail, white-ruled balance, and permit-ready details.",
      "រចនាតាមស្តង់ដារស្វ៊ីស ស្អាតម៉ត់ចត់ និងមានកាលបរិច្ឆេទចំហៀង។",
      ["Switzerland", "Swiss Grid", "A4"], "#0f172a",
      { engine: "swiss-split-dates", fontPair: "ibmplex", headerStyle: "split", sectionStyle: "small-caps-rule", expStyle: "date-rail", skillStyle: "dots", langStyle: "matrix-clean", avatarShape: "square", surface: "pure-white", sidebarTheme: "white-ruled", signatureFooter: true }),

    t(23, "berlin-lebenslauf", "Berlin Lebenslauf", "ប៊ែរឡាំង ឡេបិនឡៅ", "Europe", "Germany", "Modern",
      "Contemporary German Lebenslauf featuring right-hand credentials rail, crisp photo, and formal signature footer.",
      "ទម្រង់ Lebenslauf អាល្លឺម៉ង់ មានរបារស្តាំ និងកន្លែងចុះហត្ថលេខា។",
      ["Germany", "Lebenslauf", "A4"], "#1d4ed8",
      { engine: "sidebar-right", fontPair: "inter-jakarta", headerStyle: "left", sectionStyle: "left-bar", expStyle: "timeline", skillStyle: "bars", langStyle: "matrix-bordered", avatarShape: "portrait-id", surface: "pure-white", sidebarTheme: "soft-tint", signatureFooter: true }),

    t(24, "munich-engineering-cv", "Munich Engineering CV", "មុយនិច វិស្វកម្ម", "Europe", "Germany", "Corporate",
      "Precision Bavarian automotive & manufacturing CV with structured tables, clean metrics, and signature line.",
      "ទម្រង់វិស្វកម្មអាល្លឺម៉ង់ ម៉ត់ចត់ និងមានតារាងច្បាស់។",
      ["Germany", "Engineering", "A4"], "#0369a1",
      { engine: "structured-tables", fontPair: "space-inter", headerStyle: "accent-bar", sectionStyle: "numbered", expStyle: "date-rail", skillStyle: "progress-thin", langStyle: "matrix-shaded", avatarShape: "portrait-id", surface: "soft-gray", sidebarTheme: "navy", signatureFooter: true }),

    t(25, "vienna-formal-exec", "Vienna Formal Executive", "វីយែន ប្រតិបត្តិ", "Europe", "Austria", "Executive",
      "Distinguished Austrian executive CV with subtle ivory paper, framed border, and handwritten-style signature block.",
      "ទម្រង់ផ្លូវការអូទ្រីស មានស៊ុមប្រណីត និងហត្ថលេខា។",
      ["Austria", "Formal", "A4"], "#7c2d12",
      { engine: "framed-border", fontPair: "cormorant-lato", headerStyle: "split", sectionStyle: "small-caps-rule", expStyle: "clean-list", skillStyle: "dots", langStyle: "matrix-clean", avatarShape: "portrait-id", surface: "warm-ivory", sidebarTheme: "burgundy", signatureFooter: true }),

    t(26, "paris-atelier-chic", "Paris Atelier Chic", "ប៉ារីស អាតេលីយេ", "Europe", "France", "Creative",
      "Refined Parisian 1-page aesthetic pairing soft cream sidebar with delicate serif display typography.",
      "រចនាប៉ារីសស្រទន់ឆើតឆាយ ជាមួយអក្សរ Serif ប្រណីត។",
      ["France", "Chic", "A4"], "#9d174d",
      { engine: "sidebar-left-light", fontPair: "dmserif-dmsans", headerStyle: "centered", sectionStyle: "dot-accent", expStyle: "clean-list", skillStyle: "dots", langStyle: "matrix-clean", avatarShape: "circle", surface: "paper-cream", sidebarTheme: "white-ruled", signatureFooter: false }),

    t(27, "lyon-grande-ecole", "Lyon Grande École", "លីយ៉ុង ហ្គ្រង់អេកូល", "Europe", "France", "Corporate",
      "Classic French business-school CV balancing structured credentials, language grid, and clean hobby tags.",
      "ទម្រង់បារាំងបុរាណទំនើប សមស្របសម្រាប់និស្សិត និងបុគ្គលិក។",
      ["France", "Classic", "A4"], "#1e3a8a",
      { engine: "banner-two-col", fontPair: "lora-nunito", headerStyle: "left", sectionStyle: "underline", expStyle: "timeline", skillStyle: "pills", langStyle: "matrix-shaded", avatarShape: "circle", surface: "pure-white", sidebarTheme: "navy", signatureFooter: false }),

    t(28, "london-city-finance", "London City Finance", "ឡុងដ៍ ហិរញ្ញវត្ថុ", "Europe", "UK", "Executive",
      "UK-standard ATS-friendly single-column CV designed for London finance, consulting, and corporate roles.",
      "ស្តង់ដារ CV អង់គ្លេស សាមញ្ញ ច្បាស់លាស់ និងងាយស្រួល ATS។",
      ["UK", "ATS-Ready", "A4"], "#1e293b",
      { engine: "single-classic", fontPair: "playfair-inter", headerStyle: "centered", sectionStyle: "small-caps-rule", expStyle: "clean-list", skillStyle: "compact-inline", langStyle: "matrix-clean", avatarShape: "rounded", surface: "pure-white", sidebarTheme: "white-ruled", signatureFooter: false }),

    t(29, "europass-nextgen", "Europass NextGen", "អឺរ៉ូផាស ទំនើប", "Europe", "EU Standard", "Corporate",
      "A sleek modern reinterpretation of the EU Europass format with clear language matrix and soft blue rail.",
      "ការកែច្នៃទម្រង់ Europass អឺរ៉ុបឱ្យកាន់តែទំនើប និងស្អាតភ្នែក។",
      ["EU", "Europass", "A4"], "#0e4d92",
      { engine: "sidebar-left-light", fontPair: "inter-jakarta", headerStyle: "left", sectionStyle: "icon-badge", expStyle: "accent-border", skillStyle: "bars", langStyle: "matrix-bordered", avatarShape: "rounded", surface: "pure-white", sidebarTheme: "soft-tint", signatureFooter: false }),

    t(30, "amsterdam-dutch-clean", "Amsterdam Dutch Clean", "អាំស្ទែដាម ទំនើប", "Europe", "Netherlands", "Modern",
      "Minimalist Dutch Bento-card design with crisp teal highlights, open breathing room, and clear hierarchy.",
      "ទម្រង់កាត Bento ហូឡង់ ស្អាតស្រាល និងងាយមើល។",
      ["Netherlands", "Clean", "A4"], "#0d9488",
      { engine: "bento-cards", fontPair: "space-inter", headerStyle: "split", sectionStyle: "dot-accent", expStyle: "cards", skillStyle: "pills", langStyle: "matrix-pills", avatarShape: "circle", surface: "cool-tint", sidebarTheme: "soft-tint", signatureFooter: false }),

    /* ============================================================
       4. Nordic & Mediterranean (NordicMed) — #31..#40
       ============================================================ */
    t(31, "modern-sidebar", "Nordic Executive Sidebar", "ទំនើបមានរបារចំហៀង", "NordicMed", "Scandinavia", "Modern",
      "Dark slate sidebar with bold accent line, contact badges, skill bars, and a clean timeline layout.",
      "របារចំហៀងពណ៌ងងឹតបែបទំនើប មានក្រាហ្វជំនាញ និងបទពិសោធន៍ជា Timeline។",
      ["Nordic", "2-Column", "A4"], "#2563eb",
      { engine: "sidebar-left-dark", fontPair: "inter-jakarta", headerStyle: "left", sectionStyle: "icon-badge", expStyle: "timeline", skillStyle: "bars", langStyle: "matrix-pills", avatarShape: "rounded", surface: "pure-white", sidebarTheme: "dark-slate", signatureFooter: false }),

    t(32, "stockholm-fjord", "Stockholm Fjord", "ស្តុកខុល ហ្វីយ៉ត", "NordicMed", "Sweden", "Minimal",
      "Scandinavian calm combining cool-gray tint, ultra-clean white left rail, and refined sans-serif balance.",
      "ស្ទីលស៊ុយអែតស្អាតសាមញ្ញ មានពណ៌ត្រជាក់ស្រាលភ្នែក។",
      ["Sweden", "Nordic", "A4"], "#3b82f6",
      { engine: "sidebar-left-light", fontPair: "ibmplex", headerStyle: "minimal-line", sectionStyle: "numbered", expStyle: "clean-list", skillStyle: "progress-thin", langStyle: "matrix-clean", avatarShape: "circle", surface: "soft-gray", sidebarTheme: "white-ruled", signatureFooter: false }),

    t(33, "copenhagen-hygge", "Copenhagen Hygge", "កូប៉ិនហាក ហ៊ីហ្គី", "NordicMed", "Denmark", "Modern",
      "Warm Scandinavian editorial style with soft ivory paper, rounded typography, and organic amber highlights.",
      "រចនាដាណឺម៉ាកកក់ក្តៅ ស្រាលស្រទន់លើផ្ទៃ Ivory។",
      ["Denmark", "Warm", "A4"], "#d97706",
      { engine: "editorial-magazine", fontPair: "lora-nunito", headerStyle: "centered", sectionStyle: "dot-accent", expStyle: "cards", skillStyle: "dots", langStyle: "compact-cards", avatarShape: "circle", surface: "warm-ivory", sidebarTheme: "soft-tint", signatureFooter: false }),

    t(34, "oslo-maritime-exec", "Oslo Maritime Exec", "អូស្លូ ប្រតិបត្តិ", "NordicMed", "Norway", "Executive",
      "Strong Norwegian corporate sidebar in deep forest-teal with crisp typography for operations & leadership.",
      "របារឆ្វេងពណ៌បៃតងចាស់បែបន័រវេស រឹងមាំសម្រាប់អ្នកគ្រប់គ្រង។",
      ["Norway", "Executive", "A4"], "#115e59",
      { engine: "sidebar-left-dark", fontPair: "dmserif-dmsans", headerStyle: "accent-bar", sectionStyle: "left-bar", expStyle: "accent-border", skillStyle: "dots", langStyle: "matrix-shaded", avatarShape: "square", surface: "pure-white", sidebarTheme: "forest", signatureFooter: false }),

    t(35, "helsinki-nordic-tech", "Helsinki Nordic Tech", "ហែលស៊ីនគី បច្ចេកវិទ្យា", "NordicMed", "Finland", "Tech",
      "Minimalist Finnish product & software layout with right-side skill matrix and crisp geometric structure.",
      "ប្លង់បច្ចេកវិទ្យាហ្វាំងឡង់ សាមញ្ញ និងមានរបារស្តាំ។",
      ["Finland", "Product", "A4"], "#0891b2",
      { engine: "sidebar-right", fontPair: "space-inter", headerStyle: "minimal-line", sectionStyle: "bracket", expStyle: "date-rail", skillStyle: "progress-thin", langStyle: "matrix-clean", avatarShape: "rounded", surface: "pure-white", sidebarTheme: "soft-tint", signatureFooter: false }),

    t(36, "milan-fashion-editorial", "Milan Fashion Editorial", "មីឡាន វិចារណកថា", "NordicMed", "Italy", "Creative",
      "High-fashion Italian editorial CV with dramatic serif name, wide tracking, and minimalist hairline rules.",
      "រចនាទស្សនាវដ្តីម៉ូតអ៊ីតាលី ប្រណីត និងទាន់សម័យ។",
      ["Italy", "Editorial", "A4"], "#7e22ce",
      { engine: "editorial-magazine", fontPair: "cormorant-lato", headerStyle: "awesome-split", sectionStyle: "small-caps-rule", expStyle: "clean-list", skillStyle: "pills", langStyle: "matrix-clean", avatarShape: "hexagon", surface: "paper-cream", sidebarTheme: "white-ruled", signatureFooter: false }),

    t(37, "rome-classic-column", "Rome Classic Column", "រ៉ូម បុរាណទំនើប", "NordicMed", "Italy", "Corporate",
      "Timeless Roman framed layout with burgundy accent bar, warm ivory canvas, and dignified serif headings.",
      "ទម្រង់រ៉ូមមានស៊ុមប្រណីត ពណ៌ក្រហមស្រាលទុំ និងក្បាលកណ្តាល។",
      ["Italy", "Classic", "A4"], "#881337",
      { engine: "framed-border", fontPair: "merriweather-source", headerStyle: "centered", sectionStyle: "underline", expStyle: "timeline", skillStyle: "bars", langStyle: "matrix-bordered", avatarShape: "portrait-id", surface: "warm-ivory", sidebarTheme: "burgundy", signatureFooter: false }),

    t(38, "madrid-iberia-modern", "Madrid Iberia Modern", "ម៉ាឌ្រីដ ទំនើប", "NordicMed", "Spain", "Modern",
      "Vibrant Spanish executive banner with rich terracotta accent, contact strip, and clean two-column cards.",
      "បដាទំនើបអេស្ប៉ាញ មានពណ៌កក់ក្តៅ និងប្លង់២ជួរឈរ។",
      ["Spain", "Modern", "A4"], "#c2410c",
      { engine: "banner-two-col", fontPair: "montserrat-opensans", headerStyle: "accent-bar", sectionStyle: "pill-tag", expStyle: "accent-border", skillStyle: "bars", langStyle: "matrix-pills", avatarShape: "circle", surface: "pure-white", sidebarTheme: "accent-solid", signatureFooter: false }),

    t(39, "barcelona-creative-studio", "Barcelona Creative Studio", "បាសេឡូណា ច្នៃប្រឌិត", "NordicMed", "Spain", "Creative",
      "Expressive Catalan design studio Bento layout with bright accent ribbon, rounded cards, and dot ratings.",
      "ប្លង់កាតច្នៃប្រឌិតបាសេឡូណា រស់រវើក និងទាក់ទាញ។",
      ["Spain", "Studio", "A4"], "#0f766e",
      { engine: "bento-cards", fontPair: "dmserif-dmsans", headerStyle: "diagonal", sectionStyle: "icon-badge", expStyle: "cards", skillStyle: "dots", langStyle: "compact-cards", avatarShape: "hexagon", surface: "warm-ivory", sidebarTheme: "accent-deep", signatureFooter: false }),

    t(40, "lisbon-atlantic-wave", "Lisbon Atlantic Wave", "លីសបោន អាត្លង់ទិក", "NordicMed", "Portugal", "Modern",
      "Coastal Portuguese split-date CV with crisp ocean-blue accent rail and airy modern readability.",
      "ទម្រង់ព័រទុយហ្គាល់ពណ៌សមុទ្រ មានកាលបរិច្ឆេទចំហៀងស្អាត។",
      ["Portugal", "Airy", "A4"], "#0284c7",
      { engine: "swiss-split-dates", fontPair: "lora-nunito", headerStyle: "left", sectionStyle: "dot-accent", expStyle: "date-rail", skillStyle: "pills", langStyle: "matrix-pills", avatarShape: "circle", surface: "cool-tint", sidebarTheme: "soft-tint", signatureFooter: false }),

    /* ============================================================
       5. North America (NorthAmerica) — #41..#50
       ============================================================ */
    t(41, "harvard-ivy-classic", "Harvard Ivy Classic", "ហាវ៉ាដ បុរាណ ATS", "NorthAmerica", "USA", "Corporate",
      "The gold-standard US Ivy League single-column resume: zero clutter, strong serif hierarchy, 100% ATS-friendly.",
      "ស្តង់ដារ CV សាកលវិទ្យាល័យ Harvard ងាយស្រួល ATS បំផុត។",
      ["USA", "Harvard", "ATS-Ready"], "#111827",
      { engine: "single-classic", fontPair: "merriweather-source", headerStyle: "centered", sectionStyle: "underline", expStyle: "clean-list", skillStyle: "compact-inline", langStyle: "matrix-clean", avatarShape: "rounded", surface: "pure-white", sidebarTheme: "white-ruled", signatureFooter: false }),

    t(42, "wall-street-ib", "Wall Street Investment", "វ៉លស្ទ្រីត ហិរញ្ញវត្ថុ", "NorthAmerica", "USA", "Executive",
      "Tight, high-density New York finance layout designed for banking, consulting, and executive deal tracks.",
      "ទម្រង់ហិរញ្ញវត្ថុញូវយ៉ក ខ្លឹម រឹងមាំ និងច្បាស់លាស់។",
      ["USA", "Finance", "A4"], "#0f172a",
      { engine: "single-classic", fontPair: "cormorant-lato", headerStyle: "minimal-line", sectionStyle: "double-rule", expStyle: "clean-list", skillStyle: "compact-inline", langStyle: "matrix-bordered", avatarShape: "square", surface: "pure-white", sidebarTheme: "white-ruled", signatureFooter: false }),

    t(43, "silicon-valley-pm", "Silicon Valley PM", "ស៊ីលីខនវ៉ាលី PM", "NorthAmerica", "USA", "Modern",
      "Clean California product-manager resume with right-side skills rail and crisp impact-focused cards.",
      "ទម្រង់ Product Manager អាមេរិក ស្អាត និងទំនើប។",
      ["USA", "Product", "A4"], "#4f46e5",
      { engine: "sidebar-right", fontPair: "inter-jakarta", headerStyle: "split", sectionStyle: "pill-tag", expStyle: "accent-border", skillStyle: "pills", langStyle: "compact-cards", avatarShape: "circle", surface: "pure-white", sidebarTheme: "soft-tint", signatureFooter: false }),

    t(44, "new-york-executive", "New York Executive", "ញូវយ៉ក ប្រតិបត្តិ", "NorthAmerica", "USA", "Executive",
      "Bold Manhattan hero banner in charcoal-obsidian framing leadership achievements in two balanced columns.",
      "បដាប្រតិបត្តិញូវយ៉ក រចនាមាំទាំ និងមានអំណាចវិជ្ជាជីវៈ។",
      ["USA", "C-Suite", "A4"], "#334155",
      { engine: "banner-two-col", fontPair: "playfair-inter", headerStyle: "boxed", sectionStyle: "left-bar", expStyle: "clean-list", skillStyle: "bars", langStyle: "matrix-shaded", avatarShape: "square", surface: "pure-white", sidebarTheme: "obsidian", signatureFooter: false }),

    t(45, "san-francisco-saas", "San Francisco SaaS", "សាន់ហ្វ្រាន់ស៊ីស្កូ SaaS", "NorthAmerica", "USA", "Tech",
      "Contemporary Bay Area SaaS layout with crisp indigo accents, geometric headers, and card metrics.",
      "ទម្រង់ក្រុមហ៊ុន SaaS អាមេរិក ស្អាត និងរចនាបែបឌីជីថល។",
      ["USA", "SaaS", "A4"], "#6366f1",
      { engine: "bento-cards", fontPair: "space-inter", headerStyle: "accent-bar", sectionStyle: "numbered", expStyle: "cards", skillStyle: "progress-thin", langStyle: "matrix-pills", avatarShape: "rounded", surface: "cool-tint", sidebarTheme: "accent-solid", signatureFooter: false }),

    t(46, "boston-biotech-cv", "Boston Biotech CV", "បូស្តុន ជីវបច្ចេកវិទ្យា", "NorthAmerica", "USA", "Corporate",
      "Scientific and healthcare single-column banner with structured credentials and clean readable tables.",
      "ទម្រង់វិទ្យាសាស្ត្រ និងសុខាភិបាល មានតារាងច្បាស់។",
      ["USA", "Science", "A4"], "#0f766e",
      { engine: "banner-single-col", fontPair: "ibmplex", headerStyle: "left", sectionStyle: "shaded-band", expStyle: "date-rail", skillStyle: "grid-cards", langStyle: "matrix-clean", avatarShape: "rounded", surface: "pure-white", sidebarTheme: "forest", signatureFooter: false }),

    t(47, "chicago-consulting", "Chicago Consulting", "ឈីកាហ្គោ ប្រឹក្សាយោបល់", "NorthAmerica", "USA", "Executive",
      "Management-consulting single-column style using bold numbered sections and ultra-scannable bullets.",
      "ទម្រង់ទីប្រឹក្សាគ្រប់គ្រង មានលេខរៀងផ្នែក និងអានលឿន។",
      ["USA", "Consulting", "A4"], "#1d4ed8",
      { engine: "banner-single-col", fontPair: "montserrat-opensans", headerStyle: "accent-bar", sectionStyle: "numbered", expStyle: "accent-border", skillStyle: "bars", langStyle: "matrix-shaded", avatarShape: "square", surface: "pure-white", sidebarTheme: "navy", signatureFooter: false }),

    t(48, "toronto-bilingual-pro", "Toronto Bilingual Pro", "តូរ៉ុនតូ ទ្វេភាសា", "NorthAmerica", "Canada", "Modern",
      "Canadian bilingual-friendly layout designed to showcase multi-language matrices prominently alongside experience.",
      "ទម្រង់កាណាដា សមស្របសម្រាប់អ្នកចេះច្រើនភាសា។",
      ["Canada", "Bilingual", "A4"], "#b91c1c",
      { engine: "sidebar-left-light", fontPair: "inter-jakarta", headerStyle: "split", sectionStyle: "left-bar", expStyle: "timeline", skillStyle: "progress-thin", langStyle: "matrix-pills", avatarShape: "circle", surface: "pure-white", sidebarTheme: "soft-tint", signatureFooter: false }),

    t(49, "vancouver-pacific-clean", "Vancouver Pacific Clean", "វ៉ាន់ឃូវើ ប៉ាស៊ីហ្វិក", "NorthAmerica", "Canada", "Minimal",
      "Fresh Pacific Northwest layout with soft cool tint, generous whitespace, and subtle teal typography.",
      "ទម្រង់ស្អាតស្រាលបែបកាណាដា ជាមួយពណ៌ខៀវបៃតង។",
      ["Canada", "Minimal", "A4"], "#0e7490",
      { engine: "swiss-split-dates", fontPair: "dmserif-dmsans", headerStyle: "editorial-rule", sectionStyle: "underline", expStyle: "date-rail", skillStyle: "dots", langStyle: "matrix-clean", avatarShape: "rounded", surface: "cool-tint", sidebarTheme: "white-ruled", signatureFooter: false }),

    t(50, "austin-founder-bold", "Austin Founder Bold", "អូស្ទីន ស្ថាបនិក", "NorthAmerica", "USA", "Creative",
      "High-contrast startup founder sidebar in solid accent tone with crisp timeline and punchy skill tags.",
      "របារឆ្វេងពណ៌លេចធ្លោសម្រាប់ស្ថាបនិក និងអ្នកច្នៃប្រឌិត។",
      ["USA", "Bold", "A4"], "#ea580c",
      { engine: "sidebar-left-dark", fontPair: "space-inter", headerStyle: "left", sectionStyle: "pill-tag", expStyle: "cards", skillStyle: "pills", langStyle: "compact-cards", avatarShape: "hexagon", surface: "pure-white", sidebarTheme: "accent-solid", signatureFooter: false }),

    /* ============================================================
       6. Middle East (GCC), Africa & South Asia (MEASA) — #51..#60
       ============================================================ */
    t(51, "dubai-luxury-gold", "Dubai Luxury Gold", "ឌូបៃ ប្រណីតមាស", "MEASA", "UAE", "Executive",
      "Opulent Gulf-region executive CV on warm ivory with obsidian header, gold accent border, and visa-ready personal grid.",
      "ទម្រង់ប្រណីតឌូបៃ មានពណ៌មាសខ្មៅ និងព័ត៌មានផ្ទាល់ខ្លួនពេញលេញ។",
      ["UAE", "Luxury", "A4"], "#b45309",
      { engine: "banner-two-col", fontPair: "playfair-inter", headerStyle: "monogram-crest", sectionStyle: "double-rule", expStyle: "accent-border", skillStyle: "dots", langStyle: "matrix-shaded", avatarShape: "circle", surface: "warm-ivory", sidebarTheme: "obsidian", signatureFooter: false }),

    t(52, "abu-dhabi-royal", "Abu Dhabi Royal Crest", "អាប៊ូដាប៊ី រាជវង្ស", "MEASA", "UAE", "Executive",
      "Formal diplomatic-grade UAE CV framed by crisp borders, portrait ID, and comprehensive personal data.",
      "ទម្រង់ផ្លូវការអារ៉ាប់រួម មានស៊ុម និងនិមិត្តសញ្ញា Monogram។",
      ["UAE", "Executive", "A4"], "#1e3a8a",
      { engine: "framed-border", fontPair: "dmserif-dmsans", headerStyle: "monogram-crest", sectionStyle: "left-bar", expStyle: "table", skillStyle: "bars", langStyle: "matrix-bordered", avatarShape: "portrait-id", surface: "pure-white", sidebarTheme: "navy", signatureFooter: false }),

    t(53, "riyadh-vision-exec", "Riyadh Vision Exec", "រីយ៉ាដ ទស្សនវិស័យ", "MEASA", "Saudi Arabia", "Executive",
      "Modern Gulf megaproject leadership layout featuring emerald sidebar, structured career milestones, and languages.",
      "របារឆ្វេងពណ៌បៃតងចាស់ សមស្របសម្រាប់អ្នកគ្រប់គ្រងនៅអារ៉ាប៊ីសាអូឌីត។",
      ["KSA", "Leadership", "A4"], "#047857",
      { engine: "sidebar-left-dark", fontPair: "montserrat-opensans", headerStyle: "split", sectionStyle: "numbered", expStyle: "timeline", skillStyle: "progress-thin", langStyle: "matrix-pills", avatarShape: "square", surface: "pure-white", sidebarTheme: "forest", signatureFooter: false }),

    t(54, "doha-global-hospitality", "Doha Global Hospitality", "ដូហា បដិសណ្ឋារកិច្ច", "MEASA", "Qatar", "Creative",
      "Five-star Qatar hospitality & aviation CV featuring burgundy hero banner and clean multilingual proficiency table.",
      "ទម្រង់សណ្ឋាគារផ្កាយ៥ ដូហា ពណ៌ឈាមជ្រូកប្រណីត។",
      ["Qatar", "5-Star", "A4"], "#881337",
      { engine: "banner-two-col", fontPair: "cormorant-lato", headerStyle: "centered", sectionStyle: "underline", expStyle: "timeline", skillStyle: "dots", langStyle: "matrix-pills", avatarShape: "circle", surface: "warm-ivory", sidebarTheme: "burgundy", signatureFooter: false }),

    t(55, "istanbul-bosphorus", "Istanbul Bosphorus", "អ៊ីស្តង់ប៊ុល បូស្ព័ររ៉ុស", "MEASA", "Turkey", "Modern",
      "Bridge-of-continents layout combining warm cream editorial surface with bold diagonal teal header.",
      "រចនាទំនើបតួកគី រួមបញ្ចូលរចនាបថអឺរ៉ុប និងអាស៊ី។",
      ["Turkey", "Modern", "A4"], "#0f766e",
      { engine: "bento-cards", fontPair: "lora-nunito", headerStyle: "diagonal", sectionStyle: "left-bar", expStyle: "cards", skillStyle: "pills", langStyle: "matrix-clean", avatarShape: "circle", surface: "paper-cream", sidebarTheme: "accent-deep", signatureFooter: false }),

    t(56, "mumbai-iim-compact", "Mumbai IIM Compact", "ម៉ុមបៃ IIM សង្ខេប", "MEASA", "India", "Corporate",
      "High-density single-page Indian business-school style packing academics, experience table, and skills tightly.",
      "ទម្រង់ IIM ឥណ្ឌា ដាក់ព័ត៌មានពេញលេញលើទំព័រតែមួយ។",
      ["India", "Compact", "A4"], "#1d4ed8",
      { engine: "structured-tables", fontPair: "ibmplex", headerStyle: "minimal-line", sectionStyle: "shaded-band", expStyle: "table", skillStyle: "compact-inline", langStyle: "matrix-bordered", avatarShape: "square", surface: "pure-white", sidebarTheme: "soft-tint", signatureFooter: false }),

    t(57, "bengaluru-tech-pro", "Bengaluru Tech Pro", "បេងហ្គាលូរូ បច្ចេកវិទ្យា", "MEASA", "India", "Tech",
      "Developer-friendly Indian tech hub template with crisp terminal headers, compact cards, and skill tags.",
      "ទម្រង់វិស្វករសូហ្វវែរឥណ្ឌា ស្អាត និងបង្ហាញជំនាញច្បាស់។",
      ["India", "Software", "A4"], "#7c3aed",
      { engine: "tech-terminal", fontPair: "jetbrains-inter", headerStyle: "left", sectionStyle: "bracket", expStyle: "clean-list", skillStyle: "grid-cards", langStyle: "matrix-clean", avatarShape: "rounded", surface: "cool-tint", sidebarTheme: "obsidian", signatureFooter: false }),

    t(58, "cairo-nile-classic", "Cairo Nile Classic", "គែរ នីល បុរាណ", "MEASA", "Egypt", "Corporate",
      "Dignified Middle Eastern classic single-column banner with warm sandstone accents and clear sections.",
      "ទម្រង់បុរាណថ្លៃថ្នូរ ពណ៌ទឹកក្រូចចាស់ និងងាយស្រួលអាន។",
      ["Egypt", "Classic", "A4"], "#a16207",
      { engine: "banner-single-col", fontPair: "merriweather-source", headerStyle: "centered", sectionStyle: "double-rule", expStyle: "accent-border", skillStyle: "dots", langStyle: "matrix-shaded", avatarShape: "portrait-id", surface: "warm-ivory", sidebarTheme: "charcoal", signatureFooter: false }),

    t(59, "nairobi-innovation", "Nairobi Innovation Hub", "ណៃរ៉ូប៊ី នវានុវត្តន៍", "MEASA", "Kenya", "Modern",
      "Dynamic East African tech & NGO CV with crisp emerald sidebar, modern icons, and clear competency meters.",
      "ទម្រង់អាហ្វ្រិកខាងកើត ទំនើប និងរស់រវើក។",
      ["Kenya", "Innovation", "A4"], "#15803d",
      { engine: "sidebar-left-dark", fontPair: "montserrat-opensans", headerStyle: "left", sectionStyle: "icon-badge", expStyle: "timeline", skillStyle: "bars", langStyle: "matrix-pills", avatarShape: "circle", surface: "pure-white", sidebarTheme: "forest", signatureFooter: false }),

    t(60, "cape-town-coastal", "Cape Town Coastal", "ខេបថោន ឆ្នេរសមុទ្រ", "MEASA", "South Africa", "Minimal",
      "Fresh South African editorial layout with clean right sidebar, warm neutral paper, and soft blue accents.",
      "ទម្រង់អាហ្វ្រិកខាងត្បូង ស្អាតស្រាល និងមានរបារស្តាំ។",
      ["South Africa", "Modern", "A4"], "#0369a1",
      { engine: "sidebar-right", fontPair: "lora-nunito", headerStyle: "editorial-rule", sectionStyle: "dot-accent", expStyle: "clean-list", skillStyle: "pills", langStyle: "compact-cards", avatarShape: "circle", surface: "paper-cream", sidebarTheme: "soft-tint", signatureFooter: false }),

    /* ============================================================
       7. Australia, New Zealand & Latin America (OceaniaLatAm) — #61..#70
       ============================================================ */
    t(61, "sydney-harbour-pro", "Sydney Harbour Pro", "ស៊ីដនី ហាប៊ឺ ទំនើប", "OceaniaLatAm", "Australia", "Corporate",
      "Australian corporate CV tailored for thorough role descriptions, achievements, and referee listings.",
      "ទម្រង់ CV អូស្ត្រាលី ច្បាស់លាស់ និងសមស្របសម្រាប់ដាក់អ្នកយោង។",
      ["Australia", "Corporate", "A4"], "#0284c7",
      { engine: "banner-single-col", fontPair: "inter-jakarta", headerStyle: "split", sectionStyle: "left-bar", expStyle: "clean-list", skillStyle: "bars", langStyle: "matrix-clean", avatarShape: "rounded", surface: "pure-white", sidebarTheme: "navy", signatureFooter: false }),

    t(62, "melbourne-creative-arts", "Melbourne Creative Arts", "មែលប៊ឺន ច្នៃប្រឌិត", "OceaniaLatAm", "Australia", "Creative",
      "Expressive Melbourne arts & media Bento layout pairing playful serif headlines with sharp pastel cards.",
      "ប្លង់ច្នៃប្រឌិតមែលប៊ឺន មានអក្សរ Serif និងកាតស្អាត។",
      ["Australia", "Creative", "A4"], "#c026d3",
      { engine: "bento-cards", fontPair: "playfair-inter", headerStyle: "centered", sectionStyle: "pill-tag", expStyle: "cards", skillStyle: "dots", langStyle: "compact-cards", avatarShape: "circle", surface: "warm-ivory", sidebarTheme: "soft-tint", signatureFooter: false }),

    t(63, "auckland-kiwi-clean", "Auckland Kiwi Clean", "អូកឡែន ស្អាតសាមញ្ញ", "OceaniaLatAm", "New Zealand", "Minimal",
      "Approachable New Zealand minimalist CV with gentle date rail, cool-tint paper, and crisp hierarchy.",
      "ទម្រង់នូវែលសេឡង់ ស្រាលភ្នែក និងងាយអាន។",
      ["New Zealand", "Clean", "A4"], "#0d9488",
      { engine: "swiss-split-dates", fontPair: "dmserif-dmsans", headerStyle: "minimal-line", sectionStyle: "underline", expStyle: "date-rail", skillStyle: "progress-thin", langStyle: "matrix-clean", avatarShape: "rounded", surface: "cool-tint", sidebarTheme: "white-ruled", signatureFooter: false }),

    t(64, "brisbane-suncoast", "Brisbane Suncoast", "ប្រ៊ីសប៊ែន ឆ្នេរព្រះអាទិត្យ", "OceaniaLatAm", "Australia", "Modern",
      "Bright Queensland layout with warm amber left rail, friendly typography, and clean pill badges.",
      "របារឆ្វេងពណ៌លឿងមាសស្រស់ថ្លា សមស្របសម្រាប់ការងារសេវាកម្ម។",
      ["Australia", "Bright", "A4"], "#d97706",
      { engine: "sidebar-left-light", fontPair: "montserrat-opensans", headerStyle: "left", sectionStyle: "dot-accent", expStyle: "timeline", skillStyle: "pills", langStyle: "matrix-pills", avatarShape: "circle", surface: "pure-white", sidebarTheme: "soft-tint", signatureFooter: false }),

    t(65, "sao-paulo-executivo", "São Paulo Executivo", "សៅប៉ូឡូ ប្រតិបត្តិ", "OceaniaLatAm", "Brazil", "Executive",
      "Dynamic Brazilian executive layout with bold emerald-slate hero banner and balanced two-column grid.",
      "បដាប្រតិបត្តិប្រេស៊ីល ពណ៌បៃតងចាស់ និង២ជួរឈរ។",
      ["Brazil", "Executive", "A4"], "#059669",
      { engine: "banner-two-col", fontPair: "space-inter", headerStyle: "diagonal", sectionStyle: "numbered", expStyle: "timeline", skillStyle: "bars", langStyle: "matrix-shaded", avatarShape: "circle", surface: "pure-white", sidebarTheme: "forest", signatureFooter: false }),

    t(66, "mexico-city-moderno", "Mexico City Moderno", "ម៉ិកស៊ីកូ ទំនើប", "OceaniaLatAm", "Mexico", "Modern",
      "Warm Latin American executive sidebar pairing charcoal rail with bold rose-crimson highlights.",
      "របារឆ្វេងពណ៌ប្រផេះចាស់ជាមួយពណ៌ក្រហម Rose បែបម៉ិកស៊ីកូ។",
      ["Mexico", "Modern", "A4"], "#e11d48",
      { engine: "sidebar-left-dark", fontPair: "dmserif-dmsans", headerStyle: "accent-bar", sectionStyle: "left-bar", expStyle: "accent-border", skillStyle: "dots", langStyle: "matrix-pills", avatarShape: "rounded", surface: "pure-white", sidebarTheme: "charcoal", signatureFooter: false }),

    t(67, "buenos-aires-editorial", "Buenos Aires Editorial", "ប៊ុយណូស៊ែរ វិចារណកថា", "OceaniaLatAm", "Argentina", "Minimal",
      "Literary Argentine editorial CV featuring oversized serif typography and graceful hairline spacing.",
      "រចនាអាហ្សង់ទីនបែបទស្សនាវដ្តី អក្សរធំស្អាត។",
      ["Argentina", "Editorial", "A4"], "#4338ca",
      { engine: "editorial-magazine", fontPair: "playfair-inter", headerStyle: "centered", sectionStyle: "double-rule", expStyle: "clean-list", skillStyle: "compact-inline", langStyle: "matrix-clean", avatarShape: "circle", surface: "paper-cream", sidebarTheme: "white-ruled", signatureFooter: false }),

    t(68, "bogota-andino-pro", "Bogotá Andino Pro", "បូហ្គោតា អាន់ឌីណូ", "OceaniaLatAm", "Colombia", "Corporate",
      "Structured Colombian corporate table CV showcasing formal biography, experience matrix, and languages.",
      "ទម្រង់តារាងកូឡុំប៊ី ស្អាត និងមានព័ត៌មានគ្រប់ជ្រុងជ្រោយ។",
      ["Colombia", "Corporate", "A4"], "#1d4ed8",
      { engine: "structured-tables", fontPair: "lora-nunito", headerStyle: "split", sectionStyle: "underline", expStyle: "table", skillStyle: "pills", langStyle: "matrix-bordered", avatarShape: "portrait-id", surface: "pure-white", sidebarTheme: "soft-tint", signatureFooter: false }),

    t(69, "santiago-pacifico", "Santiago Pacífico", "សាន់ទីអាហ្គោ ប៉ាស៊ីហ្វិក", "OceaniaLatAm", "Chile", "Modern",
      "Polished Chilean corporate layout with deep navy right sidebar and clean linear experience flow.",
      "របារស្តាំពណ៌ទឹកប៊ិចចាស់បែបស៊ីលី រឹងមាំ និងច្បាស់។",
      ["Chile", "2-Column", "A4"], "#1e3a8a",
      { engine: "sidebar-right", fontPair: "ibmplex", headerStyle: "left", sectionStyle: "icon-badge", expStyle: "accent-border", skillStyle: "bars", langStyle: "matrix-shaded", avatarShape: "square", surface: "pure-white", sidebarTheme: "navy", signatureFooter: false }),

    t(70, "lima-heritage-modern", "Lima Heritage Modern", "លីម៉ា មរតកទំនើប", "OceaniaLatAm", "Peru", "Creative",
      "Distinguished Peruvian framed layout blending warm ivory paper with terracotta borders and crisp crest.",
      "ទម្រង់មានស៊ុមប្រណីតបែបប៉េរូ លើផ្ទៃ Ivory។",
      ["Peru", "Framed", "A4"], "#b45309",
      { engine: "framed-border", fontPair: "cormorant-lato", headerStyle: "monogram-crest", sectionStyle: "small-caps-rule", expStyle: "timeline", skillStyle: "pills", langStyle: "matrix-clean", avatarShape: "circle", surface: "warm-ivory", sidebarTheme: "charcoal", signatureFooter: false }),

    /* ============================================================
       8. Tech, Developer & LaTeX Classics (TechLaTeX) — #71..#80
       ============================================================ */
    t(71, "jakes-ats-mono", "Jake's ATS Classic", "Jake's ATS សាមញ្ញ", "TechLaTeX", "Global", "Corporate",
      "Inspired by the iconic Jake's Resume LaTeX template: ultra-crisp single-column rules built for max ATS score.",
      "រចនាតាម Jake's Resume LaTeX ស្តង់ដារអ្នកអភិវឌ្ឍន៍កម្មវិធី។",
      ["LaTeX", "ATS-Ready", "A4"], "#0f172a",
      { engine: "single-classic", fontPair: "ibmplex", headerStyle: "centered", sectionStyle: "underline", expStyle: "clean-list", skillStyle: "compact-inline", langStyle: "matrix-clean", avatarShape: "square", surface: "pure-white", sidebarTheme: "white-ruled", signatureFooter: false }),

    t(72, "awesome-cv-sky", "Awesome-CV Sky", "Awesome-CV មេឃខៀវ", "TechLaTeX", "Global", "Modern",
      "Inspired by Awesome-CV: light first name + bold surname, sky-blue accent highlights, and clean left-bar sections.",
      "រចនាតាម Awesome-CV មានឈ្មោះស្រាល-ដិត និងពណ៌មេឃខៀវ។",
      ["LaTeX", "Awesome-CV", "A4"], "#0284c7",
      { engine: "banner-single-col", fontPair: "montserrat-opensans", headerStyle: "awesome-split", sectionStyle: "left-bar", expStyle: "clean-list", skillStyle: "pills", langStyle: "matrix-clean", avatarShape: "circle", surface: "pure-white", sidebarTheme: "white-ruled", signatureFooter: false }),

    t(73, "altacv-modern", "AltaCV Modern Split", "AltaCV ទំនើប២ជួរ", "TechLaTeX", "Global", "Modern",
      "Inspired by AltaCV: wide left experience column paired with structured right sidebar for pills and meters.",
      "រចនាតាម AltaCV មានតំបន់បទពិសោធន៍ធំ និងរបារស្តាំ។",
      ["LaTeX", "AltaCV", "A4"], "#be123c",
      { engine: "sidebar-right", fontPair: "inter-jakarta", headerStyle: "left", sectionStyle: "underline", expStyle: "accent-border", skillStyle: "dots", langStyle: "compact-cards", avatarShape: "circle", surface: "pure-white", sidebarTheme: "white-ruled", signatureFooter: false }),

    t(74, "deedy-compact", "Deedy Compact Eng", "Deedy សង្ខេប", "TechLaTeX", "Global", "Tech",
      "Inspired by the single-page Deedy Resume: asymmetric dense engineering layout built for CS & software talent.",
      "រចនាតាម Deedy Resume សង្ខេបខ្លឹមសម្រាប់វិស្វករ IT។",
      ["LaTeX", "Deedy", "A4"], "#2563eb",
      { engine: "tech-terminal", fontPair: "space-inter", headerStyle: "awesome-split", sectionStyle: "small-caps-rule", expStyle: "clean-list", skillStyle: "compact-inline", langStyle: "matrix-clean", avatarShape: "square", surface: "pure-white", sidebarTheme: "white-ruled", signatureFooter: false }),

    t(75, "github-dev-clean", "GitHub Dev Clean", "GitHub Developer", "TechLaTeX", "Global", "Tech",
      "Clean documentation-inspired developer profile featuring subtle cool-gray borders and clear stack cards.",
      "ទម្រង់ Developer ស្អាតដូចឯកសារ GitHub មានកាតជំនាញច្បាស់។",
      ["Developer", "Clean", "A4"], "#1f2937",
      { engine: "tech-terminal", fontPair: "jetbrains-inter", headerStyle: "left", sectionStyle: "shaded-band", expStyle: "cards", skillStyle: "pills", langStyle: "matrix-bordered", avatarShape: "rounded", surface: "soft-gray", sidebarTheme: "charcoal", signatureFooter: false }),

    t(76, "cyber-slate-terminal", "Cyber Slate Terminal", "Cyber Slate កូដ", "TechLaTeX", "Global", "Tech",
      "Dark obsidian left rail with electric cyan accent and monospace // SECTION headers for engineers.",
      "របារខ្មៅងងឹតជាមួយពណ៌ Cyan និងក្បាល // SECTION បែបកូដ។",
      ["Cyber", "Monospace", "A4"], "#0891b2",
      { engine: "sidebar-left-dark", fontPair: "jetbrains-inter", headerStyle: "minimal-line", sectionStyle: "bracket", expStyle: "timeline", skillStyle: "progress-thin", langStyle: "matrix-pills", avatarShape: "hexagon", surface: "cool-tint", sidebarTheme: "obsidian", signatureFooter: false }),

    t(77, "devops-blueprint", "DevOps Blueprint", "DevOps ប្លង់បច្ចេកទេស", "TechLaTeX", "Global", "Tech",
      "Systematic grid blueprint layout with numbered phases, structured info matrix, and sharp indigo rules.",
      "ប្លង់វិស្វកម្ម DevOps មានលេខរៀង និងតារាងច្បាស់។",
      ["DevOps", "Grid", "A4"], "#4f46e5",
      { engine: "bento-cards", fontPair: "jetbrains-inter", headerStyle: "boxed", sectionStyle: "bracket", expStyle: "cards", skillStyle: "grid-cards", langStyle: "matrix-shaded", avatarShape: "square", surface: "cool-tint", sidebarTheme: "navy", signatureFooter: false }),

    t(78, "data-science-matrix", "Data Science Matrix", "វិទ្យាសាស្ត្រទិន្នន័យ", "TechLaTeX", "Global", "Tech",
      "Analytical split-date layout highlighting measurable impact, technical proficiency bars, and structured tables.",
      "ទម្រង់វិភាគទិន្នន័យ មានតារាង និងក្រាហ្វជំនាញ។",
      ["Data", "Analytics", "A4"], "#0d9488",
      { engine: "swiss-split-dates", fontPair: "space-inter", headerStyle: "split", sectionStyle: "numbered", expStyle: "date-rail", skillStyle: "bars", langStyle: "matrix-shaded", avatarShape: "rounded", surface: "pure-white", sidebarTheme: "soft-tint", signatureFooter: false }),

    t(79, "ux-product-portfolio", "UX Product Portfolio", "UX/UI ផលិតផល", "TechLaTeX", "Global", "Creative",
      "User-experience designer CV pairing crisp geometric typography with rounded cards and airy whitespace.",
      "រចនាសម្រាប់ UX/UI Designer មានកាតស្អាត និងលំហទំនេរ។",
      ["UX/UI", "Portfolio", "A4"], "#7c3aed",
      { engine: "bento-cards", fontPair: "dmserif-dmsans", headerStyle: "awesome-split", sectionStyle: "dot-accent", expStyle: "cards", skillStyle: "dots", langStyle: "matrix-pills", avatarShape: "circle", surface: "pure-white", sidebarTheme: "accent-solid", signatureFooter: false }),

    t(80, "ai-research-lab", "AI Research Lab", "ស្រាវជ្រាវ AI", "TechLaTeX", "Global", "Tech",
      "Clean research-lab CV blending technical bracket headers, crisp monochrome clarity, and dense readability.",
      "ទម្រង់អ្នកស្រាវជ្រាវ AI ស្អាត និងងាយអាន។",
      ["AI/ML", "Research", "A4"], "#3730a3",
      { engine: "tech-terminal", fontPair: "ibmplex", headerStyle: "centered", sectionStyle: "bracket", expStyle: "date-rail", skillStyle: "progress-thin", langStyle: "matrix-clean", avatarShape: "compact-badge", surface: "pure-white", sidebarTheme: "navy", signatureFooter: false }),

    /* ============================================================
       9. Creative, Marketing & Hospitality (Creative) — #81..#90
       ============================================================ */
    t(81, "creative-accent", "Modern Split Cards", "កាតទំនើបបែងចែក", "Creative", "Global", "Modern",
      "Top accent ribbon with clean rounded cards, contact pills, skill meters, and structured language badges.",
      "រចនាជាទម្រង់កាតស្អាតទាន់សម័យ មានពណ៌រំលេច និងតារាងភាសាជាស្លាក។",
      ["Card Grid", "Creative", "A4"], "#be123c",
      { engine: "bento-cards", fontPair: "inter-jakarta", headerStyle: "left", sectionStyle: "dot-accent", expStyle: "cards", skillStyle: "bars", langStyle: "matrix-pills", avatarShape: "rounded", surface: "cool-tint", sidebarTheme: "accent-solid", signatureFooter: false }),

    t(82, "digital-marketer-pop", "Digital Marketer Pop", "ទីផ្សារឌីជីថល លេចធ្លោ", "Creative", "Global", "Creative",
      "High-energy marketing hero banner with diagonal color splash, metric-friendly cards, and bold pills.",
      "ប្លង់ទីផ្សារឌីជីថល ពណ៌ទាក់ទាញ និងទម្រង់កាត។",
      ["Marketing", "Vibrant", "A4"], "#db2777",
      { engine: "banner-two-col", fontPair: "montserrat-opensans", headerStyle: "diagonal", sectionStyle: "pill-tag", expStyle: "cards", skillStyle: "pills", langStyle: "matrix-pills", avatarShape: "hexagon", surface: "pure-white", sidebarTheme: "accent-solid", signatureFooter: false }),

    t(83, "brand-strategist-luxe", "Brand Strategist Luxe", "យុទ្ធសាស្ត្រម៉ាកប្រណីត", "Creative", "Global", "Creative",
      "Editorial luxury brand CV on warm paper-cream with dramatic serif title and understated bronze tone.",
      "រចនាប្រណីតសម្រាប់អ្នកទីផ្សារ និងយុទ្ធសាស្ត្រម៉ាក។",
      ["Brand", "Luxury", "A4"], "#92400e",
      { engine: "editorial-magazine", fontPair: "cormorant-lato", headerStyle: "monogram-crest", sectionStyle: "small-caps-rule", expStyle: "accent-border", skillStyle: "dots", langStyle: "matrix-clean", avatarShape: "circle", surface: "paper-cream", sidebarTheme: "charcoal", signatureFooter: false }),

    t(84, "social-media-creator", "Social Media Creator", "អ្នកបង្កើតមាតិកា", "Creative", "Global", "Creative",
      "Fresh creator-economy layout with bright accent sidebar, rounded avatar, and modern interest chips.",
      "របារឆ្វេងពណ៌ស្រស់ សមស្របសម្រាប់ Social Media & Content។",
      ["Social Media", "Modern", "A4"], "#7c3aed",
      { engine: "sidebar-left-dark", fontPair: "lora-nunito", headerStyle: "centered", sectionStyle: "pill-tag", expStyle: "cards", skillStyle: "dots", langStyle: "compact-cards", avatarShape: "circle", surface: "cool-tint", sidebarTheme: "accent-solid", signatureFooter: false }),

    t(85, "hospitality-five-star", "Five-Star Hospitality", "សណ្ឋាគារផ្កាយប្រាំ", "Creative", "Global", "Executive",
      "Refined hotel & casino management layout with framed gold border, crest header, and multilingual table.",
      "ទម្រង់គ្រប់គ្រងសណ្ឋាគារ និងបដិសណ្ឋារកិច្ចផ្កាយ៥។",
      ["Hospitality", "Luxury", "A4"], "#a16207",
      { engine: "framed-border", fontPair: "playfair-inter", headerStyle: "centered", sectionStyle: "icon-badge", expStyle: "accent-border", skillStyle: "bars", langStyle: "matrix-pills", avatarShape: "portrait-id", surface: "warm-ivory", sidebarTheme: "navy", signatureFooter: false }),

    t(86, "aviation-cabin-crew", "Aviation Cabin Crew", "អាកាសចរណ៍ នារី/បុរសបម្រើ", "Creative", "Global", "Modern",
      "Polished airline-ready CV showcasing portrait photo, height/weight metrics, and prominent language matrix.",
      "ទម្រង់អាកាសចរណ៍ មានរូបថត កម្ពស់/ទម្ងន់ និងភាសាច្បាស់។",
      ["Aviation", "Languages", "A4"], "#0e4d92",
      { engine: "sidebar-left-light", fontPair: "montserrat-opensans", headerStyle: "split", sectionStyle: "icon-badge", expStyle: "timeline", skillStyle: "dots", langStyle: "matrix-shaded", avatarShape: "portrait-id", surface: "pure-white", sidebarTheme: "soft-tint", signatureFooter: false }),

    t(87, "culinary-artisan", "Culinary Artisan", "ចុងភៅ និងម្ហូបអាហារ", "Creative", "Global", "Creative",
      "Warm artisanal layout tailored for chefs, F&B managers, and restaurant leads with serif accents.",
      "ទម្រង់កក់ក្តៅសម្រាប់ចុងភៅ និងអ្នកគ្រប់គ្រងភោជនីយដ្ឋាន។",
      ["Culinary", "F&B", "A4"], "#9a3412",
      { engine: "sidebar-right", fontPair: "lora-nunito", headerStyle: "editorial-rule", sectionStyle: "dot-accent", expStyle: "timeline", skillStyle: "bars", langStyle: "matrix-clean", avatarShape: "circle", surface: "warm-ivory", sidebarTheme: "burgundy", signatureFooter: false }),

    t(88, "architect-blueprint", "Architect Blueprint", "ស្ថាបត្យករ Blueprint", "Creative", "Global", "Minimal",
      "Minimalist architectural drawing-inspired CV using ultra-sharp square geometry and numbered grid headers.",
      "ប្លង់ស្ថាបត្យកម្ម មានខ្សែត្រង់ច្បាស់ និងលេខរៀងផ្នែក។",
      ["Architecture", "Minimal", "A4"], "#334155",
      { engine: "swiss-split-dates", fontPair: "space-inter", headerStyle: "boxed", sectionStyle: "numbered", expStyle: "date-rail", skillStyle: "progress-thin", langStyle: "matrix-bordered", avatarShape: "square", surface: "soft-gray", sidebarTheme: "white-ruled", signatureFooter: false }),

    t(89, "media-journalist", "Media & Journalist", "សារព័ត៌មាន និងប្រព័ន្ធផ្សព្វផ្សាយ", "Creative", "Global", "Minimal",
      "Newspaper masthead-inspired editorial CV with classic serif headlines, double rules, and clean columns.",
      "រចនាដូចទំព័រកាសែតបុរាណ សមស្របសម្រាប់អ្នកសារព័ត៌មាន។",
      ["Media", "Editorial", "A4"], "#111827",
      { engine: "editorial-magazine", fontPair: "merriweather-source", headerStyle: "editorial-rule", sectionStyle: "double-rule", expStyle: "date-rail", skillStyle: "compact-inline", langStyle: "matrix-clean", avatarShape: "square", surface: "paper-cream", sidebarTheme: "charcoal", signatureFooter: false }),

    t(90, "event-coordinator-chic", "Event Coordinator Chic", "អ្នករៀបចំកម្មវិធី", "Creative", "Global", "Creative",
      "Stylish event-management banner with soft tinted surface, dot proficiency meters, and crisp timeline.",
      "បដាទាន់សម័យសម្រាប់អ្នករៀបចំព្រឹត្តិការណ៍ និងពិធីផ្សេងៗ។",
      ["Events", "Stylish", "A4"], "#0f766e",
      { engine: "banner-two-col", fontPair: "dmserif-dmsans", headerStyle: "awesome-split", sectionStyle: "dot-accent", expStyle: "timeline", skillStyle: "dots", langStyle: "matrix-pills", avatarShape: "circle", surface: "cool-tint", sidebarTheme: "accent-deep", signatureFooter: false }),

    /* ============================================================
       10. Executive, Corporate, Academic & Legal (ExecutiveCorp) — #91..#100
       ============================================================ */
    t(91, "executive-header", "Metropolitan Banner", "បដាប្រតិបត្តិទំនើប", "ExecutiveCorp", "Global", "Executive",
      "Full-width gradient hero banner, crisp contact bar, and balanced 2-column executive summary.",
      "ក្បាល CV ពេញទទឹងបែបអ្នកគ្រប់គ្រង ជាមួយប្លង់ពីរជួរឈរស្អាតភ្នែក។",
      ["Banner", "2-Column", "A4"], "#0f766e",
      { engine: "banner-two-col", fontPair: "inter-jakarta", headerStyle: "left", sectionStyle: "underline", expStyle: "accent-border", skillStyle: "bars", langStyle: "matrix-pills", avatarShape: "circle", surface: "pure-white", sidebarTheme: "accent-deep", signatureFooter: false }),

    t(92, "corporate-grid", "Corporate Structured A4", "ក្រុមហ៊ុនមានតារាងច្បាស់", "ExecutiveCorp", "Global", "Corporate",
      "ATS-friendly structured tables for personal details, work experience, education, and languages.",
      "ទម្រង់តារាងច្បាស់លាស់ សមស្របសម្រាប់ក្រុមហ៊ុនធំៗ និងងាយស្រួលអាន។",
      ["ATS-Ready", "Tables", "A4"], "#1e293b",
      { engine: "structured-tables", fontPair: "inter-jakarta", headerStyle: "split", sectionStyle: "left-bar", expStyle: "table", skillStyle: "pills", langStyle: "matrix-clean", avatarShape: "portrait-id", surface: "pure-white", sidebarTheme: "soft-tint", signatureFooter: false }),

    t(93, "boardroom-charcoal", "Boardroom Charcoal", "បន្ទប់ប្រជុំ Charcoal", "ExecutiveCorp", "Global", "Executive",
      "Authoritative C-suite charcoal sidebar with subtle gold accents, timeless typography, and clear progression.",
      "របារឆ្វេងពណ៌ Charcoal រឹងមាំ សមស្របសម្រាប់ថ្នាក់ដឹកនាំ។",
      ["Boardroom", "Executive", "A4"], "#ca8a04",
      { engine: "sidebar-left-dark", fontPair: "playfair-inter", headerStyle: "split", sectionStyle: "small-caps-rule", expStyle: "accent-border", skillStyle: "bars", langStyle: "matrix-shaded", avatarShape: "square", surface: "pure-white", sidebarTheme: "charcoal", signatureFooter: false }),

    t(94, "legal-chambers-serif", "Legal Chambers Serif", "ច្បាប់ និងមេធាវី", "ExecutiveCorp", "Global", "Executive",
      "Classic barrister and legal counsel layout with framed hairline border, serif hierarchy, and signature line.",
      "ទម្រង់អ្នកច្បាប់ និងមេធាវី សមរម្យ ផ្លូវការ និងមានហត្ថលេខា។",
      ["Legal", "Formal", "A4"], "#1e293b",
      { engine: "framed-border", fontPair: "merriweather-source", headerStyle: "editorial-rule", sectionStyle: "small-caps-rule", expStyle: "clean-list", skillStyle: "compact-inline", langStyle: "matrix-bordered", avatarShape: "portrait-id", surface: "paper-cream", sidebarTheme: "charcoal", signatureFooter: true }),

    t(95, "medical-clinical-cv", "Medical Clinical CV", "វេជ្ជសាស្ត្រ និងគ្លីនិក", "ExecutiveCorp", "Global", "Corporate",
      "Clean hospital & clinical CV with calming medical teal banner, crisp credentials grid, and readable tables.",
      "ទម្រង់វេជ្ជបណ្ឌិត និងគិលានុបដ្ឋាយិកា ស្អាត និងច្បាស់។",
      ["Medical", "Clinical", "A4"], "#0e7490",
      { engine: "banner-single-col", fontPair: "ibmplex", headerStyle: "accent-bar", sectionStyle: "icon-badge", expStyle: "date-rail", skillStyle: "bars", langStyle: "matrix-bordered", avatarShape: "rounded", surface: "pure-white", sidebarTheme: "accent-deep", signatureFooter: false }),

    t(96, "ngo-un-international", "NGO & UN International", "អង្គការ NGO និង UN", "ExecutiveCorp", "Global", "Corporate",
      "Comprehensive international-development CV highlighting field experience, multilingual matrix, and references.",
      "ទម្រង់សមស្របសម្រាប់អង្គការអន្តរជាតិ UN និង NGO។",
      ["NGO / UN", "Global", "A4"], "#0284c7",
      { engine: "structured-tables", fontPair: "montserrat-opensans", headerStyle: "left", sectionStyle: "shaded-band", expStyle: "table", skillStyle: "bars", langStyle: "matrix-pills", avatarShape: "portrait-id", surface: "soft-gray", sidebarTheme: "navy", signatureFooter: false }),

    t(97, "banking-compliance", "Banking & Compliance", "ធនាគារ និងអនុលោមភាព", "ExecutiveCorp", "Global", "Corporate",
      "Risk-and-compliance ready single-column design prioritizing accuracy, clean chronology, and audit clarity.",
      "ទម្រង់ធនាគារ និងអនុលោមភាព ស្អាត និងមានភាពជាក់លាក់ខ្ពស់។",
      ["Banking", "Risk", "A4"], "#1e3a8a",
      { engine: "single-classic", fontPair: "ibmplex", headerStyle: "split", sectionStyle: "left-bar", expStyle: "date-rail", skillStyle: "grid-cards", langStyle: "matrix-shaded", avatarShape: "portrait-id", surface: "pure-white", sidebarTheme: "navy", signatureFooter: false }),

    t(98, "real-estate-premier", "Real Estate Premier", "អចលនទ្រព្យ ប្រណីត", "ExecutiveCorp", "Global", "Modern",
      "Client-facing luxury brokerage CV featuring crisp right sidebar, polished avatar, and confident typography.",
      "របារស្តាំប្រណីតសម្រាប់ភ្នាក់ងារ និងអ្នកគ្រប់គ្រងអចលនទ្រព្យ។",
      ["Real Estate", "Luxury", "A4"], "#991b1b",
      { engine: "sidebar-right", fontPair: "playfair-inter", headerStyle: "awesome-split", sectionStyle: "underline", expStyle: "cards", skillStyle: "dots", langStyle: "matrix-pills", avatarShape: "circle", surface: "warm-ivory", sidebarTheme: "burgundy", signatureFooter: false }),

    t(99, "education-faculty", "Education & Faculty", "គ្រូបង្រៀន និងសាស្ត្រាចារ្យ", "ExecutiveCorp", "Global", "Minimal",
      "Calm academic faculty CV with serif headings, balanced chronological rail, and spacious reading rhythm.",
      "ទម្រង់គ្រូបង្រៀន និងសាស្ត្រាចារ្យ ងាយអាន និងមានរបៀបរៀបរយ។",
      ["Education", "Faculty", "A4"], "#15803d",
      { engine: "swiss-split-dates", fontPair: "lora-nunito", headerStyle: "centered", sectionStyle: "double-rule", expStyle: "date-rail", skillStyle: "pills", langStyle: "matrix-clean", avatarShape: "rounded", surface: "pure-white", sidebarTheme: "forest", signatureFooter: false }),

    t(100, "timeless-monochrome", "Timeless Monochrome", "ខ្មៅស អមតៈ", "ExecutiveCorp", "Global", "Minimal",
      "Eternal black-and-white masterwork with precision Swiss spacing, zero distractions, and effortless print clarity.",
      "ទម្រង់ខ្មៅសបែបអមតៈ ស្អាតឥតខ្ចោះ និងបោះពុម្ពច្បាស់បំផុត។",
      ["Monochrome", "Print", "A4"], "#18181b",
      { engine: "single-classic", fontPair: "dmserif-dmsans", headerStyle: "editorial-rule", sectionStyle: "numbered", expStyle: "accent-border", skillStyle: "dots", langStyle: "matrix-clean", avatarShape: "square", surface: "pure-white", sidebarTheme: "obsidian", signatureFooter: true })
  ];

  global.CV_TEMPLATE_REGIONS = REGIONS;
  global.CV_ENGINE_LABELS = ENGINE_LABELS;
  global.CV_TEMPLATE_CATALOG = CATALOG;
})(window);
