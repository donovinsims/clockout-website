#!/usr/bin/env node
/**
 * Build published blog pages from the SEO article drafts, standalone.
 *
 * Reuses the site's real <header> and <footer> (extracted from an existing post)
 * and its global stylesheet, so the page inherits nav, fonts and footer exactly.
 * The article column uses the self-contained classes defined in assets/css/post.css.
 *
 * Usage: ART_DIR=/path/to/articles node scripts/build-blog.mjs
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const ART_DIR = process.env.ART_DIR || join(ROOT, "..", "SEO Articles", "clockout-seo-articles", "articles");
const TEMPLATE = join(ROOT, "blog", "the-free-look", "index.html");
const SITE = "https://clockout.us";
const PUBLISHED = "2026-11-18";

const CATEGORY = {
  "01": "Operations", "02": "AI", "03": "Lead handling", "04": "Websites",
  "05": "Property", "06": "Local search", "07": "Operations", "08": "Operations",
  "09": "AI", "10": "Property", "11": "AI", "12": "AI", "13": "Property",
  "14": "AI", "15": "AI",
};

/* ------------------------------------------------------------------ markdown */

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function inline(text) {
  let out = esc(text);
  out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/(^|[\s(])\*([^*\n]+)\*/g, "$1<em>$2</em>");
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label, href) => {
    const url = href.replace(/^https:\/\/clockout\.us\/?$/, "/contact");
    const external = /^https?:\/\//.test(url);
    const attrs = external ? ' rel="noopener noreferrer" target="_blank"' : "";
    return `<a href="${url}"${attrs}>${label}</a>`;
  });
  return out;
}

function parseFrontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return { fm: {}, body: text };
  const fm = {};
  let key = null;
  for (const line of m[1].split("\n")) {
    const list = line.match(/^\s+-\s+(.*)$/);
    if (list && key) {
      fm[key] = Array.isArray(fm[key]) ? fm[key] : [];
      fm[key].push(list[1].replace(/^"|"$/g, ""));
      continue;
    }
    const kv = line.match(/^([a-z_]+):\s*(.*)$/i);
    if (kv) {
      key = kv[1];
      const v = kv[2].trim().replace(/^"|"$/g, "");
      fm[key] = v === "" ? [] : v;
    }
  }
  return { fm, body: text.slice(m[0].length) };
}

