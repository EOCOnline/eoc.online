# Site decisions

Architecture Decision Records for the eoc.online site repo. Numbered `SITE-NNNN` so they
can't collide with the shared ADR series in `D:\Projects\_SteadyEOC\claude\decisions\`
(ADR-0001 to 0009, which includes the cross-project content rules ADR-0007/0008/0009).

Same rules as that series: once accepted, an ADR is not edited. A later one supersedes it.
Template: `D:\Projects\_SteadyEOC\claude\decisions\0000-adr-template.md`.

| # | Title | Status | Date |
|---|---|---|---|
| [SITE-0001](SITE-0001-move-from-pages-to-workers.md) | Host the site on Cloudflare Workers static assets, not Pages | accepted | 2026-11-27 |
| [SITE-0002](SITE-0002-scheduled-daily-build.md) | Rebuild daily so future-dated posts publish themselves | proposed | 2026-11-27 |
| [SITE-0003](SITE-0003-directory-release-tiers.md) | Release tiers for the channels list and local-groups directory | accepted | 2026-12-14 |
| [SITE-0004](SITE-0004-move-to-astro.md) | Rebuild the site in Astro, beside the live Hugo site | accepted | 2026-12-18 |
| [SITE-0005](SITE-0005-faceted-vocabulary.md) | A faceted vocabulary mapped to existing EM lists, not a formal ontology | accepted | 2026-12-21 |
