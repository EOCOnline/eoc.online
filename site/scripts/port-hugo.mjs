// Rerunnable port of Hugo content into site/src/content. Run: pnpm run port
// Generated files carry `ported: true` in front matter and are listed in scripts/port-manifest.json.
// A destination file without that flag is hand-written and is never touched.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { topics, hazards, roles } from '../src/data/vocab.ts';

const here = path.dirname(fileURLToPath(import.meta.url));
const siteDir = path.resolve(here, '..');
const repo = path.resolve(siteDir, '..');
const hugo = path.join(repo, 'content', 'english');
const outContent = path.join(siteDir, 'src', 'content');
const outImages = path.join(siteDir, 'public', 'images', 'ported');
const manifestPath = path.join(here, 'port-manifest.json');
const reportPath = path.join(repo, 'triage', 'R4-port-report.md');

const rel = (p) => path.relative(repo, p).replaceAll('\\', '/');
const walk = (d) => !fs.existsSync(d) ? [] : fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.name.startsWith('.') ? [] : e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const inc = (m, k, n = 1) => m.set(k, (m.get(k) ?? 0) + n);

const counts = new Map(), unmapped = new Map(), shortcodes = new Map(), converted = new Map(), failures = [], skipped = [];
const mapped = new Map();
const components = new Set(); // Astro components named by Hugo shortcodes in the file being converted
const outputs = [];
const imagesCopied = new Set();
const missingImages = [];

// ---------- vocabulary mapping (lower-case Hugo term -> vocab term) ----------
const T = Object.fromEntries;
const topicMap = {
  'standards': 'standards', 'edxl': 'standards', 'cap': 'standards', 'niem': 'standards', 'nims': 'standards', 'ics': 'standards', 'ims': 'standards',
  'software': 'data and technology', 'technology': 'data and technology', 'gis': 'data and technology', 'ai': 'data and technology', 'websites': 'data and technology', 'vs code tips': 'data and technology', 'openfema': 'data and technology',
  'training': 'training and exercises', 'exercise': 'training and exercises', 'exercises': 'training and exercises', 'cert': 'training and exercises',
  'volunteers': 'volunteers and VOAD', 'voad': 'volunteers and VOAD', 'coad': 'volunteers and VOAD', 'mrc': 'volunteers and VOAD', 'citizen corps': 'volunteers and VOAD',
  'ares': 'communications and radio', 'arrl': 'communications and radio', 'vmirc': 'communications and radio', 'radio': 'communications and radio', 'ham radio': 'communications and radio',
  'shelters': 'mass care and shelter', 'red cross': 'mass care and shelter',
  'recovery': 'recovery', 'long-term recovery': 'recovery', 'funding': 'mitigation', 'mitigation': 'mitigation', 'insurance': 'mitigation',
  'eoc': 'EOC operations', 'eoc operations': 'EOC operations', 'emergency management': 'EOC operations', 'procedures': 'EOC operations',
  'planning': 'planning', 'individual preparedness': 'planning', 'preparedness': 'planning', 'business continuity': 'planning', 'business': 'planning',
  'alerts': 'alerts and warnings', 'warnings': 'alerts and warnings', 'public information': 'public information', 'pi': 'public information', 'pio': 'public information',
};
const hazardMap = {
  'earthquakes': 'earthquake', 'earthquake': 'earthquake', 'seattle fault': 'earthquake', 'cascadia': 'earthquake', 'quake': 'earthquake',
  'tsunami': 'tsunami', 'flood': 'flood', 'wildfire': 'wildfire', 'weather': 'winter storm', 'winter storm': 'winter storm', 'extreme heat': 'extreme heat',
  'drought': 'drought', 'hurricane': 'hurricane', 'tornado': 'tornado', 'landslide': 'landslide', 'volcano': 'volcano', 'pandemic': 'pandemic',
  'power outage': 'power outage', 'cyber': 'cyber', 'hazmat': 'hazmat',
};
const roleMap = { 'pio': 'PIO', 'em director': 'EM director', 'gis': 'GIS/IT', 'volunteer coordinator': 'volunteer coordinator', 'elected official': 'elected official' };
for (const t of topics) topicMap[t.toLowerCase()] ??= t;
for (const h of hazards) hazardMap[h] ??= h;
for (const r of roles) roleMap[r.toLowerCase()] ??= r;

