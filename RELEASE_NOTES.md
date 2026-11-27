# Release Notes

## 1.2.0 - 2026-11-27

### What changed

- Toolchain: Hugo 0.170 minimum (enforced in `module.hugoVersion`), Node 26 in CI, Dart Sass
  binary in CI, Hugo modules refreshed (gethugothemes 2026-10-26), minor npm bumps.
- Removed dead config from earlier hosts (Netlify, Vercel, Amplify, GitLab, GitHub Pages)
  and the theme demo; fixed package, module and theme names.
- howsmy.site fixes (grade C 78 → A 91): `static/_headers` with X-Frame-Options, nosniff,
  Referrer-Policy, Permissions-Policy, a Report-Only CSP and long cache headers for
  fingerprinted assets; home meta description; hero `fetchpriority`; non-blocking decorative
  font; `robots.txt` with a Sitemap line; `/.well-known/security.txt`; sitemap `lastmod`
  from git history.
- Default 1200×630 share image (`og:image`) for pages without their own image.
- JSON-LD structured data: `Organization` and `WebSite` on the home page, `BlogPosting` on
  insights.
- Taxonomy links (categories, tags, topics, keywords) now use Hugo's own term URLs, which
  fixes `/keywords/search-rescue/` and any other term containing `&`.
- Removed the root `_redirects` (a Netlify leftover that was never deployed).
- `postcss-selector-parser` forced to ≥ 6.1.5 (Dependabot alert).
- New readme.

## 1.1.0 - 2026-05-01

### What changed

- Upgraded and stabilized the Hugo build pipeline for modern Hugo behavior (v0.154.x), including compatibility fixes for deprecated template/front matter patterns.
- Fixed multiple build blockers found during migration work:
  - Deprecated permalink token updated to `:slugorcontentbasename`.
  - ArcTree assets moved from layouts to static to avoid template parsing errors in JavaScript files.
  - Invalid/duplicate content front matter values corrected.
  - Deprecated `_build` content key migrated to `build`.
- Added local template overrides for SEO/internal templates to keep metadata rendering compatible with current Hugo behavior.
- Migrated repository remote target from `EOCOnline/eoconline.github.io` to `EOCOnline/eoc.online`.
- Implemented Cloudflare Pages standard CI build-check workflow in GitHub Actions (`.github/workflows/cloudflare-pages-deploy.yml`).
- Updated CI runtime to Node 24 and aligned package manager metadata to pnpm.
- Regenerated and wired a comprehensive favicon/manifest/browser compatibility icon set.

### Operational notes

- Cloudflare Pages should use:
  - Build command: `pnpm run build`
  - Output directory: `public`
  - Environment variable: `NODE_VERSION=24`

### Why this is a minor bump

This release contains significant operational and deployment changes (build/runtime compatibility, repository migration, and CI/CD strategy updates), beyond a simple bugfix patch.
