(() => {
  "use strict";

  let enabled = true;

  const ITEM_SELECTORS = [
    "ytd-rich-item-renderer",
    "ytd-rich-section-renderer",
    "ytd-video-renderer",
    "ytd-grid-video-renderer",
    "ytd-compact-video-renderer",
    "ytd-reel-shelf-renderer",
    "ytd-guide-entry-renderer",
    "ytd-mini-guide-entry-renderer",
    "yt-lockup-view-model"
  ].join(",");

  // Hide the "Shorts" button in the left sidebar (full and mini versions)
  function sweepSidebar() {
    document
      .querySelectorAll("ytd-guide-entry-renderer, ytd-mini-guide-entry-renderer")
      .forEach((entry) => {
        if (entry.hasAttribute("data-sbg-hidden")) return;
        const link = entry.querySelector("a");
        const href = (link && link.getAttribute("href")) || "";
        const label = (
          (link && link.getAttribute("title")) ||
          entry.getAttribute("aria-label") ||
          ""
        ).trim();
        if (/(^|\/)shorts(\/|$)/.test(href) || label === "Shorts") {
          entry.setAttribute("data-sbg-hidden", "");
        }
      });
  }

  // Mark any element that contains a link to /shorts/
  function sweep() {
    if (!enabled) return;
    sweepSidebar();
    document.querySelectorAll('a[href^="/shorts"]').forEach((link) => {
      const item = link.closest(ITEM_SELECTORS);
      if (item && !item.hasAttribute("data-sbg-hidden")) {
        item.setAttribute("data-sbg-hidden", "");
      }
    });
  }

  // Send /shorts/ID to the regular watch page
  function redirectShorts() {
    if (!enabled) return;
    const match = location.pathname.match(/^\/shorts\/([\w-]+)/);
    if (match) {
      location.replace("/watch?v=" + match[1]);
    }
  }

  function apply() {
    document.documentElement.classList.toggle("sbg-on", enabled);
    redirectShorts();
    sweep();
  }

  // Debounce so we don't run on every tiny DOM change
  let timer = null;
  function scheduleSweep() {
    if (timer) return;
    timer = setTimeout(() => {
      timer = null;
      sweep();
    }, 150);
  }

  // Load saved setting (default: on)
  try {
    chrome.storage.sync.get({ enabled: true }, (data) => {
      enabled = data.enabled;
      apply();
    });
    chrome.storage.onChanged.addListener((changes) => {
      if (changes.enabled) {
        enabled = changes.enabled.newValue;
        if (!enabled) {
          document.querySelectorAll("[data-sbg-hidden]").forEach((el) =>
            el.removeAttribute("data-sbg-hidden")
          );
        }
        apply();
      }
    });
  } catch (e) {
    apply();
  }

  // Apply immediately (CSS works even before the DOM is ready)
  apply();

  // YouTube is a single-page app: watch for navigation and new content
  window.addEventListener("yt-navigate-finish", apply);
  new MutationObserver(scheduleSweep).observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["href", "title", "aria-label"]
  });
})();