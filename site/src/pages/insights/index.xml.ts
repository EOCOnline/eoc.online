import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getPublishedInsights, insightPath } from '../../lib/insights';

// Hugo served the section feed at /insights/index.xml; keep that address working.
export const GET: APIRoute = async (context) => {
  const posts = await getPublishedInsights();
  return rss({
    title: 'eoc.online insights',
    description: 'Insights and resources for emergency operations centers.',
    site: context.site!,
    items: posts.map((p) => ({ title: p.data.title, pubDate: p.data.date, description: p.data.description, link: insightPath(p) })),
  });
};
