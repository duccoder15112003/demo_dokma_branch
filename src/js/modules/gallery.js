// Product detail thumbnail switcher and share button (Slide 18)

export function initProductGallery() {
  const mainVisual = document.querySelector("[data-gallery-main]");
  const thumbs = document.querySelectorAll("[data-gallery-thumb]");

  if (mainVisual && thumbs.length) {
    thumbs.forEach((thumb) => {
      thumb.addEventListener("click", () => {
        const tone = thumb.getAttribute("data-tone") || "sand";
        const label = thumb.getAttribute("data-label") || "";

        thumbs.forEach((t) => {
          const active = t === thumb;
          t.setAttribute("aria-pressed", String(active));
          t.classList.toggle("product-gallery__thumb--active", active);
        });

        mainVisual.classList.remove(
          "media-placeholder--sand",
          "media-placeholder--mint",
          "media-placeholder--peach"
        );
        mainVisual.classList.add(`media-placeholder--${tone}`);
        if (label) {
          mainVisual.setAttribute("aria-label", label);
        }
      });
    });
  }

  const shareBtn = document.querySelector("[data-share-product]");
  const feedback = document.querySelector("[data-share-feedback]");
  if (!shareBtn) return;

  shareBtn.addEventListener("click", async () => {
    const shareData = {
      title: document.title,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        if (feedback) feedback.textContent = "Đã sao chép liên kết sản phẩm.";
      }
    } catch {
      if (feedback)
        feedback.textContent = "Không thể chia sẻ lúc này, vui lòng sao chép URL trình duyệt.";
    }
  });
}
