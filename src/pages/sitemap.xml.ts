import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { COMMUNITY_INDEXABLE, COMMUNITY_PATH } from '../data/community/release';

// The canonical URL set includes primary routes plus every article. Posts
// carry their editorial date as <lastmod>; /blog takes the newest of them.
// Undated routes stay undated rather than claiming a build timestamp.
const iso = (value: string) => new Date(value).toISOString().slice(0, 10);

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog');
  const articles = posts
    .map((post) => ({
      path: `/blog/${post.id.replace(/\.md$/, '')}`,
      lastmod: iso(post.data.date),
    }))
    .sort((a, b) => b.lastmod.localeCompare(a.lastmod));

  const entries: { path: string; lastmod?: string }[] = [
    { path: '/' },
    { path: '/services' },
    { path: '/services/ai-assessment' },
    { path: '/services/ai-concierge' },
    { path: '/services/system-build' },
    { path: '/pricing' },
    { path: '/pricing-scope' },
    { path: '/how-it-works' },
    { path: '/about' },
    { path: '/contact' },
    { path: '/faq' },
    { path: '/blog', lastmod: articles[0]?.lastmod },
    { path: '/privacy' },
    ...(COMMUNITY_INDEXABLE ? [{ path: COMMUNITY_PATH }] : []),
    ...articles,
  ];

  const urls = entries
    .map(({ path, lastmod }) => {
      const loc = `https://clockout.us${path === '/' ? '' : path}`;
      return lastmod
        ? `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`
        : `  <url><loc>${loc}</loc></url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
