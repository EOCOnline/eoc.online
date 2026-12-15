# SITE-0001: Host the site on Cloudflare Workers static assets, not Pages

**Status:** accepted (moved 2026-12-14)
**Date:** 2026-11-27 · **Deciders:** John · **Supersedes:** —

## Context

The site deploys from GitHub Actions to a Cloudflare **Pages** project, `eoc-online`
(`wrangler pages deploy public`). The repo also still carries config for Netlify, Vercel,
AWS Amplify, GitLab CI and GitHub Pages, from earlier hosts.

John's standing rule (2026-11-20): Pages is legacy. New sites are Workers with static assets,
with bindings and settings in `wrangler.jsonc` in the repo. No new features go onto a Pages
project; when one needs them, move it first.

The 2026-11-27 howsmy.site check (grade C, 78) asks for exactly that kind of new work:
a Content-Security-Policy, frame protection, Permissions-Policy and long cache headers for
static files. A `_headers` file would work on either host, so the headers alone don't force
the move. But they're the first change in a long while that touches hosting, and doing them
on Pages means doing them twice.

The site is fully static Hugo output. It uses no Pages Functions, no bindings and no
server-side code. That makes the move small: assets directory, 404 handling, headers,
custom domain.

## Decision

We will deploy eoc.online as a Cloudflare Worker with static assets. `wrangler.jsonc` in the
repo names the Worker, points `assets.directory` at `./public`, sets
`not_found_handling: "404-page"` and attaches the `eoc.online` custom domain. Response headers
live in `static/_headers` (copied into `public/` by Hugo). `deploy.yml` runs `wrangler deploy`.
Once the Worker serves the domain and the site checks out, the Pages project is deleted, and
the dead configs for other hosts are removed from the repo.

## Consequences

- Hosting config is in the repo and reviewed like code; nothing lives only in the dashboard.
- Headers are written once, for the host we keep.
- Opens the door to a small Worker script later (e.g. redirects for the old `/archive/`
  paths) without another migration.
- The custom domain moves from the Pages project to the Worker: expect a few minutes of
  certificate provisioning. Do it at a quiet time and check https://eoc.online straight after.
- Pages preview URLs per branch go away. Workers has preview URLs (`wrangler versions upload`)
  if they're ever wanted.
- Workers static assets have a per-file size limit (25 MiB) like Pages, so the existing
  "delete files over 25 MB" step stays until the large videos are removed.

**This would be wrong if** the site grew a need that Pages handles and Workers doesn't; none
is known today. Check the current limits in Cloudflare's docs at the time of the move.

## Alternatives considered

- **Stay on Pages, just add `_headers`.** Least work today. Rejected: it adds features to a
  legacy product against John's rule, and the move would still be owed later.
- **GitHub Pages.** Free and simple, but no custom response headers, so it can't fix the CSP
  or frame-protection findings.
- **Netlify / Vercel.** Configs for both are in the repo. Rejected: the domain, DNS and the
  rest of John's sites are on Cloudflare; a second provider adds an account and gains nothing.
