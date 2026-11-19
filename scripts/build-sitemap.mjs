#!/usr/bin/env node
/** Merge every real page file into sitemap.xml, keeping entries already listed. */
import { readdirSync, statSync, writeFileSync, existsSync, readFileSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://clockout.us";
const SKIP = new Set(["404.html", "docs", "tests", "swarm-engine", "scripts", "node_modules", "assets"]);
const TODAY = "2026-11-18";

const pages = [];
function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (entry.startsWith(".") || SKIP.has(entry)) continue;
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) walk(full);
    else if (entry === "index.html") {
      let route = "/" + relative(ROOT, dir).split("\\").join("/");
      if (route.length > 1) route = route.replace(/\/$/, "");
      pages.push(route === "/" ? "/" : route);
    }
  }
}
walk(ROOT);

const existing = existsSync(join(ROOT, "sitemap.xml"))
  ? [...readFileSync(join(ROOT, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, ""))
  : [];

const all = [...new Set([...existing, ...pages])].sort((a, b) => a.localeCompare(b));
const isNew = new Set(pages.filter((p) => !existing.includes(p)));

const urls = all
  .map((route) => {
    const loc = `${SITE}${route === "/" ? "/" : route}`;
    if (!isNew.has(route)) return `  <url><loc>${loc}</loc></url>`;
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${TODAY}</lastmod>\n  </url>`;
  })
  .join("\n");

writeFileSync(
  join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);

writeFileSync(
  join(ROOT, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`
);

console.log(`sitemap urls: ${all.length} (${isNew.size} added)`);
