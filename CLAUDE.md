# eoc.online website (Hugo)

This repo builds and publishes https://eoc.online. Stack: Hugo with the Hugoplate theme,
Tailwind, pnpm, and Cloudflare Pages. `.github/workflows/deploy.yml` deploys on every push
to `main`.

**Plan and decisions:** `ROADMAP.md` (toolchain, howsmy.site fixes, content refresh) and
`decisions/` (SITE-NNNN ADRs, e.g. the proposed move from Pages to Workers).

**Local build (Windows):** needs Hugo extended ≥ 0.170 (winget; an old Chocolatey
`hugo-extended` 0.154 earlier on PATH shadows it until removed), Go, and Dart Sass
(`%LOCALAPPDATA%\Programs\dart-sass`, on the user PATH). Build with
`hugo --config hugo.toml,hugo.local.toml`: the git-ignored `hugo.local.toml` adds the
lowercase `d:/…` project path to `security.node.permissions.allowRead`, because Node's
permission model compares drive letters case-sensitively and Tailwind 3 asks for `d:\`.
`scripts/fixNodeBinShims.js` (postinstall) rewrites pnpm's `postcss` shims so Hugo
accepts them. CI on Linux needs none of this.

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
