// Draft vocabulary, John to confirm.
// Fixed lists: a content file or data entry that uses a term not listed here fails the build
// (the schemas in src/content.config.ts use these as z.enum).

export const topics = [
  'EOC operations',
  'planning',
  'alerts and warnings',
  'public information',
  'communications and radio',
  'volunteers and VOAD',
  'mass care and shelter',
  'recovery',
  'mitigation',
  'data and technology',
  'standards',
  'training and exercises',
  'GIS and common operating picture',
  'resource management',
  'credentialing',
  'grants',
  'international',
  'research',
] as const;

// Ready.gov list, trimmed.
export const hazards = [
  'earthquake',
  'tsunami',
  'flood',
  'wildfire',
  'winter storm',
  'extreme heat',
  'drought',
  'hurricane',
  'tornado',
  'landslide',
  'volcano',
  'pandemic',
  'power outage',
  'cyber',
  'hazmat',
] as const;

export const roles = [
  'EM director',
  'EOC section staff',
  'PIO',
  'GIS/IT',
  'volunteer coordinator',
  'elected official',
] as const;

export type Topic = (typeof topics)[number];
export type Hazard = (typeof hazards)[number];
export type Role = (typeof roles)[number];

/** URL slug for a vocabulary term: "volunteers and VOAD" -> "volunteers-and-voad", "GIS/IT" -> "gis-it". */
export const slugify = (term: string): string =>
  term.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const lookup = <T extends string>(list: readonly T[]) => new Map(list.map((t) => [slugify(t), t] as const));
const topicBySlug = lookup(topics);
const hazardBySlug = lookup(hazards);
const roleBySlug = lookup(roles);

export const topicFromSlug = (s: string): Topic | undefined => topicBySlug.get(s);
export const hazardFromSlug = (s: string): Hazard | undefined => hazardBySlug.get(s);
export const roleFromSlug = (s: string): Role | undefined => roleBySlug.get(s);
