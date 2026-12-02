import {
  CHECK_CIRCLE_LG_SVG,
  CHECK_ICON_SVG,
  escapeHtml,
  renderBreadcrumb,
  renderLightboxModal,
} from "./common.mjs";

function renderFilterChips(groupName, label, filters) {
  const buttons = filters
    .map((f, idx) => {
      const active = idx === 0;
      const cls = active ? "chip chip--active" : "chip";
      return `<button class="${cls}" type="button" data-filter-value="${escapeHtml(f.value)}" aria-pressed="${String(active)}">${escapeHtml(f.label)}</button>`;
    })
    .join("");
  const labelHtml = label ? `<span class="chip-group__label">${escapeHtml(label)}</span>` : "";
  return `<div class="chip-group" data-filter-group="${escapeHtml(groupName)}" role="group" aria-label="${escapeHtml(label || groupName)}">${labelHtml}${buttons}</div>`;
}

export function buildCatalogPages(content) {
  const pages = [];

  // Slide 16: Products Overview (/san-pham/)
  const po = content.products.overview;
  const poCards = po.categories
    .map(
      (c) => `<a class="category-card" href="${c.href}">
      <div class="media-placeholder media-placeholder--lg media-placeholder--${c.tone} media-placeholder--card" role="img" aria-label="${escapeHtml(c.title)}"></div>
      <h2 class="category-card__title">${escapeHtml(c.title)}</h2>
      <p class="category-card__desc">${escapeHtml(c.description)} · <span class="category-card__action">${escapeHtml(c.actionLabel)}</span></p>
    </a>`
    )
    .join("");

  pages.push({
    route: po.route,
    activeNav: "products",
    metaTitle: po.metaTitle,
    metaDescription: po.metaDescription,
    mainHtml: `<main id="main-content" class="section">
      <div class="container stack stack--lg">
        <div class="section__header section__header--split">
          <div class="stack stack--sm">
            <span class="eyebrow">${escapeHtml(po.eyebrow)}</span>
            <h1 class="heading-h1">${escapeHtml(po.title)}</h1>
          </div>
          <p class="text-body">${escapeHtml(po.description)}</p>
        </div>
        <div class="grid grid--3">${poCards}</div>
      </div>
    </main>`,
  });

  // Slide 17: Category Sample (/san-pham/thoi-trang-be/)
  const pc = content.products.categorySample;
  const highlights = pc.highlights
    .map(
      (h) => `<div class="category-highlight">
      <span class="category-highlight__icon">${CHECK_ICON_SVG}</span>
      <div>
        <h2 class="category-highlight__title">${escapeHtml(h.title)}</h2>
        <p class="text-small">${escapeHtml(h.description)}</p>
      </div>
    </div>`
    )
    .join("");
  const productCards = pc.items
    .map(
      (
        item,
        idx
      ) => `<a class="product-card" href="${item.href}" data-filter-item="age" data-filter-tags="${escapeHtml(item.ageTag)}">
      <div class="media-placeholder media-placeholder--${item.tone} media-placeholder--square" role="img" aria-label="${escapeHtml(item.name)} ${idx + 1}"></div>
      <h3 class="product-card__title">${escapeHtml(item.name)}</h3>
      <p class="product-card__meta">${escapeHtml(item.ageLabel)}</p>
    </a>`
    )
    .join("");

  pages.push({
    route: pc.route,
    activeNav: "products",
    metaTitle: pc.metaTitle,
    metaDescription: pc.metaDescription,
    mainHtml: `<main id="main-content" class="section">
      <div class="container stack stack--lg">
        ${renderBreadcrumb(pc.breadcrumb)}
        <section class="category-banner">
          <h1 class="heading-h1">${escapeHtml(pc.title)}</h1>
          <p class="text-body">${escapeHtml(pc.description)}</p>
        </section>
        <div class="category-highlights">${highlights}</div>
        ${renderFilterChips("age", pc.filterLabel, pc.filters)}
        <div class="grid grid--6">${productCards}</div>
        <p class="text-body" data-filter-empty="age" hidden>${escapeHtml(pc.emptyMessage)}</p>
      </div>
    </main>`,
  });

  // Slide 18: Product Detail (/san-pham/thoi-trang-be/ten-san-pham/)
  const pd = content.products.detailSample;
  const thumbs = pd.thumbs
    .map((t, idx) => {
      const active = idx === 0;
      const cls = active
        ? "product-gallery__thumb product-gallery__thumb--active"
        : "product-gallery__thumb";
      return `<button class="${cls}" type="button" data-gallery-thumb data-tone="${escapeHtml(t.tone)}" data-label="${escapeHtml(t.label)}" aria-pressed="${String(active)}" aria-label="${escapeHtml(t.label)}">
        <span class="media-placeholder media-placeholder--${t.tone} media-placeholder--square" aria-hidden="true"></span>
      </button>`;
    })
    .join("");
  const specs = pd.specs
    .map(
      (s) => `<div class="product-specs__row">
      <dt class="product-specs__key">${escapeHtml(s.key)}</dt>
      <dd class="product-specs__val">${escapeHtml(s.value)}</dd>
    </div>`
    )
    .join("");

  pages.push({
    route: pd.route,
    activeNav: "products",
    metaTitle: pd.metaTitle,
    metaDescription: pd.metaDescription,
    mainHtml: `<main id="main-content" class="section">
      <div class="container stack stack--lg">
        ${renderBreadcrumb(pd.breadcrumb)}
        <div class="product-detail__grid">
          <div>
            <div class="media-placeholder media-placeholder--lg media-placeholder--sand media-placeholder--square" role="img" aria-label="${escapeHtml(pd.thumbs[0].label)}" data-gallery-main></div>
            <div class="product-gallery__thumbs">${thumbs}</div>
          </div>
          <div class="stack">
            <span class="eyebrow">${escapeHtml(pd.eyebrow)}</span>
            <h1 class="heading-h1">${escapeHtml(pd.title)}</h1>
            <p class="text-body">${escapeHtml(pd.description)}</p>
            <dl class="product-specs">${specs}</dl>
            <div class="cluster">
              <a class="btn btn--primary" href="${pd.inquiryHref}">${escapeHtml(pd.inquiryLabel)}</a>
              <button class="btn btn--outline" type="button" data-share-product>${escapeHtml(pd.shareLabel)}</button>
            </div>
            <p class="share-feedback" role="status" aria-live="polite" data-share-feedback></p>
          </div>
        </div>
      </div>
    </main>`,
  });

  // Slide 19: Collections List (/bo-suu-tap/)
  const cl = content.collections.list;
  const colCards = cl.items
    .map(
      (item) => `<a class="collection-tile" href="${item.href}">
      <div class="media-placeholder media-placeholder--lg media-placeholder--${item.tone} media-placeholder--card" role="img" aria-label="${escapeHtml(item.title)}"></div>
      <span class="collection-tile__meta">${escapeHtml(item.meta)}</span>
      <h2 class="collection-tile__title">${escapeHtml(item.title)}</h2>
    </a>`
    )
    .join("");

  pages.push({
    route: cl.route,
    activeNav: "collections",
    metaTitle: cl.metaTitle,
    metaDescription: cl.metaDescription,
    mainHtml: `<main id="main-content" class="section">
      <div class="container stack stack--lg">
        <div class="stack stack--sm">
          <span class="eyebrow">${escapeHtml(cl.eyebrow)}</span>
          <h1 class="heading-h1">${escapeHtml(cl.title)}</h1>
        </div>
        <div class="collections-grid">${colCards}</div>
      </div>
    </main>`,
  });

  // Slide 20: Collection Lookbook (/bo-suu-tap/ten-bo/)
  const lb = content.collections.lookbook;
  const shots = lb.shots
    .map((s) => {
      const tallCls = s.tall ? " lookbook-shot--tall" : "";
      return `<button class="lookbook-shot media-placeholder media-placeholder--${s.tone}${tallCls}" type="button" data-lightbox-trigger data-lightbox-title="${escapeHtml(s.title)}" data-lightbox-desc="${escapeHtml(s.desc)}" data-lightbox-tone="${escapeHtml(s.tone)}" aria-label="${escapeHtml(s.title)}">
        <span class="lookbook-shot__hint">${escapeHtml(lb.zoomHint)}</span>
      </button>`;
    })
    .join("");
  const lbProds = lb.products
    .map(
      (p, idx) => `<a class="product-card" href="${p.href}">
      <div class="media-placeholder media-placeholder--${p.tone} media-placeholder--square" role="img" aria-label="${escapeHtml(p.name)} ${idx + 1}"></div>
      <h3 class="product-card__title">${escapeHtml(p.name)}</h3>
    </a>`
    )
    .join("");

  pages.push({
    route: lb.route,
    activeNav: "collections",
    metaTitle: lb.metaTitle,
    metaDescription: lb.metaDescription,
    mainHtml: `<main id="main-content" class="section">
      <div class="container stack stack--lg">
        <div class="section__header section__header--split">
          <div class="stack stack--sm">
            <span class="eyebrow">${escapeHtml(lb.eyebrow)}</span>
            <h1 class="heading-h1">${escapeHtml(lb.title)}</h1>
          </div>
          <p class="text-body">${escapeHtml(lb.description)}</p>
        </div>
        <div class="lookbook-grid">${shots}</div>
        <section class="stack">
          <div class="section__header section__header--split">
            <h2 class="heading-h3">${escapeHtml(lb.productsHeading)}</h2>
            <nav class="lookbook-pager" aria-label="Chuyển bộ sưu tập">
              <a class="lookbook-pager__link" href="/bo-suu-tap/">${escapeHtml(lb.pagerPrev)}</a>
              <span aria-hidden="true">·</span>
              <a class="lookbook-pager__link" href="/bo-suu-tap/">${escapeHtml(lb.pagerAll)}</a>
              <span aria-hidden="true">·</span>
              <a class="lookbook-pager__link" href="/bo-suu-tap/">${escapeHtml(lb.pagerNext)}</a>
            </nav>
          </div>
          <div class="grid grid--6">${lbProds}</div>
        </section>
      </div>
      ${renderLightboxModal()}
    </main>`,
  });

  // Slide 21: Judoby (/judoby/)
  const j = content.judoby;
  const jPillars = j.pillars
    .map(
      (p) => `<div class="judoby-pillar">
      <h2 class="judoby-pillar__title">${escapeHtml(p.title)}</h2>
      <p class="judoby-pillar__desc">${escapeHtml(p.description)}</p>
    </div>`
    )
    .join("");
  const jGallery = j.gallery
    .map(
      (g) =>
        `<div class="media-placeholder media-placeholder--${g.tone} media-placeholder--card" role="img" aria-label="${escapeHtml(g.label)}"></div>`
    )
    .join("");

  pages.push({
    route: j.route,
    activeNav: "judoby",
    theme: "judoby",
    includeCtaBand: false,
    metaTitle: j.metaTitle,
    metaDescription: j.metaDescription,
    mainHtml: `<main id="main-content" class="section">
      <div class="container stack stack--lg">
        <div class="judoby-hero">
          <div class="stack">
            <span class="eyebrow">${escapeHtml(j.eyebrow)}</span>
            <h1 class="judoby-hero__title">${escapeHtml(j.title)}</h1>
            <p class="text-lead">${escapeHtml(j.positioning)}</p>
            <div>
              <a class="btn btn--dark-outline" href="/lien-he/?san-pham=Judoby">Liên hệ về Judoby</a>
            </div>
          </div>
          <div class="media-placeholder media-placeholder--lg media-placeholder--dark media-placeholder--hero" role="img" aria-label="Ảnh nhận diện dòng cao cấp Judoby"></div>
        </div>
        <div class="judoby-pillars">${jPillars}</div>
        <div class="grid grid--4">${jGallery}</div>
      </div>
    </main>`,
  });

  // Slide 22: Certifications (/chung-nhan/)
  const cert = content.certifications;
  const certCards = cert.items
    .map(
      (
        c,
        idx
      ) => `<article class="info-card cert-card" data-filter-item="cert" data-filter-tags="${escapeHtml(c.scopeTag)}">
      ${CHECK_CIRCLE_LG_SVG}
      <h2 class="cert-card__title">${escapeHtml(c.title)}</h2>
      <div class="cert-card__meta">
        <p>${escapeHtml(c.scope)}</p>
        <p>${escapeHtml(c.issuer)}</p>
        <p>${escapeHtml(c.validity)}</p>
      </div>
      <button class="cert-card__action" type="button" data-lightbox-trigger data-lightbox-title="${escapeHtml(c.title)} #${idx + 1}" data-lightbox-desc="${escapeHtml(`${c.scope} · ${c.issuer} · ${c.validity} (chờ bản scan gốc từ Dokma)`)}" data-lightbox-tone="mint">${escapeHtml(c.action)}</button>
    </article>`
    )
    .join("");

  pages.push({
    route: cert.route,
    activeNav: "certifications",
    metaTitle: cert.metaTitle,
    metaDescription: cert.metaDescription,
    mainHtml: `<main id="main-content" class="section">
      <div class="container stack stack--lg">
        <div class="section__header section__header--split">
          <div class="stack stack--sm">
            <span class="eyebrow">${escapeHtml(cert.eyebrow)}</span>
            <h1 class="heading-h1">${escapeHtml(cert.title)}</h1>
          </div>
          <p class="text-body">${escapeHtml(cert.description)}</p>
        </div>
        ${renderFilterChips("cert", cert.filterLabel, cert.filters)}
        <div class="grid grid--4">${certCards}</div>
        <p class="text-body" data-filter-empty="cert" hidden>${escapeHtml(cert.emptyMessage)}</p>
      </div>
      ${renderLightboxModal()}
    </main>`,
  });

  // Slide 23: News (/tin-tuc/)
  const news = content.news;
  const sideNews = news.items
    .map(
      (
        n
      ) => `<article class="news-side-item news-card" data-filter-item="news" data-filter-tags="${escapeHtml(n.tag)}">
      <div class="media-placeholder media-placeholder--${n.tone} media-placeholder--square" role="img" aria-label="${escapeHtml(n.title)}"></div>
      <div class="stack stack--sm">
        <p class="news-card__meta">${escapeHtml(n.meta)}</p>
        <h2 class="news-card__title">${escapeHtml(n.title)}</h2>
      </div>
    </article>`
    )
    .join("");

  pages.push({
    route: news.route,
    activeNav: "news",
    metaTitle: news.metaTitle,
    metaDescription: news.metaDescription,
    mainHtml: `<main id="main-content" class="section">
      <div class="container stack stack--lg">
        <div class="section__header section__header--split">
          <h1 class="heading-h1">${escapeHtml(news.title)}</h1>
          ${renderFilterChips("news", "", news.filters)}
        </div>
        <div class="news-layout">
          <article class="news-featured news-card" data-filter-item="news" data-filter-tags="${escapeHtml(news.featured.tag)}">
            <div class="media-placeholder media-placeholder--lg media-placeholder--${news.featured.tone} media-placeholder--wide" role="img" aria-label="${escapeHtml(news.featured.title)}"></div>
            <p class="news-card__meta">${escapeHtml(news.featured.meta)}</p>
            <h2 class="heading-h2">${escapeHtml(news.featured.title)}</h2>
            <p class="text-body">${escapeHtml(news.featured.excerpt)}</p>
          </article>
          <div class="news-side-list">${sideNews}</div>
        </div>
        <p class="text-body" data-filter-empty="news" hidden>${escapeHtml(news.emptyMessage)}</p>
      </div>
    </main>`,
  });

  // Slide 24: Contact (/lien-he/)
  const ct = content.contact;
  const channelButtons = ct.channels
    .map(
      (ch) => `<a class="btn btn--outline btn--full" href="${ch.href}">${escapeHtml(ch.label)}</a>`
    )
    .join("");
  const topicOptions = ct.form.topics
    .map((t) => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`)
    .join("");

  pages.push({
    route: ct.route,
    activeNav: "",
    includeCtaBand: false,
    metaTitle: ct.metaTitle,
    metaDescription: ct.metaDescription,
    mainHtml: `<main id="main-content" class="section">
      <div class="container contact-grid">
        <div class="stack stack--lg">
          <div class="stack stack--sm">
            <span class="eyebrow">${escapeHtml(ct.eyebrow)}</span>
            <h1 class="heading-h1">${escapeHtml(ct.title)}</h1>
            <p class="text-body">${escapeHtml(ct.description)}</p>
          </div>
          <div class="contact-channels" id="kenh-lien-he">${channelButtons}</div>
          <div class="callout callout--warm" id="van-phong">
            <h2 class="heading-h3">${escapeHtml(ct.officeTitle)}</h2>
            <p class="callout__text">${escapeHtml(ct.officeDetails)}</p>
          </div>
        </div>

        <div class="contact-form-panel">
          <form class="form" novalidate data-contact-form>
            <div class="form__honeypot" aria-hidden="true">
              <label for="contact-website">Website</label>
              <input id="contact-website" name="website" type="text" tabindex="-1" autocomplete="off" />
            </div>
            <div class="form__row form__row--2">
              <div class="form__field">
                <label class="form__label" for="contact-fullname">${escapeHtml(ct.form.fullNameLabel)} <span class="form__required">*</span></label>
                <input class="form__input" id="contact-fullname" name="fullName" type="text" autocomplete="name" required />
                <span class="form__error" data-error-for="fullName" role="alert"></span>
              </div>
              <div class="form__field">
                <label class="form__label" for="contact-company">${escapeHtml(ct.form.companyLabel)}</label>
                <input class="form__input" id="contact-company" name="company" type="text" autocomplete="organization" />
                <span class="form__error" data-error-for="company" role="alert"></span>
              </div>
            </div>
            <div class="form__row form__row--2">
              <div class="form__field">
                <label class="form__label" for="contact-country">${escapeHtml(ct.form.countryLabel)} <span class="form__required">*</span></label>
                <input class="form__input" id="contact-country" name="country" type="text" autocomplete="country-name" required />
                <span class="form__error" data-error-for="country" role="alert"></span>
              </div>
              <div class="form__field">
                <label class="form__label" for="contact-email">${escapeHtml(ct.form.emailLabel)} <span class="form__required">*</span></label>
                <input class="form__input" id="contact-email" name="email" type="email" autocomplete="email" inputmode="email" required />
                <span class="form__error" data-error-for="email" role="alert"></span>
              </div>
            </div>
            <div class="form__field">
              <label class="form__label" for="contact-topic">${escapeHtml(ct.form.topicLabel)}</label>
              <select class="form__select" id="contact-topic" name="topic">${topicOptions}</select>
            </div>
            <div class="form__field">
              <label class="form__label" for="contact-message">${escapeHtml(ct.form.messageLabel)} <span class="form__required">*</span></label>
              <textarea class="form__textarea" id="contact-message" name="message" required></textarea>
              <span class="form__error" data-error-for="message" role="alert"></span>
            </div>
            <p class="form__error" data-form-status role="alert"></p>
            <div>
              <button class="btn btn--primary" type="submit" data-submit-btn>${escapeHtml(ct.form.submitLabel)}</button>
            </div>
          </form>
        </div>
      </div>

      <div class="toast toast--floating" role="status" aria-live="polite" tabindex="-1" data-contact-toast>
        <svg class="toast__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke="#FFFFFF" stroke-width="1.8" />
          <path d="M8 12.2L10.8 15L16.2 9.4" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <div>
          <p class="toast__title">${escapeHtml(ct.toastTitle)}</p>
          <p class="toast__body">${escapeHtml(ct.toastBody)}</p>
        </div>
      </div>
    </main>`,
  });

  return pages;
}
