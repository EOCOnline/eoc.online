import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { LICENCE, json } from '../lib/export';
export const GET: APIRoute = async () => json({ licence: LICENCE, source: 'https://eoc.online/resources/', resources: (await getCollection('resources')).map((r) => r.data) });
