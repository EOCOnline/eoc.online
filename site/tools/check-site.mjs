// Checks the built site in dist/. Runs at the end of `npm run build`, or on its own:
//   node tools/check-site.mjs
// Problems that would break the site stop the build, so the last good version stays live:
//  - a file over Cloudflare's 25 MiB limit (the deploy would fail anyway)
//  - an unfilled {{placeholder}} on a page
// Everything else is a warning: the change still publishes, and the warnings go into
// dist/build-checks.json, which Site tools (/admin/) and the editor's publishing notices show:
//  - every internal link and image on every page resolves, including #anchors
//  - every slideshow picture has alt text, and each slideshow has at least two pictures
//  - if the old site's capture is present (reference/site/manifest.json, git-ignored, so only on
//    this PC), every old page address still works
// Generic copy (from revpatrick.com, 2026-11-21). Add site-specific checks below the old-address one.
import { execSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const DIST = 'dist';
const MAX_BYTES = 25 * 1024 * 1024;
const files = readdirSync(DIST, { recursive: true }).map((f) => join(DIST, f)).filter((f) => statSync(f).isFile());
const urlOf = (f) => '/' + relative(DIST, f).split(sep).join('/');
const known = new Set(files.map(urlOf));
// The project papers under /admin/docs use relative images on purpose.
const html = files.filter((f) => f.endsWith('.html') && !urlOf(f).startsWith('/admin/docs/'));
const pageUrl = (f) => urlOf(f).replace(/\.html$/, '').replace(/\/index$/, '/');
for (const f of files.filter((f) => f.endsWith('.html'))) known.add(pageUrl(f));
const redirectsFile = join(DIST, '_redirects');
const redirects = new Map(existsSync(redirectsFile)
  ? readFileSync(redirectsFile, 'utf8').trim().split('\n').filter((l) => l && !l.startsWith('#')).map((l) => l.trim().split(/\s+/).slice(0, 2))
  : []);

const anchors = new Map();
for (const f of html) {
  anchors.set(pageUrl(f), new Set([...readFileSync(f, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

const problems = []; // stop the build
const warnings = []; // publish anyway, but report
const resolves = (path) => known.has(path) || known.has(path.replace(/\/$/, '')) || redirects.has(path) || redirects.has(path.replace(/\/$/, ''));

for (const f of html) {
  const page = readFileSync(f, 'utf8');
  const links = [...page.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  const srcsets = [...page.matchAll(/\ssrcset="([^"]+)"/g)].flatMap((m) => m[1].split(',').map((s) => s.trim().split(' ')[0]));
  for (const raw of [...links, ...srcsets]) {
    if (/^(https?:|mailto:|data:|tel:|sms:|blob:|javascript:)/.test(raw) || raw.startsWith('//')) continue;
    const link = raw.replace(/&amp;/g, '&');
    const [path, hash] = link.split('#');
    const target = (path || pageUrl(f)).split('?')[0];
    if (!target.startsWith('/')) warnings.push(`${pageUrl(f)}: relative link ${link}`);
    else if (!resolves(target)) warnings.push(`${pageUrl(f)}: links to a missing page or file, ${link}`);
    else if (hash && anchors.has(target) && !anchors.get(target).has(hash)) warnings.push(`${pageUrl(f)}: links to a missing spot on a page, ${link}`);
  }
  if (/\{\{|%7B%7B/.test(page)) problems.push(`${pageUrl(f)}: unfilled {{placeholder}}`);
  // Slideshows: every picture needs a description, and one picture alone isn't a slideshow.
  for (const m of page.matchAll(/<section class="slides[^"]*"[^>]*>([\s\S]*?)<\/section>/g)) {
    const imgs = m[1].match(/<img [^>]*>/g) ?? [];
    const blank = imgs.filter((t) => !/\salt="[^"]*\S[^"]*"/.test(t)).length;
    if (blank) warnings.push(`${pageUrl(f)}: slideshow has ${blank} picture(s) without a description (alt text)`);
    if (imgs.length < 2) warnings.push(`${pageUrl(f)}: slideshow has only ${imgs.length} picture; add more or use a plain picture`);
  }
}

for (const f of files) {
  if (statSync(f).size > MAX_BYTES) problems.push(`${urlOf(f)}: over Cloudflare's 25 MiB file limit`);
}

// The old site's pages (captured before the move) should all still lead somewhere.
let oldChecked = 0;
const manifest = 'reference/site/manifest.json';
if (existsSync(manifest)) {
  const seen = new Set();
  for (const entry of JSON.parse(readFileSync(manifest, 'utf8'))) {
    if (!/text\/html/.test(entry.type ?? '')) continue;
    const path = new URL(entry.url).pathname;
    if (seen.has(path)) continue;
    seen.add(path);
    oldChecked += 1;
    if (!resolves(path)) warnings.push(`old site address no longer works: ${path}`);
  }
}

// Site tools and the publishing notices read this file.
let commit = process.env.WORKERS_CI_COMMIT_SHA || '';
if (!commit) try { commit = execSync('git rev-parse HEAD', { encoding: 'utf8' }).trim(); } catch {}
const unique = [...new Set(warnings)];
writeFileSync(join(DIST, 'build-checks.json'), JSON.stringify({ commit, time: new Date().toISOString(), warnings: unique }, null, 1));

console.log(`${html.length} pages, ${files.length} files, ${oldChecked} old addresses checked`);
if (unique.length) console.warn(`Warnings (the site still publishes):\n${unique.join('\n')}`);
if (problems.length) {
  console.error(`Stopping the build; the live site keeps its last good version:\n${[...new Set(problems)].join('\n')}`);
  process.exit(1);
}
console.log(unique.length ? 'No problems that stop the build.' : 'All checks passed.');
