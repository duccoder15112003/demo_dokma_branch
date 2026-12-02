import fs from "node:fs/promises";
import path from "node:path";
import { CHECK_ICON_SVG, DOKMA_LOGO_SVG, escapeHtml, interpolate } from "./renderers/common.mjs";
import { buildStoryPages } from "./renderers/story.mjs";
import { buildCatalogPages } from "./renderers/catalog.mjs";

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
  "css/pages/story.css",
  "css/pages/products.css",
  "css/pages/collections.css",
  "css/pages/judoby.css",
  "css/pages/inner.css",
  "css/pages/styleguide.css",
];

// Configured locales ready for /en and /th expansion by adding en.json / th.json
const LOCALES = [{ code: "vi", prefix: "", contentFile: "content/vi.json" }];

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

function renderPage({
  partials,
  content,
  route,
  canonicalRoute,
  activeNav,
  metaTitle,
  metaDescription,
  mainHtml,
  theme = "dokma",
  includeCtaBand = true,
}) {
  const { site, nav, baseUrl, locale } = content;
  const targetCanonical = canonicalRoute || route;
  const cleanRoute = targetCanonical.startsWith("/") ? targetCanonical : `/${targetCanonical}`;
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

async function buildHomePage(content) {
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

  const mainHtml = interpolate(homeTpl, {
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

  return {
    route: "/",
    activeNav: "",
    metaTitle: home.metaTitle,
    metaDescription: home.metaDescription,
    mainHtml,
  };
}

async function buildStyleguidePage(content) {
  const sgTpl = await readSrc("templates/styleguide.html");
  const { styleguide } = content;
  return {
    route: "/_styleguide/",
    activeNav: "",
    metaTitle: styleguide.metaTitle,
    metaDescription: styleguide.metaDescription,
    mainHtml: interpolate(sgTpl, {
      eyebrow: escapeHtml(styleguide.eyebrow),
      title: escapeHtml(styleguide.title),
      description: escapeHtml(styleguide.description),
    }),
  };
}

async function main() {
  await fs.rm(DIST_DIR, { recursive: true, force: true });
  await fs.mkdir(DIST_DIR, { recursive: true });

  await buildCssBundle();
  await copyDir(path.join(SRC_DIR, "js"), path.join(DIST_DIR, "assets/js"));
  await copyDir(path.join(SRC_DIR, "assets"), path.join(DIST_DIR, "assets"));

  const partials = {
    layout: await readSrc("partials/layout.html"),
    header: await readSrc("partials/header.html"),
    ctaBand: await readSrc("partials/cta-band.html"),
    footer: await readSrc("partials/footer.html"),
  };

  let totalPages = 0;

  for (const loc of LOCALES) {
    const content = JSON.parse(await readSrc(loc.contentFile));
    const pageSpecs = [
      await buildHomePage(content),
      ...buildStoryPages(content.story),
      ...buildCatalogPages(content),
      await buildStyleguidePage(content),
    ];

    for (const spec of pageSpecs) {
      const fullRoute = `${loc.prefix}${spec.route}`;
      const html = renderPage({ partials, content, ...spec });
      await writeRouteHtml(fullRoute, html);
      totalPages += 1;
    }
  }

  process.stdout.write(`Build completed: ${totalPages} HTML pages generated in dist/.\n`);
}

main().catch((err) => {
  process.stderr.write(`${err.stack || err.message}\n`);
  process.exit(1);
});
