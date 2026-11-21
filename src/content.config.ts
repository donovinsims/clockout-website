import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Articles are stored as Markdown with the slugs and metadata carried over from
// the live site, so old URLs keep resolving without a redirect table.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    date: z.string(),
    category: z.string(),
    readTime: z.number(),
  }),
});

export const collections = { blog };
