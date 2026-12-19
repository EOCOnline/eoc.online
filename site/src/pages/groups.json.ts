import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { LICENCE, json } from '../lib/export';
export const GET: APIRoute = async () => json({ licence: LICENCE, source: 'https://eoc.online/directories/#local-groups', groups: (await getCollection('groups')).map((r) => r.data) });
