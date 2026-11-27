# eoc.online

Source for <https://eoc.online>: insights and resources for emergency operations centers,
especially small, rural and international EOCs.

Built with [Hugo](https://gohugo.io/) (extended, ≥ 0.170) and Tailwind CSS, on a theme
derived from [Hugoplate](https://github.com/zeon-studio/hugoplate) (in `themes/eoconline/`).
Hosted on Cloudflare. Every push to `main` builds and deploys through
`.github/workflows/deploy.yml`.

## Layout

| Path | What's there |
| --- | --- |
| `content/english/insights/` | Blog posts, one folder per year. Legacy posts go back to 2010 |
| `content/english/resources2/` | Resource pages |
| `themes/eoconline/` | The site's theme (layouts, partials, styles) |
| `layouts/` | Small overrides of Hugo's internal templates |
| `static/` | Files served as-is, including `_headers` (security and cache headers) |
| `config/_default/`, `hugo.toml` | Site configuration |
| `decisions/` | Site decision records (SITE-NNNN) |
| `ROADMAP.md` | What's planned and what's done |

## Build locally

You need Hugo extended ≥ 0.170, Go (for Hugo modules), Dart Sass, Node 26 and pnpm.

```powershell
pnpm install
hugo server                # preview at http://localhost:1313
pnpm run build             # production build into public/
```

On Windows, add a git-ignored `hugo.local.toml` and build with
`hugo --config hugo.toml,hugo.local.toml`; `CLAUDE.md` explains why.

## Publishing a post

Posts start as `draft: true` in `content/english/insights/<YEAR>/<slug>.md`. To publish,
set the final `date`, set `draft: false`, commit and push. A future date alone won't
publish the post: deploys run on push, and Hugo skips future-dated posts.

## License

Code: MIT (see `LICENSE`). Post text and images: © their authors; not covered by the code
license.
