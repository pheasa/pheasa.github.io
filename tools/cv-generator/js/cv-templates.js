/**
 * 5 Modern A4 CV Templates sharing the exact same CVModel schema.
 */
(function (global) {
  "use strict";

  const A4_PX_WIDTH = 793.7; // 210mm @ 96dpi

  const LIST = [
    {
      id: "modern-sidebar",
      name: { en: "Nordic Executive Sidebar", km: "ទំនើបមានរបារចំហៀង" },
      description: {
        en: "Dark slate sidebar with bold accent line, contact badges, skill bars, and a clean timeline layout.",
        km: "របារចំហៀងពណ៌ងងឹតបែបទំនើប មានក្រាហ្វជំនាញ និងបទពិសោធន៍ជា Timeline។"
      },
      category: "Modern",
      badges: ["2-Column", "Photo / Monogram", "A4"],
      defaultAccent: "#2563eb"
    },
    {
      id: "executive-header",
      name: { en: "Metropolitan Banner", km: "បដាប្រតិបត្តិទំនើប" },
      description: {
        en: "Full-width gradient hero banner, crisp contact bar, and balanced 2-column executive summary.",
        km: "ក្បាល CV ពេញទទឹងបែបអ្នកគ្រប់គ្រង ជាមួយប្លង់ពីរជួរឈរស្អាតភ្នែក។"
      },
      category: "Executive",
      badges: ["Banner", "2-Column", "A4"],
      defaultAccent: "#0f766e"
    },
    {
      id: "minimal-editorial",
      name: { en: "Swiss Editorial Minimal", km: "សាមញ្ញបែបវិចារណកថា" },
      description: {
        en: "High-whitespace single-column typography with serif masthead and crisp horizontal section rules.",
        km: "រចនាសាមញ្ញថ្លៃថ្នូរ ផ្តោតលើអក្សរ និងភាពងាយអានបំផុត។"
      },
      category: "Minimal",
      badges: ["1-Column", "Editorial", "A4"],
      defaultAccent: "#4f46e5"
    },
    {
      id: "creative-accent",
      name: { en: "Modern Split Cards", km: "កាតទំនើបបែងចែក" },
      description: {
        en: "Top accent ribbon with clean rounded cards, contact pills, skill meters, and structured language badges.",
        km: "រចនាជាទម្រង់កាតស្អាតទាន់សម័យ មានពណ៌រំលេច និងតារាងភាសាជាស្លាក។"
      },
      category: "Modern",
      badges: ["Card Grid", "Creative", "A4"],
      defaultAccent: "#be123c"
    },
    {
      id: "corporate-grid",
      name: { en: "Corporate Structured A4", km: "ក្រុមហ៊ុនមានតារាងច្បាស់" },
      description: {
        en: "ATS-friendly structured tables for personal details, work experience, education, and languages.",
        km: "ទម្រង់តារាងច្បាស់លាស់ សមស្របសម្រាប់ក្រុមហ៊ុនធំៗ និងងាយស្រួលអាន។"
      },
      category: "Corporate",
      badges: ["ATS-Ready", "Tables", "A4"],
      defaultAccent: "#1e293b"
    }
  ];

  function getById(id) {
    return LIST.find((t) => t.id === id) || LIST[0];
  }

  function escapeHtml(value) {
    return String(value === null || value === undefined ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function hexToRgb(hex) {
    const clean = /^#[0-9a-fA-F]{6}$/.test(hex || "") ? hex : "#2563eb";
    return {
      r: parseInt(clean.slice(1, 3), 16),
      g: parseInt(clean.slice(3, 5), 16),
      b: parseInt(clean.slice(5, 7), 16)
    };
  }

  function mixRgb(rgb, target, amount) {
    const mix = (a, b) => Math.round(a + (b - a) * amount);
    return `rgb(${mix(rgb.r, target.r)}, ${mix(rgb.g, target.g)}, ${mix(rgb.b, target.b)})`;
  }

  function buildAccentVars(accentHex) {
    const safe = /^#[0-9a-fA-F]{6}$/.test(accentHex || "") ? accentHex : "#2563eb";
    const rgb = hexToRgb(safe);
    const dark = mixRgb(rgb, { r: 15, g: 23, b: 42 }, 0.28);
    const soft = mixRgb(rgb, { r: 255, g: 255, b: 255 }, 0.92);
    const border = mixRgb(rgb, { r: 255, g: 255, b: 255 }, 0.72);
    return `--cv-accent:${safe};--cv-accent-dark:${dark};--cv-accent-soft:${soft};--cv-accent-border:${border};`;
  }

  function getInitials(name) {
    const parts = (name || "").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "CV";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function formatDateDisplay(isoDate) {
    if (!isoDate) return "";
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
    if (!m) return isoDate;
    return `${m[3]}/${m[2]}/${m[1]}`;
  }

  function safePhotoUrl(dataUrl) {
    if (typeof dataUrl !== "string") return "";
    return /^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(dataUrl) ? dataUrl : "";
  }

  function renderAvatar(data, settings, extraClass) {
    if (!settings.showPhoto) return "";
    const photo = safePhotoUrl(data.photoDataUrl);
    if (photo) {
      return `<div class="cv-avatar ${extraClass}"><img src="${photo}" alt="${escapeHtml(data.fullName || "Profile")}" /></div>`;
    }
    return `<div class="cv-avatar ${extraClass}"><span class="cv-monogram">${escapeHtml(getInitials(data.fullName))}</span></div>`;
  }

  function renderHighlights(text) {
    if (!text) return "";
    const lines = String(text)
      .split(/\r?\n/)
      .map((l) => l.replace(/^[\s•\-\*]+/, "").trim())
      .filter(Boolean);
    if (lines.length === 0) return "";
    return `<ul class="cv-highlights">${lines.map((l) => `<li>${escapeHtml(l)}</li>`).join("")}</ul>`;
  }

  function pillClass(level) {
    const high = ["Native", "Fluent", "Very Good"];
    const low = ["Basic", "None", "Fair"];
    if (high.includes(level)) return "cv-level-pill is-high";
    if (low.includes(level)) return "cv-level-pill is-low";
    return "cv-level-pill is-mid";
  }

  function buildContext(rawData, rawSettings) {
    const data = global.CVModel ? global.CVModel.normalizeData(rawData) : rawData;
    const settings = global.CVModel ? global.CVModel.normalizeSettings(rawSettings) : rawSettings;
    const docLang = settings.docLang || "en";
    const labels = global.CVI18n ? global.CVI18n.getDocLabels(docLang) : {};
    const fmt = (list, val) => (global.CVModel ? global.CVModel.lookupLabel(list, val, docLang) : val);
    const score = (list, val) => (global.CVModel ? global.CVModel.lookupScore(list, val) : 60);

    const addrText = global.CambodiaGeo ? global.CambodiaGeo.formatAddress(data.address, docLang) : "";
    const pobText = global.CambodiaGeo ? global.CambodiaGeo.formatAddress(data.placeOfBirth, docLang) : "";

    const contacts = [];
    if (data.phone) contacts.push({ icon: "fa-solid fa-phone", label: labels.phone, value: data.phone });
    if (data.email) contacts.push({ icon: "fa-solid fa-envelope", label: labels.email, value: data.email });
    if (data.telegram) contacts.push({ icon: "fa-brands fa-telegram", label: labels.telegram, value: data.telegram });
    if (data.website) contacts.push({ icon: "fa-solid fa-globe", label: labels.website, value: data.website });
    if (addrText) contacts.push({ icon: "fa-solid fa-location-dot", label: labels.address, value: addrText });

    const personalMeta = [];
    if (data.dateOfBirth) personalMeta.push({ k: labels.dob, v: formatDateDisplay(data.dateOfBirth) });
    if (pobText) personalMeta.push({ k: labels.pob, v: pobText });
    if (data.nationality) personalMeta.push({ k: labels.nationality, v: fmt(global.CVModel.NATIONALITIES, data.nationality) });
    if (data.gender) personalMeta.push({ k: labels.gender, v: fmt(global.CVModel.GENDERS, data.gender) });
    if (data.maritalStatus) personalMeta.push({ k: labels.maritalStatus, v: fmt(global.CVModel.MARITAL_STATUSES, data.maritalStatus) });
    if (settings.showBodyMetrics && data.height) personalMeta.push({ k: labels.height, v: `${data.height} cm` });
    if (settings.showBodyMetrics && data.weight) personalMeta.push({ k: labels.weight, v: `${data.weight} kg` });

    const langLabel = (v) => fmt(global.CVModel.LANGUAGES, v);
    const profLabel = (v) => fmt(global.CVModel.PROFICIENCY_LEVELS, v);
    const skillLevelLabel = (v) => fmt(global.CVModel.SKILL_LEVELS, v);
    const skillScore = (v) => score(global.CVModel.SKILL_LEVELS, v);
    const degreeLabel = (v) => fmt(global.CVModel.EDUCATION_DEGREES, v);

    return {
      data,
      settings,
      labels,
      addrText,
      pobText,
      contacts,
      personalMeta,
      langLabel,
      profLabel,
      skillLevelLabel,
      skillScore,
      degreeLabel
    };
  }

  function renderLanguageMatrix(ctx, usePills) {
    const { data, labels, langLabel, profLabel } = ctx;
    if (!data.languages || data.languages.length === 0) return "";
    const cell = (val) =>
      usePills
        ? `<span class="${pillClass(val)}">${escapeHtml(profLabel(val))}</span>`
        : escapeHtml(profLabel(val));

    return `
      <table class="cv-lang-table">
        <thead>
          <tr>
            <th>${escapeHtml(labels.language)}</th>
            <th>${escapeHtml(labels.speaking)}</th>
            <th>${escapeHtml(labels.writing)}</th>
            <th>${escapeHtml(labels.reading)}</th>
            <th>${escapeHtml(labels.understanding)}</th>
          </tr>
        </thead>
        <tbody>
          ${data.languages
            .map(
              (row) => `
            <tr>
              <td style="font-weight:700;color:#0f172a;">${escapeHtml(langLabel(row.language))}</td>
              <td>${cell(row.speaking)}</td>
              <td>${cell(row.writing)}</td>
              <td>${cell(row.reading)}</td>
              <td>${cell(row.understanding)}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>
    `;
  }

  function renderReferencesBlock(ctx, headingHtml) {
    const { data, settings } = ctx;
    if (!settings.showReferences || !data.references || data.references.length === 0) return "";
    const items = data.references
      .filter((r) => r.name || r.company || r.contact)
      .map(
        (r) => `
        <div style="font-size:8.2pt;margin-bottom:5px;">
          <div style="font-weight:700;color:#0f172a;">${escapeHtml(r.name)}</div>
          ${r.position || r.company ? `<div style="color:#475569;">${escapeHtml([r.position, r.company].filter(Boolean).join(" • "))}</div>` : ""}
          ${r.contact ? `<div style="color:#64748b;">${escapeHtml(r.contact)}</div>` : ""}
        </div>`
      )
      .join("");
    if (!items) return "";
    return `<section class="cv-avoid-break">${headingHtml}${items}</section>`;
  }

  /* ---------------------------------------------------------
     1. Nordic Executive Sidebar (modern-sidebar)
     --------------------------------------------------------- */
  function renderModernSidebar(ctx) {
    const { data, settings, labels, contacts, personalMeta, skillLevelLabel, skillScore, degreeLabel } = ctx;
    const avatar = renderAvatar(data, settings, "ms-avatar");

    return `
      <div class="tpl-modern-sidebar">
        <aside class="ms-aside">
          ${avatar}

          ${
            contacts.length
              ? `<div>
                  <div class="ms-aside-title">${escapeHtml(labels.contact)}</div>
                  ${contacts
                    .map(
                      (c) => `<div class="ms-contact-item"><i class="${c.icon}"></i><span>${escapeHtml(c.value)}</span></div>`
                    )
                    .join("")}
                </div>`
              : ""
          }

          ${
            personalMeta.length
              ? `<div>
                  <div class="ms-aside-title">${escapeHtml(labels.personal)}</div>
                  ${personalMeta
                    .map(
                      (m) => `<div class="ms-meta-row"><span class="ms-meta-k">${escapeHtml(m.k)}</span><span class="ms-meta-v">${escapeHtml(m.v)}</span></div>`
                    )
                    .join("")}
                </div>`
              : ""
          }

          ${
            data.skills.length
              ? `<div>
                  <div class="ms-aside-title">${escapeHtml(labels.skills)}</div>
                  ${data.skills
                    .filter((s) => s.name)
                    .map(
                      (s) => `
                    <div class="ms-skill-item">
                      <div class="ms-skill-top">
                        <span>${escapeHtml(s.name)}</span>
                        <span>${escapeHtml(skillLevelLabel(s.level))}</span>
                      </div>
                      <div class="cv-skill-bar-track">
                        <div class="cv-skill-bar-fill" style="width:${skillScore(s.level)}%;"></div>
                      </div>
                    </div>`
                    )
                    .join("")}
                </div>`
              : ""
          }

          ${
            data.interests.length
              ? `<div>
                  <div class="ms-aside-title">${escapeHtml(labels.interests)}</div>
                  <div class="ms-chip-wrap">
                    ${data.interests.map((it) => `<span class="ms-chip">${escapeHtml(it)}</span>`).join("")}
                  </div>
                </div>`
              : ""
          }
        </aside>

        <main class="ms-main">
          <header class="ms-header">
            <h1 class="ms-name cv-heading-sans">${escapeHtml(data.fullName || "Your Name")}</h1>
            ${data.position ? `<div class="ms-role">${escapeHtml(data.position)}</div>` : ""}
          </header>

          ${
            data.summary
              ? `<section class="cv-avoid-break">
                  <div class="ms-sec-title"><i class="fa-solid fa-user"></i><span>${escapeHtml(labels.summary)}</span></div>
                  <p style="margin:0;color:#334155;font-size:8.9pt;line-height:1.52;">${escapeHtml(data.summary)}</p>
                </section>`
              : ""
          }

          ${
            data.experience.length
              ? `<section>
                  <div class="ms-sec-title"><i class="fa-solid fa-briefcase"></i><span>${escapeHtml(labels.experience)}</span></div>
                  <div class="ms-timeline">
                    ${data.experience
                      .map(
                        (exp) => `
                      <div class="ms-tl-item cv-avoid-break">
                        <div class="ms-item-head">
                          <span class="ms-item-title">${escapeHtml(exp.role || "Position")}</span>
                          ${exp.period ? `<span class="ms-item-period">${escapeHtml(exp.period)}</span>` : ""}
                        </div>
                        <div class="ms-item-sub">${escapeHtml([exp.company, exp.location].filter(Boolean).join(" • "))}</div>
                        ${renderHighlights(exp.highlights)}
                      </div>`
                      )
                      .join("")}
                  </div>
                </section>`
              : ""
          }

          ${
            data.education.length
              ? `<section>
                  <div class="ms-sec-title"><i class="fa-solid fa-graduation-cap"></i><span>${escapeHtml(labels.education)}</span></div>
                  ${data.education
                    .map(
                      (edu) => `
                    <div class="cv-avoid-break" style="margin-bottom:9px;">
                      <div class="ms-item-head">
                        <span class="ms-item-title">${escapeHtml(degreeLabel(edu.degree))}</span>
                        ${edu.period ? `<span class="ms-item-period">${escapeHtml(edu.period)}</span>` : ""}
                      </div>
                      <div class="ms-item-sub">${escapeHtml([edu.school, edu.location].filter(Boolean).join(" • "))}</div>
                      ${edu.details ? `<p style="margin:3px 0 0;color:#475569;font-size:8.3pt;">${escapeHtml(edu.details)}</p>` : ""}
                    </div>`
                    )
                    .join("")}
                </section>`
              : ""
          }

          ${
            data.languages.length
              ? `<section class="cv-avoid-break">
                  <div class="ms-sec-title"><i class="fa-solid fa-language"></i><span>${escapeHtml(labels.languages)}</span></div>
                  ${renderLanguageMatrix(ctx, true)}
                </section>`
              : ""
          }

          ${renderReferencesBlock(
            ctx,
            `<div class="ms-sec-title"><i class="fa-solid fa-address-book"></i><span>${escapeHtml(labels.references)}</span></div>`
          )}
        </main>
      </div>
    `;
  }

  /* ---------------------------------------------------------
     2. Metropolitan Banner (executive-header)
     --------------------------------------------------------- */
  function renderExecutiveHeader(ctx) {
    const { data, settings, labels, contacts, personalMeta, skillLevelLabel, skillScore, degreeLabel } = ctx;
    const avatar = renderAvatar(data, settings, "eh-avatar");

    return `
      <div class="tpl-executive-header">
        <header class="eh-banner">
          ${avatar}
          <div style="flex:1;min-width:0;">
            <h1 class="eh-name cv-heading-sans">${escapeHtml(data.fullName || "Your Name")}</h1>
            ${data.position ? `<div class="eh-role-pill">${escapeHtml(data.position)}</div>` : ""}
          </div>
        </header>

        ${
          contacts.length
            ? `<div class="eh-contact-strip">
                ${contacts.map((c) => `<span><i class="${c.icon}"></i>${escapeHtml(c.value)}</span>`).join("")}
              </div>`
            : ""
        }

        <div class="eh-body">
          <div class="eh-col">
            ${
              data.summary
                ? `<section class="cv-avoid-break">
                    <div class="eh-sec-title">${escapeHtml(labels.summary)}</div>
                    <p style="margin:0;color:#334155;font-size:8.9pt;line-height:1.52;">${escapeHtml(data.summary)}</p>
                  </section>`
                : ""
            }

            ${
              data.experience.length
                ? `<section>
                    <div class="eh-sec-title">${escapeHtml(labels.experience)}</div>
                    ${data.experience
                      .map(
                        (exp) => `
                      <div class="eh-exp-card cv-avoid-break">
                        <div class="eh-exp-top">
                          <span style="font-weight:700;font-size:9.5pt;color:#0f172a;">${escapeHtml(exp.role || "Position")}</span>
                          ${exp.period ? `<span class="cv-level-pill is-mid">${escapeHtml(exp.period)}</span>` : ""}
                        </div>
                        <div style="font-size:8.3pt;font-weight:600;color:#475569;margin-top:1px;">${escapeHtml([exp.company, exp.location].filter(Boolean).join(" • "))}</div>
                        ${renderHighlights(exp.highlights)}
                      </div>`
                      )
                      .join("")}
                  </section>`
                : ""
            }

            ${
              data.languages.length
                ? `<section class="cv-avoid-break">
                    <div class="eh-sec-title">${escapeHtml(labels.languages)}</div>
                    ${renderLanguageMatrix(ctx, true)}
                  </section>`
                : ""
            }

            ${renderReferencesBlock(ctx, `<div class="eh-sec-title">${escapeHtml(labels.references)}</div>`)}
          </div>

          <div class="eh-col">
            ${
              data.education.length
                ? `<section class="eh-panel cv-avoid-break">
                    <div class="eh-sec-title">${escapeHtml(labels.education)}</div>
                    ${data.education
                      .map(
                        (edu) => `
                      <div style="margin-bottom:8px;">
                        <div style="font-weight:700;font-size:8.7pt;color:#0f172a;">${escapeHtml(degreeLabel(edu.degree))}</div>
                        <div style="font-size:8.1pt;color:var(--cv-accent-dark);font-weight:600;">${escapeHtml(edu.school)}</div>
                        <div style="font-size:7.6pt;color:#64748b;">${escapeHtml([edu.period, edu.location].filter(Boolean).join(" • "))}</div>
                        ${edu.details ? `<div style="font-size:7.8pt;color:#475569;margin-top:2px;">${escapeHtml(edu.details)}</div>` : ""}
                      </div>`
                      )
                      .join("")}
                  </section>`
                : ""
            }

            ${
              personalMeta.length
                ? `<section class="eh-panel cv-avoid-break">
                    <div class="eh-sec-title">${escapeHtml(labels.personal)}</div>
                    <div class="eh-meta-list">
                      ${personalMeta
                        .map(
                          (m) => `<div class="eh-meta-row"><span class="eh-meta-k">${escapeHtml(m.k)}</span><span class="eh-meta-v">${escapeHtml(m.v)}</span></div>`
                        )
                        .join("")}
                    </div>
                  </section>`
                : ""
            }

            ${
              data.skills.length
                ? `<section class="eh-panel cv-avoid-break">
                    <div class="eh-sec-title">${escapeHtml(labels.skills)}</div>
                    ${data.skills
                      .filter((s) => s.name)
                      .map(
                        (s) => `
                      <div style="margin-bottom:7px;">
                        <div style="display:flex;justify-content:space-between;font-size:7.9pt;color:#0f172a;font-weight:600;">
                          <span>${escapeHtml(s.name)}</span>
                          <span style="color:#64748b;font-weight:500;font-size:7.2pt;">${escapeHtml(skillLevelLabel(s.level))}</span>
                        </div>
                        <div class="cv-skill-bar-track"><div class="cv-skill-bar-fill" style="width:${skillScore(s.level)}%;"></div></div>
                      </div>`
                      )
                      .join("")}
                  </section>`
                : ""
            }

            ${
              data.interests.length
                ? `<section class="eh-panel cv-avoid-break">
                    <div class="eh-sec-title">${escapeHtml(labels.interests)}</div>
                    <div>${data.interests.map((it) => `<span class="eh-chip">${escapeHtml(it)}</span>`).join("")}</div>
                  </section>`
                : ""
            }
          </div>
        </div>
      </div>
    `;
  }

  /* ---------------------------------------------------------
     3. Swiss Editorial Minimal (minimal-editorial)
     --------------------------------------------------------- */
  function renderMinimalEditorial(ctx) {
    const { data, settings, labels, contacts, personalMeta, skillLevelLabel, degreeLabel } = ctx;
    const avatar = renderAvatar(data, settings, "me-avatar");

    return `
      <div class="tpl-minimal-editorial">
        <header class="me-masthead">
          <div style="flex:1;min-width:0;">
            <h1 class="me-name cv-display-serif">${escapeHtml(data.fullName || "Your Name")}</h1>
            ${data.position ? `<div class="me-role">${escapeHtml(data.position)}</div>` : ""}
            ${
              contacts.length
                ? `<div class="me-contacts">
                    ${contacts.map((c) => `<span><i class="${c.icon}" style="color:var(--cv-accent);margin-right:4px;"></i>${escapeHtml(c.value)}</span>`).join("")}
                  </div>`
                : ""
            }
          </div>
          ${avatar}
        </header>

        ${
          data.summary
            ? `<section class="cv-avoid-break">
                <div class="me-section-title">${escapeHtml(labels.summary)}</div>
                <p style="margin:0;color:#334155;font-size:9pt;line-height:1.55;">${escapeHtml(data.summary)}</p>
              </section>`
            : ""
        }

        ${
          data.experience.length
            ? `<section>
                <div class="me-section-title">${escapeHtml(labels.experience)}</div>
                ${data.experience
                  .map(
                    (exp) => `
                  <div class="me-split-row cv-avoid-break">
                    <div>
                      <div class="me-period">${escapeHtml(exp.period || "—")}</div>
                      ${exp.location ? `<div class="me-loc">${escapeHtml(exp.location)}</div>` : ""}
                    </div>
                    <div>
                      <div style="font-weight:700;font-size:9.6pt;color:#0f172a;">${escapeHtml(exp.role || "Position")} <span style="font-weight:500;color:#64748b;">— ${escapeHtml(exp.company)}</span></div>
                      ${renderHighlights(exp.highlights)}
                    </div>
                  </div>`
                  )
                  .join("")}
              </section>`
            : ""
        }

        ${
          data.education.length
            ? `<section>
                <div class="me-section-title">${escapeHtml(labels.education)}</div>
                ${data.education
                  .map(
                    (edu) => `
                  <div class="me-split-row cv-avoid-break">
                    <div>
                      <div class="me-period">${escapeHtml(edu.period || "—")}</div>
                      ${edu.location ? `<div class="me-loc">${escapeHtml(edu.location)}</div>` : ""}
                    </div>
                    <div>
                      <div style="font-weight:700;font-size:9.4pt;color:#0f172a;">${escapeHtml(degreeLabel(edu.degree))}</div>
                      <div style="font-size:8.5pt;color:#475569;font-weight:500;">${escapeHtml(edu.school)}</div>
                      ${edu.details ? `<div style="font-size:8.2pt;color:#64748b;margin-top:2px;">${escapeHtml(edu.details)}</div>` : ""}
                    </div>
                  </div>`
                  )
                  .join("")}
              </section>`
            : ""
        }

        ${
          data.languages.length
            ? `<section class="cv-avoid-break">
                <div class="me-section-title">${escapeHtml(labels.languages)}</div>
                ${renderLanguageMatrix(ctx, false)}
              </section>`
            : ""
        }

        <div class="me-bottom-grid cv-avoid-break">
          ${
            data.skills.length
              ? `<section>
                  <div class="me-section-title">${escapeHtml(labels.skills)}</div>
                  <div style="display:flex;flex-wrap:wrap;gap:5px;">
                    ${data.skills
                      .filter((s) => s.name)
                      .map(
                        (s) => `<span style="font-size:7.9pt;color:#1e293b;border:1px solid #cbd5e1;padding:2.5px 8px;border-radius:4px;"><strong>${escapeHtml(s.name)}</strong> <span style="color:#64748b;">· ${escapeHtml(skillLevelLabel(s.level))}</span></span>`
                      )
                      .join("")}
                  </div>
                </section>`
              : ""
          }
          ${
            data.interests.length
              ? `<section>
                  <div class="me-section-title">${escapeHtml(labels.interests)}</div>
                  <p style="margin:0;color:#334155;font-size:8.4pt;line-height:1.55;">${escapeHtml(data.interests.join(" • "))}</p>
                </section>`
              : ""
          }
        </div>

        ${
          personalMeta.length
            ? `<section class="cv-avoid-break">
                <div class="me-section-title">${escapeHtml(labels.personal)}</div>
                <div class="me-detail-grid">
                  ${personalMeta
                    .map(
                      (m) => `<div><span class="me-detail-label">${escapeHtml(m.k)}</span><span class="me-detail-val">${escapeHtml(m.v)}</span></div>`
                    )
                    .join("")}
                </div>
              </section>`
            : ""
        }

        ${renderReferencesBlock(ctx, `<div class="me-section-title">${escapeHtml(labels.references)}</div>`)}
      </div>
    `;
  }

  /* ---------------------------------------------------------
     4. Modern Split Cards (creative-accent)
     --------------------------------------------------------- */
  function renderCreativeAccent(ctx) {
    const { data, settings, labels, contacts, personalMeta, skillLevelLabel, skillScore, degreeLabel } = ctx;
    const avatar = renderAvatar(data, settings, "ca-avatar");

    return `
      <div class="tpl-creative-accent">
        <div class="ca-ribbon"></div>
        <div class="ca-wrap">
          <header class="ca-hero-card">
            ${avatar}
            <div style="flex:1;min-width:0;">
              <h1 class="ca-name cv-heading-sans">${escapeHtml(data.fullName || "Your Name")}</h1>
              ${data.position ? `<div class="ca-role">${escapeHtml(data.position)}</div>` : ""}
              ${
                contacts.length
                  ? `<div class="ca-pills">
                      ${contacts.map((c) => `<span class="ca-pill"><i class="${c.icon}"></i>${escapeHtml(c.value)}</span>`).join("")}
                    </div>`
                  : ""
              }
            </div>
          </header>

          <div class="ca-grid">
            <div class="ca-col">
              ${
                data.summary
                  ? `<section class="ca-card cv-avoid-break">
                      <div class="ca-card-title"><span class="ca-dot"></span>${escapeHtml(labels.summary)}</div>
                      <p style="margin:0;color:#334155;font-size:8.6pt;line-height:1.5;">${escapeHtml(data.summary)}</p>
                    </section>`
                  : ""
              }

              ${
                data.experience.length
                  ? `<section class="ca-card">
                      <div class="ca-card-title"><span class="ca-dot"></span>${escapeHtml(labels.experience)}</div>
                      ${data.experience
                        .map(
                          (exp) => `
                        <div class="ca-exp-box cv-avoid-break">
                          <div style="display:flex;justify-content:space-between;gap:8px;align-items:baseline;">
                            <span style="font-weight:700;font-size:9.2pt;color:#0f172a;">${escapeHtml(exp.role || "Position")}</span>
                            ${exp.period ? `<span class="cv-level-pill is-high">${escapeHtml(exp.period)}</span>` : ""}
                          </div>
                          <div style="font-size:8.1pt;font-weight:600;color:#475569;margin-top:1px;">${escapeHtml([exp.company, exp.location].filter(Boolean).join(" • "))}</div>
                          ${renderHighlights(exp.highlights)}
                        </div>`
                        )
                        .join("")}
                    </section>`
                  : ""
              }

              ${
                data.education.length
                  ? `<section class="ca-card cv-avoid-break">
                      <div class="ca-card-title"><span class="ca-dot"></span>${escapeHtml(labels.education)}</div>
                      ${data.education
                        .map(
                          (edu) => `
                        <div style="margin-bottom:6px;">
                          <div style="display:flex;justify-content:space-between;gap:8px;">
                            <span style="font-weight:700;font-size:8.8pt;color:#0f172a;">${escapeHtml(degreeLabel(edu.degree))}</span>
                            ${edu.period ? `<span class="cv-level-pill is-mid">${escapeHtml(edu.period)}</span>` : ""}
                          </div>
                          <div style="font-size:8.1pt;color:#475569;">${escapeHtml([edu.school, edu.location].filter(Boolean).join(" • "))}</div>
                          ${edu.details ? `<div style="font-size:7.9pt;color:#64748b;margin-top:1px;">${escapeHtml(edu.details)}</div>` : ""}
                        </div>`
                        )
                        .join("")}
                    </section>`
                  : ""
              }

              ${
                data.languages.length
                  ? `<section class="ca-card cv-avoid-break">
                      <div class="ca-card-title"><span class="ca-dot"></span>${escapeHtml(labels.languages)}</div>
                      ${renderLanguageMatrix(ctx, true)}
                    </section>`
                  : ""
              }
            </div>

            <div class="ca-col">
              ${
                personalMeta.length
                  ? `<section class="ca-card cv-avoid-break">
                      <div class="ca-card-title"><span class="ca-dot"></span>${escapeHtml(labels.personal)}</div>
                      ${personalMeta
                        .map(
                          (m) => `<div class="ca-meta-item"><span class="ca-meta-k">${escapeHtml(m.k)}</span><span class="ca-meta-v">${escapeHtml(m.v)}</span></div>`
                        )
                        .join("")}
                    </section>`
                  : ""
              }

              ${
                data.skills.length
                  ? `<section class="ca-card cv-avoid-break">
                      <div class="ca-card-title"><span class="ca-dot"></span>${escapeHtml(labels.skills)}</div>
                      ${data.skills
                        .filter((s) => s.name)
                        .map(
                          (s) => `
                        <div style="margin-bottom:7px;">
                          <div style="display:flex;justify-content:space-between;font-size:7.8pt;font-weight:600;color:#0f172a;">
                            <span>${escapeHtml(s.name)}</span>
                            <span style="color:var(--cv-accent);font-size:7.1pt;">${escapeHtml(skillLevelLabel(s.level))}</span>
                          </div>
                          <div class="cv-skill-bar-track"><div class="cv-skill-bar-fill" style="width:${skillScore(s.level)}%;"></div></div>
                        </div>`
                        )
                        .join("")}
                    </section>`
                  : ""
              }

              ${
                data.interests.length
                  ? `<section class="ca-card cv-avoid-break">
                      <div class="ca-card-title"><span class="ca-dot"></span>${escapeHtml(labels.interests)}</div>
                      <div>${data.interests.map((it) => `<span class="ca-chip">${escapeHtml(it)}</span>`).join("")}</div>
                    </section>`
                  : ""
              }

              ${
                settings.showReferences && data.references.length
                  ? `<div class="ca-card">${renderReferencesBlock(
                      ctx,
                      `<div class="ca-card-title"><span class="ca-dot"></span>${escapeHtml(labels.references)}</div>`
                    )}</div>`
                  : ""
              }
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ---------------------------------------------------------
     5. Corporate Structured A4 (corporate-grid)
     --------------------------------------------------------- */
  function renderCorporateGrid(ctx) {
    const { data, settings, labels, contacts, personalMeta, addrText, skillLevelLabel, degreeLabel } = ctx;
    const avatar = renderAvatar(data, settings, "cg-avatar");
    const nonAddrContacts = contacts.filter((c) => c.label !== labels.address);

    const gridCells = personalMeta.map(
      (m) => `<div class="cg-info-cell"><div class="cg-info-k">${escapeHtml(m.k)}</div><div class="cg-info-v">${escapeHtml(m.v)}</div></div>`
    );
    if (addrText) {
      gridCells.push(
        `<div class="cg-info-cell span-2"><div class="cg-info-k">${escapeHtml(labels.address)}</div><div class="cg-info-v">${escapeHtml(addrText)}</div></div>`
      );
    }

    return `
      <div class="tpl-corporate-grid">
        <div class="cg-top-bar"></div>
        <header class="cg-header">
          <div style="flex:1;min-width:0;">
            <h1 class="cg-name cv-heading-sans">${escapeHtml(data.fullName || "Your Name")}</h1>
            ${data.position ? `<div class="cg-role">${escapeHtml(labels.applyingFor)}: ${escapeHtml(data.position)}</div>` : ""}
            ${
              nonAddrContacts.length
                ? `<div class="cg-contact-line">
                    ${nonAddrContacts.map((c) => `<span><i class="${c.icon}" style="color:var(--cv-accent);margin-right:4px;"></i>${escapeHtml(c.value)}</span>`).join("")}
                  </div>`
                : ""
            }
          </div>
          ${avatar}
        </header>

        ${
          gridCells.length
            ? `<section class="cv-avoid-break">
                <div class="cg-sec-title">${escapeHtml(labels.personal)}</div>
                <div class="cg-info-grid">${gridCells.join("")}</div>
              </section>`
            : ""
        }

        ${
          data.summary
            ? `<section class="cv-avoid-break">
                <div class="cg-sec-title">${escapeHtml(labels.summary)}</div>
                <p style="margin:0;color:#334155;font-size:8.7pt;line-height:1.5;">${escapeHtml(data.summary)}</p>
              </section>`
            : ""
        }

        ${
          data.experience.length
            ? `<section>
                <div class="cg-sec-title">${escapeHtml(labels.experience)}</div>
                <table class="cg-table">
                  <thead>
                    <tr>
                      <th style="width:16%;">${escapeHtml(labels.period)}</th>
                      <th style="width:30%;">${escapeHtml(labels.roleCompany)}</th>
                      <th>${escapeHtml(labels.highlights)}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${data.experience
                      .map(
                        (exp) => `
                      <tr class="cv-avoid-break">
                        <td style="font-weight:700;color:var(--cv-accent-dark);">${escapeHtml(exp.period || "—")}</td>
                        <td>
                          <div style="font-weight:700;color:#0f172a;">${escapeHtml(exp.role)}</div>
                          <div style="color:#475569;font-size:7.9pt;">${escapeHtml(exp.company)}</div>
                          ${exp.location ? `<div style="color:#64748b;font-size:7.4pt;">${escapeHtml(exp.location)}</div>` : ""}
                        </td>
                        <td>${renderHighlights(exp.highlights)}</td>
                      </tr>`
                      )
                      .join("")}
                  </tbody>
                </table>
              </section>`
            : ""
        }

        ${
          data.education.length
            ? `<section class="cv-avoid-break">
                <div class="cg-sec-title">${escapeHtml(labels.education)}</div>
                <table class="cg-table">
                  <thead>
                    <tr>
                      <th style="width:16%;">${escapeHtml(labels.period)}</th>
                      <th style="width:44%;">${escapeHtml(labels.degreeSchool)}</th>
                      <th>${escapeHtml(labels.highlights)}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${data.education
                      .map(
                        (edu) => `
                      <tr>
                        <td style="font-weight:700;color:#334155;">${escapeHtml(edu.period || "—")}</td>
                        <td>
                          <div style="font-weight:700;color:#0f172a;">${escapeHtml(degreeLabel(edu.degree))}</div>
                          <div style="color:#475569;font-size:7.9pt;">${escapeHtml([edu.school, edu.location].filter(Boolean).join(" • "))}</div>
                        </td>
                        <td style="color:#475569;">${escapeHtml(edu.details || "—")}</td>
                      </tr>`
                      )
                      .join("")}
                  </tbody>
                </table>
              </section>`
            : ""
        }

        ${
          data.skills.length
            ? `<section class="cv-avoid-break">
                <div class="cg-sec-title">${escapeHtml(labels.skills)}</div>
                <div>
                  ${data.skills
                    .filter((s) => s.name)
                    .map(
                      (s) => `<span class="cg-tag">${escapeHtml(s.name)} <span style="color:var(--cv-accent);font-weight:700;">(${escapeHtml(skillLevelLabel(s.level))})</span></span>`
                    )
                    .join("")}
                </div>
              </section>`
            : ""
        }

        ${
          data.languages.length
            ? `<section class="cv-avoid-break">
                <div class="cg-sec-title">${escapeHtml(labels.languages)}</div>
                ${renderLanguageMatrix(ctx, false)}
              </section>`
            : ""
        }

        ${
          data.interests.length
            ? `<section class="cv-avoid-break">
                <div class="cg-sec-title">${escapeHtml(labels.interests)}</div>
                <p style="margin:0;color:#334155;font-size:8.4pt;">${escapeHtml(data.interests.join(" • "))}</p>
              </section>`
            : ""
        }

        ${renderReferencesBlock(ctx, `<div class="cg-sec-title">${escapeHtml(labels.references)}</div>`)}
      </div>
    `;
  }

  const RENDERERS = {
    "modern-sidebar": renderModernSidebar,
    "executive-header": renderExecutiveHeader,
    "minimal-editorial": renderMinimalEditorial,
    "creative-accent": renderCreativeAccent,
    "corporate-grid": renderCorporateGrid
  };

  function render(templateId, rawData, rawSettings, options) {
    const tpl = getById(templateId);
    const ctx = buildContext(rawData, rawSettings);
    const renderer = RENDERERS[tpl.id] || renderModernSidebar;
    const accentVars = buildAccentVars(ctx.settings.accentColor || tpl.defaultAccent);
    const showFold = options && options.showPageFold;
    const foldLabel = global.CVI18n ? global.CVI18n.t("pageFoldLabel") : "End of A4 Page 1 (297mm)";

    return `
      <div class="a4-sheet" data-template-id="${escapeHtml(tpl.id)}" style="${accentVars}">
        ${renderer(ctx)}
        ${showFold ? `<div class="cv-page-fold"><span>${escapeHtml(foldLabel)}</span></div>` : ""}
      </div>
    `;
  }

  /**
   * Scales an .a4-scaler-frame containing an .a4-sheet to fit parent width (or fixed zoom)
   * without leaving dead vertical whitespace.
   */
  function scaleA4Frame(frameEl, modeOrScale) {
    if (!frameEl) return 1;
    const sheet = frameEl.querySelector(".a4-sheet");
    if (!sheet) return 1;

    const parent = frameEl.parentElement;
    const availableW = parent ? parent.clientWidth : A4_PX_WIDTH;

    let scale;
    if (typeof modeOrScale === "number" && modeOrScale > 0) {
      scale = modeOrScale;
    } else {
      scale = Math.min(1.15, Math.max(0.18, availableW / A4_PX_WIDTH));
    }

    sheet.style.transform = `scale(${scale})`;
    const sheetHeight = Math.max(sheet.scrollHeight, 1122.5); // 297mm @ 96dpi
    frameEl.style.width = `${Math.round(A4_PX_WIDTH * scale)}px`;
    frameEl.style.height = `${Math.round(sheetHeight * scale)}px`;
    return scale;
  }

  global.CVTemplates = {
    LIST,
    getById,
    render,
    scaleA4Frame,
    escapeHtml
  };
})(window);
