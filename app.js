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

    const item = items[0];
    const hasUrl = isValidUrl(item.url);

    const heading = document.createElement("h2");
    heading.className = "section-heading";
    heading.textContent = "TAUTAN UTAMA";
    els.featuredSlot.appendChild(heading);

    const win = document.createElement("article");
    win.className = "mac-window featured-window";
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
      link.className = "pixel-btn pixel-btn-featured";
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
      btn.className = "pixel-btn pixel-btn-featured";
      btn.textContent = `Atur ${item.platform}`;
      btn.addEventListener("click", () => openSetupDialog(item));
      footer.appendChild(tag);
      footer.appendChild(btn);
    }

    body.appendChild(top);
    body.appendChild(footer);
    win.appendChild(body);
    els.featuredSlot.appendChild(win);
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

    renderFeatured(featured);
    renderVideoGrid(video);
    renderDirectory(directory);
    els.linksContent.hidden = false;
  }

  initTheme();
  initCopyButton();
  initDialog();
  els.retryBtn.addEventListener("click", () => window.location.reload());
  renderApp();
})();
