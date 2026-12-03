/**
 * ============================================================================
 * APP.JS — BILINGUAL PORTFOLIO (VIE | ENG), AUTO-SLIDE CAROUSEL & CASE MODAL
 * Tự động đọc dữ liệu từ data.js (VIE) và data-en.js (ENG).
 * ============================================================================
 */

(function () {
  const DATA_VI = window.PORTFOLIO_DATA;
  const DATA_EN = window.PORTFOLIO_DATA_EN;
  if (!DATA_VI) return;

  const UI_VI = {
    pageTitle: "Khánh Linh — Brand Executive Portfolio",
    navProjects: "Dự án đã thực hiện",
    navRoles: "Vai trò đảm nhiệm",
    navExperience: "Kinh nghiệm & Học vấn",
    navContact: "Liên hệ",
    navCta: "Kết nối ngay",
    mobileProjects: "Các dự án đã thực hiện",
    mobileRoles: "Các vai trò đã đảm nhiệm",
    mobileExperience: "Kinh nghiệm & Học vấn",
    mobileContact: "Liên hệ ứng tuyển",
    heroBtnProjects: "Xem các dự án",
    heroBtnRoles: "Các vai trò đảm nhiệm",
    heroBtnCopyEmail: "Copy Email",
    heroBtnCv: "Tải CV (PDF) ↓",
    cvFilename: "CV-Trinh-Khanh-Linh.pdf",
    avatarSub: "Brand Executive • Thạc sĩ QTKD",
    projectsEyebrow: "PHẦN 1 • GẦN NHẤT → LÂU NHẤT",
    projectsTitleHtml: "Các dự án <em>đã thực hiện</em>",
    carouselHint: "Tự động lướt • Di chuột để dừng • Click dự án xem chi tiết",
    cardCta: "Xem chi tiết ↗",
    rolesEyebrow: "PHẦN 2 • NĂNG LỰC THỰC CHIẾN",
    rolesTitleScribble: "Các vai trò",
    rolesTitleEm: "đã đảm nhiệm",
    expEyebrow: "HÀNH TRÌNH NGHỀ NGHIỆP",
    expTitleHtml: "Kinh nghiệm <em>làm việc</em>",
    eduEyebrow: "NỀN TẢNG HỌC THUẬT",
    eduTitle: "Học vấn",
    toolsLabel: "KỸ NĂNG & CÔNG CỤ",
    careerGoalLabel: "ĐỊNH HƯỚNG NGHỀ NGHIỆP",
    careerGoalHtml:
      "Tìm kiếm cơ hội ở vị trí <strong>Brand Executive</strong> — nơi tôi có thể kết hợp nền tảng Thạc sĩ Quản trị Kinh doanh, tư duy Content storytelling và khả năng thống nhất hình ảnh thương hiệu đa điểm chạm để tạo tăng trưởng bền vững.",
    closingQuoteHtml:
      "“Cảm ơn Quý anh chị đã dành thời gian xem qua hồ sơ của tôi.<br />Rất mong có cơ hội đồng hành và tạo nên những dấu ấn thương hiệu ý nghĩa cùng Quý công ty!”",
    closingRoleNote: "Khánh Linh • Ứng tuyển vị trí Brand Executive",
    emailLabel: "EMAIL",
    phoneLabel: "ĐIỆN THOẠI",
    copyLabel: "Copy",
    copiedToast: "Đã copy email: ",
    backToTop: "Lên đầu trang ↑",
    footerCopy: "Khánh Linh — Brand Executive Portfolio.",
    modalClose: "Đóng",
    modalOrderPrefix: "DỰ ÁN ",
    modalBack: "← Quay lại danh sách",
    modalNextPrefix: "Dự án tiếp theo: ",
    zoomHint: "Phóng to ⤢",
    metaBrand: "Thương hiệu / Dự án",
    metaRole: "Vai trò của tôi",
    metaCompany: "Đơn vị",
    metaPeriod: "Thời gian",
    metaFormat: "Định dạng",
    metaCategory: "Phân loại",
    secResultsLabel: "01 • KẾT QUẢ ĐẠT ĐƯỢC",
    secResultsTitle: "Tác động & Chỉ số nổi bật",
    secRoleLabel: "02 • VAI TRÒ & PHẠM VI ĐÓNG GÓP CỦA TÔI",
    secRoleTitle: "Những hạng mục tôi trực tiếp đảm nhiệm",
    secTimelineLabel: "03 • TIMELINE TRIỂN KHAI DỰ ÁN",
    secTimelineTitle: "Hành trình triển khai từng chặng",
    secProcessLabel: "03 • BỐI CẢNH & CÁCH TÔI THỰC THI",
    secProcessTitle: "Bài toán thương hiệu & Quy trình triển khai",
    secContextTitle: "Bối cảnh (Context)",
    secObjectiveTitle: "Mục tiêu (Objective)",
    secGalleryLabel: "04 • HÌNH ẢNH & VIDEO MINH CHỨNG (NHẤN ẢNH ĐỂ PHÓNG TO)",
    secGalleryTitle: "Vai trò gắn liền với từng sản phẩm & sự kiện",
    proofPrefix: "Đóng góp của tôi • ",
    pdfSec1Label: "01 • BÀI TOÁN THƯƠNG HIỆU",
    pdfSec1Title: "Bối cảnh & Mục tiêu chiến dịch",
    pdfSec2Label: "02 • TÀI LIỆU IMC PLAN ĐẦY ĐỦ (PDF)",
    pdfOpenFull: "Mở xem PDF toàn màn hình ↗",
    pdfDownload: "Tải file PDF xuống ↓",
    youtubeOpen: "Mở trên YouTube ↗"
  };

  let currentLang = localStorage.getItem("portfolio_lang") === "en" && DATA_EN ? "en" : "vi";
  let data = currentLang === "en" ? DATA_EN : DATA_VI;
  let ui = currentLang === "en" ? DATA_EN.ui : UI_VI;
  let currentModalProjectId = null;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRichText(str) {
    return escapeHtml(str).replace(
      /\*\*(.+?)\*\*/g,
      '<mark class="metric-highlight">$1</mark>'
    );
  }

  // Cập nhật các nhãn tĩnh theo ngôn ngữ
  function applyUiStrings() {
    document.documentElement.lang = currentLang;
    document.title = ui.pageTitle;
    $$("[data-ui]").forEach((el) => {
      const key = el.dataset.ui;
      if (ui[key] !== undefined) el.textContent = ui[key];
    });
    $$("[data-ui-html]").forEach((el) => {
      const key = el.dataset.uiHtml;
      if (ui[key] !== undefined) el.innerHTML = ui[key];
    });
    $$(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  // 1. RENDER HERO & ARCH-FRAME PROFILE
  function renderHero() {
    const p = data.profile;
    $("#brandMark").textContent = p.brandMark;
    $("#availabilityText").textContent = p.availability;
    $("#heroEyebrow").textContent = p.eyebrow;
    $("#heroSub").innerHTML = formatRichText(p.heroSubheadline);
    $("#heroHashtag").textContent = p.hashtag;
    $("#heroPhilosophy").textContent = p.philosophy;

    $("#heroTitle").innerHTML = p.heroHeadline
      .map(
        (line) =>
          `<span class="hero-line-mask"><span class="hero-line-text">${escapeHtml(line)}</span></span>`
      )
      .join("");

    const cvBtn = $("#cvDownloadBtn");
    if (p.cvLink) {
      cvBtn.href = p.cvLink;
      cvBtn.setAttribute("download", ui.cvFilename);
      cvBtn.hidden = false;
    } else {
      cvBtn.hidden = true;
    }

    const portraitCard = $("#portraitCard");
    if (p.avatarImage) {
      portraitCard.classList.add("has-photo");
      portraitCard.innerHTML = `
        <img src="${escapeHtml(p.avatarImage)}" alt="${escapeHtml(p.fullName)} — ${escapeHtml(p.targetRole)}" />
        <div class="portrait-photo-caption">
          <div>
            <strong>${escapeHtml(p.fullName)}</strong>
            <div style="font-size:0.82rem;color:var(--ink-soft)">${escapeHtml(ui.avatarSub)}</div>
          </div>
          <span class="hashtag-pill">${escapeHtml(p.hashtag)}</span>
        </div>
      `;
    }

    $("#contactEmailText").textContent = p.email;
    const phoneLink = $("#contactPhoneLink");
    phoneLink.href = `tel:${p.phone.replace(/\s+/g, "")}`;
    phoneLink.textContent = p.phone.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3");
    $("#footerYear").textContent = new Date().getFullYear();
  }

  // 2. AUTO-SLIDE CAROUSEL (1 lần khởi tạo loop, cập nhật mượt khi đổi ngôn ngữ)
  let carouselInitialized = false;
  let isPaused = false;
  let resumeTimer = null;
  let lastTime = performance.now();

  function pauseTemporarily(ms = 2200) {
    isPaused = true;
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => {
      isPaused = false;
      lastTime = performance.now();
    }, ms);
  }

  function renderProjects() {
    const track = $("#projectsList");
    track.className = "projects-carousel-track is-auto-slide";

    const renderCard = (proj) => {
      const themeClass = `theme-${proj.pastelTheme || "sage"}`;
      const thumbSrc = proj.coverImage || (proj.thumbImages && proj.thumbImages[0]?.src) || "";

      return `
        <article
          class="project-thumb-card ${themeClass}"
          data-project-id="${escapeHtml(proj.id)}"
          tabindex="0"
          role="button"
          aria-label="${escapeHtml(proj.title)}"
        >
          <div class="project-thumb-media">
            <img src="${escapeHtml(thumbSrc)}" alt="${escapeHtml(proj.title)}" loading="lazy" />
            <span class="project-thumb-badge">${escapeHtml(proj.period)}</span>
            <span class="project-thumb-cta" aria-hidden="true">${escapeHtml(ui.cardCta)}</span>
          </div>
          <div class="project-thumb-caption">
            <span class="project-thumb-meta">${escapeHtml(proj.company)} • ${escapeHtml(proj.role)}</span>
            <h3 class="project-thumb-title">${escapeHtml(proj.title)}</h3>
          </div>
        </article>
      `;
    };

    track.innerHTML = [...data.projects, ...data.projects].map(renderCard).join("");

    $$(".project-thumb-card", track).forEach((card) => {
      const open = () => openCaseModal(card.dataset.projectId);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    if (!carouselInitialized) {
      carouselInitialized = true;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const speedPxPerSec = 42;

      track.addEventListener("mouseenter", () => { isPaused = true; });
      track.addEventListener("mouseleave", () => {
        isPaused = false;
        lastTime = performance.now();
      });
      track.addEventListener("touchstart", () => { isPaused = true; }, { passive: true });
      track.addEventListener("touchend", () => pauseTemporarily(2500), { passive: true });
      track.addEventListener("focusin", () => { isPaused = true; });
      track.addEventListener("focusout", () => {
        isPaused = false;
        lastTime = performance.now();
      });

      function autoSlideStep(now) {
        const dt = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;

        if (!prefersReduced && !isPaused && !modal.open && !lightbox.open) {
          const halfWidth = track.scrollWidth / 2;
          if (halfWidth > 0) {
            track.scrollLeft += speedPxPerSec * dt;
            if (track.scrollLeft >= halfWidth) {
              track.scrollLeft -= halfWidth;
            }
          }
        }
        requestAnimationFrame(autoSlideStep);
      }

      requestAnimationFrame(autoSlideStep);

      const prevBtn = $("#projPrevBtn");
      const nextBtn = $("#projNextBtn");
      if (prevBtn && nextBtn) {
        const getStep = () => {
          const firstCard = $(".project-thumb-card", track);
          return firstCard ? firstCard.getBoundingClientRect().width + 24 : 420;
        };
        prevBtn.addEventListener("click", () => {
          pauseTemporarily(2600);
          const halfWidth = track.scrollWidth / 2;
          if (track.scrollLeft <= 10) track.scrollLeft = halfWidth;
          track.scrollBy({ left: -getStep(), behavior: "smooth" });
        });
        nextBtn.addEventListener("click", () => {
          pauseTemporarily(2600);
          track.scrollBy({ left: getStep(), behavior: "smooth" });
        });
      }
    }
  }

  // Helper render từng media item
  function renderMediaCard(m) {
    const linkHtml = m.linkUrl
      ? `<a class="media-ext-link" href="${escapeHtml(m.linkUrl)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${escapeHtml(m.linkLabel || "View ↗")}</a>`
      : "";

    if (m.type === "video") {
      return `
        <figure class="role-media-card">
          <div class="role-media-frame video-frame">
            <video src="${escapeHtml(m.src)}" controls playsinline preload="metadata"></video>
          </div>
          <figcaption>
            <span>${escapeHtml(m.caption)}</span>
            ${linkHtml}
          </figcaption>
        </figure>
      `;
    }
    return `
      <figure class="role-media-card is-zoomable" data-lightbox-src="${escapeHtml(m.src)}" data-lightbox-caption="${escapeHtml(m.caption)}" tabindex="0" role="button" aria-label="${escapeHtml(m.caption)}">
        <div class="role-media-frame">
          <img src="${escapeHtml(m.src)}" alt="${escapeHtml(m.caption)}" loading="lazy" />
          <span class="zoom-hint" aria-hidden="true">${escapeHtml(ui.zoomHint)}</span>
        </div>
        <figcaption>
          <span>${escapeHtml(m.caption)}</span>
          ${linkHtml}
        </figcaption>
      </figure>
    `;
  }

  // 3. RENDER 6 VAI TRÒ ĐÃ ĐẢM NHIỆM
  function renderRoles() {
    const container = $("#rolesList");
    container.innerHTML = data.rolesPerformed
      .map((role, idx) => {
        const themeClass = `theme-${role.tone || "rose"}`;

        if (role.subTabs && role.subTabs.length) {
          return `
            <article class="role-showcase-card role-showcase-tabbed ${themeClass} reveal is-visible" style="transition-delay: ${Math.min(idx * 60, 240)}ms">
              <div class="role-tabbed-top">
                <div class="role-top-row">
                  <span class="role-number-badge">${escapeHtml(role.number)}</span>
                  ${role.metricBadge ? `<span class="role-metric-badge">${escapeHtml(role.metricBadge)}</span>` : ""}
                </div>
                <h3 class="role-showcase-title">${escapeHtml(role.title)}</h3>
                <p class="role-showcase-summary">${formatRichText(role.summary)}</p>
                <ul class="card-role-bullets two-col-bullets">
                  ${role.highlights.map((h) => `<li>${formatRichText(h)}</li>`).join("")}
                </ul>
              </div>

              <div class="subtabs-wrap" data-role-tabs="${escapeHtml(role.number)}">
                <div class="subtabs-bar" role="tablist">
                  ${role.subTabs
                    .map(
                      (tab, tIdx) => `
                      <button
                        type="button"
                        class="subtab-btn ${tIdx === 0 ? "is-active" : ""}"
                        data-tab-id="${escapeHtml(tab.id)}"
                        role="tab"
                        aria-selected="${tIdx === 0 ? "true" : "false"}"
                      >
                        ${escapeHtml(tab.label)}
                      </button>
                    `
                    )
                    .join("")}
                </div>

                ${role.subTabs
                  .map(
                    (tab, tIdx) => `
                    <div class="subtab-panel ${tIdx === 0 ? "is-active" : ""}" data-panel-id="${escapeHtml(tab.id)}" ${tIdx === 0 ? "" : "hidden"}>
                      ${
                        tab.aiSkillBanner
                          ? `
                            <div class="ai-skill-banner">
                              <span class="ai-skill-pill">✦ ${escapeHtml(tab.aiSkillBanner.badge)}</span>
                              <h4 class="ai-skill-title">${escapeHtml(tab.aiSkillBanner.title)}</h4>
                              <p class="ai-skill-desc">${formatRichText(tab.aiSkillBanner.description)}</p>
                            </div>
                          `
                          : ""
                      }
                      <p class="subtab-note">${escapeHtml(tab.note)}</p>
                      ${
                        tab.overviewImage
                          ? `
                            <figure class="role-media-card overview-banner-card is-zoomable" data-lightbox-src="${escapeHtml(tab.overviewImage.src)}" data-lightbox-caption="${escapeHtml(tab.overviewImage.caption)}" tabindex="0" role="button" style="margin-bottom:18px;">
                              <div class="role-media-frame overview-banner-frame">
                                <img src="${escapeHtml(tab.overviewImage.src)}" alt="${escapeHtml(tab.overviewImage.caption)}" loading="lazy" />
                                <span class="zoom-hint" aria-hidden="true">${escapeHtml(ui.zoomHint)}</span>
                              </div>
                              <figcaption><span>${escapeHtml(tab.overviewImage.caption)}</span></figcaption>
                            </figure>
                          `
                          : ""
                      }
                      <div class="role-media-grid ${tab.items.length === 4 ? "two-col" : tab.items.length >= 3 ? "three-col" : tab.items.length === 2 ? "two-col" : ""}">
                        ${tab.items.map(renderMediaCard).join("")}
                      </div>
                    </div>
                  `
                  )
                  .join("")}
              </div>
            </article>
          `;
        }

        const mediaItems = role.media || [];
        const isThreeUp = mediaItems.length >= 3;
        const mediaGridClass = isThreeUp
          ? "role-media-grid three-col"
          : mediaItems.length === 2
            ? "role-media-grid two-col"
            : "role-media-grid";

        return `
          <article class="role-showcase-card ${isThreeUp ? "role-showcase-tabbed" : ""} ${themeClass} reveal is-visible" style="transition-delay: ${Math.min(idx * 60, 240)}ms">
            <div class="role-showcase-info">
              <div class="role-top-row">
                <span class="role-number-badge">${escapeHtml(role.number)}</span>
                ${role.metricBadge ? `<span class="role-metric-badge">${escapeHtml(role.metricBadge)}</span>` : ""}
              </div>
              <h3 class="role-showcase-title">${escapeHtml(role.title)}</h3>
              ${role.subtitle ? `<p class="role-showcase-subtitle">${escapeHtml(role.subtitle)}</p>` : ""}
              <p class="role-showcase-summary">${formatRichText(role.summary)}</p>
              <ul class="card-role-bullets ${isThreeUp ? "two-col-bullets" : ""}">
                ${role.highlights.map((h) => `<li>${formatRichText(h)}</li>`).join("")}
              </ul>
            </div>

            <div class="${mediaGridClass}">
              ${mediaItems.map(renderMediaCard).join("")}
            </div>
          </article>
        `;
      })
      .join("");

    $$("[data-role-tabs]", container).forEach((wrap) => {
      const btns = $$(".subtab-btn", wrap);
      const panels = $$(".subtab-panel", wrap);
      btns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetId = btn.dataset.tabId;
          btns.forEach((b) => {
            const active = b.dataset.tabId === targetId;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-selected", String(active));
          });
          panels.forEach((p) => {
            const active = p.dataset.panelId === targetId;
            p.classList.toggle("is-active", active);
            p.hidden = !active;
          });
        });
      });
    });

    bindLightboxTriggers(container);
  }

  // 4. RENDER EXPERIENCE, EDUCATION & TOOLS
  function renderExperienceAndEdu() {
    $("#experienceList").innerHTML = data.experience
      .map(
        (exp, idx) => `
        <li class="timeline-item reveal is-visible" style="transition-delay: ${Math.min(idx * 50, 240)}ms">
          <div class="timeline-head-row">
            <span class="timeline-period">${escapeHtml(exp.period)}</span>
            <span class="timeline-role-pill">${escapeHtml(exp.role)}</span>
          </div>
          <h3 class="timeline-company">${escapeHtml(exp.company)}</h3>
          <ul class="timeline-bullets">
            ${(exp.bullets || []).map((b) => `<li>${formatRichText(b)}</li>`).join("")}
          </ul>
        </li>
      `
      )
      .join("");

    $("#educationList").innerHTML = data.education
      .map(
        (edu, idx) => `
        <article class="edu-card reveal is-visible" style="transition-delay: ${idx * 80}ms">
          <span class="edu-period">${escapeHtml(edu.period)}</span>
          <h3 class="edu-degree">${escapeHtml(edu.degree)}</h3>
          <p class="edu-school">${escapeHtml(edu.school)}</p>
        </article>
      `
      )
      .join("");

    if (data.toolsAndCerts && $("#toolsList")) {
      $("#toolsList").innerHTML = data.toolsAndCerts
        .map((item) => `<li>${formatRichText(item)}</li>`)
        .join("");
    }
  }

  // 5. MODAL CASE STUDY CHI TIẾT
  const modal = $("#caseModal");
  const modalBody = $("#modalBody");

  function openCaseModal(projectId) {
    const idx = data.projects.findIndex((p) => p.id === projectId);
    if (idx === -1) return;
    currentModalProjectId = projectId;
    const proj = data.projects[idx];
    const nextProj = data.projects[(idx + 1) % data.projects.length];
    const themeClass = `theme-${proj.pastelTheme || "sage"}`;

    $("#modalOrder").textContent = `${ui.modalOrderPrefix}${proj.order}`;
    $("#modalCrumb").textContent = proj.client;

    let executionHtml = "";

    if (proj.timelineStages && proj.timelineStages.length) {
      executionHtml = `
        <section class="case-section">
          <p class="case-section-label">${escapeHtml(ui.secTimelineLabel)}</p>
          <h3 class="case-section-title">${escapeHtml(ui.secTimelineTitle)}</h3>
          <div class="case-timeline">
            ${proj.timelineStages
              .map((stage) => {
                const linksHtml = stage.links
                  ? `<div class="stage-links">${stage.links
                      .map(
                        (l) =>
                          `<a class="stage-link-btn" href="${escapeHtml(l.url)}" target="_blank" rel="noopener">${escapeHtml(l.label)}</a>`
                      )
                      .join("")}</div>`
                  : "";

                const videoHtml = stage.youtubeEmbed
                  ? `
                    <div class="youtube-embed-card">
                      <div class="youtube-aspect">
                        <iframe
                          src="${escapeHtml(stage.youtubeEmbed.embedUrl)}"
                          title="${escapeHtml(stage.youtubeEmbed.caption)}"
                          frameborder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowfullscreen
                        ></iframe>
                      </div>
                      <div class="youtube-caption-bar">
                        <span>${escapeHtml(stage.youtubeEmbed.caption)}</span>
                        <a href="${escapeHtml(stage.youtubeEmbed.watchUrl)}" target="_blank" rel="noopener">${escapeHtml(ui.youtubeOpen)}</a>
                      </div>
                    </div>
                  `
                  : "";

                const imgsHtml =
                  stage.images && stage.images.length
                    ? `
                      <div class="stage-images-grid ${stage.images.length === 1 ? "one-col" : stage.images.length === 2 ? "two-col" : "three-col"}">
                        ${stage.images
                          .map(
                            (img) => `
                            <figure class="gallery-card is-zoomable" data-lightbox-src="${escapeHtml(img.src)}" data-lightbox-caption="${escapeHtml(img.caption)}" tabindex="0" role="button" style="margin:0;">
                              <div class="gallery-img-wrap">
                                <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption)}" loading="lazy" />
                              </div>
                              <figcaption class="gallery-caption">${escapeHtml(img.caption)}</figcaption>
                            </figure>
                          `
                          )
                          .join("")}
                      </div>
                    `
                    : "";

                return `
                  <div class="case-timeline-item">
                    <div class="case-timeline-marker">${escapeHtml(stage.step)}</div>
                    <div class="case-timeline-body">
                      <h4 class="stage-title">${escapeHtml(stage.title)}</h4>
                      <p class="stage-desc">${formatRichText(stage.description)}</p>
                      ${linksHtml}
                      ${videoHtml}
                      ${imgsHtml}
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </section>
      `;
    } else {
      executionHtml = `
        <section class="case-section">
          <p class="case-section-label">${escapeHtml(ui.secProcessLabel)}</p>
          <h3 class="case-section-title">${escapeHtml(ui.secProcessTitle)}</h3>
          <div class="case-two-col" style="margin-bottom:20px;">
            <div class="case-box">
              <h4>${escapeHtml(ui.secContextTitle)}</h4>
              <p>${formatRichText(proj.overview.context)}</p>
            </div>
            <div class="case-box">
              <h4>${escapeHtml(ui.secObjectiveTitle)}</h4>
              <p>${formatRichText(proj.overview.objective)}</p>
            </div>
          </div>
          <div class="process-grid">
            ${(proj.process || [])
              .map(
                (step) => `
                <div class="process-step-card ${step.featured ? "is-featured-step" : ""}">
                  <div class="process-num">${escapeHtml(step.step)}</div>
                  <div>
                    ${step.badge ? `<span class="featured-step-badge">★ ${escapeHtml(step.badge)}</span>` : ""}
                    <h4>${escapeHtml(step.title)}</h4>
                    <p>${formatRichText(step.description)}</p>
                  </div>
                </div>
              `
              )
              .join("")}
          </div>
          ${
            proj.externalLinks && proj.externalLinks.length
              ? `<div class="stage-links" style="margin-top:18px;margin-bottom:0;">${proj.externalLinks
                  .map(
                    (l) =>
                      `<a class="stage-link-btn" href="${escapeHtml(l.url)}" target="_blank" rel="noopener">${escapeHtml(l.label)}</a>`
                  )
                  .join("")}</div>`
              : ""
          }
        </section>

        <section class="case-section">
          <p class="case-section-label">${escapeHtml(ui.secGalleryLabel)}</p>
          <h3 class="case-section-title">${escapeHtml(ui.secGalleryTitle)}</h3>
          ${
            proj.featuredVideo
              ? `
                <figure class="role-media-card" style="margin-bottom:18px;">
                  <div class="role-media-frame video-frame" style="aspect-ratio:16/9;">
                    <video src="${escapeHtml(proj.featuredVideo.src)}" controls playsinline preload="metadata"></video>
                  </div>
                  <figcaption><span>${escapeHtml(proj.featuredVideo.caption)}</span></figcaption>
                </figure>
              `
              : ""
          }
          <div class="gallery-grid">
            ${(proj.gallery || [])
              .map(
                (g) => `
                <figure class="gallery-card is-zoomable" data-lightbox-src="${escapeHtml(g.image)}" data-lightbox-caption="${escapeHtml(g.tag + " — " + g.caption)}" tabindex="0" role="button" style="margin:0;">
                  <div class="proof-role-bar">${escapeHtml(ui.proofPrefix)}${escapeHtml(g.tag || proj.role)}</div>
                  <div class="gallery-img-wrap">
                    <img src="${escapeHtml(g.image)}" alt="${escapeHtml(g.caption)}" loading="lazy" />
                  </div>
                  <figcaption class="gallery-caption">${escapeHtml(g.caption)}</figcaption>
                </figure>
              `
              )
              .join("")}
          </div>
        </section>
      `;
    }

    modalBody.className = `modal-body ${themeClass}`;

    if (proj.isCaseStudyPdfOnly && proj.pdfDocument) {
      modalBody.innerHTML = `
        <div class="case-hero-banner">
          <p class="eyebrow">${escapeHtml(proj.categoryLabel)}</p>
          <h2 class="case-hero-title" id="modalTitle">${escapeHtml(proj.title)}</h2>
          <div class="case-meta-bar">
            <div class="case-meta-cell">
              <span>${escapeHtml(ui.metaBrand)}</span>
              <strong>${escapeHtml(proj.client)}</strong>
            </div>
            <div class="case-meta-cell">
              <span>${escapeHtml(ui.metaRole)}</span>
              <strong>${escapeHtml(proj.role)}</strong>
            </div>
            <div class="case-meta-cell">
              <span>${escapeHtml(ui.metaFormat)}</span>
              <strong>IMC Plan (PDF)</strong>
            </div>
            <div class="case-meta-cell">
              <span>${escapeHtml(ui.metaCategory)}</span>
              <strong>Case Study</strong>
            </div>
          </div>
        </div>

        <section class="case-section">
          <p class="case-section-label">${escapeHtml(ui.pdfSec1Label)}</p>
          <h3 class="case-section-title">${escapeHtml(ui.pdfSec1Title)}</h3>
          <div class="case-two-col">
            <div class="case-box">
              <h4>${escapeHtml(ui.secContextTitle)}</h4>
              <p>${formatRichText(proj.overview.context)}</p>
            </div>
            <div class="case-box">
              <h4>${escapeHtml(ui.secObjectiveTitle)}</h4>
              <p>${formatRichText(proj.overview.objective)}</p>
            </div>
          </div>
        </section>

        <section class="case-section">
          <p class="case-section-label">${escapeHtml(ui.pdfSec2Label)}</p>
          <h3 class="case-section-title">${escapeHtml(proj.pdfDocument.title)}</h3>
          <div class="pdf-viewer-actions">
            <a class="btn btn-primary" href="${escapeHtml(proj.pdfDocument.src)}" target="_blank" rel="noopener">${escapeHtml(ui.pdfOpenFull)}</a>
            <a class="btn btn-outline" href="${escapeHtml(proj.pdfDocument.src)}" download="MoMo-IMC-Plan-Khanh-Linh.pdf">${escapeHtml(ui.pdfDownload)}</a>
          </div>
          <div class="pdf-embed-shell">
            <iframe src="${escapeHtml(proj.pdfDocument.src)}" title="${escapeHtml(proj.pdfDocument.title)}"></iframe>
          </div>
        </section>

        <div class="modal-next-bar">
          <button type="button" class="btn btn-outline" id="modalBackBtn">${escapeHtml(ui.modalBack)}</button>
          <button type="button" class="btn btn-primary" id="modalNextBtn" data-next-id="${escapeHtml(nextProj.id)}">
            <span>${escapeHtml(ui.modalNextPrefix)}${escapeHtml(nextProj.client)}</span>
            <span>→</span>
          </button>
        </div>
      `;
    } else {
      modalBody.innerHTML = `
      <div class="case-hero-banner">
        <p class="eyebrow">${escapeHtml(proj.categoryLabel)} • ${escapeHtml(proj.period)}</p>
        <h2 class="case-hero-title" id="modalTitle">${escapeHtml(proj.title)}</h2>
        <div class="case-meta-bar">
          <div class="case-meta-cell">
            <span>${escapeHtml(ui.metaBrand)}</span>
            <strong>${escapeHtml(proj.client)}</strong>
          </div>
          <div class="case-meta-cell">
            <span>${escapeHtml(ui.metaRole)}</span>
            <strong>${escapeHtml(proj.role)}</strong>
          </div>
          <div class="case-meta-cell">
            <span>${escapeHtml(ui.metaCompany)}</span>
            <strong>${escapeHtml(proj.company)}</strong>
          </div>
          <div class="case-meta-cell">
            <span>${escapeHtml(ui.metaPeriod)}</span>
            <strong>${escapeHtml(proj.period)}</strong>
          </div>
        </div>
      </div>

      <section class="case-section">
        <p class="case-section-label">${escapeHtml(ui.secResultsLabel)}</p>
        <h3 class="case-section-title">${escapeHtml(ui.secResultsTitle)}</h3>
        <div class="results-grid">
          ${proj.results
            .map(
              (r) => `
              <div class="result-metric-card">
                <div class="result-metric-value">${escapeHtml(r.value)}</div>
                <p class="result-metric-label">${escapeHtml(r.label)}</p>
              </div>
            `
            )
            .join("")}
        </div>
      </section>

      <section class="case-section">
        <p class="case-section-label">${escapeHtml(ui.secRoleLabel)}</p>
        <h3 class="case-section-title">${escapeHtml(ui.secRoleTitle)}</h3>
        <ul class="role-list">
          ${proj.overview.myRole.map((item) => `<li>${formatRichText(item)}</li>`).join("")}
        </ul>
      </section>

      ${executionHtml}

      <div class="modal-next-bar">
        <button type="button" class="btn btn-outline" id="modalBackBtn">${escapeHtml(ui.modalBack)}</button>
        <button type="button" class="btn btn-primary" id="modalNextBtn" data-next-id="${escapeHtml(nextProj.id)}">
          <span>${escapeHtml(ui.modalNextPrefix)}${escapeHtml(nextProj.client)}</span>
          <span>→</span>
        </button>
      </div>
    `;
    }

    modalBody.scrollTop = 0;

    if (!modal.open) {
      modal.showModal();
      document.body.style.overflow = "hidden";
    }

    bindLightboxTriggers(modalBody);

    $("#modalBackBtn", modalBody).addEventListener("click", closeCaseModal);
    $("#modalNextBtn", modalBody).addEventListener("click", (e) => {
      openCaseModal(e.currentTarget.dataset.nextId);
    });
  }

  function closeCaseModal() {
    if (modal.open) {
      $$("iframe", modalBody).forEach((f) => { f.src = f.src; });
      modal.close();
      document.body.style.overflow = "";
      currentModalProjectId = null;
    }
  }

  $("#modalClose").addEventListener("click", closeCaseModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeCaseModal();
  });
  modal.addEventListener("close", () => {
    document.body.style.overflow = "";
    currentModalProjectId = null;
  });

  // 6. LIGHTBOX PHÓNG TO ẢNH
  const lightbox = $("#lightboxModal");
  const lightboxImg = $("#lightboxImg");
  const lightboxCaption = $("#lightboxCaption");

  function openLightbox(src, caption) {
    if (!src) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || "";
    lightboxCaption.textContent = caption || "";
    if (!lightbox.open) lightbox.showModal();
  }

  function bindLightboxTriggers(root) {
    $$("[data-lightbox-src]", root).forEach((el) => {
      const trigger = (e) => {
        e.stopPropagation();
        openLightbox(el.dataset.lightboxSrc, el.dataset.lightboxCaption);
      };
      el.addEventListener("click", trigger);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          trigger(e);
        }
      });
    });
  }

  $("#lightboxClose").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.close();
  });

  // 7. SCROLL REVEAL & PROGRESS
  let revealObserver;
  function observeReveals() {
    if (!("IntersectionObserver" in window)) {
      $$(".reveal").forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
      );
    }

    $$(".reveal:not(.is-visible)").forEach((el) => revealObserver.observe(el));
  }

  function initScrollEffects() {
    const header = $("#siteHeader");
    const progressBar = $("#scrollProgress");

    const onScroll = () => {
      const scrollTop = window.scrollY;
      header.classList.toggle("is-scrolled", scrollTop > 20);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;
      progressBar.style.width = `${percent}%`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // 8. COPY EMAIL & TOAST
  let toastTimer;
  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-shown"), 2400);
  }

  async function copyEmail() {
    const email = data.profile.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast(`${ui.copiedToast}${email}`);
    } catch {
      showToast(`Email: ${email}`);
    }
  }

  $("#copyEmailHero").addEventListener("click", copyEmail);
  $("#copyEmailFooter").addEventListener("click", copyEmail);

  // 9. MOBILE MENU
  const menuToggle = $("#menuToggle");
  const mobileNav = $("#mobileNav");

  menuToggle.addEventListener("click", () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
  });

  $$("a", mobileNav).forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // 10. CHUYỂN ĐỔI NGÔN NGỮ VIE | ENG
  function setLanguage(lang) {
    if (lang === "en" && !DATA_EN) return;
    currentLang = lang;
    localStorage.setItem("portfolio_lang", lang);
    data = lang === "en" ? DATA_EN : DATA_VI;
    ui = lang === "en" ? DATA_EN.ui : UI_VI;

    applyUiStrings();
    renderHero();
    renderProjects();
    renderRoles();
    renderExperienceAndEdu();
    observeReveals();

    if (modal.open && currentModalProjectId) {
      openCaseModal(currentModalProjectId);
    }
  }

  $$(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.lang !== currentLang) {
        setLanguage(btn.dataset.lang);
        showToast(btn.dataset.lang === "en" ? "Switched to English" : "Đã chuyển sang Tiếng Việt");
      }
    });
  });

  // KHỞI CHẠY
  setLanguage(currentLang);
  initScrollEffects();
})();
