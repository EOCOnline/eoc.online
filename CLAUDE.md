# eoc.online website

**Since 2026-12-19 https://eoc.online is the Astro site in `site/`** (SITE-0004), served by
Worker `eoc-online` from `site/wrangler.jsonc`. `.github/workflows/deploy.yml` builds `site/`
(`pnpm --dir site run build`) and deploys it on every push to `main`. By hand: `pnpm run build`
in `site/`, then `pnpm run deploy` at the root. Preview (noindex) at https://next.eoc.online:
`pnpm run build:preview` in `site/`, then `pnpm run deploy:next`. Use `pnpm exec wrangler`,
not `npx wrangler`. Astro posts go in `site/src/content/insights/<YEAR>/`.

**Everything below describes the retired Hugo build at the repo root** (no longer deployed;
root `wrangler.jsonc` has no route). The posting rules still apply, with Astro paths.

Stack (retired): Hugo with the Hugoplate theme,
Tailwind 4, pnpm, and a Cloudflare **Worker with static assets** (`wrangler.jsonc`; moved from
Pages 2026-12-14, SITE-0001). `.github/workflows/deploy.yml` builds and runs `wrangler deploy` on every
push to `main`. Headers and redirects: `static/_headers`, `static/_redirects`; files wrangler
must skip (over 25 MiB): `static/.assetsignore`.

**CSS (Tailwind 4, since 2026-12-14):** no Sass, PostCSS or `tailwind.config.js`. Entry is
`themes/eoconline/assets/css/main.css`, built by Hugo's `css.TailwindCSS` inside
`templates.Defer` (essentials/style.html) so it sees every page's `hugo_stats.json`. Theme
tokens come from `data/theme.json` via `scripts/themeGenerator.js` → `generated-theme.css`
(committed; `pnpm build` regenerates it). Token names are the old Hugoplate 2 ones
(`text-dark`, `bg-theme-light`, `darkmode-*`), not upstream Hugoplate 3's. Site styles go in
`assets/css/custom.css`. Prefer `gap-x` to `space-x` when a child can be hidden.

**Plan and decisions:** `ROADMAP.md` (toolchain, howsmy.site fixes, content refresh) and
`decisions/` (SITE-NNNN ADRs, e.g. the proposed move from Pages to Workers).

**Local build (Windows):** needs Hugo extended ≥ 0.170 (winget; an old Chocolatey
`hugo-extended` 0.154 earlier on PATH shadows it until removed) and Go. Plain `hugo` builds;
the old `hugo.local.toml` drive-letter workaround was only for Tailwind 3.
`scripts/fixNodeBinShims.js` (postinstall) rewrites pnpm's `tailwindcss` shims so Hugo
accepts them; if a fresh install fails with "not a Node.js script", run it by hand.
CI installs the latest Hugo on every deploy: fix deprecation warnings when they appear,
because a later release turns them into errors (`site.Data`, 2026-12-14).

**Research and drafting happen elsewhere:** in `D:\eoc.online\`, with the working files in
`D:\eoc.online\claude\`. This repo receives posts once they're picked for publication. From
that point it owns the final edit, frontmatter, scheduling and deploy.

**The handoff rules are in one place, on the research side:**
`D:\eoc.online\claude\blog\HANDOFF-blog-authoring.md` §0. Read it before touching posts.
In short:

- Posts go in `content/english/insights/<YEAR>/<slug>.md` and start as `draft: true`.
- Publishing means: final `date`, `draft: false`, commit, push. Set `archive: ["YYYY", "YYYY-M", "YYYY-M-D"]` (no leading zeros) to match `date`: the sidebar calendar links to the `archive` taxonomy, and a post without it is missing from /archive/ (that's why /archive/2026/ 404'd until 2026-12-14). A future `date` alone
  won't publish, because deploys only run on push and Hugo skips future-dated posts.
- When a post goes live, mark its stub on the research side as `status: published` with
  the URL, and append a row to `D:\Projects\_SteadyEOC\claude\go-to-market\publishing-log.md`.
- Don't copy cited PDFs, screenshots or captured pages into this repo. Link them by their
  original URL (ADR-0008).
- Ideas or feedback for the research side go in `D:\eoc.online\claude\blog\ideas\`. If
  `HANDOFF-from-research.md` exists at this repo's root, handle it first, then delete it.
