# Monthly audit: eoc.online

From `D:\Projects\clients\tools\monthly-audit\reports\audit-2026-11.md` (2026-11-27): the checks
Site Watch doesn't make (sitemap crawl, broken links, robots). Companion to `SITE-CHECK-eoc.online.md`.

**For Claude in this project:** fix the items below that this repo controls, deploy, then delete
this file (or tick items off). Anything that needs John (a decision, an account, DNS) goes in this
project's `Questions for John.md`. Bot-blocked links (LinkedIn 999, Amazon 503) were left out.

- Broken internal links on https://eoc.online/insights/ (old archive paths): /archive/2022-4-4/,
  /archive/2024-6, /archive/2024-6-4/, /archive/2024-9, /archive/2024-9-20/, /archive/2024-9-21/,
  /archive/2024-9-24/, /archive/2025/, /archive/2026/; images /insights/images/497/King%20County%20Fires%2C%202015-2019.png
  and /insights/hugo-logo-wide.svg. Fix the links or add redirects.
- Broken internal links on https://eoc.online/resources2/: /keywords/search-rescue/; on
  /resources2/2024/eoc-sitemap/: images/412/e380c039e03c_F6BD-clip_image002_2.jpg and _thumb.jpg.
- Broken external links: http://www.msema.org/feature/images/flood12-small.jpg and
  /images/flood12-large.jpg (on /resources2/2024/eoc-sitemap/); a vashonbeprepared.org image on /insights/.
- Sitemap: newest lastmod is 2024-09-24. Make the build write real lastmod dates.
- Only 150 of 1037 sitemap URLs were crawled; run a full link check after fixing.
