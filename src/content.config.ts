import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse } from 'yaml';

// Lets YAML lists skip the `id` field: entries without one are numbered.
const yamlList = (text: string) =>
  (parse(text) as Record<string, unknown>[]).map((item, i) => ({ id: String(i), ...item }));

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      when: z.string().optional(),
      tech: z.array(z.string()).default([]),
      // Optional cover image, relative to the .md file, e.g. ./robotic-arm.jpg
      image: image().optional(),
      imageAlt: z.string().optional(),
      // Featured projects appear on the home page; lower `order` comes first.
      featured: z.boolean().default(false),
      order: z.number().default(100),
      links: z
        .object({
          site: z.string().url().optional(),
          code: z.string().url().optional(),
          demo: z.string().url().optional(),
          writeup: z.string().url().optional(),
          design: z.string().url().optional(),
        })
        .default({}),
    }),
});

const publications = defineCollection({
  loader: file('src/content/publications.yaml', { parser: yamlList }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    venue: z.string(),
    year: z.number(),
    kind: z.enum(['paper', 'workshop', 'preprint', 'poster', 'thesis']),
    summary: z.string().optional(),
    links: z
      .object({
        pdf: z.string().optional(),
        code: z.string().optional(),
        poster: z.string().optional(),
        bibtex: z.string().optional(),
        writeup: z.string().optional(),
      })
      .default({}),
  }),
});

const news = defineCollection({
  loader: file('src/content/news.yaml', { parser: yamlList }),
  schema: z.object({
    date: z.coerce.date(),
    // Markdown-style links are allowed: [text](https://...)
    text: z.string(),
  }),
});

const research = defineCollection({
  loader: file('src/content/research.yaml', { parser: yamlList }),
  schema: z.object({
    title: z.string(),
    where: z.string(),
    when: z.string(),
    summary: z.string(),
    highlights: z.array(z.string()).default([]),
    links: z.record(z.string(), z.string()).default({}),
  }),
});

const experience = defineCollection({
  loader: file('src/content/experience.yaml', { parser: yamlList }),
  schema: z.object({
    role: z.string(),
    org: z.string(),
    when: z.string(),
    // Optional one-line highlight shown under the role.
    detail: z.string().optional(),
  }),
});

const education = defineCollection({
  loader: file('src/content/education.yaml', { parser: yamlList }),
  schema: z.object({
    school: z.string(),
    degree: z.string(),
    when: z.string(),
    detail: z.string().optional(),
  }),
});

const honors = defineCollection({
  loader: file('src/content/honors.yaml', { parser: yamlList }),
  schema: z.object({
    title: z.string(),
    when: z.string(),
  }),
});

export const collections = { projects, publications, research, news, experience, education, honors };
