import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// RSS 2.0 for the notes. Hand-rolled so the project keeps its single Astro
// dependency; the feed is the 18 posts in the same date order as /blog.
const site = 'https://clockout.us';
const title = 'Clockout — Practical fixes for less busywork';
const description =
  'Practical notes on missed inquiries, messy handoffs, and AI that stays in its lane. Written by Donovin Sims in Roscoe, Illinois.';

const esc = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog')).sort(
    (a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime()
  );

  const items = posts
    .map((post) => {
      const link = `${site}/blog/${post.id.replace(/\.md$/, '')}`;
      return [
        '    <item>',
        `      <title>${esc(post.data.title)}</title>`,
        `      <link>${link}</link>`,
        `      <guid isPermaLink="true">${link}</guid>`,
        `      <description>${esc(post.data.description)}</description>`,
        `      <category>${esc(post.data.category)}</category>`,
        `      <pubDate>${new Date(post.data.date).toUTCString()}</pubDate>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const lastBuild = new Date(posts[0].data.date).toUTCString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(title)}</title>
    <link>${site}/blog</link>
    <description>${esc(description)}</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuild}</lastBuildDate>
    <atom:link href="${site}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
