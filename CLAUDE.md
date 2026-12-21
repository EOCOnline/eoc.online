# eoc.online website

**Since 2026-12-19 https://eoc.online is the Astro site in `site/`** (SITE-0004), served by
Worker `eoc-online` from `site/wrangler.jsonc`. `.github/workflows/deploy.yml` builds `site/`
(`pnpm --dir site run build`) and deploys it on every push to `main`. By hand: `pnpm run build`
in `site/`, then `pnpm run deploy` at the root. Preview (noindex) at https://next.eoc.online:
`pnpm run build:preview` in `site/`, then `pnpm run deploy:next`. Use `pnpm exec wrangler`,
not `npx wrangler`. Astro posts go in `site/src/content/insights/<YEAR>/`.

Stack: Astro 7 + Tailwind 4 + Pagefind in `site/` (own `pnpm-lock.yaml`), pnpm, a Cloudflare
**Worker with static assets** (SITE-0001, SITE-0004). The root `package.json` only provides
wrangler and the deploy scripts. The old Hugo site is gone from the tree (removed 2026-12-21);
its last commit is tagged `hugo-final`. Headers and redirects: `site/public/_headers`,
`site/public/_redirects`. Colors, vocabulary and layout live in `site/src/`.

**Plan and decisions:** `ROADMAP.md` (toolchain, howsmy.site fixes, content refresh) and
`decisions/` (SITE-NNNN ADRs, e.g. the proposed move from Pages to Workers).

**Research and drafting happen elsewhere:** in `D:\eoc.online\`, with the working files in
`D:\eoc.online\claude\`. This repo receives posts once they're picked for publication. From
that point it owns the final edit, frontmatter, scheduling and deploy.

**The handoff rules are in one place, on the research side:**
`D:\eoc.online\claude\blog\HANDOFF-blog-authoring.md` §0. Read it before touching posts.
In short:

- Posts go in `site/src/content/insights/<YEAR>/<slug>.md` and start as `draft: true`.
- Publishing means: final `date`, `draft: false`, commit, push. Vocabulary fields (`topics`,
  `hazards`, `roles`) must come from `site/src/data/vocab.ts` or the build fails. Deploys run only
  on push, so a future `date` alone won't publish anything.
- When a post goes live, mark its stub on the research side as `status: published` with
  the URL, and append a row to `D:\Projects\_SteadyEOC\claude\go-to-market\publishing-log.md`.
- Don't copy cited PDFs, screenshots or captured pages into this repo. Link them by their
  original URL (ADR-0008).
- Ideas or feedback for the research side go in `D:\eoc.online\claude\blog\ideas\`. If
  `HANDOFF-from-research.md` exists at this repo's root, handle it first, then delete it.
