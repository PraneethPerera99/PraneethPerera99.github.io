import { defineCollection, z } from 'astro:content';

// ─── Projects ──────────────────────────────────────────────────────────────
// Each project lives in src/content/projects/<slug>.mdx
// Teaser images go in public/images/projects/<slug>.jpg (or .png / .webp)
const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title:        z.string(),
    description:  z.string(),
    year:         z.number(),
    featured:     z.boolean().default(false),
    teaser:       z.string(),               // e.g. "/images/projects/haptic-display.jpg"
    authors:      z.array(z.string()),
    venue:        z.string(),               // "ACM CHI 2024"
    venueShort:   z.string(),               // "CHI '24"
    tags:         z.array(z.string()),
    links: z.object({
      paper:         z.string().optional(),
      video:         z.string().optional(),
      supplementary: z.string().optional(),
      github:        z.string().optional(),
      demo:          z.string().optional(),
      slides:        z.string().optional(),
      arxiv:         z.string().optional(),
    }).default({}),
  }),
});

// ─── Publications ──────────────────────────────────────────────────────────
// Each publication lives in src/content/publications/<slug>.md
const publications = defineCollection({
  type: 'content',
  schema: z.object({
    title:      z.string(),
    authors:    z.array(z.string()),
    year:       z.number(),
    venue:      z.string(),
    venueShort: z.string(),
    type:       z.enum(['conference', 'journal', 'workshop', 'preprint']),
    abstract:   z.string(),
    tags:       z.array(z.string()),
    award:      z.string().optional(),
    featured:   z.boolean().default(false),
    links: z.object({
      pdf:           z.string().optional(),
      doi:           z.string().optional(),
      arxiv:         z.string().optional(),
      video:         z.string().optional(),
      slides:        z.string().optional(),
      code:          z.string().optional(),
      project:       z.string().optional(),
      supplementary: z.string().optional(),
    }).default({}),
    bibtex: z.string(),
  }),
});

export const collections = { projects, publications };
