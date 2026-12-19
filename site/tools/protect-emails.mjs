// Hides email addresses in the built site from simple scrapers. Runs after `astro build` and
// before Pagefind, so the search index never sees them either. public/js/site.js restores them.
//  - HTML pages: reversed and base64-encoded in data-k
//  - Markdown, feeds and data files: replaced with a note
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;
const NOT_FILES = (s) => !/\.(png|jpe?g|gif|svg|webp|avif)$/i.test(s); // e.g. logo@2x.png
const hide = (text, by) => text.replace(EMAIL, (m) => (NOT_FILES(m) ? by(m) : m));
const encode = (value) => Buffer.from([...value].reverse().join(''), 'utf8').toString('base64');

export function protectHtml(html) {
  let inLink = false;
  let inTitle = false;
  return html
    .split(/(<!--[\s\S]*?-->|<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<(?:[^<>"']|"[^"]*"|'[^']*')*>)/i)
    .map((part, i) => {
      if (i % 2 === 0) {
        return hide(part, (m) => {
          if (inTitle) return '[email]';
          // Inside a link only the text is restored: a link can't hold another link.
          return `<span class="protect" data-k="${encode(m)}" data-kind="${inLink ? 'text' : 'email'}">[email hidden]</span>`;
        });
      }
      if (/^<(!--|style\b)/i.test(part)) return part;
      if (/^<script\b/i.test(part)) return hide(part, () => '[email]');
      if (/^<\/a\b/i.test(part)) inLink = false;
      if (/^<\/?title\b/i.test(part)) inTitle = part[1] !== '/';
      if (/^<a\s/i.test(part)) {
        inLink = true;
        part = part.replace(/\shref=(["'])mailto:([\s\S]*?)\1/i, (_, q, to) => ` data-mailto="${encode(to.replace(/&amp;/g, '&'))}"`);
      }
      return part.replace(/(\s(?:content|title|alt|aria-label)=)("[^"]*"|'[^']*')/gi, (_, name, v) => name + hide(v, () => '[email]'));
    })
    .join('');
}

const DIST = 'dist';
let changed = 0;
for (const name of readdirSync(DIST, { recursive: true })) {
  const isHtml = name.endsWith('.html');
  if (!isHtml && !/\.(md|xml|json|txt)$/.test(name)) continue;
  const file = join(DIST, name);
  const before = readFileSync(file, 'utf8');
  const after = isHtml ? protectHtml(before) : hide(before.replace(/mailto:/gi, ''), () => '[email hidden]');
  if (after !== before) { writeFileSync(file, after); changed += 1; }
}
console.log(`protect-emails: ${changed} files`);
