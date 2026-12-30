/**
 * Composable 12-Engine A4 CV Template Renderer
 * Renders all 100 world-inspired templates from window.CV_TEMPLATE_CATALOG.
 */
(function (global) {
  "use strict";

  const A4_PX_WIDTH = 793.7; // 210mm @ 96dpi
  const A4_PX_HEIGHT = 1122.5; // 297mm @ 96dpi
  const LIST = Array.isArray(global.CV_TEMPLATE_CATALOG) ? global.CV_TEMPLATE_CATALOG : [];
  const REGIONS = Array.isArray(global.CV_TEMPLATE_REGIONS) ? global.CV_TEMPLATE_REGIONS : [];
  const ENGINE_LABELS = Array.isArray(global.CV_ENGINE_LABELS) ? global.CV_ENGINE_LABELS : [];

  const LEAF_CONTENT_SELECTOR = [
    "h1",
    "h2",
    "h3",
    "p",
    "li",
    "tr",
    ".sec-h",
    ".sb-sec-title",
    ".exp-now-marker",
    ".exp-stage-date",
    ".cv-item-head",
    ".cv-item-sub",
    ".sb-contact-item",
    ".sb-meta-row",
    ".sk-top",
    ".sk-bar-track",
    ".sk-grid-card",
    ".sk-pill",
    ".cv-chip",
    ".sb-chip",
    ".cv-lang-card",
    ".cv-info-pair",
    ".cv-meta-grid",
    ".cv-signature-footer",
    ".cv-avatar"
  ].join(",");

  function measureSheetPages(sheet) {
    if (!sheet) {
      return { naturalW: A4_PX_WIDTH, naturalA4H: A4_PX_HEIGHT, maxContentBottom: A4_PX_HEIGHT, effectiveH: A4_PX_HEIGHT, pageCount: 1 };
    }
    const naturalW = sheet.offsetWidth || A4_PX_WIDTH;
    const naturalA4H = naturalW * (297 / 210);
    const sheetRect = sheet.getBoundingClientRect();
    const currentScale = sheetRect.width > 0 ? sheetRect.width / naturalW : 1;

    let maxContentBottom = 0;
    const leaves = sheet.querySelectorAll(LEAF_CONTENT_SELECTOR);
    for (let i = 0; i < leaves.length; i++) {
      const r = leaves[i].getBoundingClientRect();
      if (r.height > 0 && r.width > 0) {
        const bottomUnscaled = (r.bottom - sheetRect.top) / currentScale;
        if (bottomUnscaled > maxContentBottom) {
          maxContentBottom = bottomUnscaled;
        }
      }
    }

    const rawScrollH = sheet.scrollHeight;
    const BOTTOM_SAFE_PX = 6;
    const effectiveH =
      maxContentBottom > 0 ? Math.min(rawScrollH, maxContentBottom + BOTTOM_SAFE_PX) : rawScrollH;
    const isSingle = effectiveH <= Math.ceil(naturalA4H) + 1;
    const pageCount = isSingle ? 1 : Math.max(2, Math.ceil((effectiveH - 1) / naturalA4H));

    return {
      naturalW,
      naturalA4H,
      maxContentBottom: maxContentBottom || naturalA4H,
      rawScrollH,
      effectiveH,
      pageCount
    };
  }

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

  function renderAvatar(ctx, spec, onDark) {
    if (!ctx.settings.showPhoto) return "";
    const rawShape = spec.avatarShape || "rounded";
    const resolvedShape = ctx.settings.circlePhoto
      ? "circle"
      : rawShape === "circle"
      ? "rounded"
      : rawShape;
    const shapeCls = `av-${resolvedShape}`;
    const darkCls = onDark ? " on-dark" : "";
    const photo = safePhotoUrl(ctx.data.photoDataUrl);
    if (photo) {
      return `<div class="cv-avatar ${shapeCls}${darkCls}"><img src="${photo}" alt="${escapeHtml(ctx.data.fullName || "Profile")}" /></div>`;
    }
    return `<div class="cv-avatar ${shapeCls}${darkCls}"><span>${escapeHtml(getInitials(ctx.data.fullName))}</span></div>`;
  }

  function renderNameHtml(name, headerStyle) {
    const safeName = name || "Your Name";
    if (headerStyle === "awesome-split") {
      const parts = safeName.trim().split(/\s+/);
      if (parts.length > 1) {
        const last = parts.pop();
        return `<span class="name-light">${escapeHtml(parts.join(" "))}</span> <span class="name-bold">${escapeHtml(last)}</span>`;
      }
    }
    return escapeHtml(safeName);
  }

  function renderHeader(ctx, spec, opts) {
    const onDark = Boolean(opts && opts.onDark);
    const hideAvatar = Boolean(opts && opts.hideAvatar);
    const hideContacts = Boolean(opts && opts.hideContacts);
    const style = spec.headerStyle || "left";
    const cls = `hdr-${style === "awesome-split" || style === "monogram-crest" || style === "diagonal" ? (style === "monogram-crest" ? "centered" : "split") : style}`;
    const darkCls = onDark ? " on-dark" : "";

    const hasUploadedPhoto = Boolean(ctx.settings.showPhoto && safePhotoUrl(ctx.data.photoDataUrl));
    const crestHtml =
      style === "monogram-crest" && !hasUploadedPhoto
        ? `<div class="cv-monogram-crest${darkCls}">${escapeHtml(getInitials(ctx.data.fullName))}</div>`
        : "";

    const avatarHtml = hideAvatar ? "" : renderAvatar(ctx, spec, onDark);

    const contactsHtml =
      !hideContacts && ctx.contacts.length
        ? `<div class="cv-contact-row${darkCls}">
            ${ctx.contacts.map((c) => `<span><i class="${c.icon}"></i>${escapeHtml(c.value)}</span>`).join("")}
          </div>`
        : "";

    const textBlock = `
      <div style="flex:1;min-width:0;">
        ${crestHtml}
        <h1 class="cv-name${darkCls}">${renderNameHtml(ctx.data.fullName, style)}</h1>
        ${ctx.data.position ? `<div class="cv-role${darkCls}">${escapeHtml(ctx.data.position)}</div>` : ""}
        ${contactsHtml}
      </div>
    `;

    if (style === "centered" || style === "monogram-crest") {
      const showTopAvatar = style !== "monogram-crest" || hasUploadedPhoto;
      return `<header class="${cls}">${showTopAvatar && avatarHtml ? `<div style="margin-bottom:7px;">${avatarHtml}</div>` : ""}${textBlock}</header>`;
    }
    if (style === "left") {
      return `<header class="${cls}">${avatarHtml}${textBlock}</header>`;
    }
    return `<header class="${cls}">${textBlock}${avatarHtml}</header>`;
  }

  function renderSectionTitle(title, icon, spec, counterRef) {
    const style = spec.sectionStyle || "underline";
    const safeTitle = escapeHtml(title);
    if (style === "numbered") {
      counterRef.n += 1;
      const numStr = String(counterRef.n).padStart(2, "0");
      return `<div class="sec-h sh-numbered"><span class="sh-num">${numStr}.</span><span class="sh-lbl">${safeTitle}</span></div>`;
    }
    if (style === "bracket") {
      return `<div class="sec-h sh-bracket"><span class="sh-lbl">// ${safeTitle}</span></div>`;
    }
    if (style === "icon-badge") {
      return `<div class="sec-h sh-icon-badge"><i class="${icon}"></i><span class="sh-lbl">${safeTitle}</span></div>`;
    }
    return `<div class="sec-h sh-${style}"><span class="sh-lbl">${safeTitle}</span></div>`;
  }

  function renderHighlights(text) {
    if (!text) return "";
    const lines = String(text)
      .split(/\r?\n/)
      .map((l) => l.replace(/^[\s•\-\*]+/, "").trim())
      .filter(Boolean);
    if (!lines.length) return "";
    return `<ul class="cv-highlights">${lines.map((l) => `<li>${escapeHtml(l)}</li>`).join("")}</ul>`;
  }

  function pillClass(level) {
    if (["Native", "Fluent", "Very Good"].includes(level)) return "cv-level-pill is-high";
    if (["Basic", "None", "Fair"].includes(level)) return "cv-level-pill is-low";
    return "cv-level-pill";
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

    return {
      data,
      settings,
      labels,
      addrText,
      pobText,
      contacts,
      personalMeta,
      langLabel: (v) => fmt(global.CVModel.LANGUAGES, v),
      profLabel: (v) => fmt(global.CVModel.PROFICIENCY_LEVELS, v),
      skillLevelLabel: (v) => fmt(global.CVModel.SKILL_LEVELS, v),
      skillScore: (v) => score(global.CVModel.SKILL_LEVELS, v),
      degreeLabel: (v) => fmt(global.CVModel.EDUCATION_DEGREES, v)
    };
  }

  function renderSummary(ctx, spec, counterRef) {
    if (!ctx.data.summary) return "";
    return `
      <section class="cv-avoid-break">
        ${renderSectionTitle(ctx.labels.summary, "fa-solid fa-user", spec, counterRef)}
        <p style="margin:0;color:#334155;font-size:8.6pt;line-height:1.48;">${escapeHtml(ctx.data.summary)}</p>
      </section>
    `;
  }

  function renderExperience(ctx, spec, counterRef) {
    const rawList = ctx.data.experience;
    if (!rawList || !rawList.length) return "";
    const docLang = ctx.settings.docLang || "en";
    const stages =
      global.CVModel && typeof global.CVModel.computeExperienceStages === "function"
        ? global.CVModel.computeExperienceStages(rawList, docLang)
        : rawList.map((exp, i) => ({ exp, dateLabel: exp.period || "", duration: "", isLatest: i === 0 }));
    const style = spec.expStyle || "timeline";
    const heading = renderSectionTitle(ctx.labels.experience, "fa-solid fa-briefcase", spec, counterRef);

    if (style === "table") {
      return `
        <section>
          ${heading}
          <table class="cv-data-table is-bordered">
            <thead>
              <tr>
                <th style="width:18%;">${escapeHtml(ctx.labels.period)}</th>
                <th style="width:28%;">${escapeHtml(ctx.labels.roleCompany)}</th>
                <th>${escapeHtml(ctx.labels.highlights)}</th>
              </tr>
            </thead>
            <tbody>
              ${stages
                .map(
                  ({ exp, dateLabel, duration }) => `
                <tr class="cv-avoid-break">
                  <td>
                    <div style="font-weight:700;color:var(--cv-accent-dark);font-size:7.6pt;line-height:1.3;">${escapeHtml(dateLabel || "—")}</div>
                    ${duration ? `<span class="cv-duration-tag" style="margin-top:3px;">${escapeHtml(duration)}</span>` : ""}
                  </td>
                  <td>
                    <div style="font-weight:700;color:#0f172a;">${escapeHtml(exp.role)}</div>
                    <div style="color:#475569;font-size:7.6pt;">${escapeHtml(exp.company)}</div>
                    ${exp.location ? `<div style="color:#64748b;font-size:7.1pt;">${escapeHtml(exp.location)}</div>` : ""}
                  </td>
                  <td>${renderHighlights(exp.highlights)}</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </section>
      `;
    }

    if (style === "date-rail") {
      return `
        <section>
          ${heading}
          <div class="exp-date-rail">
            ${stages
              .map(
                ({ exp, dateLabel, duration }) => `
              <div class="exp-item cv-avoid-break">
                <div>
                  <div class="exp-date-col">${escapeHtml(dateLabel || "—")}</div>
                  ${duration ? `<div style="margin-top:2px;"><span class="cv-duration-tag">${escapeHtml(duration)}</span></div>` : ""}
                  ${exp.location ? `<div class="exp-loc">${escapeHtml(exp.location)}</div>` : ""}
                </div>
                <div>
                  <div class="cv-item-title">${escapeHtml(exp.role || "Position")} <span style="font-weight:500;color:#64748b;">— ${escapeHtml(exp.company)}</span></div>
                  ${renderHighlights(exp.highlights)}
                </div>
              </div>`
              )
              .join("")}
          </div>
        </section>
      `;
    }

    if (style === "timeline") {
      const nowLabel = ctx.labels.nowadays || "Nowadays";
      return `
        <section>
          ${heading}
          <div class="exp-timeline">
            <div class="exp-now-marker">
              <span class="exp-stage-date">${escapeHtml(nowLabel)}</span>
            </div>
            ${stages
              .map(
                ({ exp, dateLabel, duration }) => `
              <div class="exp-item cv-avoid-break">
                <span class="exp-stage-connector" aria-hidden="true"></span>
                <div class="exp-stage-date">${escapeHtml(dateLabel || "—")}</div>
                <div class="exp-stage-body">
                  <div class="cv-item-head">
                    <span class="cv-item-title">${escapeHtml(exp.role || "Position")}</span>
                    ${duration ? `<span class="cv-duration-tag">${escapeHtml(duration)}</span>` : ""}
                  </div>
                  <div class="cv-item-sub">${escapeHtml([exp.company, exp.location].filter(Boolean).join(" • "))}</div>
                  ${renderHighlights(exp.highlights)}
                </div>
              </div>`
              )
              .join("")}
          </div>
        </section>
      `;
    }

    const wrapClass =
      style === "cards" ? "exp-cards" : style === "accent-border" ? "exp-accent-border" : "exp-clean-list";

    return `
      <section>
        ${heading}
        <div class="${wrapClass}">
          ${stages
            .map(
              ({ exp, dateLabel, duration }) => `
            <div class="exp-item cv-avoid-break">
              <div class="cv-item-head">
                <span class="cv-item-title">${escapeHtml(exp.role || "Position")}</span>
                ${
                  dateLabel || duration
                    ? `<span class="cv-stage-dates">
                        ${dateLabel ? `<span class="cv-period-badge">${escapeHtml(dateLabel)}</span>` : ""}
                        ${duration ? `<span class="cv-duration-tag">${escapeHtml(duration)}</span>` : ""}
                      </span>`
                    : ""
                }
              </div>
              <div class="cv-item-sub">${escapeHtml([exp.company, exp.location].filter(Boolean).join(" • "))}</div>
              ${renderHighlights(exp.highlights)}
            </div>`
            )
            .join("")}
        </div>
      </section>
    `;
  }

  function renderEducation(ctx, spec, counterRef) {
    const list = ctx.data.education;
    if (!list || !list.length) return "";
    const style = spec.expStyle || "clean-list";
    const heading = renderSectionTitle(ctx.labels.education, "fa-solid fa-graduation-cap", spec, counterRef);

    if (style === "table") {
      return `
        <section class="cv-avoid-break">
          ${heading}
          <table class="cv-data-table is-bordered">
            <thead>
              <tr>
                <th style="width:16%;">${escapeHtml(ctx.labels.period)}</th>
                <th style="width:44%;">${escapeHtml(ctx.labels.degreeSchool)}</th>
                <th>${escapeHtml(ctx.labels.highlights)}</th>
              </tr>
            </thead>
            <tbody>
              ${list
                .map(
                  (edu) => `
                <tr>
                  <td style="font-weight:700;color:#334155;">${escapeHtml(edu.period || "—")}</td>
                  <td>
                    <div style="font-weight:700;color:#0f172a;">${escapeHtml(ctx.degreeLabel(edu.degree))}</div>
                    <div style="color:#475569;font-size:7.6pt;">${escapeHtml([edu.school, edu.location].filter(Boolean).join(" • "))}</div>
                  </td>
                  <td style="color:#475569;">${escapeHtml(edu.details || "—")}</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </section>
      `;
    }

    if (style === "date-rail") {
      return `
        <section class="cv-avoid-break">
          ${heading}
          <div class="exp-date-rail">
            ${list
              .map(
                (edu) => `
              <div class="exp-item">
                <div>
                  <div class="exp-date-col">${escapeHtml(edu.period || "—")}</div>
                  ${edu.location ? `<div class="exp-loc">${escapeHtml(edu.location)}</div>` : ""}
                </div>
                <div>
                  <div class="cv-item-title">${escapeHtml(ctx.degreeLabel(edu.degree))}</div>
                  <div class="cv-item-sub">${escapeHtml(edu.school)}</div>
                  ${edu.details ? `<div style="font-size:7.9pt;color:#64748b;margin-top:1px;">${escapeHtml(edu.details)}</div>` : ""}
                </div>
              </div>`
              )
              .join("")}
          </div>
        </section>
      `;
    }

    return `
      <section class="cv-avoid-break">
        ${heading}
        ${list
          .map(
            (edu) => `
          <div style="margin-bottom:6px;">
            <div class="cv-item-head">
              <span class="cv-item-title">${escapeHtml(ctx.degreeLabel(edu.degree))}</span>
              ${edu.period ? `<span class="cv-period-badge">${escapeHtml(edu.period)}</span>` : ""}
            </div>
            <div class="cv-item-sub">${escapeHtml([edu.school, edu.location].filter(Boolean).join(" • "))}</div>
            ${edu.details ? `<div style="font-size:7.9pt;color:#475569;margin-top:1.5px;">${escapeHtml(edu.details)}</div>` : ""}
          </div>`
          )
          .join("")}
      </section>
    `;
  }

  function renderSkillsContent(ctx, spec, inSidebar) {
    const items = (ctx.data.skills || []).filter((s) => s.name);
    if (!items.length) return "";
    const style = spec.skillStyle || "bars";
    const wrapCls = inSidebar ? "sk-in-sb" : "";

    if (style === "pills") {
      return `<div class="${wrapCls}"><div class="sk-pills">${items
        .map((s) => `<span class="sk-pill">${escapeHtml(s.name)}</span>`)
        .join("")}</div></div>`;
    }
    if (style === "compact-inline") {
      return `<div class="${wrapCls}"><p class="sk-inline" style="margin:0;">${items
        .map((s) => `<strong>${escapeHtml(s.name)}</strong> <span style="opacity:0.7;">(${escapeHtml(ctx.skillLevelLabel(s.level))})</span>`)
        .join(" &nbsp;•&nbsp; ")}</p></div>`;
    }
    if (style === "grid-cards") {
      return `<div class="${wrapCls}"><div class="sk-grid-cards">${items
        .map(
          (s) =>
            `<div class="sk-grid-card"><span style="font-weight:600;">${escapeHtml(s.name)}</span><span style="opacity:0.72;font-size:6.9pt;">${escapeHtml(ctx.skillLevelLabel(s.level))}</span></div>`
        )
        .join("")}</div></div>`;
    }
    if (style === "dots") {
      return `<div class="${wrapCls}">${items
        .map((s) => {
          const filled = Math.max(1, Math.min(5, Math.round(ctx.skillScore(s.level) / 20)));
          const dots = [1, 2, 3, 4, 5].map((n) => `<span class="sk-dot${n <= filled ? " on" : ""}"></span>`).join("");
          return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:5.5px;font-size:7.7pt;"><span style="${inSidebar ? "color:var(--sb-fg);" : "color:#0f172a;font-weight:600;"}">${escapeHtml(s.name)}</span><span class="sk-dots">${dots}</span></div>`;
        })
        .join("")}</div>`;
    }

    const thinCls = style === "progress-thin" ? " sk-thin" : "";
    return `<div class="${wrapCls}${thinCls}">${items
      .map(
        (s) => `
      <div style="margin-bottom:6px;">
        <div class="sk-top">
          <span>${escapeHtml(s.name)}</span>
          <span>${escapeHtml(ctx.skillLevelLabel(s.level))}</span>
        </div>
        <div class="sk-bar-track"><div class="sk-bar-fill" style="width:${ctx.skillScore(s.level)}%;"></div></div>
      </div>`
      )
      .join("")}</div>`;
  }

  function renderSkillsSection(ctx, spec, counterRef) {
    if (!ctx.data.skills || !ctx.data.skills.length) return "";
    return `<section class="cv-avoid-break">${renderSectionTitle(ctx.labels.skills, "fa-solid fa-bolt", spec, counterRef)}${renderSkillsContent(ctx, spec, false)}</section>`;
  }

  function renderLanguagesSection(ctx, spec, counterRef) {
    const list = ctx.data.languages;
    if (!list || !list.length) return "";
    const style = spec.langStyle || "matrix-pills";
    const heading = renderSectionTitle(ctx.labels.languages, "fa-solid fa-language", spec, counterRef);

    if (style === "compact-cards") {
      return `
        <section class="cv-avoid-break">
          ${heading}
          <div class="cv-lang-cards">
            ${list
              .map(
                (r) => `
              <div class="cv-lang-card">
                <div class="cv-lang-card-name">${escapeHtml(ctx.langLabel(r.language))}</div>
                <div class="cv-lang-card-grid">
                  <span>${escapeHtml(ctx.labels.speaking)}:</span><strong>${escapeHtml(ctx.profLabel(r.speaking))}</strong>
                  <span>${escapeHtml(ctx.labels.writing)}:</span><strong>${escapeHtml(ctx.profLabel(r.writing))}</strong>
                  <span>${escapeHtml(ctx.labels.reading)}:</span><strong>${escapeHtml(ctx.profLabel(r.reading))}</strong>
                  <span>${escapeHtml(ctx.labels.understanding)}:</span><strong>${escapeHtml(ctx.profLabel(r.understanding))}</strong>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </section>
      `;
    }

    const usePills = style === "matrix-pills";
    const tableCls = `cv-data-table is-lang${style === "matrix-bordered" ? " is-bordered" : ""}${style === "matrix-shaded" ? " is-shaded" : ""}`;
    const cell = (val) => (usePills ? `<span class="${pillClass(val)}">${escapeHtml(ctx.profLabel(val))}</span>` : escapeHtml(ctx.profLabel(val)));

    return `
      <section class="cv-avoid-break">
        ${heading}
        <table class="${tableCls}">
          <thead>
            <tr>
              <th>${escapeHtml(ctx.labels.language)}</th>
              <th>${escapeHtml(ctx.labels.speaking)}</th>
              <th>${escapeHtml(ctx.labels.writing)}</th>
              <th>${escapeHtml(ctx.labels.reading)}</th>
              <th>${escapeHtml(ctx.labels.understanding)}</th>
            </tr>
          </thead>
          <tbody>
            ${list
              .map(
                (r) => `
              <tr>
                <td style="font-weight:700;color:#0f172a;">${escapeHtml(ctx.langLabel(r.language))}</td>
                <td>${cell(r.speaking)}</td>
                <td>${cell(r.writing)}</td>
                <td>${cell(r.reading)}</td>
                <td>${cell(r.understanding)}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </section>
    `;
  }

  function renderPersonalSection(ctx, spec, counterRef, useTable) {
    if (!ctx.personalMeta.length && !ctx.addrText) return "";
    const heading = renderSectionTitle(ctx.labels.personal, "fa-solid fa-id-card", spec, counterRef);

    if (useTable) {
      const cells = ctx.personalMeta.map(
        (m) => `<div class="cv-info-pair"><div class="cv-info-k">${escapeHtml(m.k)}</div><div class="cv-info-v">${escapeHtml(m.v)}</div></div>`
      );
      if (ctx.addrText) {
        cells.push(`<div class="cv-info-pair span-2"><div class="cv-info-k">${escapeHtml(ctx.labels.address)}</div><div class="cv-info-v">${escapeHtml(ctx.addrText)}</div></div>`);
      }
      return `<section class="cv-avoid-break">${heading}<div class="cv-info-table">${cells.join("")}</div></section>`;
    }

    return `
      <section class="cv-avoid-break">
        ${heading}
        <div class="cv-meta-grid">
          ${ctx.personalMeta
            .map((m) => `<div><span class="cv-meta-cell-k">${escapeHtml(m.k)}</span><span class="cv-meta-cell-v">${escapeHtml(m.v)}</span></div>`)
            .join("")}
        </div>
      </section>
    `;
  }

  function renderInterestsSection(ctx, spec, counterRef) {
    if (!ctx.data.interests || !ctx.data.interests.length) return "";
    return `
      <section class="cv-avoid-break">
        ${renderSectionTitle(ctx.labels.interests, "fa-solid fa-heart", spec, counterRef)}
        <div>${ctx.data.interests.map((it) => `<span class="cv-chip">${escapeHtml(it)}</span>`).join("")}</div>
      </section>
    `;
  }

  function renderReferencesSection(ctx, spec, counterRef) {
    if (!ctx.settings.showReferences || !ctx.data.references || !ctx.data.references.length) return "";
    const items = ctx.data.references
      .filter((r) => r.name || r.company || r.contact)
      .map(
        (r) => `
        <div style="font-size:8pt;margin-bottom:4px;">
          <div style="font-weight:700;color:#0f172a;">${escapeHtml(r.name)}</div>
          ${r.position || r.company ? `<div style="color:#475569;">${escapeHtml([r.position, r.company].filter(Boolean).join(" • "))}</div>` : ""}
          ${r.contact ? `<div style="color:#64748b;">${escapeHtml(r.contact)}</div>` : ""}
        </div>`
      )
      .join("");
    if (!items) return "";
    return `<section class="cv-avoid-break">${renderSectionTitle(ctx.labels.references, "fa-solid fa-address-book", spec, counterRef)}${items}</section>`;
  }

  function renderSignatureFooter(spec) {
    if (!spec.signatureFooter) return "";
    const placeLbl = global.CVI18n ? global.CVI18n.t("signatureFooterPlace") : "Place & Date";
    const signLbl = global.CVI18n ? global.CVI18n.t("signatureFooterSign") : "Signature";
    return `
      <div class="cv-signature-footer cv-avoid-break">
        <div class="cv-sig-line">${escapeHtml(placeLbl)}</div>
        <div class="cv-sig-line">${escapeHtml(signLbl)}</div>
      </div>
    `;
  }

  function renderSidebarRail(ctx, spec) {
    const darkSidebars = ["dark-slate", "charcoal", "obsidian", "navy", "forest", "burgundy", "accent-solid", "accent-deep"];
    const isDark = darkSidebars.includes(spec.sidebarTheme || "dark-slate");
    return `
      <aside class="cv-aside">
        ${renderAvatar(ctx, spec, isDark).replace('class="cv-avatar', 'style="margin:2px auto 0;" class="cv-avatar')}

        ${
          ctx.contacts.length
            ? `<div>
                <div class="sb-sec-title">${escapeHtml(ctx.labels.contact)}</div>
                ${ctx.contacts
                  .map((c) => `<div class="sb-contact-item"><i class="${c.icon}"></i><span>${escapeHtml(c.value)}</span></div>`)
                  .join("")}
              </div>`
            : ""
        }

        ${
          ctx.personalMeta.length
            ? `<div>
                <div class="sb-sec-title">${escapeHtml(ctx.labels.personal)}</div>
                ${ctx.personalMeta
                  .map((m) => `<div class="sb-meta-row"><span class="sb-meta-k">${escapeHtml(m.k)}</span><span class="sb-meta-v">${escapeHtml(m.v)}</span></div>`)
                  .join("")}
              </div>`
            : ""
        }

        ${
          ctx.data.skills.length
            ? `<div>
                <div class="sb-sec-title">${escapeHtml(ctx.labels.skills)}</div>
                ${renderSkillsContent(ctx, spec, true)}
              </div>`
            : ""
        }

        ${
          ctx.data.interests.length
            ? `<div>
                <div class="sb-sec-title">${escapeHtml(ctx.labels.interests)}</div>
                <div>${ctx.data.interests.map((it) => `<span class="sb-chip">${escapeHtml(it)}</span>`).join("")}</div>
              </div>`
            : ""
        }
      </aside>
    `;
  }

  /* ---------------------------------------------------------
     12 Layout Engine Composers
     --------------------------------------------------------- */
  function renderEngine(ctx, spec) {
    const c = { n: 0 };
    const engine = spec.engine || "sidebar-left-dark";

    if (engine === "sidebar-left-dark" || engine === "sidebar-left-light") {
      return `
        <div class="eng-sidebar-left">
          ${renderSidebarRail(ctx, spec)}
          <main class="cv-main">
            <div style="border-bottom:1.5px solid #e2e8f0;padding-bottom:10px;">
              ${renderHeader(ctx, spec, { hideAvatar: true, hideContacts: true })}
            </div>
            ${renderSummary(ctx, spec, c)}
            ${renderExperience(ctx, spec, c)}
            ${renderEducation(ctx, spec, c)}
            ${renderLanguagesSection(ctx, spec, c)}
            ${renderReferencesSection(ctx, spec, c)}
            ${renderSignatureFooter(spec)}
          </main>
        </div>
      `;
    }

    if (engine === "sidebar-right") {
      return `
        <div class="eng-sidebar-right">
          <main class="cv-main">
            <div style="border-bottom:1.5px solid #e2e8f0;padding-bottom:10px;">
              ${renderHeader(ctx, spec, { hideAvatar: true, hideContacts: true })}
            </div>
            ${renderSummary(ctx, spec, c)}
            ${renderExperience(ctx, spec, c)}
            ${renderEducation(ctx, spec, c)}
            ${renderLanguagesSection(ctx, spec, c)}
            ${renderReferencesSection(ctx, spec, c)}
            ${renderSignatureFooter(spec)}
          </main>
          ${renderSidebarRail(ctx, spec)}
        </div>
      `;
    }

    if (engine === "banner-two-col" || engine === "banner-single-col") {
      const darkBanners = ["dark-slate", "charcoal", "obsidian", "navy", "forest", "burgundy", "accent-solid", "accent-deep"];
      const onDark = darkBanners.includes(spec.sidebarTheme || "dark-slate");
      const diag = spec.headerStyle === "diagonal" ? " is-diagonal" : "";

      if (engine === "banner-two-col") {
        return `
          <div class="eng-banner-two-col">
            <div class="eng-banner-hero${diag}">
              ${renderHeader(ctx, spec, { onDark, hideContacts: true })}
            </div>
            ${
              ctx.contacts.length
                ? `<div class="eng-banner-strip">${ctx.contacts.map((ct) => `<span><i class="${ct.icon}"></i>${escapeHtml(ct.value)}</span>`).join("")}</div>`
                : ""
            }
            <div class="eng-banner-body">
              <div class="eng-col-stack">
                ${renderSummary(ctx, spec, c)}
                ${renderExperience(ctx, spec, c)}
                ${renderLanguagesSection(ctx, spec, c)}
                ${renderReferencesSection(ctx, spec, c)}
              </div>
              <div class="eng-col-stack">
                ${ctx.data.education.length ? `<div class="eng-soft-panel">${renderEducation(ctx, { ...spec, expStyle: "clean-list" }, c)}</div>` : ""}
                ${ctx.personalMeta.length ? `<div class="eng-soft-panel">${renderSectionTitle(ctx.labels.personal, "fa-solid fa-id-card", spec, c)}${ctx.personalMeta.map((m) => `<div style="display:flex;justify-content:space-between;gap:6px;font-size:7.6pt;padding:2.5px 0;border-bottom:1px dashed #cbd5e1;"><span style="color:#64748b;">${escapeHtml(m.k)}</span><span style="font-weight:600;color:#0f172a;text-align:right;">${escapeHtml(m.v)}</span></div>`).join("")}</div>` : ""}
                ${ctx.data.skills.length ? `<div class="eng-soft-panel">${renderSkillsSection(ctx, spec, c)}</div>` : ""}
                ${ctx.data.interests.length ? `<div class="eng-soft-panel">${renderInterestsSection(ctx, spec, c)}</div>` : ""}
              </div>
            </div>
            ${spec.signatureFooter ? `<div style="padding:0 24px 18px;">${renderSignatureFooter(spec)}</div>` : ""}
          </div>
        `;
      }

      return `
        <div class="eng-banner-single-col">
          <div class="eng-banner-hero">
            ${renderHeader(ctx, spec, { onDark, hideContacts: true })}
          </div>
          ${
            ctx.contacts.length
              ? `<div class="eng-banner-strip">${ctx.contacts.map((ct) => `<span><i class="${ct.icon}"></i>${escapeHtml(ct.value)}</span>`).join("")}</div>`
              : ""
          }
          <div class="eng-banner-single-body">
            ${renderSummary(ctx, spec, c)}
            ${renderExperience(ctx, spec, c)}
            ${renderEducation(ctx, spec, c)}
            ${renderLanguagesSection(ctx, spec, c)}
            <div class="eng-two-col-even">
              ${renderSkillsSection(ctx, spec, c)}
              ${renderInterestsSection(ctx, spec, c)}
            </div>
            ${renderPersonalSection(ctx, spec, c, false)}
            ${renderReferencesSection(ctx, spec, c)}
            ${renderSignatureFooter(spec)}
          </div>
        </div>
      `;
    }

    if (engine === "bento-cards") {
      return `
        <div class="eng-bento-cards">
          <div class="eng-bento-ribbon"></div>
          <div class="eng-bento-wrap">
            <div class="eng-bento-hero">${renderHeader(ctx, spec, {})}</div>
            <div class="eng-bento-grid">
              <div class="eng-col-stack">
                ${ctx.data.summary ? `<div class="eng-bento-card">${renderSummary(ctx, spec, c)}</div>` : ""}
                ${ctx.data.experience.length ? `<div class="eng-bento-card">${renderExperience(ctx, spec, c)}</div>` : ""}
                ${ctx.data.education.length ? `<div class="eng-bento-card">${renderEducation(ctx, { ...spec, expStyle: "clean-list" }, c)}</div>` : ""}
                ${ctx.data.languages.length ? `<div class="eng-bento-card">${renderLanguagesSection(ctx, spec, c)}</div>` : ""}
              </div>
              <div class="eng-col-stack">
                ${ctx.personalMeta.length ? `<div class="eng-bento-card">${renderSectionTitle(ctx.labels.personal, "fa-solid fa-id-card", spec, c)}${ctx.personalMeta.map((m) => `<div style="font-size:7.6pt;padding:3px 0;border-bottom:1px solid #f1f5f9;"><div style="font-size:6.6pt;text-transform:uppercase;color:#64748b;font-weight:700;">${escapeHtml(m.k)}</div><div style="font-weight:600;color:#0f172a;">${escapeHtml(m.v)}</div></div>`).join("")}</div>` : ""}
                ${ctx.data.skills.length ? `<div class="eng-bento-card">${renderSkillsSection(ctx, spec, c)}</div>` : ""}
                ${ctx.data.interests.length ? `<div class="eng-bento-card">${renderInterestsSection(ctx, spec, c)}</div>` : ""}
                ${ctx.settings.showReferences && ctx.data.references.length ? `<div class="eng-bento-card">${renderReferencesSection(ctx, spec, c)}</div>` : ""}
              </div>
            </div>
            ${renderSignatureFooter(spec)}
          </div>
        </div>
      `;
    }

    if (engine === "structured-tables") {
      return `
        <div class="eng-structured-tables">
          <div class="eng-top-stripe"></div>
          <div style="padding-top:10px;padding-bottom:8px;border-bottom:1.5px solid #cbd5e1;">
            ${renderHeader(ctx, spec, {})}
          </div>
          ${renderPersonalSection(ctx, spec, c, true)}
          ${renderSummary(ctx, spec, c)}
          ${renderExperience(ctx, spec, c)}
          ${renderEducation(ctx, spec, c)}
          ${renderSkillsSection(ctx, spec, c)}
          ${renderLanguagesSection(ctx, spec, c)}
          ${renderInterestsSection(ctx, spec, c)}
          ${renderReferencesSection(ctx, spec, c)}
          ${renderSignatureFooter(spec)}
        </div>
      `;
    }

    if (engine === "editorial-magazine") {
      return `
        <div class="eng-editorial-magazine">
          ${renderHeader(ctx, spec, {})}
          ${renderSummary(ctx, spec, c)}
          ${renderExperience(ctx, spec, c)}
          ${renderEducation(ctx, spec, c)}
          ${renderLanguagesSection(ctx, spec, c)}
          <div class="eng-two-col-even">
            ${renderSkillsSection(ctx, spec, c)}
            ${renderInterestsSection(ctx, spec, c)}
          </div>
          ${renderPersonalSection(ctx, spec, c, false)}
          ${renderReferencesSection(ctx, spec, c)}
          ${renderSignatureFooter(spec)}
        </div>
      `;
    }

    if (engine === "tech-terminal") {
      return `
        <div class="eng-tech-terminal">
          <div class="eng-tech-bar">
            <span class="eng-tech-dots"><i></i><i></i><i></i></span>
            <span>cv://${escapeHtml((ctx.data.fullName || "profile").toLowerCase().replace(/\s+/g, "-"))} — A4</span>
          </div>
          ${renderHeader(ctx, spec, {})}
          ${renderSummary(ctx, spec, c)}
          ${renderSkillsSection(ctx, spec, c)}
          ${renderExperience(ctx, spec, c)}
          ${renderEducation(ctx, spec, c)}
          ${renderLanguagesSection(ctx, spec, c)}
          <div class="eng-two-col-even">
            ${renderPersonalSection(ctx, spec, c, false)}
            ${renderInterestsSection(ctx, spec, c)}
          </div>
          ${renderReferencesSection(ctx, spec, c)}
          ${renderSignatureFooter(spec)}
        </div>
      `;
    }

    if (engine === "framed-border") {
      return `
        <div class="eng-framed-border">
          <div class="eng-frame-outer">
            <div class="eng-frame-inner">
              ${renderHeader(ctx, spec, {})}
              ${renderSummary(ctx, spec, c)}
              ${renderExperience(ctx, spec, c)}
              ${renderEducation(ctx, spec, c)}
              ${renderLanguagesSection(ctx, spec, c)}
              <div class="eng-two-col-even">
                ${renderSkillsSection(ctx, spec, c)}
                ${renderInterestsSection(ctx, spec, c)}
              </div>
              ${renderPersonalSection(ctx, spec, c, false)}
              ${renderReferencesSection(ctx, spec, c)}
              ${renderSignatureFooter(spec)}
            </div>
          </div>
        </div>
      `;
    }

    if (engine === "swiss-split-dates") {
      return `
        <div class="eng-swiss-split-dates">
          ${renderHeader(ctx, spec, {})}
          ${renderSummary(ctx, spec, c)}
          ${renderExperience(ctx, { ...spec, expStyle: "date-rail" }, c)}
          ${renderEducation(ctx, { ...spec, expStyle: "date-rail" }, c)}
          ${renderLanguagesSection(ctx, spec, c)}
          <div class="eng-two-col-even">
            ${renderSkillsSection(ctx, spec, c)}
            ${renderInterestsSection(ctx, spec, c)}
          </div>
          ${renderPersonalSection(ctx, spec, c, false)}
          ${renderReferencesSection(ctx, spec, c)}
          ${renderSignatureFooter(spec)}
        </div>
      `;
    }

    return `
      <div class="eng-single-classic">
        ${renderHeader(ctx, spec, {})}
        ${renderSummary(ctx, spec, c)}
        ${renderExperience(ctx, spec, c)}
        ${renderEducation(ctx, spec, c)}
        ${renderSkillsSection(ctx, spec, c)}
        ${renderLanguagesSection(ctx, spec, c)}
        ${renderInterestsSection(ctx, spec, c)}
        ${renderPersonalSection(ctx, spec, c, false)}
        ${renderReferencesSection(ctx, spec, c)}
        ${renderSignatureFooter(spec)}
      </div>
    `;
  }

  function render(templateId, rawData, rawSettings, options) {
    const tpl = getById(templateId);
    const spec = tpl.spec || {};
    const ctx = buildContext(rawData, rawSettings);
    const accentToUse =
      options && options.useTemplateAccent
        ? tpl.defaultAccent
        : ctx.settings.accentColor || tpl.defaultAccent;
    const accentVars = buildAccentVars(accentToUse);

    const classes = [
      "a4-sheet",
      `fp-${spec.fontPair || "inter-jakarta"}`,
      `surf-${spec.surface || "pure-white"}`,
      `sb-${spec.sidebarTheme || "dark-slate"}`,
      ctx.settings.density === "compact" ? "is-compact" : ""
    ]
      .filter(Boolean)
      .join(" ");

    return `
      <div class="${classes}" data-template-id="${escapeHtml(tpl.id)}" style="${accentVars}">
        ${renderEngine(ctx, spec)}
      </div>
    `;
  }

  function scaleA4Frame(frameEl, modeOrScale, options) {
    if (!frameEl) return { scale: 1, pageCount: 1, sheetHeight: A4_PX_HEIGHT };
    const sheet = frameEl.querySelector(".a4-sheet");
    if (!sheet) return { scale: 1, pageCount: 1, sheetHeight: A4_PX_HEIGHT };

    // Remove previous dynamic fold lines and page badges BEFORE measuring height
    sheet.querySelectorAll(".cv-page-fold").forEach((el) => el.remove());
    frameEl.querySelectorAll(".cv-thumb-pages-badge").forEach((el) => el.remove());

    const parent = frameEl.parentElement;
    const metrics = measureSheetPages(sheet);
    const naturalW = metrics.naturalW;
    const naturalA4H = metrics.naturalA4H;
    const availableW = parent ? parent.clientWidth : naturalW;

    let scale;
    if (typeof modeOrScale === "number" && modeOrScale > 0) {
      scale = modeOrScale;
    } else {
      scale = Math.min(1.15, Math.max(0.18, availableW / naturalW));
    }

    const pageCount = metrics.pageCount;
    const sheetHeight = pageCount === 1 ? naturalA4H : Math.max(metrics.rawScrollH, naturalA4H);

    frameEl.dataset.pageCount = String(pageCount);
    sheet.classList.toggle("is-single-page", pageCount === 1);
    sheet.classList.toggle("is-multi-page", pageCount > 1);
    sheet.style.setProperty("--cv-print-min-h", `${(pageCount * 296.7).toFixed(1)}mm`);
    sheet.style.transform = `scale(${scale})`;

    frameEl.style.width = `${Math.round(naturalW * scale)}px`;

    if (options && options.clipToFirstPage) {
      frameEl.style.height = `${Math.round(naturalA4H * scale)}px`;
      if (pageCount > 1) {
        const badge = document.createElement("span");
        badge.className = "cv-thumb-pages-badge";
        const unit = global.CVI18n ? global.CVI18n.t("pagesUnit") : "Pages";
        badge.textContent = `${pageCount} ${unit}`;
        frameEl.appendChild(badge);
      }
    } else {
      frameEl.style.height = `${Math.round(sheetHeight * scale)}px`;
      if (options && options.showDynamicFolds && pageCount > 1) {
        const lblPrefix = global.CVI18n ? global.CVI18n.t("endOfPage") : "End of A4 Page";
        for (let p = 1; p < pageCount; p++) {
          const fold = document.createElement("div");
          fold.className = "cv-page-fold";
          fold.style.top = `${p * 297}mm`;
          fold.innerHTML = `<span>${escapeHtml(lblPrefix)} ${p} (${p * 297}mm)</span>`;
          sheet.appendChild(fold);
        }
      }
    }

    return { scale, pageCount, sheetHeight };
  }

  global.CVTemplates = {
    LIST,
    REGIONS,
    ENGINE_LABELS,
    LEAF_CONTENT_SELECTOR,
    getById,
    render,
    scaleA4Frame,
    measureSheetPages,
    escapeHtml
  };
})(window);
