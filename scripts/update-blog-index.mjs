#!/usr/bin/env node
/** Insert the built article cards into the blog index, idempotently. */
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const INDEX = join(ROOT, "blog", "index.html");
const articles = JSON.parse(readFileSync(join(ROOT, "scripts", "built-articles.json"), "utf8"));

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const GLYPH = `<svg aria-hidden="true" class="card-topic-glyph" viewbox="0 0 64 64"><path d="M12 16h40v34H12z M22 26h20 M22 34h20 M22 42h12" fill="none" stroke="currentColor" stroke-width="3"></path></svg>`;

const card = (a) => `<!--tsl:generated:start:${a.slug}--><a class="framer-19818em framer-1ybxubn" href="/blog/${a.slug}" style="opacity:1; translate:none;">${GLYPH}<div class="framer-u1yg4k" data-border="true" data-framer-name="Post Template" data-tsl-card="1" style="--d: 0px; --side: #F0F0EE; --side-2: #DFDFDB; transition: --d 0.45s cubic-bezier(0.2, 0.7, 0.1, 1); transform: translate(calc(0px - var(--d)), calc(0px - var(--d)));"><div class="framer-1e7jaqp" data-framer-name="Slab" style="pointer-events: none;"><div class="framer-1knu964-container" data-code-component-plugin-id="mcp001" style="pointer-events: none;"><div aria-hidden="true" class="tsl-slab" style="height:100%;width:100%"><div class="tsl-slab_edge"></div><div class="tsl-slab_r"></div><div class="tsl-slab_b"></div></div></div></div><div class="framer-tdefrt" data-framer-name="Card Body"><div class="framer-lzkg5c" data-framer-name="Meta"><div class="framer-1xfkuge" data-framer-component-type="RichTextContainer" data-framer-name="Category" style="transform:none"><p class="framer-text framer-styles-preset-191z4x6" data-styles-preset="M6U_K5mci" dir="auto">${esc(a.category)}</p></div><div class="framer-1fo97vb" data-framer-name="Read Time Group"><div class="framer-gmakrk" data-framer-component-type="RichTextContainer" data-framer-name="Read time" style="transform:none"><p class="framer-text framer-styles-preset-191z4x6" data-styles-preset="M6U_K5mci" dir="auto">${a.readTime}</p></div><div class="framer-1uqkdgb" data-framer-component-type="RichTextContainer" data-framer-name="Read time unit" style="transform:none"><p class="framer-text framer-styles-preset-191z4x6" data-styles-preset="M6U_K5mci" dir="auto">min read</p></div></div></div><div class="framer-1bp7nyj" data-framer-component-type="RichTextContainer" data-framer-name="Title" style="transform:none"><h3 class="framer-text framer-styles-preset-wbw1g8" data-styles-preset="d_Tik348W" dir="auto">${esc(a.title)}</h3></div><div class="framer-1qtrtbo" data-framer-component-type="RichTextContainer" data-framer-name="Excerpt" style="transform:none"><p class="framer-text framer-styles-preset-17mh7rp" data-styles-preset="n2aszMrrn" dir="auto">${esc(a.description)}</p></div><div class="framer-6vfb3h" data-framer-component-type="RichTextContainer" data-framer-name="Date" style="transform:none"><p class="framer-text framer-styles-preset-191z4x6" data-styles-preset="M6U_K5mci" dir="auto"><time datetime="2026-11-18T00:00:00.000Z">November 18, 2026</time></p></div></div></div></a><!--tsl:generated:end:${a.slug}-->`;

let html = readFileSync(INDEX, "utf8");

// drop any previously generated cards
html = html.replace(/<!--tsl:generated:start:[\s\S]*?<!--tsl:generated:end:[^>]*-->/g, "");

const marker = '<div class="framer-1cbp8ry" data-framer-name="Posts Grid [cards]">';
const at = html.indexOf(marker);
if (at < 0) throw new Error("posts grid not found");
const insertAt = at + marker.length;
const cards = articles.map(card).join("");

html = html.slice(0, insertAt) + cards + html.slice(insertAt);
writeFileSync(INDEX, html);

const links = [...html.matchAll(/href="\/blog\/([^"]+)"/g)].map((m) => m[1]);
console.log(`cards inserted: ${articles.length}`);
console.log(`unique post links on blog hub: ${new Set(links).size}`);
