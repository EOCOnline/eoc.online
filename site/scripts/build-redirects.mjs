// Builds the URL map from the old Hugo site to the Astro site (ROADMAP R6). Run: pnpm run redirects
// Inputs: Hugo's built sitemap (../public/sitemap.xml = the live URLs), triage/legacy-insights.csv,
// triage/R3-legacy-keep-list.md, and the ported content (src/content, for legacyUrl and DNN entry ids).
// Outputs: public/_redirects (301s), redirects/gone.txt (410 list, not served), redirects/vashonbeprepared.org.txt,
// triage/R6-url-map.md. Rerunnable; run `pnpm run port` first when content changes.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { topics, hazards, roles, slugify } from '../src/data/vocab.ts';

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repo = path.resolve(site, '..');
const read = (p) => fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, '');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const fmOf = (f) => { const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(read(f)); const o = {}; for (const l of (m?.[1] ?? '').split(/\r?\n/)) { const k = /^(\w+):\s*(.*)$/.exec(l); if (k) o[k[1]] = k[2].replace(/^["']|["']$/g, ''); } return o; };

// 1. New URLs from content (non-draft insights and pages) plus fixed pages.
const newUrls = new Set(['/', '/start-here/', '/briefing/', '/resources/', '/directories/', '/guides/', '/insights/', '/about/', '/about/ai/', '/contact/', '/privacy-policy/', '/search/', '/sitemap/']);
for (const [k, list] of [['topics', topics], ['hazards', hazards], ['roles', roles]]) for (const t of list) newUrls.add(`/${k}/${slugify(t)}/`);
const kept = []; // { url, legacyUrl, entry }
const content = path.join(site, 'src', 'content');
for (const f of walk(path.join(content, 'insights')).filter((f) => f.endsWith('.md'))) {
  const fm = fmOf(f); if (fm.draft === 'true') continue;
  const id = path.relative(path.join(content, 'insights'), f).replaceAll('\\', '/').replace(/\.md$/, '').toLowerCase();
  const url = `/insights/${id}/`; newUrls.add(url);
  kept.push({ url, legacyUrl: fm.legacyUrl, entry: fm.dnnEntryId });
}
for (const f of walk(path.join(content, 'pages')).filter((f) => f.endsWith('.md'))) {
  if (fmOf(f).draft === 'true') continue;
  newUrls.add('/' + path.relative(path.join(content, 'pages'), f).replaceAll('\\', '/').replace(/\.md$/, '/'));
}

// 2. Dropped legacy posts: in the CSV but not on the keep list.
const keep = new Set();
for (const line of read(path.join(repo, 'triage', 'R3-legacy-keep-list.md')).split(/\r?\n/)) {
  const c = line.split('|').map((s) => s.trim());
  if (c.length > 3 && /^\d{4}$/.test(c[1])) keep.add(c[2].replace(/\.md$/, ''));
}
const csv = read(path.join(repo, 'triage', 'legacy-insights.csv')).trim().split(/\r?\n/).slice(1).map((l) => {
  const cells = []; let cur = '', q = false;
  for (const ch of l) { if (ch === '"') q = !q; else if (ch === ',' && !q) { cells.push(cur); cur = ''; } else cur += ch; }
  cells.push(cur);
  return { year: cells[0], file: cells[1], title: cells[2], inbound: Number(cells[4]) };
});
const dropped = csv.filter((r) => !keep.has(r.file)).map((r) => ({ ...r, url: `/insights/${r.year}/${r.file.toLowerCase()}/`, entry: /_Entry(\d+)$/i.exec(r.file)?.[1] }));
const to301 = dropped.filter((r) => r.inbound > 0), to410 = dropped.filter((r) => !(r.inbound > 0));

// 3. Live Hugo URLs not in the new site (taxonomy pages etc.), checked against the live sitemap.
const live = [...read(path.join(repo, 'public', 'sitemap.xml')).matchAll(/<loc>([^<]*)/g)].map((m) => m[1].replace('https://eoc.online', ''));
const droppedSet = new Set(dropped.map((r) => r.url));
const unmapped = live.filter((u) => !newUrls.has(u) && !droppedSet.has(u));
const rules = []; // [from, to, status, note]
const topicMiss = unmapped.filter((u) => /^\/topics\//.test(u));
for (const u of topicMiss) rules.push([u, u === '/topics/' ? '/start-here/' : '/insights/', 301, 'Hugo topic page']);
rules.push(['/tags/*', '/insights/', 301, 'Hugo tags']);
rules.push(['/categories/*', '/insights/', 301, 'Hugo categories']);
rules.push(['/keywords/*', '/insights/', 301, 'Hugo keywords']);
rules.push(['/authors/*', '/about/', 301, 'Hugo authors']);
for (const u of ['/pages/', '/sections/', '/social/']) rules.push([u, '/', 301, 'Hugo stub page']);
rules.push(['/sitemap.xml', '/sitemap-index.xml', 301, 'sitemap renamed']);
rules.push(['/resources2/*', '/resources/:splat', 301, 'renamed 2026-12-14 (carried over from static/_redirects)']);
rules.push(['/resources2', '/resources/', 301, 'carried over']);
const covered = (u) => rules.some(([f]) => f === u || (f.endsWith('/*') && u.startsWith(f.slice(0, -1))));
const stillUnmapped = unmapped.filter((u) => !covered(u));
for (const r of to301) rules.push([r.url, '/insights/', 301, `dropped post, ${r.inbound} inbound link(s)`]);

// 4. vashonbeprepared.org (DNN) addresses: separate domain, so kept in its own file.
const dnn = [];
for (const k of kept) if (k.legacyUrl?.startsWith('http')) dnn.push([new URL(k.legacyUrl).pathname, k.url, 301]);
for (const r of dropped) if (r.entry) dnn.push([`entry ${r.entry}`, r.inbound > 0 ? '/insights/' : 'gone', r.inbound > 0 ? 301 : 410]);

// 5. Write.
const redirectsText = `# Generated by scripts/build-redirects.mjs (pnpm run redirects). Do not edit by hand.
# Workers static-assets redirects: only 301/302/303/307/308 are possible here; 410 needs Worker code (redirects/gone.txt).
# Limits: 2000 static + 100 dynamic (splat) rules. This file: ${rules.filter((r) => !r[0].includes('*')).length} static, ${rules.filter((r) => r[0].includes('*')).length} dynamic.
` + rules.map(([f, t, s, n]) => `${f} ${t} ${s}`).join('\n') + '\n';
fs.writeFileSync(path.join(site, 'public', '_redirects'), redirectsText);
fs.mkdirSync(path.join(site, 'redirects'), { recursive: true });
fs.writeFileSync(path.join(site, 'redirects', 'gone.txt'), '# Old Hugo addresses to answer with 410 Gone (dropped pre-2020 posts, no inbound links). Not served.\n' + to410.map((r) => r.url).join('\n') + '\n');
fs.writeFileSync(path.join(site, 'redirects', 'vashonbeprepared.org.txt'), `# Old vashonbeprepared.org (DNN) addresses. Another domain, so they cannot go in this site's _redirects.
# Kept posts: exact path -> new eoc.online address (301). Dropped posts: DNN slugs are not in the data, so match /EntryId/<n>/ in a Worker or redirect rule on that domain.
` + dnn.map(([f, t, s]) => `${f} -> ${t} ${s}`).join('\n') + '\n');

const sample = (xs, n = 6) => xs.slice(0, n).map((x) => '- ' + x).join('\n');
const report = `# R6: URL map, old Hugo addresses to the Astro site

Generated by \`site/scripts/build-redirects.mjs\` (\`pnpm run redirects\` in site\\), Hugo's live sitemap (public/sitemap.xml) against the new content.

## Counts

| Group | Count | Treatment |
|---|---|---|
| Live Hugo URLs (sitemap) | ${live.length} | |
| Same address in the new site (insights 2020+, kept legacy posts, pages, resources) | ${live.filter((u) => newUrls.has(u)).length} | nothing needed |
| Dropped pre-2020 posts, inbound links > 0 | ${to301.length} | 301 to /insights/ (in _redirects) |
| Dropped pre-2020 posts, no inbound links | ${to410.length} | 410 Gone (needs Worker code, see below; list in redirects/gone.txt) |
| Hugo taxonomy, author and stub pages | ${live.length - live.filter((u) => newUrls.has(u)).length - dropped.filter((r) => live.includes(r.url)).length} | 301 by rule (tags, categories, keywords, authors, topics, stubs) |
| Live URLs still unmapped | ${stillUnmapped.length} | ${stillUnmapped.slice(0, 5).join(' ') || 'none'} |
| vashonbeprepared.org kept-post addresses | ${dnn.filter((d) => d[2] === 301 && d[1].startsWith('/insights/20') ).length} | redirects/vashonbeprepared.org.txt (other domain) |
| vashonbeprepared.org dropped entries | ${dnn.filter((d) => d[0].startsWith('entry')).length} | same file; 301 to /insights/ or 410 by entry number |

public/_redirects holds ${rules.length} rules. Hugo's old /insights/ pages for 2020 onward and all kept posts keep their addresses, so they need no rule. Workers redirects run before static assets, so no splat rule may overlap a new page: /topics/ is therefore mapped page by page.

## Sample

301 (dropped, linked):
${sample(to301.map((r) => `${r.url} -> /insights/`))}

410 (dropped, no links):
${sample(to410.map((r) => r.url))}

Taxonomy rules:
${sample(rules.filter((r) => /Hugo|sitemap/.test(r[3])).map((r) => `${r[0]} -> ${r[1]}`), 10)}

vashonbeprepared.org kept:
${sample(dnn.filter((d) => d[0].startsWith('/')).map((d) => `${d[0]} -> ${d[1]}`), 4)}

## 410 plan (nothing created or deployed)

Workers static-assets \`_redirects\` cannot return 410. Options, John to choose when R7 is planned:
1. Add a small Worker script (\`main\` in wrangler.jsonc) that answers 410 for the paths in redirects/gone.txt and passes everything else to the assets binding, with \`assets.run_worker_first\` limited to \`/insights/201*\` so other requests stay on the fast static path. About 20 lines; gone.txt is bundled as a Set.
2. Accept 404 for these (the 404 page is served with status 404). Search engines treat 404 and 410 almost alike; 410 only drops the URL a little sooner.
Recommendation: option 2 until there is another reason to add a Worker, since ${to410.length} dead pages with no inbound links gain little from 410.

## Checks
${stillUnmapped.length ? 'Unmapped URLs: ' + stillUnmapped.join(' ') : 'Every live Hugo URL is either present in the new site or covered by a rule.'}
`;
fs.writeFileSync(path.join(repo, 'triage', 'R6-url-map.md'), report);
console.log(`rules ${rules.length}, 301 dropped ${to301.length}, 410 ${to410.length}, unmapped ${stillUnmapped.length}, dnn ${dnn.length}`);
