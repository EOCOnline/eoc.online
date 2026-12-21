# Changelog: eoc.online

Significant changes and the results of checks, newest first, grouped by quarter. Small edits
are in the git history; post-by-post publishing is in
`D:\Projects\_SteadyEOC\claude\go-to-market\publishing-log.md`. Plan: `ROADMAP.md`.
Replaces the theme's `RELEASE_NOTES.md` (Hugoplate 1.2.0), which is no longer kept up.

Headings: **Checks** (speed, accessibility, security, links), **Security**, **Performance**,
**Features**, **Content**, **Fixes**.

## 2026 Q4

### Features

- 2026-12-21: Security: the 3 moderate Dependabot alerts (`css-what` via astro > svgo) cleared by a pnpm override to `^8.1.0` in `site/pnpm-workspace.yaml`; `pnpm audit` clean, build passes. Drop the override once svgo requires css-what 8.1+.
- 2026-12-21: howsmy.site on the Astro site: A, 97. Added Organization JSON-LD (Base layout) and `/.well-known/security.txt` (expires 2027-12-21; renew by then).
- 2026-12-21: Cutover cleanup (X8, X9): Worker `eoc-online-next` and the Pages project deleted; Hugo tree (content, themes, layouts, assets, static, config, scripts, Hugo files) and the `port`/`redirects` scripts removed from the repo (history tagged `hugo-final`); root `package.json` trimmed to wrangler and prettier; CLAUDE.md rewritten for Astro.
- 2026-12-19: Resources directory: 12 more entries (FEMA EOC guides, toolkit, forms, officials and continuity material; Oregon, California and British Columbia examples). Official sources only, links checked.
- 2026-12-19: Directory tables: one line per entry with a closed Details card; channels show their intended audience. Menu bar stays on screen.
- 2026-12-19: New page /resources/training/ (free FEMA training by capability and track, 2300-series EOC courses first, MRC readiness guide as the example); the single IS-100.C directory entry replaced by three track-level entries.
- 2026-12-19: Contact page showed the VashonBePrepared volunteer form (carried over from Hugo); replaced with contact@eoc.online behind Cloudflare Turnstile (site/worker/index.js, secrets TURNSTILE_SECRET and CONTACT_EMAIL). Email addresses are now scrambled at build time (site/tools/protect-emails.mjs). Resources page: removed the stale "current site" line and linked the four older resource pages.
- 2026-12-19: **Cutover.** https://eoc.online now serves the Astro site (`8dc365c`, CI deploy), with the launch post "eoc.online, Rebuilt". Last Hugo commit tagged `hugo-final`. Google Analytics is gone; Cloudflare Web Analytics remains.
- 2026-12-19: Checks: axe (WCAG 2.1 AA and best practice) on 16 page types, light and dark, 1280 and 375 px, clean after fixing link underlines, one low-contrast label, the search box label and the contact form frame title. Live: home, main pages, redirects, `www` and `robots.txt` correct; no `X-Robots-Tag`. Open: 3 moderate Dependabot alerts (`css-what`, `site/pnpm-lock.yaml`).
- 2026-12-18: Astro rebuild R1 and R2 done in `site/`: scaffold (layout, menu, theme toggle, footer credit, headers, checks), content collections with a fixed vocabulary, sample insight, resources table and insights feed. Still noindex, not deployed.
- 2026-12-18: Astro rebuild started in `site/`, beside the live Hugo site (SITE-0004,
  ROADMAP Phase R).
- 2026-12-18: Scope plan for 2027 agreed: resources directory, two directories, briefing with
  RSS and no email list, new menu, WCAG 2.2 AA (`PLAN-scope-2027.md`).
- 2026-12-14: Hosting moved from Cloudflare Pages to a Worker with static assets (SITE-0001).
- 2026-12-14: Tailwind 3 → 4; Sass and PostCSS removed. Screenshot diff against the old build:
  no visible change.
- 2026-11-27: Toolchain current (Hugo, Go, Node 26, modules); dead config from earlier hosts removed.

### Security

- 2026-12-14: Content Security Policy enforced after a 193-page crawl. Disqus turned off (its
  shortname was the theme vendor's demo account).
- 2026-11-27: Security headers, robots.txt and security.txt live.

### Performance

- 2026-12-14: Images compressed losslessly (ImgBot, 119 → 95 MB).

### Content

- 2026-12-16: Standards Part 1 published.
- 2026-12-14: ~410 `/archive/` calendar pages set to `noindex` and left out of the sitemap
  (1,054 → 640 URLs). `resources2` renamed `resources` with 301s.

### Fixes

- 2026-12-14: `/archive/2026/` 404 (posts missing the `archive` field); CI break from Hugo
  removing `site.Data`.

### Checks

- 2026-11-27: howsmy.site C 78 → **A 91** after the header work (Speed 100, Accessibility 100,
  Security 83, Findability 89).
- 2026-12-13: Search Console coverage: 306 indexed, 891 not (615 crawled-not-indexed, 61 404).
