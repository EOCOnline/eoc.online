// /llms.txt: a map of the site for AI assistants (AI1).
import type { APIRoute } from 'astro';
import { getPublishedInsights } from '../lib/insights';
import { LICENCE } from '../lib/export';

export const GET: APIRoute = async () => {
  const posts = (await getPublishedInsights()).slice(0, 30);
  const lines = [
    '# eoc.online',
    '',
    '> Insights and vetted resources for emergency operations centers (EOCs) and the people who staff them. Run by one person; every item is reviewed by a human.',
    '',
    LICENCE,
    '',
    '## Data',
    '- [Resources (JSON)](https://eoc.online/resources.json): courses, guides, tools, templates, with publisher, cost and date checked',
    '- [Preparedness channels (JSON)](https://eoc.online/channels.json): newsletters, associations and lists to join',
    '- [Local disaster groups (JSON)](https://eoc.online/groups.json): COADs, local VOADs and long-term recovery groups',
    '',
    '## Pages',
    '- [Start here](https://eoc.online/start-here/)',
    '- [Resources](https://eoc.online/resources/)',
    '- [Directories](https://eoc.online/directories/)',
    '- [Insights](https://eoc.online/insights/): each post also has a Markdown copy at the same address ending in .md instead of a slash',
    '- [Site map](https://eoc.online/sitemap/)',
    '',
    '## Latest insights',
    ...posts.map((p) => `- [${p.data.title}](https://eoc.online/insights/${p.id}.md): ${p.data.date.toISOString().slice(0, 10)}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
