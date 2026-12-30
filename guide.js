(() => {
  const ui = window.YUUDEV_UI;
  const cfg = window.YUUDEV_CONFIG;

  ui.initTheme();

  const homeBtn = document.getElementById("back-home-link");
  if (homeBtn) {
    homeBtn.href = ui.getHomeHref();
  }

  const copyPageBtn = document.getElementById("copy-page-btn");
  const mainEl = document.getElementById("guide-stage");
  const guideId = document.body.getAttribute("data-guide-id");

  if (!cfg || !Array.isArray(cfg.reelsGuides) || !mainEl) {
    return;
  }

  const idx = cfg.reelsGuides.findIndex((g) => g.id === guideId || g.slug === guideId);
  const guide = idx >= 0 ? cfg.reelsGuides[idx] : null;

  if (!guide) {
    mainEl.innerHTML = `
      <section class="mac-window state-panel">
        <div class="window-titlebar" aria-hidden="true">
          <span class="window-box"></span>
          <span class="window-stripes"></span>
          <span class="window-label">TIDAK DITEMUKAN</span>
          <span class="window-stripes"></span>
        </div>
        <div class="state-content">
          <p class="state-title">Panduan Reels tidak ditemukan.</p>
          <a class="pixel-btn pixel-btn-primary" href="${ui.getHomeHref()}">Kembali ke Semua Link</a>
        </div>
      </section>
    `;
    return;
  }

  const shareUrl = ui.getShareUrl(guide.slug);

  if (copyPageBtn) {
    copyPageBtn.addEventListener("click", () => {
      ui.copyText(shareUrl, `Link ${guide.slug} disalin: ${shareUrl}`);
    });
  }

  // Hero Window
  const heroWin = document.createElement("section");
  heroWin.className = "mac-window guide-page-window";
  heroWin.innerHTML = `
    <div class="window-titlebar guides-titlebar" aria-hidden="true">
      <span class="window-box"></span>
      <span class="window-stripes"></span>
      <span class="window-label">REELS ${guide.code} • ${guide.slug.toUpperCase()}</span>
      <span class="window-stripes"></span>
    </div>
  `;

  const heroBody = document.createElement("div");
  heroBody.className = "guide-page-body";

  const metaBar = document.createElement("div");
  metaBar.className = "guide-page-meta";
  metaBar.innerHTML = `
    <span class="guide-code">${guide.code}</span>
    <span class="guide-keyword-pill">Kata kunci: ${guide.keyword}</span>
    <span class="guide-share-pill">${shareUrl.replace("https://", "")}</span>
  `;

  const titleEl = document.createElement("h1");
  titleEl.className = "guide-page-title";
  titleEl.textContent = guide.title;

  const summaryEl = document.createElement("p");
  summaryEl.className = "guide-page-summary";
  summaryEl.textContent = guide.summary || "";

  const topActions = document.createElement("div");
  topActions.className = "guide-actions";

  const shareBtn = document.createElement("button");
  shareBtn.type = "button";
  shareBtn.className = "pixel-btn pixel-btn-featured";
  shareBtn.textContent = `Salin Link /${guide.slug}`;
  shareBtn.addEventListener("click", () => ui.copyText(shareUrl, `Link /${guide.slug} disalin.`));
  topActions.appendChild(shareBtn);

  if (guide.copyText) {
    const copyAllBtn = document.createElement("button");
    copyAllBtn.type = "button";
    copyAllBtn.className = "pixel-btn guide-link-btn";
    copyAllBtn.textContent = guide.copyLabel || "Salin Semua";
    copyAllBtn.addEventListener("click", () => ui.copyText(guide.copyText, `${guide.copyLabel || "Panduan"} disalin.`));
    topActions.appendChild(copyAllBtn);
  }

  heroBody.appendChild(metaBar);
  heroBody.appendChild(titleEl);
  heroBody.appendChild(summaryEl);
  heroBody.appendChild(topActions);

  if (Array.isArray(guide.steps) && guide.steps.length) {
    const stepsHeading = document.createElement("h2");
    stepsHeading.className = "guide-subhead";
    stepsHeading.textContent = "Langkah Praktis";
    const ol = document.createElement("ol");
    ol.className = "guide-steps";
    guide.steps.forEach((s) => {
      const li = document.createElement("li");
      li.textContent = s;
      ol.appendChild(li);
    });
    heroBody.appendChild(stepsHeading);
    heroBody.appendChild(ol);
  }

  const blocks = Array.isArray(guide.blocks) && guide.blocks.length
    ? guide.blocks
    : guide.copyText
    ? [{ label: "Prompt / Command Siap Salin", code: guide.copyText }]
    : [];

  if (blocks.length) {
    const blocksHeading = document.createElement("h2");
    blocksHeading.className = "guide-subhead";
    blocksHeading.textContent = "Salin & Pakai Langsung";
    heroBody.appendChild(blocksHeading);

    const blocksWrap = document.createElement("div");
    blocksWrap.className = "guide-blocks-list";

    blocks.forEach((blk) => {
      const card = document.createElement("div");
      card.className = "guide-block-card";

      const cardHead = document.createElement("div");
      cardHead.className = "guide-block-head";

      const labelSpan = document.createElement("span");
      labelSpan.className = "guide-block-label";
      labelSpan.textContent = blk.label;

      const copyOneBtn = document.createElement("button");
      copyOneBtn.type = "button";
      copyOneBtn.className = "pixel-btn pixel-btn-sm";
      copyOneBtn.textContent = "Salin";
      copyOneBtn.addEventListener("click", () => ui.copyText(blk.code, `${blk.label} disalin.`));

      cardHead.appendChild(labelSpan);
      cardHead.appendChild(copyOneBtn);

      const pre = document.createElement("pre");
      pre.className = "guide-code-block";
      const code = document.createElement("code");
      code.textContent = blk.code;
      pre.appendChild(code);

      card.appendChild(cardHead);
      card.appendChild(pre);
      blocksWrap.appendChild(card);
    });

    heroBody.appendChild(blocksWrap);
  }

  const extLinks = Array.isArray(guide.externalLinks) && guide.externalLinks.length
    ? guide.externalLinks
    : ui.isValidUrl(guide.externalUrl)
    ? [{ label: guide.externalLabel || "Buka Link Resmi", url: guide.externalUrl }]
    : [];

  if (extLinks.length) {
    const linksHeading = document.createElement("h2");
    linksHeading.className = "guide-subhead";
    linksHeading.textContent = "Tautan Resmi";
    heroBody.appendChild(linksHeading);

    const linksRow = document.createElement("div");
    linksRow.className = "guide-actions";
    extLinks.forEach((lnk) => {
      if (!ui.isValidUrl(lnk.url)) return;
      const a = document.createElement("a");
      a.className = "pixel-btn guide-link-btn";
      a.href = lnk.url.trim();
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = lnk.label;
      linksRow.appendChild(a);
    });
    heroBody.appendChild(linksRow);
  }

  heroWin.appendChild(heroBody);
  mainEl.appendChild(heroWin);

  // Navigation Prev / Next Reels + Back to All
  const navWin = document.createElement("nav");
  navWin.className = "guide-pager";
  navWin.setAttribute("aria-label", "Navigasi konten Reels");

  const newerGuide = idx > 0 ? cfg.reelsGuides[idx - 1] : null;
  const olderGuide = idx < cfg.reelsGuides.length - 1 ? cfg.reelsGuides[idx + 1] : null;

  if (newerGuide) {
    const aNew = document.createElement("a");
    aNew.className = "pixel-btn guide-link-btn";
    aNew.href = ui.getRouteHref(newerGuide.slug);
    aNew.textContent = `<- ${newerGuide.code} (${newerGuide.slug})`;
    navWin.appendChild(aNew);
  }

  const aAll = document.createElement("a");
  aAll.className = "pixel-btn pixel-btn-primary";
  aAll.href = ui.getHomeHref();
  aAll.textContent = "Semua Panduan & Link";
  navWin.appendChild(aAll);

  if (olderGuide) {
    const aOld = document.createElement("a");
    aOld.className = "pixel-btn guide-link-btn";
    aOld.href = ui.getRouteHref(olderGuide.slug);
    aOld.textContent = `${olderGuide.code} (${olderGuide.slug}) ->`;
    navWin.appendChild(aOld);
  }

  mainEl.appendChild(navWin);

  // Compact Support / Saweria Footer Card
  const saweria = Array.isArray(cfg.links) ? cfg.links.find((l) => l.id === "saweria") : null;
  if (saweria && ui.isValidUrl(saweria.url)) {
    const supWin = document.createElement("section");
    supWin.className = "mac-window featured-window featured-saweria";
    supWin.innerHTML = `
      <div class="window-titlebar" aria-hidden="true">
        <span class="window-box"></span>
        <span class="window-stripes"></span>
        <span class="window-label">DUKUNG KREATOR</span>
        <span class="window-stripes"></span>
      </div>
      <div class="featured-body">
        <div class="featured-meta">
          <h2 class="featured-title">Konten ini ngebantu? Traktir kopi via Saweria</h2>
          <p class="featured-desc">${saweria.description}</p>
        </div>
        <div class="featured-footer">
          <a class="pixel-btn pixel-btn-saweria" href="${saweria.url}" target="_blank" rel="noopener noreferrer">${saweria.ctaLabel}</a>
          <a class="pixel-btn guide-link-btn" href="https://www.instagram.com/wahyuditri_" target="_blank" rel="noopener noreferrer">Follow @wahyuditri_</a>
        </div>
      </div>
    `;
    mainEl.appendChild(supWin);
  }
})();
