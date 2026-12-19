// Shared by the machine-readable files (llms.txt, *.json, Markdown copies): AI1 in ROADMAP Phase AI.
export const LICENCE = 'Data from eoc.online, licensed CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Please cite https://eoc.online/.';
export const json = (body: unknown) =>
  new Response(JSON.stringify(body, null, 1), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
