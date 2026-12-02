import fs from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "src");
const DIST_DIR = path.join(ROOT, "dist");

const CSS_ORDER = [
  "css/tokens.css",
  "css/base.css",
  "css/layout.css",
  "css/components/header.css",
  "css/components/button.css",
  "css/components/chip.css",
  "css/components/card.css",
  "css/components/callout.css",
  "css/components/table.css",
  "css/components/toast.css",
  "css/components/cta-band.css",
  "css/components/story-nav.css",
  "css/components/mobile-contact-bar.css",
  "css/components/footer.css",
  "css/components/form.css",
  "css/components/lightbox.css",
  "css/pages/home.css",
  "css/pages/styleguide.css",
];

const CHECK_ICON_SVG = `<svg class="values-strip__icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
  <circle cx="10" cy="10" r="8.5" stroke="#0D6E3B" stroke-width="1.5"/>
  <path d="M6.8 10.2L9 12.4L13.5 7.8" stroke="#0D6E3B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const DOKMA_LOGO_SVG = `<svg class="site-header__logo-mark" viewBox="0 0 26 22" fill="none" aria-hidden="true">
  <path d="M11 19C6.03 19 2 15.19 2 10.5C2 5.81 6.03 2 11 2C15.42 2 19 5.36 19 9.5C19 12.81 16.31 15.5 13 15.5C10.51 15.5 8.5 13.49 8.5 11C8.5 9.07 10.07 7.5 12 7.5C13.38 7.5 14.5 8.62 14.5 10" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M4 19H21.5C22.88 19 24 17.88 24 16.5V12.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M21 7.5L19.5 4M24 8.5L24.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
