import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string().default('使用指南'),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    readingTime: z.string().default('5 分钟'),
  }),
});

const brands = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/brands' }),
  schema: z.object({
    name: z.string(),
    englishName: z.string().optional(),
    url: z.string(),
    logo: z.string(),
    speedImage: z.string(),
    tagline: z.string(),
    lineType: z.string(),
    protocol: z.string(),
    minMonthly: z.string(),
    minYearly: z.string(),
    entryTraffic: z.string(),
    maxTraffic: z.string().optional(),
    coupon: z.string().optional(),
    couponDesc: z.string().optional(),
    speedMean: z.number(),
    speedPeak: z.number(),
    speedRtt: z.number(),
    speedNodes: z.number(),
    speedDate: z.string(),
    order: z.number().default(10),
  }),
});

export const collections = { blog, brands };
