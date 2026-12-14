export const COMMUNITY_PATH = '/community';
// Astro prerenders both the page and sitemap during the Vercel build.
export const COMMUNITY_INDEXABLE = process.env.VERCEL_ENV === 'production';