function mapTerms(fm, key) {
  const out = { topics: new Set(), hazards: new Set(), roles: new Set() };
  const terms = ['categories', 'tags', 'topics', 'Topics'].flatMap((k) => [].concat(fm[k] ?? [])).map((s) => String(s ?? '').trim()).filter(Boolean);
  for (const term of terms) {
    const k = term.toLowerCase();
    let hit = false;
    if (topicMap[k]) { out.topics.add(topicMap[k]); hit = true; }
    if (hazardMap[k]) { out.hazards.add(hazardMap[k]); hit = true; }
    if (roleMap[k]) { out.roles.add(roleMap[k]); hit = true; }
    if (!hit) inc(unmapped, term);
    else inc(mapped, term);
  }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, [...v]]));
}
const cleanList = (v) => [].concat(v ?? []).map((s) => String(s ?? '').trim()).filter(Boolean);

// ---------- images ----------
function findImage(src, mdFile) {
  const clean = decodeURIComponent(src.split(/[?#]/)[0]);
  const trimmed = clean.replace(/^(\.\.?\/)+/, '').replace(/^\//, '');
  const cands = [
    path.resolve(path.dirname(mdFile), clean),
    path.join(hugo, 'insights', trimmed),
    path.join(hugo, 'insights', 'images', trimmed.replace(/^images\//, '')),
    path.join(hugo, path.relative(hugo, path.dirname(mdFile)).split(/[\\/]/)[0] ?? '', trimmed),
    path.join(path.dirname(mdFile), trimmed),
    path.join(repo, 'static', trimmed), path.join(repo, 'assets', trimmed), path.join(repo, 'content', trimmed),
  ];
  return cands.find((c) => fs.existsSync(c) && fs.statSync(c).isFile());
}
/** Copy a local image into public/images/ported and return its site path ('/images/ported/...'), or null. */
function portImage(src, mdFile) {
  if (!src || /^(https?:)?\/\//.test(src) || src.startsWith('data:')) return null;
  const found = findImage(src, mdFile);
  if (!found) { missingImages.push(`${rel(mdFile)}: ${src}`); return null; }
  const r = path.relative(hugo, found);
  const sub = (r.startsWith('..') ? path.relative(repo, found) : r).replaceAll('\\', '/')
    .replace(/^(insights\/images|static\/images|static|assets\/images|content\/english)\//, '').replace(/[^A-Za-z0-9._\/-]/g, '_');
  const dest = path.join(outImages, sub);
  if (!imagesCopied.has(dest)) {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(found, dest);
    imagesCopied.add(dest);
  }
  return '/images/ported/' + sub;
}

// ---------- shortcodes ----------
// Hugo shortcodes that became Astro components. A page using one is written as .mdx with an import.
const tableComponents = { 'local-groups-table': 'LocalGroupsTable', 'channels-table': 'ChannelsTable' };
let usedComponents = new Set();
function convertBody(body, mdFile) {
  usedComponents = new Set();
  const known = new Set(['local-groups-table', 'channels-table', 'notice', 'accordion', 'tabs', 'tab', 'figure', 'image', 'youtube', 'video', 'button', 'toc']);
  const attr = (s, name) => (new RegExp(`${name}\\s*=\\s*"([^"]*)"`).exec(s) ?? [])[1];
  const img = (s) => {
    const src = attr(s, 'src'); const p = portImage(src, mdFile) ?? src;
    const alt = attr(s, 'alt') || attr(s, 'title') || attr(s, 'caption') || '';
    const title = attr(s, 'title');
    return `![${alt.replace(/[\[\]]/g, '')}](${p}${title ? ` "${title.replace(/"/g, "'")}"` : ''})`;
  };
  const note = (k) => inc(converted, k);
  let out = body.replace(/\{\{[<%]\s*([\s\S]*?)\s*[>%]\}\}/g, (all, inner) => {
    const closing = inner.startsWith('/');
    const m = /^\/?\s*([A-Za-z0-9_-]+)\s*([\s\S]*)$/.exec(inner);
    if (!m) return all;
    const [, name, args] = m;
    if (tableComponents[name]) { inc(converted, name); usedComponents.add(tableComponents[name]); return `\n\n<${tableComponents[name]} />\n\n`; }
    if (!known.has(name)) { inc(shortcodes, name); return `<!-- unconverted shortcode: ${name} -->`; }
    if (!closing) note(name);
    switch (name) {
      case 'local-groups-table': case 'channels-table': components.add(name); return '';
      case 'notice': return closing ? '\n\n</div>\n\n' : `\n\n<div class="notice notice-${(/"([^"]*)"/.exec(args) ?? [, 'note'])[1]}">\n\n`;
      case 'accordion': return closing ? '\n\n</details>\n\n' : `\n\n<details>\n<summary>${(/"([^"]*)"/.exec(args) ?? [, ''])[1]}</summary>\n\n`;
      case 'tabs': return '\n\n';
      case 'tab': return closing ? '\n\n' : `\n\n**${(/"([^"]*)"/.exec(args) ?? [, ''])[1]}**\n\n`;
      case 'figure': case 'image': return img(args);
      case 'youtube': { const id = attr(args, 'id') ?? args.trim().split(/\s+/)[0]; return `[Watch on YouTube](https://www.youtube.com/watch?v=${id})`; }
      case 'video': return `<video controls src="${attr(args, 'src')}" style="max-width:100%"></video>`;
      case 'button': return `[${attr(args, 'label') ?? 'Link'}](${attr(args, 'link') ?? '#'})`;
      case 'toc': return '';
    }
  });
  // markdown/HTML image refs
  out = out.replace(/(!\[[^\]]*\]\()([^)\s]+)((?:\s+"[^"]*")?\))/g, (all, a, src, c) => { const p = portImage(src, mdFile); if (p) return a + p + c; if (/^(https?:)?\/\/|^data:/.test(src)) return all; return ""; });
  out = out.replace(/(<img\b[^>]*?\bsrc=")([^"]+)(")/gi, (all, a, src, c) => { const p = portImage(src, mdFile); return p ? a + p + c : all; });
  // links to a bare local image (e.g. [![x](a.png)](a.png))
  out = out.replace(/(\]\()((?:\.{1,2}\/)+images\/[^)\s]+)(\))/g, (all, a, src, c) => { const p = portImage(src, mdFile); return p ? a + p + c : all; });
  return out;
}

// ---------- front matter ----------
function parse(file) {
  const raw = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!m) throw new Error('no front matter');
  return { fm: YAML.parse(m[1]) ?? {}, body: m[2] };
}
function write(dest, fm, body, collection, source) {
  if (usedComponents.size) {
    const stale = dest;
    dest = dest.replace(/\.md$/, '.mdx');
    const rc = path.relative(path.dirname(dest), path.join(siteDir, 'src', 'components')).replaceAll('\\', '/');
    body = [...usedComponents].map((c) => `import ${c} from '${rc}/${c}.astro';`).join('\n') + '\n\n' + body;
    if (fs.existsSync(stale) && /^ported: true$/m.test(fs.readFileSync(stale, 'utf8').split(/^---$/m)[1] ?? '')) fs.rmSync(stale);
  }
  const text = `---\n${YAML.stringify(fm, { lineWidth: 0 })}---\n\n${body.trim()}\n`;
  if (fs.existsSync(dest)) {
    const cur = fs.readFileSync(dest, 'utf8');
    if (!/^ported: true$/m.test(cur.split(/^---$/m)[1] ?? '')) { skipped.push(`${rel(dest)} exists and is hand-written; not overwritten (source ${source})`); return; }
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, text);
  outputs.push(rel(dest));
  inc(counts, collection);
}
const iso = (d) => (d instanceof Date ? d.toISOString() : d ? String(d) : undefined);
const set = (o, k, v) => { if (v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && !v.length)) o[k] = v; };

function insightFM(fm, file, legacy) {
  const p = fm.params ?? {};
  const t = mapTerms(fm);
  const o = { title: String(fm.title ?? path.basename(file, '.md')) };
  set(o, 'meta_title', p.meta_title || fm.meta_title);
  set(o, 'description', fm.description);
  o.date = iso(fm.date ?? fm.PublishDate ?? fm.publishDate);
  o.draft = fm.draft === true || String(fm.draft).toLowerCase() === 'true';
  const imgSrc = p.image || fm.image;
  if (imgSrc) { const ip = portImage(String(imgSrc), file); set(o, 'image', ip ? ip.slice(1) : undefined); }
  set(o, 'authors', fm.authors ?? p.authors);
  set(o, 'categories', cleanList(fm.categories));
  set(o, 'tags', cleanList(fm.tags));
  set(o, 'series', fm.series);
  set(o, 'topics', t.topics); set(o, 'hazards', t.hazards); set(o, 'roles', t.roles);
  if (legacy) o.legacy = true;
  set(o, 'legacyUrl', p.permalink || (fm.url ?? undefined));
  set(o, 'dnnBlogId', p.dnn_blog_ID); set(o, 'dnnEntryId', p.dnn_entry_ID);
  o.ported = true;
  return o;
}

// ---------- run ----------
const previous = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : [];

// keep list
const keepFile = path.join(repo, 'triage', 'R3-legacy-keep-list.md');
const keep = new Set();
for (const line of fs.readFileSync(keepFile, 'utf8').split(/\r?\n/)) {
  const c = line.split('|').map((s) => s.trim());
  if (c.length > 3 && /^\d{4}$/.test(c[1])) keep.add(c[2].replace(/\.md$/, ''));
}
const insightFiles = walk(path.join(hugo, 'insights')).filter((f) => f.endsWith('.md') && !/[\\/]images[\\/]/.test(f) && !path.basename(f).startsWith('_'));
const foundKeep = new Set();
for (const f of insightFiles) {
  const base = path.basename(f, '.md');
  const year = path.basename(path.dirname(f));
  if (!/^\d{4}$/.test(year)) { skipped.push(`${rel(f)}: not in a year folder`); continue; }
  const legacy = Number(year) < 2020;
  if (legacy) { if (!keep.has(base)) continue; foundKeep.add(base); }
  try {
    const { fm, body } = parse(f);
    write(path.join(outContent, 'insights', year, base + '.md'), insightFM(fm, f, legacy), convertBody(body, f), legacy ? 'insights (legacy keep list)' : 'insights (2020+)', rel(f));
  } catch (e) { failures.push(`${rel(f)}: ${e.message}`); }
}
for (const k of keep) if (!foundKeep.has(k)) failures.push(`keep list entry not found: ${k}`);

// pages and resources
const pageSources = [
  ['about/_index.md', 'about', '/about/'], ['contact/_index.md', 'contact', '/contact/'], ['pages/privacy-policy.md', 'privacy-policy', '/privacy-policy/'],
  ...walk(path.join(hugo, 'resources')).filter((f) => f.endsWith('.md') && !/[\\/]images[\\/]/.test(f) && !path.basename(f).startsWith('_'))
    .map((f) => [path.relative(hugo, f).replaceAll('\\', '/'), path.relative(path.join(hugo, 'resources'), f).replaceAll('\\', '/').replace(/\.md$/, '').replace(/^/, 'resources/'), '/' + path.relative(hugo, f).replaceAll('\\', '/').replace(/\.md$/, '/')]),
];
for (const f of ['resources/_index.md', 'pages/md.md', 'pages/md2.md', 'sections/call-to-action.md', 'sections/testimonial.md', 'authors/_index.md', 'authors/john-cornelison.md', 'authors/unknown.md', '_index.md', 'insights/_InsightTemplate.md', 'resources/_ResourceTemplate.md'])
  skipped.push(`${f}: theme demo, template, author or section stub (not ported)`);
for (const [srcRel, slug, url] of pageSources) {
  const f = path.join(hugo, srcRel);
  try {
    const { fm, body } = parse(f);
    components.clear();
    const newBody = convertBody(body, f);
    const o = { title: String(fm.title) };
    set(o, 'description', fm.description && fm.description !== 'This is meta description' ? fm.description : undefined);
    o.draft = fm.draft === true || String(fm.draft).toLowerCase() === 'true';
    set(o, 'legacyUrl', fm.url ?? url);
    set(o, 'date', iso(fm.date));
    const t = mapTerms(fm); set(o, 'topics', t.topics);
    if (components.size) o.component = [...components][0];
    o.ported = true;
    write(path.join(outContent, 'pages', slug + '.md'), o, newBody, 'pages (about/contact/privacy/resources)', rel(f));
  } catch (e) { failures.push(`${rel(f)}: ${e.message}`); }
}

// directory data: data/channels.json and data/local_groups.json -> src/data/*.yaml (Hugo field names kept)
const clean = (r) => Object.fromEntries(Object.entries(r).filter(([, v]) => v !== '' && v != null));
for (const [src, dest] of [['channels.json', 'channels.yaml'], ['local_groups.json', 'groups.yaml']]) {
  const rows = JSON.parse(fs.readFileSync(path.join(repo, 'data', src), 'utf8')).map(clean);
  const out = path.join(siteDir, 'src', 'data', dest);
  fs.writeFileSync(out, `# Generated by scripts/port-hugo.mjs from data/${src}. Edit the source, then run pnpm run port.\n` + YAML.stringify(rows, { lineWidth: 0 }));
  inc(counts, 'data (' + dest + ')', rows.length);
}

// stale outputs from an earlier run
for (const old of previous) {
  if (outputs.includes(old)) continue;
  const p = path.join(repo, old);
  if (fs.existsSync(p) && /^ported: true$/m.test(fs.readFileSync(p, 'utf8'))) { fs.rmSync(p); skipped.push(`${old}: stale output removed`); }
}
fs.writeFileSync(manifestPath, JSON.stringify(outputs.sort(), null, 1) + '\n');

// ---------- report ----------
const tbl = (m, h) => [...m].sort((a, b) => b[1] - a[1]).map(([k, v]) => `| ${k.replace(/\|/g, '\\|')} | ${v} |`).join('\n') || `| (none) | 0 |`;
const report = `# R4: Hugo to Astro port report

Generated by \`site/scripts/port-hugo.mjs\` (\`pnpm run port\` in site\\). Rerun overwrites only files marked \`ported: true\`.

## Files written per collection

| Collection | Files |
|---|---|
${tbl(counts)}

Images copied to site/public/images/ported: ${imagesCopied.size}. Total content files: ${outputs.length}.

## Shortcodes converted

| Shortcode | Uses |
|---|---|
${tbl(converted)}

## Unknown shortcodes (left as HTML comments)

| Shortcode | Uses |
|---|---|
${tbl(shortcodes)}

## Terms mapped to vocab.ts (topics/hazards/roles)

${[...mapped].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} (${v})`).join(', ') || '(none)'}

## Unmapped terms (dropped from topics/hazards/roles; still kept in categories/tags)

| Term | Files |
|---|---|
${tbl(unmapped)}

## Skipped

${skipped.map((s) => '- ' + s).join('\n') || '(none)'}

## Images referenced but not found in the Hugo tree (${missingImages.length}; body references left unchanged, front-matter image dropped)

${[...new Set(missingImages.map((m) => m.split(': ')[0]))].length} files affected. Most pre-2020 posts reference DNN blog images that were never exported (e.g. 14_blog-image.png). First 25:

${missingImages.slice(0, 25).map((s) => '- ' + s).join('\n')}

## Failures

${failures.map((s) => '- ' + s).join('\n') || '(none)'}
`;
fs.writeFileSync(reportPath, report);
console.log(`ported ${outputs.length} files, ${imagesCopied.size} images, ${failures.length} failures; report: ${rel(reportPath)}`);