</svg>`;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function interpolate(template, map) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => (key in map ? map[key] : ""));
}

async function readSrc(relPath) {
  return fs.readFile(path.join(SRC_DIR, relPath), "utf8");
}

async function copyDir(src, dest) {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      await copyDir(srcPath, destPath);
    } else if (entry.isFile()) {
      await fs.copyFile(srcPath, destPath);
    }
  }
}

async function writeRouteHtml(routePath, html) {
  const rel = routePath.replace(/^\/+/, "");
  const outDir = rel ? path.join(DIST_DIR, rel) : DIST_DIR;
  await fs.mkdir(outDir, { recursive: true });
  await fs.writeFile(path.join(outDir, "index.html"), html, "utf8");
}

function buildNavItems(navItems, activeKey, isMobile) {
  const linkClass = isMobile ? "site-header__mobile-link" : "site-header__link";
  const activeClass = isMobile ? "site-header__mobile-link--active" : "site-header__link--active";
  return navItems
    .map((item) => {
      const isCurrent = item.key === activeKey;
      const cls = isCurrent ? `${linkClass} ${activeClass}` : linkClass;
      const aria = isCurrent ? ' aria-current="page"' : "";
      return `<li><a class="${cls}" href="${item.href}"${aria}>${escapeHtml(item.label)}</a></li>`;
    })
    .join("\n            ");
}

function buildFooterLinks(navItems, contactHref, contactLabel) {
  const all = [...navItems, { label: contactLabel, href: contactHref }];
  return all
    .map((item) => `<a class="site-footer__link" href="${item.href}">${escapeHtml(item.label)}</a>`)
    .join("\n          ");
}

async function buildCssBundle() {
  const chunks = [];
  for (const relPath of CSS_ORDER) {
    const css = await readSrc(relPath);
    chunks.push(`/* --- ${relPath} --- */\n${css}`);
  }
  const outDir = path.join(DIST_DIR, "assets/css");
  await fs.mkdir(outDir, { recursive: true });
  await fs.writeFile(path.join(outDir, "main.css"), chunks.join("\n\n"), "utf8");
}

async function renderPage({
  partials,
  content,
  route,
  activeNav,
  metaTitle,
  metaDescription,
  mainHtml,
  theme = "dokma",
  includeCtaBand = true,
}) {
  const { site, nav, baseUrl, locale } = content;
  const cleanRoute = route.startsWith("/") ? route : `/${route}`;
  const canonicalUrl = `${baseUrl}${cleanRoute}`;
  const hreflangVi = canonicalUrl;
  const hreflangEn = `${baseUrl}/en${cleanRoute}`;
  const hreflangTh = `${baseUrl}/th${cleanRoute}`;
  const isJudoby = theme === "judoby";

  const brandLink = isJudoby
    ? `<a class="site-header__brand site-header__brand--judoby" href="/judoby/" aria-label="Judoby — Một thương hiệu của Dokma">JUDOBY</a>`
    : `<a class="site-header__brand" href="/" aria-label="Dokma — Trang chủ">${DOKMA_LOGO_SVG}<span>Dokma</span></a>`;

  const headerHtml = interpolate(partials.header, {
    brandLink,
    navLabel: escapeHtml(site.navLabel),
    mobileNavLabel: escapeHtml(site.mobileNavLabel),
    desktopNavItems: buildNavItems(nav, activeNav, false),
    mobileNavItems: buildNavItems(nav, activeNav, true),
    langSwitcherLabel: escapeHtml(site.langSwitcherLabel),
    langComingSoon: escapeHtml(site.langComingSoon),
    contactBtnClass: isJudoby ? "btn--dark-outline" : "btn--primary",
    contactHref: site.contactHref,
    contactLabel: escapeHtml(site.contactLabel),
    menuToggleLabel: escapeHtml(site.menuToggleLabel),
  });

  const ctaHtml = includeCtaBand
    ? interpolate(partials.ctaBand, {
        ctaAriaLabel: escapeHtml(site.ctaAriaLabel),
        ctaTagline: escapeHtml(site.brandTagline),
        contactHref: site.contactHref,
        ctaButtonLabel: escapeHtml(site.ctaButtonLabel),
      })
    : "";

  const footerHtml = interpolate(partials.footer, {
    footerCopyright: escapeHtml(site.footerCopyright),
    footerNavLabel: escapeHtml(site.footerNavLabel),
    footerLinks: buildFooterLinks(nav, site.contactHref, site.contactLabel),
    mobileBarLabel: escapeHtml(site.mobileBarLabel),
    zaloHref: site.zaloHref,
    phoneHref: site.phoneHref,
    contactHref: site.contactHref,
    mobileBarZalo: escapeHtml(site.mobileBarZalo),
    mobileBarCall: escapeHtml(site.mobileBarCall),
    mobileBarContact: escapeHtml(site.mobileBarContact),
  });

  return interpolate(partials.layout, {
    lang: locale,
    metaTitle: escapeHtml(metaTitle),
    metaDescription: escapeHtml(metaDescription),
    canonicalUrl,
    hreflangVi,
    hreflangEn,
    hreflangTh,
    siteName: escapeHtml(site.name),
    theme,
    skipToContent: escapeHtml(site.skipToContent),
    headerHtml,
    mainHtml,
    ctaHtml,
    footerHtml,
  });
}

async function main() {
  await fs.rm(DIST_DIR, { recursive: true, force: true });
  await fs.mkdir(DIST_DIR, { recursive: true });

  await buildCssBundle();
  await copyDir(path.join(SRC_DIR, "js"), path.join(DIST_DIR, "assets/js"));
  await copyDir(path.join(SRC_DIR, "assets"), path.join(DIST_DIR, "assets"));

  const content = JSON.parse(await readSrc("content/vi.json"));
  const partials = {
    layout: await readSrc("partials/layout.html"),
    header: await readSrc("partials/header.html"),
    ctaBand: await readSrc("partials/cta-band.html"),
    footer: await readSrc("partials/footer.html"),
  };

  // 1. Homepage (/)
  const homeTpl = await readSrc("templates/home.html");
  const { home } = content;
  const statsHtml = home.stats
    .map(
      (s) =>
        `<div class="stat-card"><p class="stat-card__value">${escapeHtml(s.value)}</p><p class="stat-card__label">${escapeHtml(s.label)}</p></div>`
    )
    .join("\n          ");

  const categoriesHtml = home.products.items
    .map(
      (c) => `<a class="category-card" href="${c.href}">
              <div class="media-placeholder media-placeholder--${c.tone} media-placeholder--card" role="img" aria-label="${escapeHtml(c.title)}"></div>
              <h3 class="category-card__title">${escapeHtml(c.title)}</h3>
            </a>`
    )
    .join("\n            ");

  const coreValuesHtml = home.coreValues
    .map(
      (v) => `<li class="values-strip__item">${CHECK_ICON_SVG}<span>${escapeHtml(v)}</span></li>`
    )
    .join("\n            ");

  const homeMain = interpolate(homeTpl, {
    heroEyebrow: escapeHtml(home.hero.eyebrow),
    heroTitle: escapeHtml(home.hero.title),
    heroDescription: escapeHtml(home.hero.description),
    heroPrimaryHref: home.hero.primaryCta.href,
    heroPrimaryLabel: escapeHtml(home.hero.primaryCta.label),
    heroSecondaryHref: home.hero.secondaryCta.href,
    heroSecondaryLabel: escapeHtml(home.hero.secondaryCta.label),
    heroMediaAriaLabel: escapeHtml(home.hero.mediaAriaLabel),
    statsHtml,
    certHref: home.certificationBox.href,
    certTitle: escapeHtml(home.certificationBox.title),
    certLinkLabel: escapeHtml(home.certificationBox.linkLabel),
    productsHeading: escapeHtml(home.products.heading),
    categoriesHtml,
    collectionEyebrow: escapeHtml(home.collection.eyebrow),
    collectionTitle: escapeHtml(home.collection.title),
    collectionHref: home.collection.href,
    collectionCtaLabel: escapeHtml(home.collection.ctaLabel),
    judobyWordmark: escapeHtml(home.judoby.wordmark),
    judobySubtitle: escapeHtml(home.judoby.subtitle),
    judobyHref: home.judoby.href,
    judobyCtaLabel: escapeHtml(home.judoby.ctaLabel),
    coreValuesHtml,
  });

  const homeHtml = await renderPage({
    partials,
    content,
    route: "/",
    activeNav: "",
    metaTitle: home.metaTitle,
    metaDescription: home.metaDescription,
    mainHtml: homeMain,
  });
  await writeRouteHtml("/", homeHtml);

  // 2. Internal Styleguide (/_styleguide/)
  const sgTpl = await readSrc("templates/styleguide.html");
  const { styleguide } = content;
  const sgMain = interpolate(sgTpl, {
    eyebrow: escapeHtml(styleguide.eyebrow),
    title: escapeHtml(styleguide.title),
    description: escapeHtml(styleguide.description),
  });
  const sgHtml = await renderPage({
    partials,
    content,
    route: "/_styleguide/",
    activeNav: "",
    metaTitle: styleguide.metaTitle,
    metaDescription: styleguide.metaDescription,
    mainHtml: sgMain,
  });
  await writeRouteHtml("/_styleguide/", sgHtml);

  process.stdout.write("Build completed: 2 pages generated (/, /_styleguide/).\n");
}

main().catch((err) => {
  process.stderr.write(`${err.stack || err.message}\n`);
  process.exit(1);
});
