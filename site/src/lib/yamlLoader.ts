// Loads YAML data as a content collection: a folder of files (one per topic) or a single file,
// each a list of entries.
// Each entry needs an `id`. Used by `resources` (src/data/resources/*.yaml).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { parse } from 'yaml';
import type { Loader } from 'astro/loaders';

export function yamlListLoader(source: string): Loader {
  const isFile = statSync(source).isFile();
  const dir = isFile ? dirname(source) : source;
  return {
    name: 'yaml-list-loader',
    load: async ({ store, parseData, generateDigest, watcher }) => {
      const read = async () => {
        store.clear();
        const names = isFile ? [basename(source)] : readdirSync(dir).filter((n) => /\.ya?ml$/.test(n));
        for (const f of names) {
          const entries = parse(readFileSync(join(dir, f), 'utf8')) ?? [];
          if (!Array.isArray(entries)) throw new Error(`${dir}/${f}: expected a list of entries`);
          for (const raw of entries) {
            const id = String(raw?.id ?? '');
            if (!id) throw new Error(`${dir}/${f}: entry without an id`);
            const data = await parseData({ id, data: raw });
            store.set({ id, data, digest: generateDigest(data) });
          }
        }
      };
      await read();
      watcher?.add(dir);
      watcher?.on('change', (p) => { if (p.startsWith(dir)) void read(); });
    },
  };
}

