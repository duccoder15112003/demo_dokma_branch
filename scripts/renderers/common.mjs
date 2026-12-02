export const CHECK_ICON_SVG = `<svg class="values-strip__icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
  <circle cx="10" cy="10" r="8.5" stroke="#0D6E3B" stroke-width="1.5"/>
  <path d="M6.8 10.2L9 12.4L13.5 7.8" stroke="#0D6E3B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

export const CHECK_CIRCLE_LG_SVG = `<svg class="cert-card__icon" viewBox="0 0 36 36" fill="none" aria-hidden="true">
  <circle cx="18" cy="18" r="17" fill="#E7F1EA" stroke="#0D6E3B" stroke-width="1.4"/>
  <path d="M12 18.4L16 22.4L24.2 14.2" stroke="#0D6E3B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

export const DOKMA_LOGO_SVG = `<svg class="site-header__logo-mark" viewBox="0 0 26 22" fill="none" aria-hidden="true">
  <path d="M11 19C6.03 19 2 15.19 2 10.5C2 5.81 6.03 2 11 2C15.42 2 19 5.36 19 9.5C19 12.81 16.31 15.5 13 15.5C10.51 15.5 8.5 13.49 8.5 11C8.5 9.07 10.07 7.5 12 7.5C13.38 7.5 14.5 8.62 14.5 10" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M4 19H21.5C22.88 19 24 17.88 24 16.5V12.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M21 7.5L19.5 4M24 8.5L24.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
</svg>`;

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function interpolate(template, map) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => (key in map ? map[key] : ""));
}

export function renderBreadcrumb(items) {
  const parts = items.map((item, idx) => {
    const isLast = idx === items.length - 1;
    const sep = idx > 0 ? '<span aria-hidden="true">›</span>' : "";
    if (isLast || !item.href) {
      return `${sep}<span class="breadcrumb__current" aria-current="page">${escapeHtml(item.label)}</span>`;
    }
    return `${sep}<a class="breadcrumb__link" href="${item.href}">${escapeHtml(item.label)}</a>`;
  });
  return `<nav class="breadcrumb" aria-label="Đường dẫn">${parts.join("")}</nav>`;
}

export function renderStoryBottomNav(prev, next) {
  return `<nav class="story-bottom-nav" aria-label="Điều hướng chương">
  <a class="story-bottom-nav__prev" href="${prev.href}">${escapeHtml(prev.label)}</a>
  <a class="story-bottom-nav__next" href="${next.href}">${escapeHtml(next.label)}</a>
</nav>`;
}

export function renderLightboxModal() {
  return `<div class="lightbox" data-lightbox aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="lightbox-title">
  <div class="lightbox__dialog">
    <div class="lightbox__header">
      <h2 class="heading-h3" id="lightbox-title" data-lightbox-title></h2>
      <button class="lightbox__close" type="button" aria-label="Đóng cửa sổ xem lớn" data-lightbox-close>×</button>
    </div>
    <div class="media-placeholder media-placeholder--sand lightbox__visual" data-lightbox-visual></div>
    <p class="text-small" data-lightbox-desc></p>
  </div>
</div>`;
}
