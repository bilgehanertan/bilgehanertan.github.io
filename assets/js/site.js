(function () {
  const root = document.documentElement;

  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    const label = () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      themeToggle.setAttribute("aria-label", "Switch to " + next + " mode");
    };
    themeToggle.addEventListener("click", () => {
      window.setThemeSetting(root.dataset.theme === "dark" ? "light" : "dark");
      label();
    });
    new MutationObserver(label).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    label();
  }

  const searchToggle = document.getElementById("search-toggle");
  if (searchToggle) {
    if (/Mac|iPhone|iPad/.test(navigator.platform)) searchToggle.querySelector("kbd").textContent = "⌘K";
    // ninja-keys.min.js is a deferred module, so an early click can land before the element upgrades.
    searchToggle.addEventListener("click", () => customElements.whenDefined("ninja-keys").then(() => document.querySelector("ninja-keys").open()));
  }

  // Paper drawers (abstract, BibTeX, award): one open per paper.
  document.addEventListener("click", (event) => {
    const toggle = event.target.closest("[data-drawer]");
    if (toggle) {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle
        .closest(".paper")
        .querySelectorAll("[data-drawer]")
        .forEach((other) => {
          const isTarget = other === toggle;
          other.setAttribute("aria-expanded", String(isTarget && open));
          other.querySelector(".arr").textContent = isTarget && open ? "−" : "+";
          document.getElementById(other.getAttribute("aria-controls")).hidden = !(isTarget && open);
        });
      return;
    }

    const copy = event.target.closest("[data-copy]");
    if (copy) {
      const text = copy.parentElement.querySelector("code").textContent;
      navigator.clipboard.writeText(text).then(() => {
        copy.textContent = "Copied";
        setTimeout(() => (copy.textContent = "Copy"), 1500);
      });
      return;
    }

    const more = event.target.closest("[data-more-authors]");
    if (more) {
      const toggle = more.parentElement;
      toggle.nextElementSibling.hidden = false;
      toggle.remove();
    }
  });

  // Enlarged first-page preview for paper thumbnails on hover or keyboard focus.
  // A click follows the thumbnail's link; on touch, the first tap previews and the second follows it.
  const pop = document.getElementById("preview-pop");
  const popImg = pop.querySelector("img");
  const EDGE = 16;
  const GAP = 20;
  const MAX_WIDTH = 480;
  let current = null;
  let lastPointer = "mouse";

  const place = (thumb) => {
    const img = thumb.querySelector("img");
    const ratio = img.naturalWidth ? img.naturalHeight / img.naturalWidth : 1.295;
    const vw = root.clientWidth;
    const vh = window.innerHeight;
    const width = Math.min(MAX_WIDTH, vw - 2 * EDGE, (vh - 2 * EDGE) / ratio);
    const height = width * ratio;
    const box = thumb.getBoundingClientRect();
    // Open to the right of the thumbnail; where the window is too narrow, slide left only as far as needed.
    const left = Math.max(EDGE, Math.min(box.right + GAP, vw - width - EDGE));
    const top = Math.min(Math.max(EDGE, box.top + box.height / 2 - height / 2), vh - height - EDGE);
    pop.style.width = width + "px";
    pop.style.left = left + "px";
    pop.style.top = top + "px";
  };

  const show = (thumb) => {
    if (current && current !== thumb) delete current.dataset.open;
    const img = thumb.querySelector("img");
    popImg.src = img.currentSrc || img.src;
    place(thumb);
    pop.hidden = false;
    thumb.dataset.open = "";
    current = thumb;
  };

  const hide = () => {
    if (!current) return;
    pop.hidden = true;
    delete current.dataset.open;
    current = null;
  };

  document.addEventListener("pointerdown", (event) => {
    lastPointer = event.pointerType;
  });
  document.addEventListener("pointerover", (event) => {
    const thumb = event.target.closest("[data-preview]");
    if (thumb && event.pointerType === "mouse") show(thumb);
  });
  document.addEventListener("pointerout", (event) => {
    const thumb = event.target.closest("[data-preview]");
    if (thumb && event.pointerType === "mouse" && !thumb.contains(event.relatedTarget)) hide();
  });
  document.addEventListener("focusin", (event) => {
    const thumb = event.target.closest("[data-preview]");
    if (thumb && thumb.matches(":focus-visible")) show(thumb);
  });
  document.addEventListener("focusout", (event) => {
    if (event.target.closest("[data-preview]") === current) hide();
  });
  document.addEventListener("click", (event) => {
    const thumb = event.target.closest("[data-preview]");
    if (!thumb) return hide();
    if (lastPointer === "touch" && current !== thumb) {
      event.preventDefault();
      show(thumb);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") hide();
  });
  window.addEventListener("scroll", () => current && place(current), { passive: true });
  window.addEventListener("resize", () => current && place(current));
})();
