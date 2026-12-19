import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { topics, hazards, roles } from './data/vocab';
import { yamlListLoader } from './lib/yamlLoader';

// Vocabulary fields are enums from src/data/vocab.ts: an unknown term fails the build.
const topicList = z.array(z.enum(topics)).default([]);
const hazardList = z.array(z.enum(hazards)).default([]);
const roleList = z.array(z.enum(roles)).default([]);

const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    meta_title: z.string().optional(),
    description: z.string().optional(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    image: z.string().optional(),
    authors: z.union([z.string(), z.array(z.string())]).optional(),
    categories: z.array(z.string()).default([]), // Hugo leftovers; the new vocabulary is topics/hazards/roles
    tags: z.array(z.string()).default([]),
    series: z.string().optional(),
    topics: topicList,
    hazards: hazardList,
    roles: roleList,
    legacy: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const briefing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/briefing' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    items: z.array(z.object({ title: z.string(), url: z.url(), note: z.string().optional() })).optional(),
  }),
});

const resources = defineCollection({
  loader: yamlListLoader('./src/data/resources'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    url: z.url(),
    publisher: z.string(),
    type: z.enum(['tool', 'guide', 'template', 'course', 'dataset', 'newsletter', 'organization', 'standard']),
    topics: topicList,
    hazards: hazardList,
    roles: roleList,
    cost: z.string(),
    region: z.string(),
    why: z.string(),
    last_checked: z.coerce.date(),
  }),
});

// Tier 1 only (decisions/SITE-0003): organization or list name, type, area, who runs it, website,
// join or info page, status, source URL, year listed, date checked. Never a person's name, email or phone.
const directoryEntry = z.object({
  id: z.string(),
  name: z.string(),
  type: z.string(),
  area: z.string(),
  run_by: z.string(),
  website: z.url().optional(),
  join_url: z.url().optional(),
  status: z.enum(['active', 'inactive', 'unknown']),
  source_url: z.url(),
  year_listed: z.number().int(),
  last_checked: z.coerce.date(),
}).strict();

const channels = defineCollection({ loader: yamlListLoader('./src/data/channels.yaml'), schema: directoryEntry });
const groups = defineCollection({ loader: yamlListLoader('./src/data/groups.yaml'), schema: directoryEntry });

export const collections = { insights, pages, briefing, resources, channels, groups };


