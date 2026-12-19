# Architecture notes: eoc.online (raw material for vashonsoftware.com)

Running log of architecture issues met while running and rebuilding eoc.online, kept as
material for posts on vashonsoftware.com (series E in
`D:\Projects\VashonSoftware.com\VashonSoftware.com\blog-plan.md`). Newest first. Add an entry
whenever a decision, surprise or failure would teach another builder something; say what
happened, what we chose, and the evidence. Numbers carry their date; re-measure on publish day.

Rules: the repo is public, so nothing here that isn't fit to publish. No people's names or
contacts (SITE-0003), no SteadyEOC product plans. Status: `candidate` → `drafted` → `used: <post>`.

## E11. Four small surprises scaffolding Astro 7 beside Hugo (2026-12-18) · candidate

(1) The repo root's `.gitignore` ignores `public/` for Hugo's output, which silently ignored the
new site's `site/public/` (icons, scripts, `_headers`); a nested `.gitignore` with `!public/`
fixes it, and `git status --ignored` is how to see it. (2) A plain `<script src="/js/x.js">` in an
Astro layout is treated as a bundle input and fails the build ("references an asset in public/")
until it carries `is:inline`; with a `src` it is still not an inline script, so the CSP holds. (3)
`astro check` refuses TypeScript 7, so the project stays on `typescript@^6` for now. (4) Astro's
file and glob loaders want an object per file, not a YAML list, so the one-file-per-topic
resource lists use a 30-line custom loader. Angle: "no exact pins, stay current" still means
reading which tool lags the toolchain.
## E10. Writing for two readers: people and their assistants (2026-12-18) · candidate

More of the site's audience will meet it through an AI assistant than through a browser. Options
ranked by cost (ROADMAP Phase AI): machine-readable copies and `llms.txt` from the same content
collections, a crawler policy that separates citation from training, an MCP server over public
data, and only last an on-site chatbot. Angle: the cheapest AI feature is clean, structured data;
a chatbot in an emergency context carries the most risk for the least gain.

## E9. A strangler build in a subfolder, not a branch (2026-12-18) · candidate

The new site is built in `site/` beside the live Hugo site, on `main`. A branch would have meant
merging every post the research side lands, and two `package.json` files fighting at the root.
The live Worker switches its asset folder at the end; the rollback is one line. Angle: the
cheapest migration is the one where both versions build from the same commit. (SITE-0004)

## E8. Leaving a stack four days after modernizing it (2026-12-18) · candidate

Hugo 0.172 and Tailwind 4 landed 2026-12-14; the move to Astro was decided 2026-12-18. The upgrade
wasn't wasted: it kept the live site safe and secure while the replacement is built, and its
screenshot-diff method carries over. Angle: sunk cost vs. fit; what the new requirements (data
collections, generated landing pages, typed vocabularies) did to the old stack's cost curve.
Evidence: ROADMAP Phase 1 status lines; PLAN-scope-2027 §4.

## E7. Four vocabularies for one idea (2026-12-18) · candidate

Categories, tags, topics and keywords all meant "what is this about", split between insights and
resources. Replaced by three fixed lists (topics ~12, hazards ~15, roles ~6) checked at build time,
plus free tags rendered only at 3+ items. Angle: a controlled vocabulary is a schema; an unknown
term should fail the build, not mint a page. Evidence: `hugo.toml` `[taxonomies]`; PLAN §4.

## E6. A directory is data, and data has release tiers (2026-12-14) · candidate

Resources and two directories are YAML records, not pages. Source data held named people's
emails; only tier 1 (organizations, not people) ever reaches the repo. Angle: decide what may be
published before the schema, not after the first leak. Evidence: SITE-0003.

## E5. Crawl budget eaten by a calendar widget (2026-12-14) · candidate

A sidebar calendar created a taxonomy term per year, month and day: 405 of 1,054 sitemap URLs.
Search Console showed 615 pages crawled and not indexed. Fix: `noindex, follow` and out of the
sitemap (1,054 → 640). Angle: theme features have SEO costs nobody priced. Evidence: ROADMAP
Phase 1 "evening" status; Search Console export 2026-12-13.

## E4. The theme vendor's demo account in production (2026-12-14) · candidate

Disqus comments ran under the Hugoplate demo shortname; found only when the CSP crawl flagged
Disqus. Also `go.mod` named a Netlify host and config for five old hosts sat in the repo. Angle:
a theme is someone else's defaults; audit them like a dependency. Evidence: CHANGELOG 2026 Q4.

## E3. `latest` in CI breaks on someone else's schedule (2026-12-14) · candidate

CI installed Hugo `latest`; a release removed `site.Data` and the deploy failed with no change in
the repo. Chosen: stay current (John's rule) but fix deprecation warnings the day they appear,
because they become errors in a later release. Angle: "no pins" works only with zero-warning builds.

## E2. URLs are a contract (2026-12-18) · candidate

640 indexed-or-indexable URLs, 14 years of inbound links. The rebuild matches Hugo's addresses
(`trailingSlash: 'always'`, directory output) and proves it by diffing the live sitemap against
the build; dropped posts get 301 (if linked) or 410. Angle: migration "done" means a script says
every old URL still answers. Evidence: ROADMAP R6, once run.

## E1. Pruning fourteen years of posts (2026-12-18) · candidate

~420 posts from 2010–2024 (156 from 2011 alone), mostly short link posts. Keep 20–40 that show the
history and still hold up; drop the rest. Angle: an archive is evidence of long activity, but
thin pages cost the whole site in search. Evidence: ROADMAP R3 keep list, once approved.
