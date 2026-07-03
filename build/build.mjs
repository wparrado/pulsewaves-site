import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

import { renderPage } from "./template.mjs";
import { SITE_URL, LANG_ORDER, urlFor } from "./site.mjs";

import en from "./content/en.mjs";
import es from "./content/es.mjs";
import fr from "./content/fr.mjs";
import pt from "./content/pt.mjs";
import it from "./content/it.mjs";
import de from "./content/de.mjs";
import ja from "./content/ja.mjs";
import ko from "./content/ko.mjs";

const CONTENT = { en, es, fr, pt, it, de, ja, ko };

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

for (const code of LANG_ORDER) {
  const data = CONTENT[code];
  if (!data) throw new Error(`Missing content for ${code}`);
  const outDir = data.path ? join(ROOT, data.path) : ROOT;
  mkdirSync(outDir, { recursive: true });
  const html = renderPage(data);
  writeFileSync(join(outDir, "index.html"), html, "utf8");
  console.log(`wrote ${join(data.path, "index.html") || "index.html"}`);
}

const sitemapEntries = LANG_ORDER.map((code) => {
  const path = code === "en" ? "" : `${code}/`;
  const loc = urlFor(path);
  const alternates = LANG_ORDER.map((alt) => {
    const altPath = alt === "en" ? "" : `${alt}/`;
    return `    <xhtml:link rel="alternate" hreflang="${alt}" href="${urlFor(altPath)}"/>`;
  }).join("\n");
  return `  <url>\n    <loc>${loc}</loc>\n${alternates}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${urlFor("")}"/>\n  </url>`;
}).join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemapEntries}\n</urlset>\n`;
writeFileSync(join(ROOT, "sitemap.xml"), sitemap, "utf8");
console.log("wrote sitemap.xml");

const robots = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
writeFileSync(join(ROOT, "robots.txt"), robots, "utf8");
console.log("wrote robots.txt");
