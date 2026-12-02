import { existsSync } from 'node:fs';
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const categories = z.enum(['Robotics', 'Embedded systems', 'Mechanical design', 'Control systems', 'Software', 'AI', 'Research']);
const localImage = z.string().regex(/^images\/[a-z\d][a-z\d._/-]*\.(avif|webp|png|jpe?g)$/i)
  .refine((path) => !path.split('/').includes('..'));
const localMedia = (extensions: string) => z.string()
  .regex(new RegExp(`^media/[a-z\\d][a-z\\d._/-]*\\.(${extensions})$`, 'i'))
  .refine((path) => !path.split('/').includes('..'));
const projectImage = z.object({
  path: localImage,
  alt: z.string().min(1),
  caption: z.string().min(1),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

const projectSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  type: z.enum(['Personal project', 'University team project', 'University coursework', 'Literature review', 'Research capstone', 'Industry capstone']),
  status: z.enum(['Prototype', 'Completed', 'Ongoing']),
  date: z.string().regex(/^\d{4}$/).optional(),
  categories: z.array(categories).min(1),
  skills: z.array(z.string().min(1)).min(1),
  contribution: z.string().min(1),
  outcome: z.string().min(1),
  sourceCode: z.object({
    url: z.url({ protocol: /^https$/, hostname: /^github\.com$/ }),
    label: z.string().trim().min(1).default('View code on GitHub'),
  }).optional(),
  evidence: z.array(z.object({ label: z.string().min(1), url: z.url({ protocol: /^https$/ }) })).default([]),
  image: projectImage.optional(),
  caseHighlight: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    image: projectImage,
  }).optional(),
  gallery: z.array(projectImage).default([]),
  video: z.object({
    path: localMedia('mp4|webm'),
    poster: localImage,
    captions: localMedia('vtt'),
    description: z.string().min(1),
    transcript: z.string().min(1),
    placement: z.enum(['intro', 'after-content']).default('after-content'),
  }).optional(),
  showSummary: z.boolean().default(true),
  showCaseImage: z.boolean().default(true),
  featured: z.boolean().default(false),
  practicalBuild: z.boolean().default(false),
  order: z.number().int().nonnegative(),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: projectSchema,
});

const reviewProjects = defineCollection({
  loader: glob({
    pattern: '*.md',
    base: process.env.PORTFOLIO_MODE !== 'release' && existsSync('./review/projects')
      ? './review/projects'
      : './src/content/projects',
  }),
  schema: projectSchema,
});

export const collections = { projects, reviewProjects };
