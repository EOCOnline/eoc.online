import { getCollection, type CollectionEntry } from 'astro:content';

export type Insight = CollectionEntry<'insights'>;

/** Published insights, newest first. Drafts and future-dated posts are left out of lists, pages and RSS. */
export async function getPublishedInsights(now: Date = new Date()): Promise<Insight[]> {
  const all = await getCollection('insights', ({ data }) => !data.draft && data.date.getTime() <= now.getTime());
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Hugo's address for a post: /insights/<year>/<file name>/ (the entry id is "<year>/<file name>"). */
export const insightPath = (post: Insight): string => `/insights/${post.id}/`;

export const formatDate = (d: Date): string =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/Los_Angeles' });
