import fs from "node:fs/promises";
import path from "node:path";

const DIST_DIR = path.resolve("dist");

async function walkHtml(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walkHtml(full)));
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      files.push(full);
    }
  }
  return files;
}

async function targetExists(href) {
  const clean = href.split("#")[0].split("?")[0];
  if (!clean || clean === "/") {
    return fs
      .access(path.join(DIST_DIR, "index.html"))
      .then(() => true)
      .catch(() => false);
  }
  const rel = clean.replace(/^\/+/, "");
  const candidates = [
    path.join(DIST_DIR, rel),
    path.join(DIST_DIR, rel, "index.html"),
    path.join(DIST_DIR, `${rel}.html`),
  ];
  for (const c of candidates) {
    try {
      const st = await fs.stat(c);
      if (st.isFile()) return true;
    } catch {
      // continue checking candidates
    }
  }
  return false;
}

const htmlFiles = await walkHtml(DIST_DIR);
const broken = [];
let checked = 0;

const hrefRegex = /\b(?:href|src)="([^"]+)"/g;

for (const file of htmlFiles) {
  const html = await fs.readFile(file, "utf8");
  let match;
  while ((match = hrefRegex.exec(html)) !== null) {
    const ref = match[1];
    if (
      ref.startsWith("http://") ||
      ref.startsWith("https://") ||
      ref.startsWith("mailto:") ||
      ref.startsWith("tel:") ||
      ref.startsWith("#") ||
      ref.startsWith("data:")
    ) {
      continue;
    }
    // Skip placeholder locale routes (/en/, /th/) declared in hreflang until those locales are built
    if (ref.startsWith("/en/") || ref.startsWith("/th/")) {
      continue;
    }
    checked += 1;
    const ok = await targetExists(ref);
    if (!ok) {
      broken.push({ file: path.relative(DIST_DIR, file), ref });
    }
  }
}

if (broken.length > 0) {
  process.stderr.write(`Found ${broken.length} broken internal link(s):\n`);
  for (const b of broken) {
    process.stderr.write(`  - ${b.file} -> ${b.ref}\n`);
  }
  process.exit(1);
}

process.stdout.write(
  `Link check passed: ${checked} internal references across ${htmlFiles.length} HTML pages.\n`
);
