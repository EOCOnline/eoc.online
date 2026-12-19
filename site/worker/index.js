// The only server code on eoc.online: POST /api/email returns the contact address to someone who
// passes Cloudflare Turnstile. Everything else is served straight from static assets.
// Secrets (set once, kept across deploys): TURNSTILE_SECRET, CONTACT_EMAIL.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/email') return env.ASSETS.fetch(request);
    if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });

    const token = (await request.text()).trim();
    if (!token || token.length > 2048) return new Response(null, { status: 400 });

    const body = new FormData();
    body.set('secret', env.TURNSTILE_SECRET);
    body.set('response', token);
    body.set('remoteip', request.headers.get('CF-Connecting-IP') ?? '');
    const check = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    const result = await check.json();
    if (!result.success || result.hostname !== url.hostname) return new Response(null, { status: 403 });

    return Response.json({ email: env.CONTACT_EMAIL }, { headers: { 'Cache-Control': 'no-store' } });
  },
};