function mdToHtml(md) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let i = 0;
  let section = 0;
  const h2s = [];

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    if (/^```/.test(line)) {
      const buf = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i++;
      out.push(`<pre class="post-code"><code>${esc(buf.join("\n"))}</code></pre>`);
      continue;
    }

    if (/^\|/.test(line)) {
      const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]);
      const cells = (r) => r.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const head = cells(rows[0]);
      const body = rows.slice(2).map(cells);
      out.push(
        `<div class="post-table-wrap"><table class="post-table"><thead><tr>${head
          .map((c) => `<th>${inline(c)}</th>`)
          .join("")}</tr></thead><tbody>${body
          .map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`)
          .join("")}</tbody></table></div>`
      );
      continue;
    }

    const h = line.match(/^(#{2,4})\s+(.*)$/);
    if (h) {
      const level = h[1].length;
      const text = h[2].trim();
      if (level === 2) {
        section++;
        const id = `section-${section}`;
        h2s.push({ text: text.replace(/[*`]/g, ""), id });
        out.push(`<h2 class="post-h2" id="${id}">${inline(text)}</h2>`);
      } else if (level === 3) {
        out.push(`<h3 class="post-h3">${inline(text)}</h3>`);
      } else {
        out.push(`<h4 class="post-h4">${inline(text)}</h4>`);
      }
      i++;
      continue;
    }

    if (/^---+\s*$/.test(line)) { i++; continue; }

    if (/^>/.test(line)) {
      const buf = [];
      while (i < lines.length && /^>/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ""));
      out.push(`<blockquote class="post-quote">${inline(buf.join(" "))}</blockquote>`);
      continue;
    }

    if (/^[-*]\s+/.test(line) || /^\d+\.\s+/.test(line)) {
      const ordered = /^\d+\.\s+/.test(line);
      const items = [];
      while (i < lines.length && (/^[-*]\s+/.test(lines[i]) || /^\d+\.\s+/.test(lines[i]))) {
        items.push(lines[i].replace(/^([-*]|\d+\.)\s+/, ""));
        i++;
        while (i < lines.length && /^\s{2,}\S/.test(lines[i])) {
          items[items.length - 1] += " " + lines[i].trim();
          i++;
        }
      }
      const tag = ordered ? "ol" : "ul";
      out.push(`<${tag} class="post-list">${items.map((t) => `<li>${inline(t)}</li>`).join("")}</${tag}>`);
      continue;
    }

    const buf = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{2,4}\s|[-*]\s|\d+\.\s|\||```|>|---+\s*$)/.test(lines[i])
    ) {
      buf.push(lines[i].trim());
      i++;
    }
    out.push(`<p class="post-p">${inline(buf.join(" "))}</p>`);
  }

  return { html: out.join("\n"), h2s };
}

/* ------------------------------------------------------------------- shell */

const template = readFileSync(TEMPLATE, "utf8");
const headerA = template.indexOf("<header");
const headerB = template.indexOf("</header>") + "</header>".length;
const footerA = template.indexOf("<footer");
const footerB = template.indexOf("</footer>") + "</footer>".length;
const HEADER = template.slice(headerA, headerB);
const FOOTER = template.slice(footerA, footerB);

function head(a) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.h1,
    description: a.description,
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    author: { "@type": "Person", name: "Donovin Sims", url: `${SITE}/about` },
    publisher: { "@type": "Organization", name: "Clockout", url: SITE },
    mainEntityOfPage: `${SITE}/blog/${a.slug}`,
    image: `${SITE}/assets/images/social-blog-${a.slug}.svg`,
    articleSection: a.category,
    inLanguage: "en-US",
  };
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>${esc(a.title)}</title>
<link rel="canonical" href="${SITE}/blog/${a.slug}">
<meta name="description" content="${esc(a.description)}">
<link href="/assets/images/meta-1.png" rel="icon" media="(prefers-color-scheme: light)">
<link href="/assets/images/meta-2.png" rel="icon" media="(prefers-color-scheme: dark)">
<link rel="apple-touch-icon" href="/assets/images/meta-3.png">
<meta property="og:type" content="article">
<meta property="og:url" content="${SITE}/blog/${a.slug}">
<meta property="og:title" content="${esc(a.title)}">
<meta property="og:description" content="${esc(a.description)}">
<meta property="og:image" content="${SITE}/assets/images/social-blog-${a.slug}.svg">
<meta property="article:published_time" content="${PUBLISHED}">
<meta property="article:modified_time" content="${PUBLISHED}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(a.title)}">
<meta name="twitter:description" content="${esc(a.description)}">
<meta name="twitter:image" content="${SITE}/assets/images/social-blog-${a.slug}.svg">
<meta name="robots" content="max-image-preview:large">
<link rel="stylesheet" href="/styles.css">
<link rel="stylesheet" href="/assets/css/refresh.css">
<link rel="stylesheet" href="/assets/css/post.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>`;
}

const hero = (a) => `<section class="post-hero"><p class="post-eyebrow"><a href="/blog">Blog</a> / ${esc(a.category)}</p><h1>${esc(a.h1)}</h1><p class="post-lead">${esc(a.description)}</p><p class="post-meta">${a.dateLabel} · ${a.readTime} min read · Donovin Sims, Founder</p></section>`;

const aside = (a) => `<aside class="post-aside"><div class="post-aside__block"><p class="post-aside__label">On this page</p><nav aria-label="On this page"><ol class="post-toc">${a.h2s
  .map((h) => `<li><a href="#${h.id}">${esc(h.text)}</a></li>`)
  .join("")}</ol></nav></div><div class="post-aside__block"><p class="post-aside__label">Share</p><ul class="post-share"><li><a href="https://x.com/intent/post?url=${encodeURIComponent(`${SITE}/blog/${a.slug}`)}" rel="noopener noreferrer" target="_blank">X</a></li><li><a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${SITE}/blog/${a.slug}`)}" rel="noopener noreferrer" target="_blank">LinkedIn</a></li><li><a href="mailto:?subject=${encodeURIComponent(a.title)}&amp;body=${encodeURIComponent(`${SITE}/blog/${a.slug}`)}">Email</a></li></ul></div></aside>`;

