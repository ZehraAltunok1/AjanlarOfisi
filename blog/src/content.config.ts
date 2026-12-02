import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { MOTIFS } from './lib/motifs';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    type: z.enum(['brief', 'article']),
    date: z.coerce.date(),
    status: z.enum(['draft', 'approved', 'published', 'rejected']),
    tags: z.array(z.string()).default([]),
    summary: z.string().max(200),
    deck: z.string().optional(),
    readingMinutes: z.number().int().positive().optional(),
    weather: z.string().max(80).optional(),
    specimen: z.boolean().default(false),
    publishedAt: z.coerce.date().optional(),
    // English originals live in posts/, Turkish translations in posts/tr/ with the same file name.
    lang: z.enum(['en', 'tr']).default('en'),
    // Living engraving drawn next to the lead article (ADR-011); guessed from the first tag when absent.
    motif: z.enum(MOTIFS).optional(),
  }),
});

// What each agent says under its portrait on an edition's front page (ADR-011).
// Written by the Yayıncı at publish time, only from facts in that run's olaylar.jsonl.
const line = z.object({ en: z.string().max(90), tr: z.string().max(90) });
const voices = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/voices' }),
  schema: z.object({
    date: z.coerce.date(),
    lines: z.object({
      'haber-avcisi': line,
      dogrulayici: line,
      yazar: line,
      bekci: line,
      cevirmen: line,
      yayinci: line,
    }),
  }),
});

export const collections = { posts, voices };
