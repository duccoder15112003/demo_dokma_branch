// Accessible lightbox for Lookbook shots (Slide 20) and Certification previews (Slide 22)

export function initLightbox() {
  const modal = document.querySelector("[data-lightbox]");
  const triggers = document.querySelectorAll("[data-lightbox-trigger]");
  if (!modal || !triggers.length) return;

  const titleEl = modal.querySelector("[data-lightbox-title]");
  const descEl = modal.querySelector("[data-lightbox-desc]");
  const visualEl = modal.querySelector("[data-lightbox-visual]");
  const closeBtn = modal.querySelector("[data-lightbox-close]");
  let lastFocused = null;

  const close = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (lastFocused instanceof HTMLElement) {
      lastFocused.focus();
    }
  };

  const open = (trigger) => {
    lastFocused = trigger;
    const title = trigger.getAttribute("data-lightbox-title") || "";
    const desc = trigger.getAttribute("data-lightbox-desc") || "";
    const tone = trigger.getAttribute("data-lightbox-tone") || "sand";

    if (titleEl) titleEl.textContent = title;
    if (descEl) descEl.textContent = desc;
    if (visualEl) {
      visualEl.classList.remove(
        "media-placeholder--sand",
        "media-placeholder--mint",
        "media-placeholder--peach",
        "media-placeholder--dark"
      );
      visualEl.classList.add(`media-placeholder--${tone}`);
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    if (closeBtn instanceof HTMLElement) closeBtn.focus();
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => open(trigger));
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", close);
  }

  modal.addEventListener("click", (event) => {
    if (event.target === modal) close();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      close();
    }
  });
}
