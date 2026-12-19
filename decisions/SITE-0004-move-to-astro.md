# SITE-0004: Rebuild the site in Astro, beside the live Hugo site

**Status:** proposed (direction decided by John 2026-12-18; build details below await his OK)
**Date:** 2026-12-18 · **Deciders:** John · **Supersedes:** S10 ("stay on Hugo", 2026-11-27)

## Context

- The site is Hugo with the Hugoplate theme. Since 2026-11-27 it has been modernized
  (Hugo 0.172, Tailwind 4, Workers, CSP enforced, `/archive/` noindexed), so the move is not
  driven by rot. It is driven by `PLAN-scope-2027.md`: a resources directory stored as data,
  generated topic, hazard and role landing pages, two directories under the SITE-0003 tiers,
  a briefing with RSS, a new menu and WCAG 2.2 AA. In Hugo that means content adapters,
  shortcodes and theme overrides on a vendor theme whose demo settings keep turning up (the
  Disqus shortname was the vendor's demo account; `go.mod` still names a Netlify host).
- John's other sites are Astro on Cloudflare Workers: VashonMesh / mesh101
  (`D:\Projects\VashonMesh.org\VashonMesh`, Astro 7.4, Tailwind 4, Pagefind), the client sites
  built from `D:\Projects\clients\new-site-kit`, VashonSoftware.com. One stack means shared
  components (footer credit, green note, check scripts) and shared lessons.
- Content today: 430 insights (2010–2026; ~420 of them legacy), 16 resources, a few pages;
  640 URLs in the sitemap; four overlapping taxonomies (categories, tags, topics, keywords).
  Search Console (2026-12-13): 306 indexed, 615 crawled-not-indexed, 61 404s.
- The live site must keep working, and keep receiving posts from the research side, until
  the new one is ready.

## Decision

We will rebuild eoc.online in **Astro 7 (static output) with Tailwind 4**, built directly on the
new information architecture, in a **`site/` folder of this repo**, while the Hugo site at the
repo root stays live. At cutover the existing Worker (`eoc-online`) serves `site/dist`, and the
Hugo files are removed in one commit tagged `hugo-final`.

Build rules, taken from the site kit (`STANDARDS.md` §3–6, `LESSONS.md`) and mesh101:

1. **Same URLs.** `trailingSlash: 'always'`, `build.format: 'directory'`, so every kept page has
   the address Hugo gave it. A script diffs the live sitemap against the build; every kept URL
   resolves or has a 301 in `public/_redirects`.
2. **Content collections with schemas** (Zod): `insights`, `pages`, `briefing` as Markdown;
   `resources`, `channels`, `groups` as YAML data (one file per topic), per PLAN §4. Topic,
   hazard and role pages come from `getStaticPaths`, not content adapters. The vocabularies are
   fixed lists in code (`src/data/vocab.ts`); a build fails on an unknown term.
3. **Lean stack:** no UI framework, no PWA, no Sass. Pagefind for search (as on mesh101),
   `@astrojs/rss`, `@astrojs/sitemap`, Fontsource fonts. Caret ranges, lockfile committed.
4. **No inline scripts.** Every script is a file in `public/js/` with `?v=N`;
   `vite.build.assetsInlineLimit: 0`; CSP stays `script-src 'self'`.
5. **Every build checks itself:** `tools/check-site.mjs` (from the kit) after the build: file over
   25 MiB, broken internal links, duplicate addresses, missing `alt`; weekly outside-link check
   and axe in CI.
6. **Accessible by construction:** skip link, visible focus in both themes, labelled filters with
   an `aria-live` count, tables with captions and `scope`, `prefers-reduced-motion` respected.
7. **No CMS editor.** John and Claude edit in git; the research-side handoff keeps its rules but
   its target path becomes `site/src/content/insights/<YEAR>/` (update `HANDOFF-blog-authoring.md`
   §0 at cutover, not before).
8. **Legacy posts:** a keep list (~20–40) is ported by script with Hugo shortcodes converted; the
   rest are dropped with a 301 or 410 (open question 2 in `ROADMAP.md`, Phase R).
9. **Preview** on a separate noindex Worker before cutover (needs John's OK: it publishes).
10. **Build from PowerShell, deploy by push** (a Git Bash build once dropped the CSS link).

## Consequences

- Easier: data-driven directories and landing pages; one stack and one set of components across
  John's sites; type-checked content (a bad hazard name fails the build instead of making a stray
  page); no vendor theme to fight.
- Harder: two builds in one repo until cutover; new posts during the build must be ported too
  (the port script is rerunnable for that reason); four days of Tailwind 4 and Hugo upgrade work
  is retired with Hugo.
- Forecloses: Hugo-only features (calendar archive widget, `/archive/` taxonomy, multilingual
  scaffolding). None is wanted: the widget is dropped and `/archive/*` 301s to `/insights/`.
- Wrong if: the build stalls for months while the Hugo site needs the PLAN's Phase A anyway, or
  URL continuity can't be shown by script. Then pause the rebuild and do Phase A in Hugo.

## Alternatives considered

- **Stay on Hugo and do PLAN Phase A there (S10).** Content adapters can generate landing pages,
  but every new feature is a theme override, and the stack stays unlike every other site John
  runs. Rejected 2026-12-18.
- **New repo for the Astro site.** Cleaner history, but splits the decisions, roadmap and
  research handoff across two repos and loses `git log` continuity for the content. Rejected.
- **Long-lived `astro` branch at the repo root.** Every post the research side lands on `main`
  would need merging into the branch, and `package.json` would conflict. Rejected for `site/`.
- **Copy mesh101 whole.** It carries Svelte, a PWA, webcoreui and Sass for its device pages and
  map; eoc.online needs none of them. Take its versions and patterns, not its dependencies.
- **Sveltia editor (kit tier B).** Only John publishes, through git and the research handoff; an
  editor adds OAuth, an `/admin` gate and a Worker script for no reader benefit.
