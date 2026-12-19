// robots.txt, built from `site` in astro.config.mjs, so the sitemap address follows the domain at cutover.
// With PREVIEW=1 (pnpm run build:preview) it disallows everything.
// /admin needs a sign-in anyway; listing it here just saves robots the trip.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) =>
  new Response(
    ['User-agent: *', ...(process.env.PREVIEW === '1' ? ['Disallow: /'] : ['Disallow: /admin/']), '', `Sitemap: ${new URL('/sitemap-index.xml', site).href}`, ''].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
