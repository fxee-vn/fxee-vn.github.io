(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const softwareList = Array.isArray(window.SOFTWARE_LIST) ? window.SOFTWARE_LIST : [];

  const ICONS = {
    bolt: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
    layers: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    shield: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>',
    download: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
    check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    arrowRight: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    arrowLeft: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>',
    zoom: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>',
    link: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  };

  // Biểu đồ kỹ thuật tối giản cho 2 phần mềm đang phát triển (FXEE3D & FXEEPROJECT)
  const BLUEPRINT_DIAGRAMS = {
    render: `
      <svg class="bp-diagram-svg" viewBox="0 0 560 170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="14" y="42" width="130" height="86" rx="10" fill="rgba(255,255,255,0.04)" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="79" y="78" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700" font-family="Plus Jakarta Sans,sans-serif">Revit / FXEEBIM</text>
        <text x="79" y="98" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="JetBrains Mono,monospace">CustomExporter</text>

        <path d="M144 85 H214" stroke="#35b5e7" stroke-width="1.6" stroke-dasharray="5 4"/>
        <polygon points="214,80 224,85 214,90" fill="#35b5e7"/>
        <text x="180" y="74" text-anchor="middle" fill="#35b5e7" font-size="9.5" font-family="JetBrains Mono,monospace">Named Pipe</text>

        <rect x="226" y="34" width="150" height="102" rx="10" fill="rgba(124,58,237,0.14)" stroke="#a78bfa" stroke-width="1.6"/>
        <text x="301" y="72" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans,sans-serif">FXEE3D Engine</text>
        <text x="301" y="92" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="JetBrains Mono,monospace">C++17 • DX12 / Vulkan</text>
        <text x="301" y="112" text-anchor="middle" fill="#35b5e7" font-size="10" font-family="JetBrains Mono,monospace">PBR / RTX Ray Tracing</text>

        <path d="M376 85 H422" stroke="#35b5e7" stroke-width="1.6" stroke-dasharray="5 4"/>
        <polygon points="422,80 432,85 422,90" fill="#35b5e7"/>

        <rect x="434" y="42" width="112" height="86" rx="10" fill="rgba(255,255,255,0.04)" stroke="#35b5e7" stroke-width="1.5"/>
        <text x="490" y="78" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700" font-family="Plus Jakarta Sans,sans-serif">60 FPS View</text>
        <text x="490" y="98" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="JetBrains Mono,monospace">Walkthrough &amp; PNG</text>
      </svg>
    `,
    bim: `
      <svg class="bp-diagram-svg" viewBox="0 0 560 170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="16" y="44" width="128" height="82" rx="10" fill="rgba(20,129,240,0.12)" stroke="#1481f0" stroke-width="1.5"/>
        <text x="80" y="78" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700" font-family="Plus Jakarta Sans,sans-serif">Mặt bằng DXF</text>
        <text x="80" y="98" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="JetBrains Mono,monospace">Grid • SSL • Cột/Dầm</text>

        <path d="M144 85 H206" stroke="#35b5e7" stroke-width="1.6"/>
        <polygon points="206,80 216,85 206,90" fill="#35b5e7"/>

        <rect x="218" y="34" width="152" height="102" rx="10" fill="rgba(124,58,237,0.14)" stroke="#a78bfa" stroke-width="1.6"/>
        <text x="294" y="72" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800" font-family="Plus Jakarta Sans,sans-serif">Smart AutoModel</text>
        <text x="294" y="92" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="JetBrains Mono,monospace">Kiểm tra cao độ &amp; giao cắt</text>
        <text x="294" y="112" text-anchor="middle" fill="#34d399" font-size="10" font-family="JetBrains Mono,monospace">Preflight QA Verified</text>

        <path d="M370 85 H422" stroke="#35b5e7" stroke-width="1.6"/>
        <polygon points="422,80 432,85 422,90" fill="#35b5e7"/>

        <rect x="434" y="44" width="110" height="82" rx="10" fill="rgba(255,255,255,0.04)" stroke="#34d399" stroke-width="1.5"/>
        <text x="489" y="78" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700" font-family="Plus Jakarta Sans,sans-serif">Mô hình 3D</text>
        <text x="489" y="98" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="JetBrains Mono,monospace">Kết cấu chuẩn mm</text>
      </svg>
    `,
    gantt: `
      <svg class="bp-diagram-svg" viewBox="0 0 560 170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="120" y1="22" x2="120" y2="150" stroke="rgba(255,255,255,0.16)" stroke-width="1"/>
        <line x1="230" y1="22" x2="230" y2="150" stroke="rgba(255,255,255,0.08)" stroke-dasharray="4 4"/>
        <line x1="340" y1="22" x2="340" y2="150" stroke="rgba(255,255,255,0.08)" stroke-dasharray="4 4"/>
        <line x1="450" y1="22" x2="450" y2="150" stroke="rgba(255,255,255,0.08)" stroke-dasharray="4 4"/>
        <text x="16" y="48" fill="#cbd5e1" font-size="11.5" font-family="Plus Jakarta Sans,sans-serif">1. Phần Móng</text>
        <rect x="128" y="34" width="128" height="20" rx="5" fill="#007668"/>
        <text x="16" y="84" fill="#cbd5e1" font-size="11.5" font-family="Plus Jakarta Sans,sans-serif">2. Khung Thân</text>
        <rect x="242" y="70" width="156" height="20" rx="5" fill="#d9480f"/>
        <path d="M256 44 H266 V70" stroke="#2dd4bf" stroke-width="1.4"/>
        <text x="16" y="120" fill="#cbd5e1" font-size="11.5" font-family="Plus Jakarta Sans,sans-serif">3. Hoàn Thiện</text>
        <rect x="372" y="106" width="146" height="20" rx="5" fill="#1481f0"/>
        <path d="M398 80 H408 V106" stroke="#2dd4bf" stroke-width="1.4"/>
        <text x="128" y="148" fill="#94a3b8" font-size="10" font-family="JetBrains Mono,monospace">Tuần 1</text>
        <text x="236" y="148" fill="#94a3b8" font-size="10" font-family="JetBrains Mono,monospace">Tuần 4</text>
        <text x="346" y="148" fill="#94a3b8" font-size="10" font-family="JetBrains Mono,monospace">Tuần 8</text>
        <text x="456" y="148" fill="#2dd4bf" font-size="10" font-family="JetBrains Mono,monospace">Đường găng CPM</text>
      </svg>
    `,
    scurve: `
      <svg class="bp-diagram-svg" viewBox="0 0 560 170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="48" y1="140" x2="520" y2="140" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>
        <line x1="48" y1="24" x2="48" y2="140" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>
        <path d="M52 138 C150 135, 220 112, 310 68 C385 32, 445 28, 512 26" stroke="#2dd4bf" stroke-width="2.4" fill="none"/>
        <path d="M52 138 C150 136, 230 120, 315 80 C370 54, 410 46, 448 42" stroke="#f97316" stroke-width="2.4" stroke-dasharray="6 4" fill="none"/>
        <circle cx="310" cy="68" r="4.5" fill="#2dd4bf"/>
        <circle cx="315" cy="80" r="4.5" fill="#f97316"/>
        <text x="360" y="114" fill="#2dd4bf" font-size="11" font-family="JetBrains Mono,monospace">— Kế hoạch (Baseline)</text>
        <text x="360" y="132" fill="#f97316" font-size="11" font-family="JetBrains Mono,monospace">-- Thực tế (QTO + BBS)</text>
      </svg>
    `,
  };

  const state = {
    activeSheet: "overview", // "overview" | app.id
    lightboxItems: [],
    lightboxIndex: 0,
  };

  const els = {
    brandLogo: document.getElementById("brand-logo"),
    brandName: document.getElementById("brand-name"),
    brandTagline: document.getElementById("brand-tagline"),
    sheetTabs: document.getElementById("sheet-tabs"),
    sheetTabsMobile: document.getElementById("sheet-tabs-mobile"),
    sheetRoot: document.getElementById("sheet-root"),
    footerNote: document.getElementById("footer-note"),
    footerCopy: document.getElementById("footer-copy"),
    themeToggle: document.getElementById("theme-toggle"),
    lightboxBackdrop: document.getElementById("lightbox-backdrop"),
    lightboxImg: document.getElementById("lightbox-img"),
    lightboxCaption: document.getElementById("lightbox-caption"),
    lightboxClose: document.getElementById("lightbox-close"),
    lightboxPrev: document.getElementById("lightbox-prev"),
    lightboxNext: document.getElementById("lightbox-next"),
    toastContainer: document.getElementById("toast-container"),
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(isoDate) {
    if (!isoDate) return "—";
    const parts = String(isoDate).split("-");
    if (parts.length !== 3) return isoDate;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  function hexToRgba(hex, alpha) {
    if (!hex || !hex.startsWith("#") || hex.length !== 7) {
      return `rgba(20, 129, 240, ${alpha})`;
    }
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function getPrimaryDownload(app) {
    if (!Array.isArray(app.downloads) || app.downloads.length === 0) return null;
    return app.downloads.find((d) => d.primary) || app.downloads[0];
  }

  function renderAppLogoHtml(app) {
    if (app.iconUrl) {
      return `<img src="${escapeHtml(app.iconUrl)}" alt="Logo ${escapeHtml(app.name)}" />`;
    }
    return `<span>${escapeHtml(app.iconText || app.name.slice(0, 2))}</span>`;
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    els.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 180ms ease";
      setTimeout(() => toast.remove(), 200);
    }, 3200);
  }

  // Khởi tạo Header & Footer chung
  function initChrome() {
    const brandName = config.brandName || "FXEE";
    els.brandName.textContent = brandName;
    if (config.brandTagline) els.brandTagline.textContent = config.brandTagline;
    if (config.brandLogoUrl) {
      els.brandLogo.innerHTML = `<img src="${escapeHtml(config.brandLogoUrl)}" alt="${escapeHtml(brandName)}" />`;
    } else if (config.brandMarkHtml) {
      els.brandLogo.innerHTML = config.brandMarkHtml;
    }

    const contactEmail = (config.contact && config.contact.email) || "";
    const headerContactBtn = document.getElementById("header-contact-btn");
    if (headerContactBtn && contactEmail) {
      headerContactBtn.href = `mailto:${contactEmail}`;
      headerContactBtn.title = `Gửi email hỗ trợ: ${contactEmail}`;
    }

    els.footerNote.textContent = config.footerText || "";
    const year = config.copyrightYear || new Date().getFullYear();
    els.footerCopy.textContent = `© ${year} ${brandName}`;
  }

  // Render thanh chuyển Sheet (Desktop + Mobile)
  function renderSheetTabs() {
    const tabs = [
      { id: "overview", label: "Tổng quan", color: "#35b5e7", iconUrl: "" },
      ...softwareList.map((app) => ({
        id: app.id,
        label: app.shortLabel || app.name,
        color: app.accentColor || "#1481f0",
        iconUrl: app.iconUrl || "",
      })),
    ];

    const html = tabs
      .map((t) => {
        const isActive = state.activeSheet === t.id;
        const badgeHtml = t.iconUrl
          ? `<img class="tab-icon" src="${escapeHtml(t.iconUrl)}" alt="" aria-hidden="true" />`
          : `<span class="tab-dot" style="background:${escapeHtml(t.color)};"></span>`;
        return `
          <button
            type="button"
            class="sheet-tab-btn${isActive ? " active" : ""}"
            role="tab"
            aria-selected="${isActive}"
            data-sheet="${escapeHtml(t.id)}"
            style="--tab-accent:${escapeHtml(t.color)}; --tab-glow:${hexToRgba(t.color, 0.35)};"
          >
            ${badgeHtml}
            <span>${escapeHtml(t.label)}</span>
          </button>
        `;
      })
      .join("");

    els.sheetTabs.innerHTML = html;
    els.sheetTabsMobile.innerHTML = html;
  }

  // Render thẻ xem trước Blueprint cho FXEE3D / FXEEPROJECT
  function renderBlueprintCover(app) {
    const bp = app.blueprintPreview || {};
    const metrics = Array.isArray(bp.metrics) ? bp.metrics : [];
    return `
      <div class="blueprint-surface" style="--bp-glow:${hexToRgba(app.accentColor, 0.3)};">
        <div class="blueprint-tag">${escapeHtml(bp.tag || app.name)}</div>
        <h4 class="blueprint-title">${escapeHtml(bp.title || app.tagline)}</h4>
        <div class="blueprint-mini-metrics">
          ${metrics
            .map((m) => `<span class="blueprint-mini-chip">${escapeHtml(m.v)}</span>`)
            .join("")}
        </div>
      </div>
    `;
  }

  // Render bảng so sánh trực diện FXEE vs Phần mềm trả phí / Crack
  function renderComparisonBlock(heading, subheading) {
    const rows = Array.isArray(config.comparisonRows) ? config.comparisonRows : [];
    if (rows.length === 0) return "";
    return `
      <section class="section" id="comparison">
        <div class="container">
          <div class="section-header section-header-center">
            <h2 class="section-title">${escapeHtml(heading)}</h2>
            <p class="section-desc">${escapeHtml(subheading)}</p>
          </div>

          <div class="comparison-table-wrap">
            <div class="comparison-head">
              <div>Tiêu chí đánh giá</div>
              <div class="col-others">Phần mềm trả phí / Bản Crack</div>
              <div class="col-fxee">Hệ sinh thái FXEE (Miễn phí 100%)</div>
            </div>
            ${rows
              .map(
                (r) => `
                <div class="comparison-row">
                  <div class="cmp-criteria">${escapeHtml(r.criteria)}</div>
                  <div class="cmp-others">
                    <span class="cmp-mark" aria-hidden="true">✕</span>
                    <span>${escapeHtml(r.others)}</span>
                  </div>
                  <div class="cmp-fxee">
                    <span class="cmp-mark" aria-hidden="true">✓</span>
                    <span>${escapeHtml(r.fxee)}</span>
                  </div>
                </div>
              `
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  // ==========================================================================
  // SHEET 0: TRANG TỔNG QUAN HỆ SINH THÁI FXEE
  // ==========================================================================
  function renderOverviewSheet() {
    const releasedCount = softwareList.filter((a) => a.status === "released").length;
    const upcomingCount = softwareList.length - releasedCount;

    const heroHighlightsHtml = (config.heroHighlights || [])
      .map(
        (hl) => `
        <div class="hero-hl-card">
          <span class="hero-hl-badge">${escapeHtml(hl.badge)}</span>
          <h3>${escapeHtml(hl.title)}</h3>
          <p>${escapeHtml(hl.desc)}</p>
        </div>
      `
      )
      .join("");

    const cardsHtml = softwareList
      .map((app) => {
        const primaryDl = getPrimaryDownload(app);
        const accent = app.accentColor || "#1481f0";
        const iconBg = hexToRgba(accent, 0.12);
        const shotCount = (app.featureShowcases || []).filter((f) => f.image).length;

        const coverInner = app.coverImage
          ? `
            <img src="${escapeHtml(app.coverImage)}" alt="${escapeHtml(app.coverCaption || app.name)}" loading="lazy" />
            <div class="card-cover-badges">
              <span class="cover-pill cover-pill-mono">${escapeHtml(app.version)}</span>
              <span class="cover-pill">${escapeHtml(app.category)}</span>
            </div>
            <span class="cover-hint">${ICONS.zoom}<span>${shotCount} ảnh thực tế</span></span>
          `
          : `
            ${renderBlueprintCover(app)}
            <div class="card-cover-badges">
              <span class="cover-pill cover-pill-mono cover-pill-coming">COMING SOON</span>
              <span class="cover-pill">${escapeHtml(app.category)}</span>
            </div>
          `;

        return `
          <article class="app-card" style="--card-accent:${escapeHtml(accent)};">
            <button type="button" class="card-cover" data-sheet="${escapeHtml(app.id)}" aria-label="Mở sheet chi tiết ${escapeHtml(app.name)}">
              ${coverInner}
            </button>

            <div class="card-content">
              <div class="card-top">
                <div class="card-identity">
                  <div class="app-icon" style="color:${escapeHtml(accent)};">
                    ${renderAppLogoHtml(app)}
                  </div>
                  <div>
                    <h3 class="card-title">
                      <button type="button" class="card-title-btn" data-sheet="${escapeHtml(app.id)}">
                        ${escapeHtml(app.name)}
                      </button>
                    </h3>
                    <div class="card-meta-sub">
                      <span class="version-pill">${escapeHtml(app.version)}</span>
                      <span>•</span>
                      <span>${escapeHtml(app.fileSize)}</span>
                    </div>
                  </div>
                </div>
                <span class="status-pill ${escapeHtml(app.status)}">${escapeHtml(app.statusLabel)}</span>
              </div>

              <p class="card-desc">${escapeHtml(app.tagline)}</p>

              <ul class="card-highlights">
                ${(app.highlights || [])
                  .map((h) => `<li>${ICONS.check}<span>${escapeHtml(h)}</span></li>`)
                  .join("")}
              </ul>

              <div class="card-actions">
                <button type="button" class="btn btn-brand btn-sm btn-open-sheet" data-sheet="${escapeHtml(app.id)}">
                  <span>Mở Sheet ${escapeHtml(app.shortLabel || app.name)}</span>
                  ${ICONS.arrowRight}
                </button>
                ${
                  primaryDl
                    ? `<a href="${escapeHtml(primaryDl.url)}" class="btn btn-secondary btn-sm" target="_blank" rel="noopener noreferrer" data-dl-toast="${escapeHtml(app.name)}">
                        ${ICONS.download}
                        <span>Tải về</span>
                      </a>`
                    : ""
                }
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    const workflowHtml = (config.workflowSteps || [])
      .map(
        (wf) => `
        <button type="button" class="workflow-card" style="--wf-color:${escapeHtml(wf.color)};" data-sheet="${escapeHtml(wf.appId)}">
          <div class="wf-step-row">
            <span class="wf-num">${escapeHtml(wf.step)}</span>
            <span style="color:var(--text-muted);">${ICONS.arrowRight}</span>
          </div>
          <h3 class="wf-name">${escapeHtml(wf.name)}</h3>
          <div class="wf-role">${escapeHtml(wf.role)}</div>
          <p class="wf-summary">${escapeHtml(wf.summary)}</p>
        </button>
      `
      )
      .join("");

    const pillarsHtml = (config.ecosystemPillars || [])
      .map(
        (p) => `
        <article class="pillar-card">
          <div class="pillar-icon">${ICONS[p.icon] || ICONS.layers}</div>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.description)}</p>
        </article>
      `
      )
      .join("");

    const hubRowsHtml = softwareList
      .map((app) => {
        const primaryDl = getPrimaryDownload(app);
        const accent = app.accentColor || "#1481f0";
        return `
          <div class="hub-row" style="--card-accent:${escapeHtml(accent)};">
            <div class="hub-app">
              <div class="app-icon" style="width:44px;height:44px;padding:4px;color:${escapeHtml(accent)};font-size:12px;">
                ${renderAppLogoHtml(app)}
              </div>
              <div>
                <div class="hub-app-name">${escapeHtml(app.name)}</div>
                <div class="hub-app-cat">${escapeHtml(app.category)}</div>
              </div>
            </div>

            <div>
              <span class="status-pill ${escapeHtml(app.status)}">${escapeHtml(app.statusLabel)}</span>
            </div>

            <div class="hub-meta">${
              app.status === "released"
                ? `${escapeHtml(app.version)} • ${escapeHtml(app.fileSize)}`
                : "Coming Soon"
            }</div>

            <div class="hub-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-sheet="${escapeHtml(app.id)}">
                Xem Sheet
              </button>
              ${
                primaryDl
                  ? `<a href="${escapeHtml(primaryDl.url)}" class="btn btn-brand btn-sm" target="_blank" rel="noopener noreferrer" data-dl-toast="${escapeHtml(app.name)}">
                      ${ICONS.download}
                      <span>Tải ngay</span>
                    </a>`
                  : `<span class="status-pill coming-soon">Coming Soon</span>`
              }
            </div>
          </div>
        `;
      })
      .join("");

    const faqHtml = (config.faqs || [])
      .map(
        (item, idx) => `
        <details class="faq-item"${idx === 0 ? " open" : ""}>
          <summary class="faq-question">
            <span>${escapeHtml(item.question)}</span>
            <svg class="faq-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </summary>
          <div class="faq-answer">${escapeHtml(item.answer)}</div>
        </details>
      `
      )
      .join("");

    const contact = config.contact || {};
    const contactButtons = [];
    if (contact.email) {
      contactButtons.push(
        `<a class="btn btn-primary btn-sm" href="mailto:${escapeHtml(contact.email)}">Email: ${escapeHtml(contact.email)}</a>`
      );
    }
    if (contact.github) {
      contactButtons.push(`<a class="btn btn-secondary btn-sm" href="${escapeHtml(contact.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>`);
    }
    if (contact.facebook) {
      contactButtons.push(`<a class="btn btn-secondary btn-sm" href="${escapeHtml(contact.facebook)}" target="_blank" rel="noopener noreferrer">Facebook</a>`);
    }
    if (contact.zalo) {
      contactButtons.push(`<a class="btn btn-secondary btn-sm" href="${escapeHtml(contact.zalo)}" target="_blank" rel="noopener noreferrer">Zalo</a>`);
    }
    if (contact.youtube) {
      contactButtons.push(`<a class="btn btn-secondary btn-sm" href="${escapeHtml(contact.youtube)}" target="_blank" rel="noopener noreferrer">YouTube</a>`);
    }

    return `
      <div class="sheet-page">
        <section class="hero">
          <div class="container hero-inner">
            <div class="hero-badge">
              <span class="badge-dot" aria-hidden="true"></span>
              <span>${escapeHtml(config.heroBadge)}</span>
            </div>
            <h1 class="hero-title">${escapeHtml(config.heroTitle)}</h1>
            <p class="hero-subtitle">${escapeHtml(config.heroSubtitle)}</p>

            <div class="hero-actions">
              <a href="#ecosystem-products" class="btn btn-primary">
                <span>Khám phá 5 phần mềm FXEE</span>
                ${ICONS.arrowRight}
              </a>
              <a href="#download-hub" class="btn btn-secondary">
                ${ICONS.download}
                <span>Bảng tải nhanh chính chủ</span>
              </a>
            </div>

            <div class="hero-stats">
              <div class="stat-item">
                <span class="stat-value">Miễn phí 100%</span>
                <span class="stat-label">An toàn pháp lý • Không Crack</span>
              </div>
              <div class="stat-divider" aria-hidden="true"></div>
              <div class="stat-item">
                <span class="stat-value">Đọc &amp; ghi DWG 100%</span>
                <span class="stat-label">Lệnh giống hệt AutoCAD</span>
              </div>
              <div class="stat-divider" aria-hidden="true"></div>
              <div class="stat-item">
                <span class="stat-value">${releasedCount} Đã phát hành</span>
                <span class="stat-label">${upcomingCount} Coming Soon</span>
              </div>
            </div>

            ${heroHighlightsHtml ? `<div class="hero-highlights-grid">${heroHighlightsHtml}</div>` : ""}
          </div>
        </section>

        <!-- 5 phần mềm trong Hệ sinh thái -->
        <section class="section" id="ecosystem-products">
          <div class="container">
            <div class="section-header">
              <div>
                <h2 class="section-title">5 phần mềm trong Hệ sinh thái FXEE</h2>
                <p class="section-desc">Bấm vào từng phần mềm để mở Sheet giới thiệu chi tiết kèm ảnh chụp thực tế cho từng tính năng nổi bật.</p>
              </div>
            </div>
            <div class="ecosystem-cards-grid">${cardsHtml}</div>
          </div>
        </section>

        <!-- So sánh trực diện: Miễn phí & An toàn pháp lý vs Tốn phí / Crack -->
        ${renderComparisonBlock(
          "Tại sao Kỹ sư & Doanh nghiệp chuyển sang FXEE?",
          "Miễn phí 100%, xóa bỏ hoàn toàn rủi ro pháp lý từ phần mềm crack và thay thế AutoCAD liền mạch không mất thời gian làm quen."
        )}

        <!-- Quy trình liên thông 5 bước -->
        <section class="section section-subtle" id="workflow">
          <div class="container">
            <div class="section-header section-header-center">
              <h2 class="section-title">Quy trình liên thông khép kín cho Kỹ sư</h2>
              <p class="section-desc">Mỗi phần mềm giải quyết trọn vẹn một mắt xích và kết nối dữ liệu mượt mà với nhau trong toàn bộ vòng đời dự án.</p>
            </div>
            <div class="workflow-grid">${workflowHtml}</div>
            <div class="pillars-grid">${pillarsHtml}</div>
          </div>
        </section>

        <!-- Bảng tải nhanh -->
        <section class="section" id="download-hub">
          <div class="container container-narrow">
            <div class="section-header section-header-center">
              <h2 class="section-title">Trung tâm tải về chính chủ</h2>
              <p class="section-desc">Toàn bộ phiên bản mới nhất của Hệ sinh thái FXEE dành cho Windows 64-bit.</p>
            </div>
            <div class="download-hub-table">${hubRowsHtml}</div>
          </div>
        </section>

        <!-- FAQ -->
        <section class="section section-subtle" id="faq">
          <div class="container container-narrow">
            <div class="section-header section-header-center">
              <h2 class="section-title">Câu hỏi thường gặp</h2>
              <p class="section-desc">Giải đáp nhanh về cài đặt, tương thích mô-đun và lộ trình phát triển.</p>
            </div>
            <div class="faq-list">${faqHtml}</div>
          </div>
        </section>

        <!-- Liên hệ -->
        <section class="section" id="contact">
          <div class="container container-narrow">
            <div class="contact-card">
              <h2 class="contact-title">${escapeHtml(contact.heading || "Liên hệ & Hỗ trợ")}</h2>
              <p class="contact-desc">${escapeHtml(contact.description || "")}</p>
              <div class="contact-links">${contactButtons.join("")}</div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  // ==========================================================================
  // SHEET CHI TIẾT CHO TỪNG PHẦN MỀM
  // ==========================================================================
  function collectAppLightboxImages(app) {
    const list = [];
    const seen = new Set();
    const pushIfNew = (src, caption) => {
      if (!src || seen.has(src)) return;
      seen.add(src);
      list.push({ src, caption: caption || app.name });
    };
    if (app.coverImage) pushIfNew(app.coverImage, app.coverCaption);
    (app.featureShowcases || []).forEach((f) => {
      if (f.image) pushIfNew(f.image, f.imageCaption || f.title);
    });
    (app.galleryExtras || []).forEach((g) => {
      if (g.src) pushIfNew(g.src, g.caption);
    });
    return list;
  }

  function renderProductSheet(app) {
    const accent = app.accentColor || "#1481f0";
    const iconBg = hexToRgba(accent, 0.13);
    const primaryDl = getPrimaryDownload(app);
    const allImages = collectAppLightboxImages(app);

    const appIndex = softwareList.findIndex((a) => a.id === app.id);
    const prevApp = appIndex > 0 ? softwareList[appIndex - 1] : null;
    const nextApp = appIndex < softwareList.length - 1 ? softwareList[appIndex + 1] : null;

    // Hero visual: ảnh chụp thực tế hoặc khung kỹ thuật cho sản phẩm đang phát triển
    const heroVisualHtml = app.coverImage
      ? `
        <div class="sheet-hero-visual">
          <button type="button" class="visual-shot-btn" data-zoom-src="${escapeHtml(app.coverImage)}">
            <img src="${escapeHtml(app.coverImage)}" alt="${escapeHtml(app.coverCaption || app.name)}" />
          </button>
          <div class="visual-caption-bar">
            <span>${escapeHtml(app.coverCaption || "Ảnh chụp thực tế " + app.name)}</span>
            <span class="zoom-label">${ICONS.zoom}<span>Phóng to</span></span>
          </div>
        </div>
      `
      : `
        <div class="sheet-hero-visual">
          <div class="blueprint-surface" style="min-height:280px; --bp-glow:${hexToRgba(accent, 0.34)};">
            <div class="blueprint-tag">${escapeHtml(app.blueprintPreview ? app.blueprintPreview.tag : app.name)}</div>
            <h3 class="blueprint-title" style="font-size:19px;">${escapeHtml(app.blueprintPreview ? app.blueprintPreview.title : app.tagline)}</h3>
            <p style="margin:0 0 16px;font-size:13.5px;color:#cbd5e1;line-height:1.6;position:relative;">
              ${escapeHtml(app.blueprintPreview ? app.blueprintPreview.subtitle : "")}
            </p>
            <div class="blueprint-mini-metrics">
              ${((app.blueprintPreview && app.blueprintPreview.metrics) || [])
                .map((m) => `<span class="blueprint-mini-chip"><strong>${escapeHtml(m.k)}:</strong> ${escapeHtml(m.v)}</span>`)
                .join("")}
            </div>
          </div>
        </div>
      `;

    // Các khối tính năng nổi bật kèm hình ảnh thực tế
    const featuresHtml = (app.featureShowcases || [])
      .map((feat, idx) => {
        const reversedClass = idx % 2 === 1 ? " is-reversed" : "";
        let mediaHtml = "";

        if (feat.image) {
          mediaHtml = `
            <div class="feature-media">
              <button type="button" class="visual-shot-btn" data-zoom-src="${escapeHtml(feat.image)}">
                <img src="${escapeHtml(feat.image)}" alt="${escapeHtml(feat.imageCaption || feat.title)}" loading="lazy" />
              </button>
              <div class="visual-caption-bar">
                <span>${escapeHtml(feat.imageCaption || feat.title)}</span>
                <span class="zoom-label">${ICONS.zoom}<span>Phóng to</span></span>
              </div>
            </div>
          `;
        } else if (feat.blueprintCard) {
          const svgMarkup = BLUEPRINT_DIAGRAMS[feat.blueprintCard.diagramType] || BLUEPRINT_DIAGRAMS.render;
          mediaHtml = `
            <div class="feature-media">
              <div class="blueprint-diagram-box">
                <div class="bp-header">
                  <span class="bp-code">${escapeHtml(feat.blueprintCard.label)}</span>
                  <span class="bp-status">${escapeHtml(app.statusLabel)}</span>
                </div>
                ${svgMarkup}
                <p class="bp-note">${escapeHtml(feat.blueprintCard.caption)}</p>
              </div>
            </div>
          `;
        }

        return `
          <article class="feature-row${reversedClass}">
            <div class="feature-text">
              <span class="feature-badge">${escapeHtml(feat.badge)}</span>
              <h3 class="feature-title">${escapeHtml(feat.title)}</h3>
              <p class="feature-desc">${escapeHtml(feat.description)}</p>
              <ul class="feature-bullets">
                ${(feat.bullets || [])
                  .map((b) => `<li>${ICONS.check}<span>${escapeHtml(b)}</span></li>`)
                  .join("")}
              </ul>
            </div>
            ${mediaHtml}
          </article>
        `;
      })
      .join("");

    // Tính năng bổ sung & bảng so sánh (nếu có)
    const extraCapHtml =
      Array.isArray(app.extraCapabilities) && app.extraCapabilities.length > 0
        ? `
          <div class="extra-cap-grid">
            ${app.extraCapabilities
              .map(
                (cap) => `
                <article class="extra-cap-card">
                  <h3>${escapeHtml(cap.title)}</h3>
                  <p>${escapeHtml(cap.desc)}</p>
                </article>
              `
              )
              .join("")}
          </div>
        `
        : "";

    const extraGalleryHtml =
      Array.isArray(app.galleryExtras) && app.galleryExtras.length > 0
        ? app.galleryExtras
            .map(
              (g) => `
              <div class="extra-gallery-card">
                <button type="button" class="visual-shot-btn" data-zoom-src="${escapeHtml(g.src)}">
                  <img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.caption)}" loading="lazy" />
                </button>
                <div class="visual-caption-bar">
                  <span>${escapeHtml(g.caption)}</span>
                  <span class="zoom-label">${ICONS.zoom}<span>Phóng to</span></span>
                </div>
              </div>
            `
            )
            .join("")
        : "";

    // Khối tải về hoặc thông báo đang phát triển
    const downloadsBlockHtml =
      Array.isArray(app.downloads) && app.downloads.length > 0
        ? `
          <div class="download-list">
            ${app.downloads
              .map(
                (dl) => `
                <div class="download-row${dl.primary ? " is-primary" : ""}">
                  <div class="download-info">
                    <span class="download-label">${escapeHtml(dl.label)}</span>
                    <div class="download-sub">
                      ${dl.platform ? `<span>${escapeHtml(dl.platform)}</span>` : ""}
                      ${dl.format ? `<span>• ${escapeHtml(dl.format)}</span>` : ""}
                      ${dl.size ? `<span>• ${escapeHtml(dl.size)}</span>` : ""}
                      ${
                        dl.sha256
                          ? `<button type="button" class="checksum-btn" data-checksum="${escapeHtml(dl.sha256)}">Copy SHA-256</button>`
                          : ""
                      }
                    </div>
                  </div>
                  <a
                    href="${escapeHtml(dl.url)}"
                    class="btn ${dl.primary ? "btn-brand" : "btn-secondary"} btn-sm"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-dl-toast="${escapeHtml(app.name)}"
                  >
                    ${ICONS.download}
                    <span>Tải xuống</span>
                  </a>
                </div>
              `
              )
              .join("")}
          </div>
        `
        : `
          <div class="upcoming-banner">
            <strong>${escapeHtml(app.statusLabel)}:</strong> ${escapeHtml(app.upcomingNote || "Phiên bản tải về sẽ sớm được phát hành.")}
          </div>
        `;

    const changelogHtml =
      Array.isArray(app.changelog) && app.changelog.length > 0
        ? `
          <div>
            <h3 style="margin:0 0 10px;font-size:15px;font-weight:700;">Nhật ký phát triển &amp; phiên bản</h3>
            <ul class="changelog-list">
              ${app.changelog.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
            </ul>
          </div>
        `
        : "";

    return `
      <div
        class="sheet-page"
        style="--card-accent:${escapeHtml(accent)}; --sheet-glow:${hexToRgba(accent, 0.14)}; --sheet-soft:${hexToRgba(accent, 0.12)};"
      >
        <!-- Thanh điều hướng phụ của Sheet -->
        <div class="sheet-topbar">
          <div class="container sheet-topbar-inner">
            <button type="button" class="back-btn" data-sheet="overview">
              ${ICONS.arrowLeft}
              <span>Tổng quan Hệ sinh thái FXEE</span>
            </button>

            <div style="display:flex;align-items:center;gap:8px;">
              ${
                allImages.length > 0
                  ? `<button type="button" class="back-btn" data-zoom-src="${escapeHtml(allImages[0].src)}">
                      ${ICONS.zoom}
                      <span>Xem toàn bộ ${allImages.length} ảnh thực tế</span>
                    </button>`
                  : ""
              }
              <button type="button" class="back-btn" id="copy-sheet-link-btn">
                ${ICONS.link}
                <span>Sao chép link Sheet</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Hero riêng của phần mềm -->
        <section class="sheet-hero">
          <div class="container">
            <div class="sheet-hero-grid">
              <div>
                <div class="sheet-hero-identity">
                  <div class="app-icon sheet-hero-logo" style="color:${escapeHtml(accent)};">
                    ${renderAppLogoHtml(app)}
                  </div>
                  <div>
                    <div class="sheet-hero-badges">
                      <span class="status-pill ${escapeHtml(app.status)}">${escapeHtml(app.statusLabel)}</span>
                      <span class="version-pill">${escapeHtml(app.version)}</span>
                      <span class="version-pill">${escapeHtml(app.category)}</span>
                    </div>
                    <h1 class="sheet-hero-title">${escapeHtml(app.name)}</h1>
                  </div>
                </div>

                <p class="sheet-hero-tagline">${escapeHtml(app.tagline)}</p>
                <p class="sheet-hero-desc">${escapeHtml(app.description)}</p>

                <div class="sheet-hero-cta">
                  ${
                    primaryDl
                      ? `<a href="${escapeHtml(primaryDl.url)}" class="btn btn-brand" target="_blank" rel="noopener noreferrer" data-dl-toast="${escapeHtml(app.name)}">
                          ${ICONS.download}
                          <span>Tải ${escapeHtml(app.name)} (${escapeHtml(app.version)})</span>
                        </a>`
                      : `<a href="#sheet-downloads" class="btn btn-secondary">
                          <span>Coming Soon — Sẽ ra mắt sau</span>
                        </a>`
                  }
                  <a href="#sheet-features" class="btn btn-secondary">
                    <span>Xem tính năng nổi bật</span>
                  </a>
                </div>
              </div>

              ${heroVisualHtml}
            </div>

            <!-- 4 thông số nhanh -->
            <div class="specs-strip">
              ${(app.quickSpecs || [])
                .map(
                  (sp) => `
                  <div class="spec-box">
                    <span class="spec-label">${escapeHtml(sp.label)}</span>
                    <span class="spec-value">${escapeHtml(sp.value)}</span>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
        </section>

        <!-- Tính năng nổi bật kèm hình ảnh thực tế -->
        <section class="section" id="sheet-features">
          <div class="container">
            <div class="section-header">
              <div>
                <h2 class="section-title">Tính năng nổi bật của ${escapeHtml(app.name)}</h2>
                <p class="section-desc">
                  ${
                    allImages.length > 0
                      ? "Từng nhóm tính năng đi kèm ảnh chụp giao diện thực tế — bấm vào bất kỳ ảnh nào để phóng to xem chi tiết."
                      : "Kiến trúc kỹ thuật và các nhóm tính năng trọng tâm đang được hoàn thiện cho phiên bản ra mắt."
                  }
                </p>
              </div>
            </div>

            <div class="feature-showcase-list">${featuresHtml}</div>
          </div>
        </section>

        <!-- Khả năng bổ trợ & ảnh tổng hợp -->
        ${
          extraCapHtml || extraGalleryHtml
            ? `
            <section class="section section-subtle">
              <div class="container">
                <div class="section-header">
                  <div>
                    <h2 class="section-title">Điểm mạnh bổ trợ khác</h2>
                    <p class="section-desc">Những tiện ích giúp tối ưu quy trình làm việc thực tế hằng ngày.</p>
                  </div>
                </div>
                ${extraCapHtml}
                ${extraGalleryHtml}
              </div>
            </section>
          `
            : ""
        }

        <!-- Bảng so sánh riêng cho FXEECAD (nếu bật showComparison) -->
        ${
          app.showComparison
            ? renderComparisonBlock(
                "So sánh FXEECAD với AutoCAD trả phí & bản Crack",
                "Miễn phí 100%, hợp pháp tuyệt đối, đọc ghi DWG chuẩn xác và giữ trọn hệ thống lệnh quen thuộc của AutoCAD."
              )
            : ""
        }

        <!-- Tải về, Yêu cầu hệ thống & Nhật ký phiên bản -->
        <section class="section" id="sheet-downloads">
          <div class="container container-narrow">
            <div class="section-header">
              <div>
                <h2 class="section-title">${
                  app.status === "released" ? "Tải về &amp; Thông tin phiên bản" : "Trạng thái phát hành"
                }</h2>
                <p class="section-desc">${
                  app.releaseDate
                    ? `Cập nhật gần nhất: ${escapeHtml(formatDate(app.releaseDate))} • Giấy phép: ${escapeHtml(app.license)}`
                    : `Trạng thái: Coming Soon • Sẽ ra mắt trong thời gian tới`
                }</p>
              </div>
            </div>

            <div class="sheet-download-panel">
              ${downloadsBlockHtml}
              ${
                app.systemRequirements
                  ? `<p class="sys-req"><strong>Yêu cầu hệ thống:</strong> ${escapeHtml(app.systemRequirements)}</p>`
                  : ""
              }
              ${changelogHtml}
            </div>
          </div>
        </section>

        <!-- Chuyển nhanh giữa các Sheet -->
        <div class="sheet-pager">
          <div class="container sheet-pager-inner">
            ${
              prevApp
                ? `<button type="button" class="btn btn-secondary btn-sm" data-sheet="${escapeHtml(prevApp.id)}">
                    ${ICONS.arrowLeft}
                    <span>Sheet trước: ${escapeHtml(prevApp.name)}</span>
                  </button>`
                : `<button type="button" class="btn btn-secondary btn-sm" data-sheet="overview">
                    ${ICONS.arrowLeft}
                    <span>Trang Tổng quan</span>
                  </button>`
            }

            <button type="button" class="btn btn-secondary btn-sm" data-sheet="overview">
              <span>Tất cả 5 phần mềm FXEE</span>
            </button>

            ${
              nextApp
                ? `<button type="button" class="btn btn-brand btn-sm" data-sheet="${escapeHtml(nextApp.id)}">
                    <span>Sheet tiếp: ${escapeHtml(nextApp.name)}</span>
                    ${ICONS.arrowRight}
                  </button>`
                : `<button type="button" class="btn btn-brand btn-sm" data-sheet="overview">
                    <span>Quay về Tổng quan</span>
                    ${ICONS.arrowRight}
                  </button>`
            }
          </div>
        </div>
      </div>
    `;
  }

  // Điều hướng Sheet + cập nhật Hash & Title
  function setActiveSheet(sheetId, updateHash) {
    const validApp = softwareList.find((a) => a.id === sheetId);
    const target = validApp ? validApp.id : "overview";
    state.activeSheet = target;

    renderSheetTabs();

    if (target === "overview") {
      document.title = `${config.brandName || "FXEE"} — Hệ sinh thái phần mềm kỹ thuật (FXEECAD, FXEEPDF, FXEEREBAR, FXEE3D, FXEEPROJECT)`;
      els.sheetRoot.innerHTML = renderOverviewSheet();
    } else {
      document.title = `${validApp.name} (${validApp.version}) — Hệ sinh thái ${config.brandName || "FXEE"}`;
      els.sheetRoot.innerHTML = renderProductSheet(validApp);
    }

    if (updateHash !== false) {
      const nextHash = `#${target}`;
      if (window.location.hash !== nextHash) {
        try {
          window.history.pushState(null, "", nextHash);
        } catch (e) {
          window.location.hash = target;
        }
      }
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Lightbox xem ảnh phóng to
  function openLightboxForSrc(src) {
    const currentApp = softwareList.find((a) => a.id === state.activeSheet);
    let items = [];
    if (currentApp) {
      items = collectAppLightboxImages(currentApp);
    } else {
      softwareList.forEach((app) => {
        if (app.coverImage) items.push({ src: app.coverImage, caption: app.coverCaption || app.name });
      });
    }
    const startIndex = Math.max(0, items.findIndex((it) => it.src === src));
    if (items.length === 0) items = [{ src, caption: "" }];

    state.lightboxItems = items;
    state.lightboxIndex = startIndex;
    renderLightboxSlide();
    els.lightboxBackdrop.hidden = false;
    document.body.classList.add("modal-open");
    els.lightboxClose.focus();
  }

  function renderLightboxSlide() {
    const current = state.lightboxItems[state.lightboxIndex];
    if (!current) return;
    els.lightboxImg.src = current.src;
    els.lightboxImg.alt = current.caption || "";
    const prefix =
      state.lightboxItems.length > 1
        ? `(${state.lightboxIndex + 1}/${state.lightboxItems.length}) `
        : "";
    els.lightboxCaption.textContent = prefix + (current.caption || "");
    const multi = state.lightboxItems.length > 1;
    els.lightboxPrev.hidden = !multi;
    els.lightboxNext.hidden = !multi;
  }

  function closeLightbox() {
    if (els.lightboxBackdrop.hidden) return;
    els.lightboxBackdrop.hidden = true;
    els.lightboxImg.src = "";
    document.body.classList.remove("modal-open");
  }

  function stepLightbox(delta) {
    if (state.lightboxItems.length <= 1) return;
    state.lightboxIndex =
      (state.lightboxIndex + delta + state.lightboxItems.length) % state.lightboxItems.length;
    renderLightboxSlide();
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme-preference", next);
    } catch (e) {
      // Bỏ qua nếu trình duyệt chặn
    }
  }

  function resolveHashToSheet() {
    const raw = (window.location.hash || "").replace(/^#/, "").trim();
    if (!raw || raw === "overview" || raw === "top") return "overview";
    // Hỗ trợ tương thích link cũ dạng #app=fxeecad
    const cleaned = raw.startsWith("app=") ? decodeURIComponent(raw.slice(4)) : raw;
    if (softwareList.some((a) => a.id === cleaned)) return cleaned;
    return "overview";
  }

  function bindEvents() {
    els.themeToggle.addEventListener("click", toggleTheme);

    // Chuyển sheet khi bấm bất kỳ nút/thẻ nào có data-sheet
    document.addEventListener("click", (e) => {
      const sheetTrigger = e.target.closest("[data-sheet]");
      if (sheetTrigger) {
        e.preventDefault();
        setActiveSheet(sheetTrigger.getAttribute("data-sheet"), true);
        return;
      }

      const brandLink = e.target.closest("#brand-home-link");
      if (brandLink) {
        e.preventDefault();
        setActiveSheet("overview", true);
        return;
      }

      const zoomBtn = e.target.closest("[data-zoom-src]");
      if (zoomBtn) {
        openLightboxForSrc(zoomBtn.getAttribute("data-zoom-src"));
        return;
      }

      const copyBtn = e.target.closest("#copy-sheet-link-btn");
      if (copyBtn) {
        const url = window.location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(() => {
            showToast("Đã sao chép đường dẫn của Sheet này.");
          });
        } else {
          showToast("Hãy sao chép đường dẫn trên thanh địa chỉ trình duyệt.");
        }
        return;
      }

      const checksumBtn = e.target.closest("[data-checksum]");
      if (checksumBtn) {
        const hash = checksumBtn.getAttribute("data-checksum");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(hash).then(() => {
            showToast("Đã sao chép mã SHA-256.");
          });
        } else {
          showToast(`SHA-256: ${hash}`);
        }
        return;
      }

      const dlLink = e.target.closest("[data-dl-toast]");
      if (dlLink) {
        showToast(`Đang mở trang tải chính chủ cho ${dlLink.getAttribute("data-dl-toast")}...`);
      }
    });

    // Hỗ trợ nút Back / Forward của trình duyệt
    window.addEventListener("hashchange", () => {
      const target = resolveHashToSheet();
      if (target !== state.activeSheet) {
        setActiveSheet(target, false);
      }
    });

    // Lightbox controls
    els.lightboxClose.addEventListener("click", closeLightbox);
    els.lightboxPrev.addEventListener("click", () => stepLightbox(-1));
    els.lightboxNext.addEventListener("click", () => stepLightbox(1));
    els.lightboxBackdrop.addEventListener("click", (e) => {
      if (e.target === els.lightboxBackdrop) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!els.lightboxBackdrop.hidden) {
        if (e.key === "Escape") closeLightbox();
        else if (e.key === "ArrowLeft") stepLightbox(-1);
        else if (e.key === "ArrowRight") stepLightbox(1);
      }
    });
  }

  initChrome();
  bindEvents();
  setActiveSheet(resolveHashToSheet(), false);
})();
