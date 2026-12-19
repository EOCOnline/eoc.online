// robots.txt, built from `site` in astro.config.mjs, so the sitemap address follows the domain at cutover.
// While the site is on the preview, the X-Robots-Tag header in public/_headers keeps it out of search.
// /admin needs a sign-in anyway; listing it here just saves robots the trip.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) =>
  new Response(
    ['User-agent: *', 'Disallow: /admin/', '', `Sitemap: ${new URL('/sitemap-index.xml', site).href}`, ''].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
