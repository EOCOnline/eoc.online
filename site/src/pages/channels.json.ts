import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { LICENCE, json } from '../lib/export';
export const GET: APIRoute = async () => json({ licence: LICENCE, source: 'https://eoc.online/directories/#channels', channels: (await getCollection('channels')).map((r) => r.data).filter((r) => r.status === 'active') });
