// Plain Markdown copy of each published insight, at /insights/<year>/<name>.md (AI1).
import type { APIRoute } from 'astro';
import { getPublishedInsights } from '../../lib/insights';
import { LICENCE } from '../../lib/export';

export async function getStaticPaths() {
  return (await getPublishedInsights()).map((post) => ({ params: { slug: post.id }, props: { post } }));
}
export const GET: APIRoute = ({ props }) => {
  const { data, id, body } = props.post;
  const text = `# ${data.title}\n\nDate: ${data.date.toISOString().slice(0, 10)}\nURL: https://eoc.online/insights/${id}/\n${LICENCE}\n\n${body ?? ''}\n`;
  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
