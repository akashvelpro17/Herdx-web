import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    section: z.enum(['blog', 'news']),
    category: z.enum(['Blog', 'News']),
    slug: z.string(),
    publishDate: z.string(),
    updatedDate: z.string(),
    author: z.string(),
    authorRole: z.string().default('HerdX Editorial'),
    heroImage: z.string(),
    heroAlt: z.string(),
    readingMinutes: z.number(),
    tags: z.array(z.string()),
    legacyUrl: z.string(),
  }),
});

export const collections = { articles };