const closer = `<aside class="post-closer"><p>Want the bottleneck found before you pay for a fix? Start with the free look: one conversation, one real job, a written list.</p><a class="post-closer__cta" href="/contact">Find my bottleneck →</a><p class="post-closer__fine">Free look · No obligation · Approve any paid work first</p></aside>`;

function socialSvg(title, slug) {
  const words = title.split(/\s+/);
  const lines = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > 46) { lines.push(cur.trim()); cur = w; }
    else cur = (cur + " " + w).trim();
  }
  if (cur) lines.push(cur);
  const text = lines
    .slice(0, 3)
    .map((l, n) => `<text x="80" y="${285 + n * 68}" font-family="Georgia,serif" font-size="56" fill="#0b0b0d">${esc(l)}</text>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#f3f3f1"/><path d="M80 80h64v64H80z" fill="#2337ff"/><text x="170" y="130" font-family="Georgia,serif" font-size="64" fill="#0b0b0d">clockout</text><path d="M80 190h1040" stroke="#0b0b0d"/>${text}<text x="80" y="580" font-family="monospace" font-size="24" fill="#2337ff">CLOCKOUT.US / BLOG-${slug.toUpperCase()}</text></svg>`;
}

/* -------------------------------------------------------------------- build */

const files = readdirSync(ART_DIR).filter((f) => f.endsWith(".md")).sort();
const built = [];

for (const file of files) {
  const raw = readFileSync(join(ART_DIR, file), "utf8");
  const { fm, body } = parseFrontmatter(raw);

  const cut = body.indexOf("## Prepublication Verification Ledger");
  const publishBody = (cut >= 0 ? body.slice(0, cut) : body).replace(/<!--[\s\S]*?-->/g, "");

  const h1m = publishBody.match(/^#\s+(.+)$/m);
  if (!h1m) throw new Error(`no H1 in ${file}`);
  const h1 = h1m[1].trim();
  const contentMd = publishBody.slice(publishBody.indexOf(h1m[0]) + h1m[0].length);
  const { html, h2s } = mdToHtml(contentMd);

  const num = file.slice(0, 2);
  const slug = fm.proposed_slug;
  const words = contentMd.replace(/[#*>|`-]/g, " ").split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length;

  const article = {
    slug,
    h1,
    title: fm.seo_title,
    description: fm.meta_description,
    category: CATEGORY[num] || "Operations",
    html,
    h2s,
    readTime: Math.max(3, Math.ceil(words / 220)),
    dateLabel: new Date((fm.created || PUBLISHED) + "T12:00:00Z").toLocaleDateString("en-US", {
      year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
    }),
    words,
  };

  const page = `<!doctype html>
<html lang="en" dir="ltr">
<head>
${head(article)}
</head>
<body class="tsl-article">
<a class="tsl-skip" href="#top">Skip to content</a>
${HEADER}
<main class="post-main" id="top">
<div class="post-page">
${hero(article)}
<div class="post-layout">
${aside(article)}
<article class="post-body">
${html}
${closer}
</article>
</div>
</div>
</main>
${FOOTER}
<script src="/assets/js/site.js" defer></script>
</body>
</html>
`;

  const dir = join(ROOT, "blog", slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), page);
  writeFileSync(join(ROOT, "assets", "images", `social-blog-${slug}.svg`), socialSvg(article.title, slug));
  built.push({ ...article, file });
  console.log(`built ${slug.padEnd(58)} ${String(article.words).padStart(5)} words  ${h2s.length} h2`);
}

writeFileSync(
  join(ROOT, "scripts", "built-articles.json"),
  JSON.stringify(built.map(({ html, h2s, ...rest }) => rest), null, 2)
);
console.log(`\n${built.length} article pages built.`);
