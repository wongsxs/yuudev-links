(() => {
  let toastTimer = null;

  function showToast(text) {
    const region = document.getElementById("toast-region");
    if (!region) return;
    region.innerHTML = "";
    const box = document.createElement("div");
    box.className = "toast-box";
    box.textContent = text;
    region.appendChild(box);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      region.innerHTML = "";
    }, 2600);
  }

  function fallbackCopy(text, successMsg) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.left = "-9999px";
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (_) {
      showToast("Gagal menyalin otomatis. Silakan salin manual.");
    }
    document.body.removeChild(temp);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function applyTheme(theme) {
    const resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", resolved);
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", String(resolved === "dark"));
      themeBtn.textContent = resolved === "dark" ? "Mode Terang" : "Mode Gelap";
    }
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
    applyTheme(saved === "dark" || saved === "light" ? saved : "light");

    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        applyTheme(current === "dark" ? "light" : "dark");
      });
    }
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

  function getRouteHref(slug) {
    const isLocal =
      window.location.hostname === "127.0.0.1" ||
      window.location.hostname === "localhost" ||
      window.location.protocol === "file:";
    return isLocal ? `./${slug}.html` : `/${slug}`;
  }

  function getShareUrl(slug) {
    const base = (window.YUUDEV_CONFIG && window.YUUDEV_CONFIG.siteBaseUrl) || "https://yuudev.page2.id";
    return `${base.replace(/\/$/, "")}/${slug}`;
  }

  function getHomeHref() {
    const isLocal =
      window.location.hostname === "127.0.0.1" ||
      window.location.hostname === "localhost" ||
      window.location.protocol === "file:";
    return isLocal ? "./index.html" : "/";
  }

  window.YUUDEV_UI = {
    showToast,
    copyText,
    initTheme,
    isValidUrl,
    getRouteHref,
    getShareUrl,
    getHomeHref
  };
})();
