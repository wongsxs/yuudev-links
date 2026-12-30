(() => {
  const PIXEL_ICONS = {
    lynk: `<svg viewBox="0 0 16 16" width="24" height="24" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="2" y="5" width="5" height="2" fill="currentColor"/>
      <rect x="2" y="9" width="5" height="2" fill="currentColor"/>
      <rect x="1" y="6" width="2" height="4" fill="currentColor"/>
      <rect x="9" y="5" width="5" height="2" fill="currentColor"/>
      <rect x="9" y="9" width="5" height="2" fill="currentColor"/>
      <rect x="13" y="6" width="2" height="4" fill="currentColor"/>
      <rect x="5" y="7" width="6" height="2" fill="currentColor"/>
    </svg>`,
    youtube: `<svg viewBox="0 0 16 16" width="24" height="24" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="2" y="3" width="12" height="2" fill="currentColor"/>
      <rect x="1" y="5" width="2" height="6" fill="currentColor"/>
      <rect x="13" y="5" width="2" height="6" fill="currentColor"/>
      <rect x="2" y="11" width="12" height="2" fill="currentColor"/>
      <rect x="6" y="6" width="2" height="4" fill="currentColor"/>
      <rect x="8" y="7" width="2" height="2" fill="currentColor"/>
    </svg>`,
    tiktok: `<svg viewBox="0 0 16 16" width="24" height="24" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="8" y="2" width="2" height="9" fill="currentColor"/>
      <rect x="10" y="3" width="2" height="2" fill="currentColor"/>
      <rect x="12" y="4" width="2" height="2" fill="currentColor"/>
      <rect x="4" y="9" width="4" height="2" fill="currentColor"/>
      <rect x="3" y="10" width="2" height="3" fill="currentColor"/>
      <rect x="4" y="12" width="5" height="2" fill="currentColor"/>
      <rect x="8" y="10" width="2" height="3" fill="currentColor"/>
    </svg>`,
    github: `<svg viewBox="0 0 16 16" width="24" height="24" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="4" y="2" width="2" height="2" fill="currentColor"/>
      <rect x="10" y="2" width="2" height="2" fill="currentColor"/>
      <rect x="3" y="4" width="10" height="6" fill="currentColor"/>
      <rect x="5" y="6" width="2" height="2" fill="var(--tile-github-bg)"/>
      <rect x="9" y="6" width="2" height="2" fill="var(--tile-github-bg)"/>
      <rect x="5" y="10" width="6" height="2" fill="currentColor"/>
      <rect x="4" y="12" width="2" height="2" fill="currentColor"/>
      <rect x="10" y="12" width="2" height="2" fill="currentColor"/>
    </svg>`,
    instagram: `<svg viewBox="0 0 16 16" width="24" height="24" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="2" y="2" width="12" height="2" fill="currentColor"/>
      <rect x="2" y="12" width="12" height="2" fill="currentColor"/>
      <rect x="2" y="4" width="2" height="8" fill="currentColor"/>
      <rect x="12" y="4" width="2" height="8" fill="currentColor"/>
      <rect x="6" y="6" width="4" height="4" fill="currentColor"/>
      <rect x="7" y="7" width="2" height="2" fill="var(--tile-instagram-bg)"/>
      <rect x="10" y="4" width="1" height="1" fill="currentColor"/>
    </svg>`,
    facebook: `<svg viewBox="0 0 16 16" width="24" height="24" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="8" y="2" width="4" height="2" fill="currentColor"/>
      <rect x="7" y="4" width="2" height="10" fill="currentColor"/>
      <rect x="5" y="7" width="6" height="2" fill="currentColor"/>
    </svg>`,
    shutterstock: `<svg viewBox="0 0 16 16" width="24" height="24" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="2" y="2" width="6" height="2" fill="currentColor"/>
      <rect x="2" y="4" width="2" height="4" fill="currentColor"/>
      <rect x="8" y="12" width="6" height="2" fill="currentColor"/>
      <rect x="12" y="8" width="2" height="4" fill="currentColor"/>
      <rect x="6" y="6" width="4" height="4" fill="currentColor"/>
    </svg>`,
    saweria: `<svg viewBox="0 0 16 16" width="24" height="24" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="3" y="6" width="8" height="6" fill="currentColor"/>
      <rect x="4" y="12" width="6" height="2" fill="currentColor"/>
      <rect x="11" y="7" width="3" height="2" fill="currentColor"/>
      <rect x="13" y="8" width="1" height="2" fill="currentColor"/>
      <rect x="11" y="10" width="2" height="1" fill="currentColor"/>
      <rect x="5" y="2" width="1" height="3" fill="currentColor"/>
      <rect x="8" y="2" width="1" height="3" fill="currentColor"/>
    </svg>`
  };

  const els = {
    themeBtn: document.getElementById("theme-toggle-btn"),
    copyBtn: document.getElementById("copy-page-btn"),
    avatarSlot: document.getElementById("avatar-slot"),
    profileName: document.getElementById("profile-name"),
    profileHandle: document.getElementById("profile-handle"),
    profileBio: document.getElementById("profile-bio"),
    stateLoading: document.getElementById("state-loading"),
    stateError: document.getElementById("state-error"),
    stateEmpty: document.getElementById("state-empty"),
    linksContent: document.getElementById("links-content"),
    guidesSlot: document.getElementById("guides-slot"),
    featuredSlot: document.getElementById("featured-slot"),
    videoSlot: document.getElementById("video-slot"),
    directorySlot: document.getElementById("directory-slot"),
    retryBtn: document.getElementById("retry-btn"),
    emptyGuideBtn: document.getElementById("empty-guide-btn"),
    openGuideBtn: document.getElementById("open-guide-btn"),
    toastRegion: document.getElementById("toast-region"),
    dialog: document.getElementById("setup-dialog"),
    dialogTitle: document.getElementById("dialog-title"),
    dialogMessage: document.getElementById("dialog-message"),
    dialogSnippet: document.getElementById("dialog-snippet"),
    dialogCloseBox: document.getElementById("dialog-close-box"),
    dialogOkBtn: document.getElementById("dialog-ok-btn")
  };

  let toastTimer = null;

  function showToast(text) {
    els.toastRegion.innerHTML = "";
    const box = document.createElement("div");
    box.className = "toast-box";
    box.textContent = text;
    els.toastRegion.appendChild(box);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toastRegion.innerHTML = "";
    }, 2600);
  }

  function applyTheme(theme) {
    const resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", resolved);
    els.themeBtn.setAttribute("aria-pressed", String(resolved === "dark"));
    els.themeBtn.textContent = resolved === "dark" ? "Mode Terang" : "Mode Gelap";
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", resolved === "dark" ? "#111827" : "#5B87D1");
    }
    try {
      localStorage.setItem("yuudev-theme", resolved);
    } catch (_) {
      // Ignore storage failures in restricted browsing contexts.
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem("yuudev-theme");
    } catch (_) {
      saved = null;
    }
    if (saved === "dark" || saved === "light") {
      applyTheme(saved);
    } else {
      applyTheme("light");
    }

    els.themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  function initCopyButton() {
    els.copyBtn.addEventListener("click", async () => {
      const url = window.location.href;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(url);
        } else {
          const temp = document.createElement("textarea");
          temp.value = url;
          temp.setAttribute("readonly", "");
          temp.style.position = "absolute";
          temp.style.left = "-9999px";
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
        }
        showToast("Link halaman disalin.");
      } catch (_) {
        showToast("Gagal menyalin otomatis. Salin dari bilah alamat.");
      }
    });
  }

  function openSetupDialog(item) {
    if (item) {
      els.dialogTitle.textContent = `URL ${item.platform} belum diisi`;
      els.dialogMessage.textContent = `Buka file config.js, cari item "${item.id}", lalu isi kolom url dengan alamat ${item.platform} Anda.`;
      els.dialogSnippet.textContent = `id: "${item.id}", url: "https://..."`;
    } else {
      els.dialogTitle.textContent = "Cara Edit Tautan";
      els.dialogMessage.textContent = "Buka file config.js di folder proyek, lalu isi kolom url untuk TikTok, YouTube, GitHub, Lynk.id, Instagram, dan Facebook.";
      els.dialogSnippet.textContent = 'url: "https://lynk.id/yuudev"';
    }
    if (typeof els.dialog.showModal === "function") {
      els.dialog.showModal();
    } else {
      els.dialog.setAttribute("open", "");
    }
  }

  function closeSetupDialog() {
    if (typeof els.dialog.close === "function") {
      els.dialog.close();
    } else {
      els.dialog.removeAttribute("open");
    }
  }

  function initDialog() {
    els.dialogCloseBox.addEventListener("click", closeSetupDialog);
    els.dialogOkBtn.addEventListener("click", closeSetupDialog);
    if (els.openGuideBtn) {
      els.openGuideBtn.addEventListener("click", () => openSetupDialog(null));
    }
    els.emptyGuideBtn.addEventListener("click", () => openSetupDialog(null));
    els.dialog.addEventListener("click", (event) => {
      const rect = els.dialog.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) {
        closeSetupDialog();
      }
    });
  }

  function isValidUrl(value) {
    if (typeof value !== "string" || !value.trim()) return false;
    try {
      const parsed = new URL(value.trim());
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch (_) {
      return false;
    }
  }

  function renderProfile(profile) {
    els.profileName.textContent = profile.name || "YuuDev";
    els.profileHandle.textContent = profile.handle || "@yuudev";
    els.profileBio.textContent = profile.bio || "";

    els.avatarSlot.innerHTML = "";
    if (profile.avatarUrl && profile.avatarUrl.trim()) {
      const img = document.createElement("img");
      img.className = "avatar-img";
      img.src = profile.avatarUrl.trim();
      img.alt = `Foto profil ${profile.name || "YuuDev"}`;
      img.width = 88;
      img.height = 88;
      img.setAttribute("fetchpriority", "high");
      els.avatarSlot.removeAttribute("aria-hidden");
      els.avatarSlot.appendChild(img);
    } else {
      const span = document.createElement("span");
      span.className = "avatar-initials";
      span.textContent = profile.initials || "YD";
      els.avatarSlot.setAttribute("aria-hidden", "true");
      els.avatarSlot.appendChild(span);
    }
  }

  function renderFeatured(items) {
    els.featuredSlot.innerHTML = "";
    if (!items.length) return;

    const heading = document.createElement("h2");
    heading.className = "section-heading";
    heading.textContent = "TAUTAN UTAMA";
    els.featuredSlot.appendChild(heading);

    const stack = document.createElement("div");
    stack.className = "featured-stack";

    items.forEach((item) => {
      const hasUrl = isValidUrl(item.url);
      const isSaweria = item.id === "saweria";

      const win = document.createElement("article");
      win.className = `mac-window featured-window ${isSaweria ? "featured-saweria" : ""}`;
      win.innerHTML = `
        <div class="window-titlebar" aria-hidden="true">
          <span class="window-box"></span>
          <span class="window-stripes"></span>
          <span class="window-label">${item.platform.toUpperCase()}</span>
          <span class="window-stripes"></span>
        </div>
      `;

      const body = document.createElement("div");
      body.className = "featured-body";

      const top = document.createElement("div");
      top.className = "featured-top";
      top.innerHTML = `
        <div class="pixel-icon-box icon-${item.id}">${PIXEL_ICONS[item.id] || PIXEL_ICONS.lynk}</div>
        <div class="featured-meta">
          <h3 class="featured-title">${item.title}</h3>
          <p class="featured-desc">${item.description}</p>
        </div>
      `;

      const footer = document.createElement("div");
      footer.className = "featured-footer";

      if (hasUrl) {
        const link = document.createElement("a");
        link.className = `pixel-btn ${isSaweria ? "pixel-btn-saweria" : "pixel-btn-featured"}`;
        link.href = item.url.trim();
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = item.ctaLabel || `Buka ${item.platform}`;
        footer.appendChild(link);
      } else {
        const tag = document.createElement("span");
        tag.className = "status-tag";
        tag.textContent = "Link belum diisi";
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `pixel-btn ${isSaweria ? "pixel-btn-saweria" : "pixel-btn-featured"}`;
        btn.textContent = `Atur ${item.platform}`;
        btn.addEventListener("click", () => openSetupDialog(item));
        footer.appendChild(tag);
        footer.appendChild(btn);
      }

      body.appendChild(top);
      body.appendChild(footer);
      win.appendChild(body);
      stack.appendChild(win);
    });

    els.featuredSlot.appendChild(stack);
  }

  function renderVideoGrid(items) {
    els.videoSlot.innerHTML = "";
    if (!items.length) return;

    const heading = document.createElement("h2");
    heading.className = "section-heading";
    heading.textContent = "VIDEO & KONTEN";
    els.videoSlot.appendChild(heading);

    const grid = document.createElement("div");
    grid.className = "video-grid";

    items.forEach((item) => {
      const hasUrl = isValidUrl(item.url);
      const card = document.createElement(hasUrl ? "a" : "button");
      card.className = `video-card card-${item.id}`;

      if (hasUrl) {
        card.href = item.url.trim();
        card.target = "_blank";
        card.rel = "noopener noreferrer";
      } else {
        card.type = "button";
        card.addEventListener("click", () => openSetupDialog(item));
      }

      card.innerHTML = `
        <div class="video-card-bar" aria-hidden="true">
          <span>${item.platform.toUpperCase()}.MOV</span>
          <span>16-BIT</span>
        </div>
        <div class="video-card-body">
          <div class="video-card-head">
            <div class="pixel-icon-box icon-${item.id}">${PIXEL_ICONS[item.id] || ""}</div>
            <span class="${hasUrl ? "row-action-label" : "row-placeholder-label"}">
              ${hasUrl ? "Buka" : "Belum diisi"}
            </span>
          </div>
          <div>
            <h3 class="video-card-title">${item.title}</h3>
            <p class="video-card-desc">${item.description}</p>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

    els.videoSlot.appendChild(grid);
  }

  function renderDirectory(items) {
    els.directorySlot.innerHTML = "";
    if (!items.length) return;

    const heading = document.createElement("h2");
    heading.className = "section-heading";
    heading.textContent = "KARYA & SOSIAL";
    els.directorySlot.appendChild(heading);

    const win = document.createElement("div");
    win.className = "mac-window directory-window";
    win.innerHTML = `
      <div class="window-titlebar" aria-hidden="true">
        <span class="window-box"></span>
        <span class="window-stripes"></span>
        <span class="window-label">DIREKTORI</span>
        <span class="window-stripes"></span>
      </div>
    `;

    const list = document.createElement("ul");
    list.className = "directory-list";

    items.forEach((item) => {
      const hasUrl = isValidUrl(item.url);
      const li = document.createElement("li");
      li.className = "directory-item";

      const row = document.createElement(hasUrl ? "a" : "button");
      row.className = `directory-row row-${item.id}`;

      if (hasUrl) {
        row.href = item.url.trim();
        row.target = "_blank";
        row.rel = "noopener noreferrer";
      } else {
        row.type = "button";
        row.addEventListener("click", () => openSetupDialog(item));
      }

      row.innerHTML = `
        <span class="pixel-icon-box icon-${item.id}">${PIXEL_ICONS[item.id] || ""}</span>
        <span class="directory-meta">
          <span class="directory-title">${item.title}</span>
          <span class="directory-desc">${item.description}</span>
        </span>
        <span class="${hasUrl ? "row-action-label" : "row-placeholder-label"}">
          ${hasUrl ? "Buka" : "Belum diisi"}
        </span>
      `;

      li.appendChild(row);
      list.appendChild(li);
    });

    win.appendChild(list);
    els.directorySlot.appendChild(win);
  }

  function renderApp() {
    els.stateLoading.hidden = true;
    els.stateError.hidden = true;
    els.stateEmpty.hidden = true;
    els.linksContent.hidden = true;

    const cfg = window.YUUDEV_CONFIG;
    if (!cfg || !Array.isArray(cfg.links)) {
      els.stateError.hidden = false;
      return;
    }

    if (cfg.profile) {
      renderProfile(cfg.profile);
    }

    if (cfg.links.length === 0) {
      els.stateEmpty.hidden = false;
      return;
    }

    const featured = cfg.links.filter((l) => l.group === "featured");
    const video = cfg.links.filter((l) => l.group === "video");
    const directory = cfg.links.filter((l) => l.group !== "featured" && l.group !== "video");

    renderGuides(Array.isArray(cfg.reelsGuides) ? cfg.reelsGuides : []);
    renderFeatured(featured);
    renderVideoGrid(video);
    renderDirectory(directory);
    els.linksContent.hidden = false;
  }

  function copySnippet(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`${label} disalin ke clipboard.`),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(`${label} disalin ke clipboard.`);
    } catch (_) {
      showToast("Gagal menyalin otomatis. Silakan salin manual.");
    }
    document.body.removeChild(ta);
  }

  function renderGuides(guides) {
    if (!els.guidesSlot) return;
    els.guidesSlot.innerHTML = "";
    if (!guides.length) return;

    const heading = document.createElement("h2");
    heading.className = "section-heading";
    heading.textContent = "PANDUAN & COMMAND REELS";
    els.guidesSlot.appendChild(heading);

    const win = document.createElement("div");
    win.className = "mac-window guides-window";
    win.innerHTML = `
      <div class="window-titlebar guides-titlebar" aria-hidden="true">
        <span class="window-box"></span>
        <span class="window-stripes"></span>
        <span class="window-label">ARSIP REELS #23 - #28</span>
        <span class="window-stripes"></span>
      </div>
    `;

    const searchWrap = document.createElement("div");
    searchWrap.className = "guide-search-wrap";

    const searchLabel = document.createElement("label");
    searchLabel.className = "sr-only";
    searchLabel.setAttribute("for", "guide-search-input");
    searchLabel.textContent = "Cari panduan atau kata kunci Reels";

    const searchInput = document.createElement("input");
    searchInput.id = "guide-search-input";
    searchInput.type = "search";
    searchInput.className = "guide-search-input";
    searchInput.placeholder = "Cari topik / keyword (misal: PDF, Ollama, Server, Vercel)...";
    searchInput.autocomplete = "off";

    searchWrap.appendChild(searchLabel);
    searchWrap.appendChild(searchInput);
    win.appendChild(searchWrap);

    const list = document.createElement("div");
    list.className = "guide-list";

    const emptyMsg = document.createElement("p");
    emptyMsg.className = "guide-empty";
    emptyMsg.textContent = "Panduan tidak ditemukan. Coba kata kunci lain (PDF, Ollama, Vercel, Server).";
    emptyMsg.hidden = true;

    const guideNodes = guides.map((g, idx) => {
      const details = document.createElement("details");
      details.className = "guide-item";
      if (idx === 0) {
        details.open = true;
      }

      const summary = document.createElement("summary");
      summary.className = "guide-summary";
      summary.innerHTML = `
        <span class="guide-summary-main">
          <span class="guide-code">${g.code}</span>
          <span class="guide-title-wrap">
            <span class="guide-title">${g.title}</span>
            <span class="guide-keyword">Kata kunci: ${g.keyword}</span>
          </span>
        </span>
        <span class="guide-chevron" aria-hidden="true"></span>
      `;
      details.appendChild(summary);

      const body = document.createElement("div");
      body.className = "guide-body";

      if (g.summary) {
        const p = document.createElement("p");
        p.className = "guide-desc";
        p.textContent = g.summary;
        body.appendChild(p);
      }

      if (Array.isArray(g.steps) && g.steps.length) {
        const ol = document.createElement("ol");
        ol.className = "guide-steps";
        g.steps.forEach((stepText) => {
          const li = document.createElement("li");
          li.textContent = stepText;
          ol.appendChild(li);
        });
        body.appendChild(ol);
      }

      if (g.copyText) {
        const pre = document.createElement("pre");
        pre.className = "guide-code-block";
        const code = document.createElement("code");
        code.textContent = g.copyText;
        pre.appendChild(code);
        body.appendChild(pre);
      }

      const actions = document.createElement("div");
      actions.className = "guide-actions";

    if (g.copyText) {
      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "pixel-btn pixel-btn-featured";
      copyBtn.textContent = g.copyLabel || "Salin Command";
      copyBtn.addEventListener("click", () => copySnippet(g.copyText, g.copyLabel || "Teks"));
      actions.appendChild(copyBtn);
    }

    if (g.slug && window.YUUDEV_UI) {
      const openPageLink = document.createElement("a");
      openPageLink.className = "pixel-btn guide-link-btn";
      openPageLink.href = window.YUUDEV_UI.getRouteHref(g.slug);
      openPageLink.textContent = `Buka /${g.slug}`;
      actions.appendChild(openPageLink);

      const copyRouteBtn = document.createElement("button");
      copyRouteBtn.type = "button";
      copyRouteBtn.className = "pixel-btn guide-link-btn";
      copyRouteBtn.textContent = "Salin Link";
      copyRouteBtn.addEventListener("click", () => {
        const shareUrl = window.YUUDEV_UI.getShareUrl(g.slug);
        copySnippet(shareUrl, `Link /${g.slug}`);
      });
      actions.appendChild(copyRouteBtn);
    }

    if (isValidUrl(g.externalUrl)) {
      const extLink = document.createElement("a");
      extLink.className = "pixel-btn guide-link-btn";
      extLink.href = g.externalUrl.trim();
      extLink.target = "_blank";
      extLink.rel = "noopener noreferrer";
      extLink.textContent = g.externalLabel || "Buka Link";
      actions.appendChild(extLink);
    }

      if (actions.childElementCount > 0) {
        body.appendChild(actions);
      }

      details.appendChild(body);
      list.appendChild(details);

      const searchBlob = `${g.code} ${g.keyword} ${g.title} ${g.summary || ""} ${(g.steps || []).join(" ")}`.toLowerCase();
      return { details, searchBlob };
    });

    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      let visibleCount = 0;
      guideNodes.forEach(({ details, searchBlob }) => {
        const matched = !q || searchBlob.includes(q);
        details.hidden = !matched;
        if (matched) visibleCount++;
      });
      emptyMsg.hidden = visibleCount > 0;
    });

    win.appendChild(list);
    win.appendChild(emptyMsg);
    els.guidesSlot.appendChild(win);
  }

  initTheme();
  initCopyButton();
  initDialog();
  els.retryBtn.addEventListener("click", () => window.location.reload());
  renderApp();
})();
