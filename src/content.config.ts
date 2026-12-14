import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '**/*.mdx' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().optional(),
    category: z.enum(['identity', 'finance', 'network', 'ai']),
    tags: z.array(z.string().min(1)),
    scenarios: z.array(z.enum(['开户', '订阅AI', '签证', '做内容'])).optional(),
    audience: z.union([z.string().min(1), z.array(z.string().min(1))]),
    requirements: z.array(z.string().min(1)),
    materials: z.array(z.string().min(1)),
    cost: z.string().min(1),
    lastVerified: z.coerce.date(),
    status: z.enum(['有效', '有变化', '已失效']).default('有效'),
    sources: z.array(z.object({ label: z.string().min(1), url: z.url() })),
    example: z.boolean().optional(),
  }),
});

export const collections = { articles };
