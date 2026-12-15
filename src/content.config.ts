import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { categoryIds } from './data/categories';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(categoryIds).default('other'),
    year: z.number().optional(),
    tags: z.array(z.string()).default([]),
    accent: z.string().default('#4f46e5'),
    demo: z.string().optional(),
    repo: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

const likes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/likes' }),
  schema: z.object({
    title: z.string(),
    note: z.string(),
    type: z.string().default('其他'),
    link: z.string().optional(),
    order: z.number().default(99),
  }),
});

export const collections = { projects, likes };
