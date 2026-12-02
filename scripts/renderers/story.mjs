import { CHECK_ICON_SVG, escapeHtml, renderBreadcrumb, renderStoryBottomNav } from "./common.mjs";

function renderChapterPager(pager, activeNum) {
  const links = pager
    .map((p) => {
      const isActive = p.num === activeNum;
      const cls = isActive ? "story-pager__link story-pager__link--active" : "story-pager__link";
      const aria = isActive ? ' aria-current="page"' : "";
      return `<a class="${cls}" href="${p.href}" aria-label="${escapeHtml(p.label)}"${aria}>${escapeHtml(p.num)}</a>`;
    })
    .join("");
  return `<nav class="story-pager" aria-label="Các chương câu chuyện">${links}</nav>`;
}

export function buildStoryPages(story) {
  const pages = [];

  // Slides 6–9: Chapters 1–4
  for (const ch of story.chapters) {
    const visualExtra = [];
    if (ch.visual.caption) {
      visualExtra.push(`<p class="text-caption">${escapeHtml(ch.visual.caption)}</p>`);
    }
    if (ch.visual.snailBox) {
      visualExtra.push(`<div class="callout callout--tint">
        <span class="eyebrow">${escapeHtml(ch.visual.snailBox.eyebrow)}</span>
        <p class="text-body">${escapeHtml(ch.visual.snailBox.text)}</p>
      </div>`);
    }
    if (ch.visual.qualitySteps) {
      const pills = ch.visual.qualitySteps
        .map((s) => `<span class="tag tag--brand">${escapeHtml(s)}</span>`)
        .join("");
      visualExtra.push(`<div class="story-quality-steps">${pills}</div>`);
    }
    if (ch.visual.signature) {
      visualExtra.push(
        `<p class="story-chapter__signature">${escapeHtml(ch.visual.signature)}</p>`
      );
    }

    const paragraphsHtml = ch.paragraphs
      .map((p) => `<p class="text-lead">${escapeHtml(p)}</p>`)
      .join("");

    const copyExtra = [];
    if (ch.callout) {
      copyExtra.push(`<div class="callout callout--warm">
        <p class="callout__title">${escapeHtml(ch.callout.title)}</p>
        <p class="callout__text">${escapeHtml(ch.callout.text)}</p>
      </div>`);
    }
    if (ch.tags) {
      const tagsHtml = ch.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");
      copyExtra.push(`<div class="cluster">${tagsHtml}</div>`);
    }

    const mediaSizeClass = ch.visual.compact
      ? "media-placeholder--wide"
      : "media-placeholder--square";

    const mainHtml = `<main id="main-content" class="section">
      <div class="container">
        <div class="story-subbar">
          ${renderBreadcrumb(ch.breadcrumb)}
          ${renderChapterPager(story.chapterPager, ch.chapterNum)}
        </div>
        <div class="story-chapter__grid">
          <div class="story-chapter__visual">
            <div class="media-placeholder media-placeholder--lg media-placeholder--${ch.visual.tone} ${mediaSizeClass}" role="img" aria-label="${escapeHtml(ch.title)}"></div>
            ${visualExtra.join("")}
          </div>
          <div class="story-chapter__copy">
            <span class="eyebrow">${escapeHtml(ch.eyebrow)}</span>
            <h1 class="heading-h1">${escapeHtml(ch.title)}</h1>
            ${paragraphsHtml}
            ${copyExtra.join("")}
          </div>
        </div>
        ${renderStoryBottomNav(ch.prev, ch.next)}
      </div>
    </main>`;

    pages.push({
      route: ch.route,
      activeNav: "story",
      metaTitle: ch.metaTitle,
      metaDescription: ch.metaDescription,
      mainHtml,
    });

    if (ch.aliasRoute) {
      pages.push({
        route: ch.aliasRoute,
        canonicalRoute: ch.route,
        activeNav: "story",
        metaTitle: ch.metaTitle,
        metaDescription: ch.metaDescription,
        mainHtml,
      });
    }
  }

  // Slide 10: Mission
  const m = story.mission;
  const missionCards = m.pillars
    .map(
      (p) => `<div class="category-card">
      <div class="media-placeholder media-placeholder--${p.tone} media-placeholder--card" role="img" aria-label="${escapeHtml(p.label)}"></div>
      <p class="mission-pillar__caption">${CHECK_ICON_SVG}<span>${escapeHtml(p.label)}</span></p>
    </div>`
    )
    .join("");

  pages.push({
    route: m.route,
    activeNav: "story",
    metaTitle: m.metaTitle,
    metaDescription: m.metaDescription,
    mainHtml: `<main id="main-content" class="section">
      <div class="container stack stack--lg">
        <div class="story-subbar">${renderBreadcrumb(m.breadcrumb)}</div>
        <div class="stack">
          <span class="eyebrow">${escapeHtml(m.eyebrow)}</span>
          <h1 class="heading-h1">${escapeHtml(m.title)}</h1>
          <p class="text-lead">${escapeHtml(m.description)}</p>
        </div>
        <div class="grid grid--3" data-section="mission-pillars">${missionCards}</div>
        ${renderStoryBottomNav(m.prev, m.next)}
      </div>
    </main>`,
  });

  // Slide 11: Vision
  const v = story.vision;
  const fCards = v.foundations
    .map((f) => `<a class="vision-foundation-card" href="${f.href}">${escapeHtml(f.label)}</a>`)
    .join("");
  const jSteps = v.journey
    .map((j, idx) => {
      const cls = j.active ? "tag tag--brand" : "tag";
      const arrow =
        idx < v.journey.length - 1
          ? '<span class="vision-journey__arrow" aria-hidden="true">→</span>'
          : "";
      return `<span class="${cls}">${escapeHtml(j.label)}</span>${arrow}`;
    })
    .join("");

  pages.push({
    route: v.route,
    activeNav: "story",
    metaTitle: v.metaTitle,
    metaDescription: v.metaDescription,
    mainHtml: `<main id="main-content" class="section">
      <div class="container">
        <div class="story-subbar">${renderBreadcrumb(v.breadcrumb)}</div>
        <div class="stack">
          <span class="eyebrow">${escapeHtml(v.eyebrow)}</span>
          <h1 class="heading-h1">${escapeHtml(v.title)}</h1>
          <p class="text-lead">${escapeHtml(v.description)}</p>
        </div>
        <div class="vision-split">
          <div class="stack">
            <span class="eyebrow">${escapeHtml(v.foundationsEyebrow)}</span>
            <div class="vision-foundations">${fCards}</div>
          </div>
          <div class="stack">
            <span class="eyebrow">${escapeHtml(v.journeyEyebrow)}</span>
            <div class="vision-journey">${jSteps}</div>
          </div>
        </div>
        ${renderStoryBottomNav(v.prev, v.next)}
      </div>
    </main>`,
  });

  // Slide 12: Pillar 1 — Product Development
  const dev = story.pillarDev;
  const devMetrics = dev.metrics
    .map((mt) => {
      const valCls = mt.isTemp ? "stat-card__value is-temp-value" : "stat-card__value";
      return `<div class="stat-card stat-card--boxed">
        <p class="${valCls}">${escapeHtml(mt.value)}</p>
        <p class="stat-card__label">${escapeHtml(mt.label)}</p>
      </div>`;
    })
    .join("");
  const devSteps = dev.steps
    .map(
      (s) => `<li class="process-step">
      <span class="process-step__num">${escapeHtml(s.num)}</span>
      <span class="process-step__title">${escapeHtml(s.title)}</span>
    </li>`
    )
    .join("");

  pages.push({
    route: dev.route,
    activeNav: "story",
    metaTitle: dev.metaTitle,
    metaDescription: dev.metaDescription,
    mainHtml: `<main id="main-content" class="section">
      <div class="container stack stack--lg">
        <div class="story-subbar">${renderBreadcrumb(dev.breadcrumb)}</div>
        <div class="stack stack--sm">
          <span class="eyebrow">${escapeHtml(dev.eyebrow)}</span>
          <h1 class="heading-h1">${escapeHtml(dev.title)}</h1>
        </div>
        <div class="grid grid--4">${devMetrics}</div>
        <div class="stack">
          <h2 class="heading-h3">${escapeHtml(dev.processHeading)}</h2>
          <ol class="process-grid">${devSteps}</ol>
        </div>
        <p class="text-caption">${escapeHtml(dev.note)}</p>
        ${renderStoryBottomNav(dev.prev, dev.next)}
      </div>
    </main>`,
  });

  // Slide 13: Pillar 2 — Manufacturing
  const mfg = story.pillarMfg;
  const factoryCards = mfg.factories
    .map((f) => {
      const specs = f.specs
        .map((sp) => {
          const vCls = sp.isTemp ? "factory-card__val is-temp-value" : "factory-card__val";
          return `<li class="factory-card__item">${escapeHtml(sp.label)} <span class="${vCls}">${escapeHtml(sp.value)}</span></li>`;
        })
        .join("");
      return `<article class="factory-card">
        <div class="media-placeholder media-placeholder--${f.tone} media-placeholder--square" role="img" aria-label="${escapeHtml(f.name)}"></div>
        <div>
          <h2 class="heading-h3">${escapeHtml(f.name)}</h2>
          <ul class="factory-card__list">${specs}</ul>
        </div>
      </article>`;
    })
    .join("");

  const mfgSummary = mfg.summary
    .map((s) => {
      const valCls = s.isTemp ? "stat-card__value is-temp-value" : "stat-card__value";
      return `<div class="stat-card">
        <p class="${valCls}">${escapeHtml(s.value)}</p>
        <p class="stat-card__label">${escapeHtml(s.label)}</p>
      </div>`;
    })
    .join("");

  pages.push({
    route: mfg.route,
    activeNav: "story",
    metaTitle: mfg.metaTitle,
    metaDescription: mfg.metaDescription,
    mainHtml: `<main id="main-content" class="section">
      <div class="container stack stack--lg">
        <div class="story-subbar">${renderBreadcrumb(mfg.breadcrumb)}</div>
        <div class="stack stack--sm">
          <span class="eyebrow">${escapeHtml(mfg.eyebrow)}</span>
          <h1 class="heading-h1">${escapeHtml(mfg.title)}</h1>
        </div>
        <div class="grid grid--2">${factoryCards}</div>
        <div class="grid grid--3">${mfgSummary}</div>
        <p class="text-caption">${escapeHtml(mfg.note)}</p>
        ${renderStoryBottomNav(mfg.prev, mfg.next)}
      </div>
    </main>`,
  });

  // Slide 14: Pillar 3 — Distribution Network
  const dist = story.pillarDist;
  const optionsHtml = [
    `<option value="all">${escapeHtml(dist.filterAllOption)}</option>`,
    ...dist.provinceOptions.map(
      (o) => `<option value="${escapeHtml(o.value)}">${escapeHtml(o.label)}</option>`
    ),
  ].join("");

  const thHtml = dist.tableHeaders
    .map((h) => `<th class="data-table__th" scope="col">${escapeHtml(h)}</th>`)
    .join("");
  const trHtml = dist.rows
    .map(
      (r) => `<tr class="data-table__row" data-province-row="${escapeHtml(r.provinceKey)}">
      ${r.cells.map((c) => `<td class="data-table__td">${escapeHtml(c)}</td>`).join("")}
    </tr>`
    )
    .join("");
  const partnersHtml = dist.partners
    .map(
      (p) => `<div class="partner-tile">
      <span class="partner-tile__logo">${escapeHtml(p.logo)}</span>
      <span class="partner-tile__name">${escapeHtml(p.name)}</span>
    </div>`
    )
    .join("");

  pages.push({
    route: dist.route,
    activeNav: "story",
    metaTitle: dist.metaTitle,
    metaDescription: dist.metaDescription,
    mainHtml: `<main id="main-content" class="section">
      <div class="container stack stack--lg">
        <div class="story-subbar">${renderBreadcrumb(dist.breadcrumb)}</div>
        <div class="section__header section__header--split">
          <div class="stack stack--sm">
            <span class="eyebrow">${escapeHtml(dist.eyebrow)}</span>
            <h1 class="heading-h1">${escapeHtml(dist.title)}</h1>
          </div>
          <div class="cluster">
            <label class="form__label" for="province-select">${escapeHtml(dist.filterLabel)}</label>
            <select class="form__select" id="province-select" data-province-filter>${optionsHtml}</select>
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead class="data-table__head"><tr>${thHtml}</tr></thead>
            <tbody>
              ${trHtml}
              <tr class="data-table__row" data-province-empty hidden>
                <td class="data-table__empty" colspan="5">${escapeHtml(dist.emptyTableMessage)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="stack">
          <h2 class="heading-h3">${escapeHtml(dist.partnersHeading)}</h2>
          <div class="grid grid--6">${partnersHtml}</div>
        </div>
        <p class="text-caption">${escapeHtml(dist.note)}</p>
        ${renderStoryBottomNav(dist.prev, dist.next)}
      </div>
    </main>`,
  });

  // Slide 15: 5 Core Values
  const cv = story.values;
  const cvRows = cv.items
    .map(
      (item) => `<li class="core-value-row">
      <div class="core-value-row__head">
        <span class="core-value-row__icon">${CHECK_ICON_SVG}</span>
        <div>
          <h2 class="core-value-row__title">${escapeHtml(item.title)}</h2>
          <p class="core-value-row__en">${escapeHtml(item.en)}</p>
        </div>
      </div>
      <p class="core-value-row__statement">${escapeHtml(item.statement)}</p>
      <p class="text-body">${escapeHtml(item.description)}</p>
    </li>`
    )
    .join("");

  pages.push({
    route: cv.route,
    activeNav: "story",
    metaTitle: cv.metaTitle,
    metaDescription: cv.metaDescription,
    mainHtml: `<main id="main-content" class="section">
      <div class="container stack stack--lg">
        <div class="story-subbar">${renderBreadcrumb(cv.breadcrumb)}</div>
        <div class="stack stack--sm">
          <span class="eyebrow">${escapeHtml(cv.eyebrow)}</span>
          <h1 class="heading-h1">${escapeHtml(cv.title)}</h1>
        </div>
        <ul class="core-values-list">${cvRows}</ul>
        ${renderStoryBottomNav(cv.prev, cv.next)}
      </div>
    </main>`,
  });

  return pages;
}
