// Preview build: sets PREVIEW=1 (robots.txt disallows all), builds, then adds
// X-Robots-Tag: noindex to dist/_headers. Cross-platform, no extra dependency.
// At cutover, deploy with the plain `pnpm run build` instead.
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const r = spawnSync('pnpm run build', { stdio: 'inherit', shell: true, env: { ...process.env, PREVIEW: '1' } });
if (r.status !== 0) process.exit(r.status ?? 1);

const file = 'dist/_headers';
const old = existsSync(file) ? readFileSync(file, 'utf8') : '';
writeFileSync(file, `/*\n  X-Robots-Tag: noindex, nofollow\n\n${old}`);
console.log('build-preview: added X-Robots-Tag noindex to dist/_headers');
