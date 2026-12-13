import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const plans = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/planes" }),
  schema: z.object({
    title: z.string(),
    order: z.number().int().default(99),
    selectLabel: z.string().optional(),
    tagline: z.string(),
    description: z.string(),
    seoDescription: z.string().optional(),
    features: z.array(z.string()).default([]),
    idealFor: z.array(z.string()).default([]),
    badge: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { plans };
