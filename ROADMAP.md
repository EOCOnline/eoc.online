# eoc.online roadmap

Written 2026-11-27. Covers the site repo only. Blog drafting stays on the research side
(`D:\eoc.online\claude\blog\`, see `CLAUDE.md`). The sibling folders in
`D:\Projects\_EOC.online\` have their own plan: `D:\Projects\_EOC.online\FOLDER-PLAN.md`.

Wider scope (directory, weekly briefing, accessibility, new navigation): [`PLAN-scope-2027.md`](PLAN-scope-2027.md).

Changes and check results: [`CHANGELOG.md`](CHANGELOG.md). Architecture issues worth a
vashonsoftware.com post: [`ARCHITECTURE-NOTES.md`](ARCHITECTURE-NOTES.md).

---

## Next (added 2026-12-19)

| # | Item | State |
|---|---|---|
| N1 | Resources directory: 12 EOC guides, job aids and templates | John OK'd the push 2026-12-19 |
| N2 | Blog series: chain of command vs. the polycentric community (NIMS EOC structures, ICS, ISM, ESF, departmental; the people at the seam) | Plan: `D:\eoc.online\claude\blog\ideas\2026-12-19-chain-of-command-and-community-series.md`. John, 2026-12-19: four posts, Part 1 first; for local emergency managers and VOAD leaders |
| N3 | Ontologies and vocabularies for EM: find and document the existing ones, then adopt one or more to categorize the recurring topics below (see "Topics and ontologies") | Plan 2026-12-21 (with the S-1–S-4 source cull): `D:\eoc.online\claude\research\2026-12-21-source-cull-plan.md`; questions C1–C6 |

### Topics and ontologies (John, 2026-12-19)

Recurring themes and topics of interest. They should show up in the directory, the blog and the
site's categories; the list will grow.

| Topic | Includes |
|---|---|
| Job aids and positions | Position checklists and position descriptions |
| Credentialing | Qualification and credentialing of people |
| Training | Capability tracks, not course lists |
| International models | Contrasted with NIMS/ICS |
| Community-based models | Less hierarchical, more community based: Sahana Eden and others |
| Standards | Including the gaps |
| Animal care | |

**N3 steps:**

1. **Survey** existing EM ontologies, taxonomies and vocabularies. Candidates to check (from
   memory, none verified yet): NIMS resource typing, FEMA ESFs and Community Lifelines, the NIEM
   Emergency Management domain, OASIS EDXL, ISO 22300 (vocabulary) and 22320, UNDRR terminology
   and the UNDRR–ISC hazard profiles, HXL (OCHA), MOAC, EMPATHI, the Sahana Eden data model.
2. **Document** each: scope, maintainer, last update, licence, machine-readable form, what it
   covers and misses against the topics above. Start from the "Ontologies for EM" stash (3a) and
   `D:\eoc.online\_FromK-2026-09-13\AI\ontologies for EM\`.
3. **Adopt** one or more (likely a small mix, mapped to each other) and compare with the current
   `topics`, `hazards` and `roles` in `vocab.ts`. Record the choice in an ADR; John approves.

Feeds: N2, the Standards series, S-8, the user stories (Phase S).

---

## Cutover: replace the old eoc.online with next.eoc.online (live 2026-12-19)

**State, 2026-12-19: done through X6.** https://eoc.online serves the Astro site (`8dc365c`;
last Hugo commit tagged `hugo-final`). Left: X7 (John: Search Console, LinkedIn), X7a on 12-22,
then X8 (needs John's OK), X9, X10.

| # | Step | Who |
|---|---|---|
| X1 | John looks over https://next.eoc.online (including the rewritten About page) and says go (R7) | John |
| X2 | `pnpm --dir site run build` locally; it must pass `check-site`. Run the R6 visual and axe check of each page type on the preview if there's no record of it | Sonnet |
| X3 | Launch post `site/src/content/insights/2026/eoc-online-rebuilt.md`: check its counts and the ADA Title II dates, remove the DRAFT comment, set `date` to the cutover day (now 2026-12-21) and `draft: false`, commit. John OK’d it going live at cutover | Sonnet, John |
| X4 | `git tag hugo-final e45de30` (last commit before the cutover) and push the tag (a tag push doesn't deploy) | Sonnet |
| X5 | `git push` (its own command), then watch `gh run list` / `gh run watch` | Sonnet |
| X6 | Check the live site: home, `/start-here/`, an old post URL, `/search/`, `/insights/` RSS, `/sitemap.xml` → 301 to `sitemap-index.xml`, a 410/301 from `_redirects`, `www` → apex, `robots.txt` allows crawling, **no** `X-Robots-Tag`. If broken: `pnpm exec wrangler rollback --config site/wrangler.jsonc` | Sonnet |
| X7 | Search Console: submit `https://eoc.online/sitemap-index.xml`. LinkedIn post for the launch; publishing-log row; mark the research stub; CHANGELOG entry | John, Sonnet |
| X7a | **Tue 2026-12-22:** Standards Part 2 (`insights/2026/cap-won-now-what.md`, `draft: false`, dated 09:00 PT). No scheduled build: after 09:00, redeploy (push, or re-run the deploy workflow), check it is live, then LinkedIn and the logs. One post every two weeks after that | Sonnet, John |
| X8 | A few quiet days later: delete Worker `eoc-online-next` and the old Pages project `eoc-online`; drop Pages: Edit from the "eoc-online GitHub deploy" token. **DONE 2026-12-21** (John OK'd; token right removed by John) | Sonnet |
| X9 | **DONE 2026-12-21** (Hugo tree, port/redirects scripts, root wrangler.jsonc removed; CLAUDE.md rewritten). Was: Remove the Hugo build from the repo root (`content/`, `themes/`, `layouts/`, `assets/`, `static/`, `config`, Hugo scripts, root `wrangler.jsonc`, `hugo*`, `go.*`), keeping wrangler and `pnpm-lock.yaml` at the root for CI. Retire `port` and `redirects` scripts (they read Hugo files; keep `site/public/_redirects`). Rewrite `CLAUDE.md`, `readme.md`, the research HANDOFF paths | Sonnet |
| X10 | **howsmy.site re-run 2026-12-21: A, 97** (speed 100, security 99, accessibility 100, findability 94, DNS 87). Added JSON-LD Organization and security.txt. Open: DMARC p=none, Search Console 404s in a week or two. Was: Re-check on howsmy.site; then Search Console 404s after a week or two | Sonnet |

GA (S2): the Astro site has no Google Analytics, only Cloudflare Web Analytics, so the cutover
drops GA.

## Phase R: Astro rebuild (started 2026-12-18, before PLAN Phase A)

Decision: [SITE-0004](decisions/SITE-0004-move-to-astro.md). Built in `site/`; the Hugo site at
the root stays live until R7. Lessons applied: `D:\Projects\clients\new-site-kit\LESSONS.md` and
`STANDARDS.md` §3–6. Phases 1–3 below are Hugo-era; items not done by R7 move here or to PLAN.

| # | Step | Who | Status |
|---|---|---|---|
| R0 | ADR, this phase, CHANGELOG, ARCHITECTURE-NOTES | Opus | done 2026-12-18 |
| R1 | Scaffold `site/`: Astro 7 + Tailwind 4, layout, header with the new menu, footer credit from the kit, theme toggle, skip link, `_headers`, `check-site.mjs`, 404 | Sonnet | done 2026-12-18 (9b90016) |
| R2 | Collections and schemas (insights, pages, briefing, resources, channels, groups); `vocab.ts` (topics, hazards, roles) | Sonnet | done 2026-12-18 (9b90016) |
| R3 | Legacy triage: list ~420 old insights (year, title, words, inbound links); propose a keep list of ~20–40 | Haiku/Sonnet, John approves | done (c99a636) |
| R4 | Port script: 2020+ insights, kept legacy posts, resources, pages; Hugo shortcodes converted; old terms mapped to the new vocabulary; rerunnable | Sonnet | done |
| R5 | Pages: Start here, Insights (list, series, RSS), Resources with filters, topic/hazard/role pages, Directories, About, `/sitemap/`, Pagefind search | Sonnet | done (850da7c) |
| R6 | URL check: live sitemap (640) vs build; `_redirects` for every moved or dropped URL; visual and axe check of each page type | Haiku | URL map and redirects done (281a72a); see X2 |
| R7 | Preview on a noindex Worker, then switch `eoc-online` to `site/dist`; update `deploy.yml`, CLAUDE.md and the research HANDOFF path; tag `hugo-final`, remove Hugo | Opus/Sonnet | preview done (2b3c9b2); switch = Cutover X1–X9 above |

Questions (S22–S27 in `D:\eoc.online\claude\Questions for John.md`, "Site repo"). **All six answered 2026-12-18: recommendations accepted.**

1. ✅ **Keep list:** Claude proposes ~20–40 legacy posts, John approves? *Recommended: yes.*
2. ✅ **Dropped legacy URLs:** *Recommended: 301 to `/insights/` for posts with inbound links or
   traffic, 410 Gone for the rest.*
3. ✅ **Preview address:** *Recommended: `next.eoc.online`, a second Worker, noindex, deleted at cutover.*

## Phase AI: helping others through AI (added 2026-12-18, options to choose from)

Two ways the site can help: **be a good source for the AI tools people already use**, and
**publish guidance on using AI in emergency management**. Ordered by cost; AI1–AI3 are cheap in
Astro and belong in the rebuild (R5).

| # | Option | What it gives people | Cost and risk |
|---|---|---|---|
| AI1 | **Machine-readable site:** `/llms.txt` (a map for AI assistants), a Markdown copy of each page, `resources.json` / `channels.json` with a licence line, schema.org `Dataset` on the directory | Claude, ChatGPT, Perplexity can read and cite the directory accurately | Static files from the same collections; ~½ day. **Recommended in R5** |
| AI2 | **Crawler policy:** allow assistant and search crawlers (so answers cite eoc.online); decide on training crawlers (Cloudflare AI Crawl Control) | Visibility in AI answers | A `robots.txt` choice; John decides (see Q4) |
| AI3 | **AI use and corrections page:** how AI helps here (briefing picks, P5), that John reviews everything, how to report an error | Trust; matches the neutrality rule | One page in About. **Recommended in R5** |
| AI4 | **Guides on AI for EOCs** (PLAN Phase E): prompt job aids by role (sitrep drafting, PIO messages, plain-language and translation with review), a local AI-use policy template, what never goes into a public chatbot (PII, sensitive incident data), known failure modes | The most direct help to small EOCs | 1 day per guide; needs practitioner review |
| AI5 | **AI tools in the directory:** curated entries (type `tool`, topic "data and technology") with a "why" and a caveat each | Saves people evaluating tools alone | Upkeep like any resource; no SteadyEOC products unless marked (PLAN §8) |
| AI6 | **MCP server** on the Worker: `search_resources`, `get_briefing`, `list_groups`, so anyone can add eoc.online to Claude or another assistant | EM staff ask their own assistant and get directory answers with links | Worker script + Agents SDK; ~2 days; read-only public data only (SITE-0003 tier 1) |
| AI7 | **"Ask eoc.online"** on the site: answers drawn only from the site's resources and posts, with citations (Cloudflare AI Search / Workers AI) | Q&A for visitors who don't use an assistant | Running cost, abuse limits, wrong answers in an EM context; last, and only if AI1/AI6 show demand |

Question for John (answered 2026-12-18, recommendation accepted):

4. ✅ **AI scope:** *Recommended: AI1 + AI3 in the rebuild; allow assistant/search crawlers but block
   training-only crawlers (AI2); AI4 and AI5 in PLAN Phase E; revisit AI6 after launch; AI7 not
   planned.*

## Phase C: community curation (added 2026-12-18)

John: the directory should take suggestions from a (potential) community, probably through a
**public GitHub repository of tools and resources that we curate with others' help**: WebEOC
boards, open data sources, pamphlets, public education materials, plus the existing resource types.

| # | Step | Notes |
|---|---|---|
| C1 | **Public data repo** (proposed `EOCOnline/em-resources`): the resource YAML, schema, contributing guide, code of conduct, licence. The site reads it at build time (git submodule or fetch in `deploy.yml`), so the site repo stops holding the data | Data and summaries CC BY 4.0, scripts MIT. Needs a new ADR (SITE-0005) and **John's OK to create** (public) |
| C2 | **Suggest without GitHub skills:** issue forms ("Suggest a resource", "Report a dead or wrong link", "Share a WebEOC board"); later an on-site form (Worker + Turnstile, the kit's pattern) that opens the same issue | PLAN Phase F's "suggest a resource" form becomes this |
| C3 | **CI on every pull request:** schema check (same Zod schema as the site), duplicate URL check, link check, SITE-0003 check (no person's name, email or phone) | Contributors get feedback without waiting for John |
| C4 | **Curation:** John plus named reviewers (CODEOWNERS); labels `needs-review`, `accepted`, `declined` with a reason; a "why" in our own words for every entry | Neutrality rules from PLAN §8 apply to contributors too |
| C5 | **Usage signals** without cookies: count clicks through `/go/<id>` (Worker + Analytics Engine) and downloads of hosted files; show "most used this quarter" | No identity needed; nothing personal stored |
| C6 | **Ratings, later:** 👍 reactions on a GitHub discussion per resource, or a "was this useful?" button behind Turnstile. Star ratings only once a real community exists | Ratings without a community are noise and attract gaming |

**Material types, with their rules:**

- **WebEOC boards:** WebEOC is a commercial product (Juvare); boards are built by agencies. Link to
  boards agencies publish; host a board file only with its author's written permission and licence.
- **Pamphlets and public education:** US federal works are public domain and may be hosted (R2,
  25 MiB limit per site file); state, local and NGO materials are linked, or hosted only under an
  open licence or with permission. Note the language(s) and reading level.
- **Open data sources:** link to the publisher; record format, API, update frequency and licence.

Questions S28–S32 (`D:\eoc.online\claude\Questions for John.md`). **All five answered 2026-12-18: yes to all recommendations.** John added: resources from the WA Basecamp list are used only once its dozen or so regular contributors approve them.

7. **Data repo:** create a public `EOCOnline/em-resources` (data and summaries CC BY 4.0, scripts
   MIT) that the site reads at build time? *Recommended: yes, after R5, with ADR SITE-0005 first.
   Creating it publishes, so it waits for John's go-ahead.*
8. **How people suggest:** *Recommended: GitHub issue forms first; the on-site form (Worker +
   Turnstile opening an issue) once suggestions actually arrive. John plus named reviewers approve.*
9. **Popularity and ratings:** *Recommended: cookie-free click and download counts first, shown as
   "most used"; 👍 reactions on GitHub later; no star ratings until there is a community.*
10. **WebEOC boards:** *Recommended: link to boards agencies publish; host a board only with its
    author's written permission and an open licence.*
11. **Mailing lists:** "COLO disaster research" means the Natural Hazards Center's *Disaster
    Research* newsletter (CU Boulder)? And the WA Basecamp list is treated as Private (resource
    links only, no names or posts)? *Recommended: yes to both.*

## Phase Q: filtering the flood of new software and data (added 2026-12-18)

AI tools (Claude among them) are about to produce a huge amount of EM software and data, much of
it unreviewed. eoc.online can be where practitioners find out what's worth using: filter and review
the best, in the open, with the community (Phase C).

- **Review template** for software and datasets, published with each review: what it does and for
  which user story; does it work offline and on a weak connection; who maintains it and how
  recently; licence and cost; where its data comes from and how current; security and privacy (does
  it send incident data anywhere); accessibility; how it was built (AI-generated code is fine, but
  is it tested?); alternatives.
- **Levels:** listed (meets the schema) → checked (someone ran it) → reviewed (full template) →
  recommended for a user story. Show the level and date on every entry.
- **Who reviews:** John, the community reviewers, undergraduate projects (Phase S); reviews go
  through the same pull-request checks (C3/C4).
- **Ties in:** the Fit Review blog series ("Nobody priced this for you", B8), the AI tools entries
  (AI5) and the user stories. Neutrality: SteadyEOC products only with the stake disclosed and
  alternatives beside them (PLAN §8).
- **Datasets:** same template plus format, update frequency, licence and a sample check; prefer
  sources with an API.

## Phase S: source mining for the directory (added 2026-12-18, after R2; not urgent)

Deep dive through John's collected material to find resources worth sharing. Each source: measure
size first (big searches need John's OK on time and tokens), extract candidate links and documents
(Haiku), dedupe against the directory, classify against the schema and write a "why" (Sonnet),
then a keep / maybe / drop review table for John. Approved entries go to the data repo (C1).

| # | Source | Notes |
|---|---|---|
| S-1 | `D:\archives\_Disaster` | Size check first. Private archive: only public resources and our own summaries leave it |
| S-2 | `D:\eoc.online` (incl. the `_FromK-2026-09-13` backlogs) | Research side; also feeds blog ideas |
| S-3 | Outlook: Natural Hazards Center *Disaster Research* emails (Univ. of Colorado Boulder) | Filter by sender address and date range only, never broad Inbox searches (~130K items). John may subscribe to more lists; add each here |
| S-4 | UNDRR PreventionWeb | Knowledge base and news; resolve tracking links for picked items only (P4) |
| S-5 | WA State EM managers' Basecamp list | **Private:** members' names and posts never leave; extract only public resource links, and use them only after the list's dozen or so regular contributors approve |
| S-6 | John's "D" bookmarks | See the next section |
| S-7 | "Handy links" guides for EMs | From courses, University of Texas, key EM blogs; mine their lists, credit the compiler |
| S-8 | Scholarly articles and standards | EOC topology, ontologies and schemas, data standards; link to open-access copies; ties to the Standards series |
| S-9 | Undergraduate projects | Students review a topic or hazard against the schema as a class project; their pull requests go through C3/C4 review |
| S-10 | More as found | e.g. FEMA EMI, NWS, state EM agency newsletters |
| S-11 | [Disaster declaration tracker](https://disasterdata.io/declaration-tracker.html) (disasterdata.io) | Added by John 2026-12-19, for eoc.online or voad.net. Not yet reviewed: check source, data freshness and terms before listing; compare with the declaration wait-times post and its OpenFEMA widget idea |

### User stories decide what we highlight (needs working out)

There is far more material than anyone can use, so the site leads with the best few for each user
story, not with everything. Work out with practitioners what each one actually needs, then build
a curated path per story (feeds PLAN §4 "Start here" and the `roles` vocabulary):

- Setting up a new EOC and needing job aids, position checklists, floor plans.
- A nonprofit or VOAD-type organization joining local response.
- A small rural EOC with one or two staff.
- International: EOCs outside the US, where FEMA material is a model, not a rule.
- (more to find: elected officials, PIOs, volunteer coordinators, students.)

Step: draft each story (who, situation, top 5 needs, best 10 resources), check with two or three
practitioners per story, then let the stories rank what the directory shows first.

## Later: John's disaster bookmarks as directory seed (added 2026-12-18, not a priority)

Claude goes through John's personal disaster-related bookmarks (the "D" folder) and judges which
would help others, as candidate entries for the resources directory (PLAN Phase B, alongside the
~150 seed resources).

- **Source:** John exported the Chrome bookmark-bar "D" folder on 2026-12-18 to `D:\Projects\VOAD\state-survey\links\d-bookmarks.xlsx`. Read it there; never copy it into this repo (the VOAD repo is private). It already has 671 links with a keep/integrate/drop sort for the VOAD sites (VOAD ROADMAP 3.25, commit 68d9278): reuse that sort, adding an eoc.online column, instead of starting over.
- **Steps:** dedupe; check each link (Haiku: dead,
  redirected, paywalled); classify the live ones against the schema (type, topics, hazards,
  roles) and write a one-line "why"; propose keep / maybe / drop in a review table for John.
  Approved entries go into `site/src/data/resources/*.yaml` with `last_checked`.
- **Rules:** the bookmark export itself stays private and out of git (it shows John's browsing);
  only public resource URLs and our own summaries reach the site. Organizations, not people
  (SITE-0003). No SteadyEOC products unless marked (PLAN §8).
- **When:** after R2 (the resource schema exists) and before PLAN Phase B seeding, so the
  bookmarks fill gaps instead of duplicating the seed list.

Question for John (answered 2026-12-18, recommendation accepted):

6. ✅ **Where are the bookmarks?** Answered 2026-12-18: exported to `D:\Projects\VOAD\state-survey\links\d-bookmarks.xlsx`.

Decisions behind this plan: [`decisions/`](decisions/README.md). Open questions for John are
in `D:\eoc.online\claude\Questions for John.md`, section "Site repo" (S1 onward).

Inputs: howsmy.site Site Watch, 2026-11-27, grade **C (78)**
(`SITE-CHECK-eoc.online.md`); monthly audit, 2026-11 (`SITE-AUDIT-eoc.online.md`); the blog
status table in `D:\eoc.online\claude\blog\00-SOURCES-AND-PLAN.md` §4.

---

## Phase 0: overdue, do first

| # | Item | Notes |
|---|---|---|
| 0.1 | **Push `main` so Standards Part 7 goes live** | Commit `76c9af1` (dated 2026-11-09) was never pushed. The live `/insights/` page doesn't list it. It's 18 days late. Pushing publishes it at once, under its 11-09 date. Then post the LinkedIn companion (`D:\eoc.online\claude\blog\standards-series\linkedin-07-…md`), mark the stub `published`, and add the publishing-log row. **Needs John's OK (S1).** |
| 0.2 | Stop this happening again | Scheduled daily build so future-dated posts publish themselves: [SITE-0002](decisions/SITE-0002-scheduled-daily-build.md). Answers B6. |

## Phase 1: toolchain

**Pushed 2026-11-27** (S12): deploy green; robots.txt, security.txt and all headers live;
howsmy.site **C 78 → A 91** (Speed 100, Accessibility 100, Security 83, Findability 89,
DNS 87, Privacy 75). Later the same day: steps 7 and 8, og:image (2.1), JSON-LD (2.2), the
`/keywords/search-rescue/` link and the Dependabot alert were done and pushed.

**Status 2026-12-14:** steps 1–3 done. Hugo 0.172.3 (CI `latest` removed `site.Data` that
day; now `hugo.Data`), Hugo 0.169 `.Params.*` deprecations cleared, modules and packages
current. **Tailwind 4.3.5** merged: Sass, PostCSS, autoprefixer, `tailwind.config.js`,
`resources.PostProcess` and CI's Dart Sass step are gone; old token names kept, so no template
churn. Checked by screenshot diff against the live v3 site (7 page types, desktop + phone,
light + dark): identical apart from ≤2/255 gradient and list-marker rounding. One real
v4 change fixed: header menu `space-x` → `gap-x`. Build now has zero warnings.

**Done 2026-12-14 (later):** CSP enforced (crawl of 193 pages; only Disqus, cdnjs fonts and http images were flagged). Disqus turned off: its shortname was the theme vendor's demo account. ImgBot PR #1 merged (lossless, 119 → 95 MB).

**Done 2026-12-14 (evening):** Search Console: the ~410 `/archive/` calendar pages are `noindex, follow` and out of the sitemap (1,054 → 640 URLs; `[[cascade]]` in `hugo.toml`, robots meta in `basic-seo.html`). Step 4 (Workers move, SITE-0001): `wrangler.jsonc`, `deploy.yml` runs `wrangler deploy`, `static/.assetsignore` skips the `.avi`; checked on workers.dev against Pages (same statuses, redirects, headers; trailing-slash redirects now 307, not 308). **Cut over the same evening:** apex CNAME to Pages deleted, Worker custom domain attached, domain removed from the Pages project; live site checked (statuses, headers, noindex, sitemap 640). **CI deploy fails** until the `CLOUDFLARE_API_TOKEN` GitHub secret gets Workers Scripts: Edit (+ Workers Routes: Edit, DNS: Edit on eoc.online); the site itself was deployed by hand with wrangler.

**NEXT SESSION:** 404 drilldown (needs John's Search Console export of the 61 404 and 5 soft-404 URLs); (CI token fixed 2026-12-16: token "eoc-online GitHub deploy" has Workers rights, GitHub deploys pass; drop its Pages permission once the Pages project is deleted); after a few quiet days (~2026-12-21) delete the `eoc-online` Pages project (rollback until then: re-add CNAME `eoc.online` → `eoc-online.pages.dev` and the Pages custom domain). Step 6 waits on S4 (S4: the 404 video is in use, since John had it start at 18 s on 2026-12-14; so
probably drop only the `.avi` and the duplicate `.mp4`, but confirm).

**Status 2026-11-27:** steps 1, 2 and 5 done (commits `ebc625b`, `56945ba`, `d8d2663`). Local Windows build setup is in `CLAUDE.md`. Staying on Hugo (S10, 2026-11-27),
so step 3 (Tailwind 4) is next. Step 4 is waiting on S9, step 6 on S4. Steps 7 and 8 done 2026-11-27 (root `_redirects` deleted: it was never deployed, and Pages already serves `404.html` with a 404).
New deprecation to clear: `resources.PostProcess` in the theme's style partial (use
`templates.Defer`), plus Sass `@import` and slash-division warnings.

Current state, 2026-11-27:

| Tool | Local | CI | Latest | Action |
|---|---|---|---|---|
| Hugo extended | 0.154.2 | `latest` | 0.170.1 | `winget upgrade Hugo.Hugo.Extended`. Add `[module.hugoVersion] min = "0.170.0"` so an old local Hugo fails with a clear message |
| Go | **not installed** | runner's | — | `winget install GoLang.Go`. Without it, local builds can't fetch Hugo modules (`hugo mod graph` fails) |
| Node | 26.13 | 24 | 26 (LTS since Oct 2026) | Move CI to 26 so local and CI match |
| pnpm | 11.22 | action v6 | — | OK |
| Hugo modules | pinned 2024-07-11 | | | `hugo mod get -u ./...` then `hugo mod tidy` |
| Tailwind | 3.4.19 | | **4.3.5** | Major upgrade. Upstream Hugoplate (v3.x, 2026-11-03) is already on Tailwind 4 + `@tailwindcss/cli` + `tailwind-bootstrap-grid` 7. Use upstream as the reference |
| postcss-cli | 11 | | 12 | Comes with the Tailwind 4 move (may be dropped entirely) |
| Minor bumps | | | | postcss, autoprefixer, prettier, sass: `pnpm update` |
| Deploy | Cloudflare **Workers** static assets (2026-12-14) | wrangler-action v4, `wrangler deploy` | | Done: [SITE-0001](decisions/SITE-0001-move-from-pages-to-workers.md) |

Steps, each its own commit, build checked locally before pushing:

1. Install Go; upgrade Hugo; `pnpm update` (minor bumps only); build; compare `public/`
   page count with the current live sitemap (1037 URLs).
2. Refresh Hugo modules; build; spot-check home, an insight, a resource, search.
3. Tailwind 4 on a branch: diff our `tailwind.config.js`, `assets/css/`, `postcss.config.js`
   and `package.json` against upstream Hugoplate 3; port our customisations; visual
   check of the main page types in light and dark mode.
4. Move to Workers (SITE-0001): add `wrangler.jsonc`, `_headers`, switch `deploy.yml` to
   `wrangler deploy`, move the custom domain, retire the Pages project.
5. Delete dead config left over from earlier hosts and the theme demo:
   `netlify.toml`, `vercel.json`, `vercel-build.sh`, `amplify.yml`, `.gitlab-ci.yml`,
   `CNAME` (GitHub Pages), `.devcontainer2\`, `.github\funding222.yml`, the bug-report
   template (points at `eoconline.github.io`), the stray `.url` file, `hugoplate.code-workspace`,
   the `*:example` and `remove-darkmode` (yarn) scripts in `package.json`. Fix `package.json`
   name/description, `go.mod` module name (`eoconline.github.io.netlify.app`), and
   `theme.toml` links.
6. Remove the Rick Astley videos from `static\videos\` (≈150 MB: `.avi` 75 MB, two `.mp4`
   21 MB each, `.ogv` 16 MB). The deploy step already deletes anything over 25 MB, so the
   `.avi` never shipped anyway. Ask first if one is used as an easter egg (S4). Also the
   two `.psd` sources under `assets\images\rangertrak\` (9 MB) and the duplicate
   `Straw_of_the_rice.jpg`. History rewrite to shrink `.git` (283 MB) is optional and
   **not** planned; it would break every clone.
7. Fix `_redirects` (`/* /en/404.html 404` is a Netlify leftover; Workers serves
   `404.html` itself with `not_found_handling`).
8. Update `readme.md` (still the Hugoplate readme) and `RELEASE_NOTES.md` (1.2.0).

## Phase 2: howsmy.site and audit fixes

**Status 2026-11-27** (commit `e43bf7e`, not pushed): `static/_headers` written (X-Frame-Options,
nosniff, Referrer-Policy and Permissions-Policy enforced; CSP Report-Only; cache headers),
the home meta description fixed, hero `fetchpriority` set, the decorative font no longer
blocks first paint, robots.txt (2.3), security.txt (2.4), and git-based sitemap lastmod are
all done. Correction to the LCP row below: phones already get a 45 KB WebP hero, so the 7.5 s
is not the PNG. Re-measured after deploy: Speed 100. 2.1 og:image (default `static/images/og-default.png`), 2.2 JSON-LD,
2.9 Wayback capture and `/keywords/search-rescue/` done 2026-11-27. Still open: 2.6 GA (S2,
the only Privacy finding), 2.8 DMARC (S3), enforcing the CSP (the only Security fail), the other
monthly-audit link fixes.

Target: **B or better** on https://howsmy.site/?url=eoc.online.

### Fix (the four that cost the grade)

| Item | Fix in this repo |
|---|---|
| No CSP | `static/_headers`: start in `Content-Security-Policy-Report-Only` for a week, then enforce. Allow-list must cover what the page actually loads: `fonts.googleapis.com`/`fonts.gstatic.com`, `static.cloudflareinsights.com`, `cdnjs.cloudflare.com`, mermaid, and GA only if it stays (2.6). Add `object-src 'none'; base-uri 'self'; frame-ancestors 'self'` |
| No frame protection | `frame-ancestors 'self'` in the CSP, plus `X-Frame-Options: SAMEORIGIN` |
| 7.5 s LCP on a phone | The hero is `/images/rangertrak/20220205_112750.1200x512.png`, served as raw PNG from `static`. Run it through Hugo image processing (WebP/AVIF, `srcset`, phone width ≤ 640 px), `fetchpriority=high` on the hero only (the logo has it now, twice). Self-host or drop the "Shadows Into Light" Google Font. Check the preloader module is off |
| No meta description | `params.toml` has a site description, but the home page renders `og:description` empty and no `<meta name="description">`. Fix the SEO template override in `layouts/` so it falls back to the site description, and give `_index.md` its own |

### Improve

| # | Item | Fix |
|---|---|---|
| 2.1 | og:image | Add a 1200×630 share image; wire `og:image`/`twitter:card` |
| 2.2 | Structured data | JSON-LD `Organization` + `WebSite` on home, `BlogPosting` on insights. (Not `LocalBusiness`: there's no street address or hours) |
| 2.3 | robots.txt | Enable Hugo's `enableRobotsTXT` with a `Sitemap:` line |
| 2.4 | security.txt | `static/.well-known/security.txt` with Contact and Expires (≤ 1 year; add the renewal to John's calendar) |
| 2.5 | Permissions-Policy | `camera=(), microphone=(), geolocation=()` in `_headers` |
| 2.6 | Google Analytics | Cloudflare Web Analytics already runs on the page. Drop GA (`services.googleAnalytics` in `hugo.toml`) and the cookie-consent module; no banner needed. **S2** |
| 2.7 | Cache headers | `/css/*`, `/js/*`, fingerprinted images: `Cache-Control: public, max-age=31536000, immutable` in `_headers` |
| 2.8 | DMARC p=none | Outside the repo. Read the `rua` reports, then `p=quarantine`. **S3** (John or a Cloudflare session) |
| 2.9 | Wayback | Request a capture after Phase 2 deploys |
| 2.10 | Footprint (0.44 g/visit) | Falls out of the image and video work |

### Monthly audit items

| Item | Fix |
|---|---|
| Broken `/archive/YYYY-…` links on `/insights/` | Find the template or content that writes them; point them at `/insights/` taxonomy pages or add redirects. Depends on B10 (legacy archive) |
| Broken images on `/insights/` and `/resources/2024/eoc-sitemap/` | Fix paths or remove; replace the dead msema.org and vashonbeprepared.org images |
| ~~`/keywords/search-rescue/` 404~~ | Done 2026-11-27: templates built term URLs with `urlize`; now `partials/term-url.html` asks Hugo for the term page |
| Sitemap lastmod stuck at 2024-09-24 | `enableGitInfo = true` + `[frontmatter] lastmod = [':git', 'lastmod', 'date']`; CI checkout needs `fetch-depth: 0` |
| Only 150 of 1037 URLs crawled | Run a full link check (lychee) after the fixes; add it to CI as a weekly job |

When Phase 2 has shipped: re-check on howsmy.site, then delete `SITE-CHECK-eoc.online.md`
and `SITE-AUDIT-eoc.online.md` (the audit file says to).

## Phase 3: bring the content current

### 3a. Blog pipeline (drafts live on the research side)

Status, 2026-11-27: one 2026 post in the repo (Part 7, unpushed); 7 more drafted on the
research side, all written 2026-09-16, **before** the "architect's spine" rule (HANDOFF §6,
adopted 2026-11-08). So every one needs a spine pass, not just frontmatter.

| Post | State | Needs before the move |
|---|---|---|
| Standards 8: A Conformance Ladder for the Small EOC | Drafted | Spine pass; frontmatter; date (B7) |
| Standards 1: The Standards Shelf Is Dusty | Published 2026-12-16 | Done (LinkedIn posted and logged) |
| Standards 2, 3, 4, 6 | Drafted | Spine pass, frontmatter |
| Standards 5: Reform Without a Data Model | Drafted, time-sensitive | Re-verify FEMA Review Council / FEMA Act facts first |
| Standards 9 (XLSForm/ODK), 10 (WMO WIS 2.0) | Not drafted | Draft |
| Fit Review 1: Nobody Priced This for You | Drafted | Series plan; disclosure posture (B8) |
| Activation type is a delegation | Drafted | Blocked on John (B9) |
| How the World Runs an Incident (9 posts) | Plan only | Practitioner reviewers before drafting |
| Ontologies for EM | Stash only | Series plan |

Proposed cadence once SITE-0002 is in: **one post every two weeks, Mondays 06:00 PT**,
queued as `draft: false` with future dates so they publish without anyone pushing.
Suggested order: 8 → 1 → 2 → 3 → 4 → 6 → 5 (after re-verify) → 9 → 10. Fit Review 1 slots
in when B8 is answered. Holding about four posts ready ahead keeps the cadence safe.

Work for each post (research side does steps 1–2, this repo 3–5): spine pass and
fact check → move with frontmatter (ADR-0009) → copy edit and figure here → schedule →
LinkedIn companion and publishing-log row on the day.

The `ideas\` folder named in the handoff doesn't exist yet. The two untriaged backlogs
(`D:\eoc.online\_FromK-2026-09-13\_Site\blog & insights\`, `…\AI\ontologies for EM\`) are
the place to mine for posts after the Standards series.

### 3b. The site around the blog

| # | Item | Notes |
|---|---|---|
| 3.1 | Home page positioning | The hero and features use RangerTrak and openFemaNgClient screenshots and say the site "provides open-source software". RangerTrak now belongs to SteadyEOC, and eoc.online is meant to be the neutral venue. Rewrite around insights and resources. **Depends on SteadyEOC Q-B-01** (whether eoc.online folds into the SteadyEOC brand) |
| 3.2 | Legacy archive (2010–2024, ~430 posts, 156 from 2011 alone) | Leave, `noindex`, or prune (B10). Drives the broken `/archive/` links. **Search Console 2026-12-13** (`D:\sys\john\downloads\eoc.online-Coverage-2026-12-13.xlsx`): 306 indexed, 891 not (615 crawled-not-indexed, 194 discovered-not-indexed, 61 404, 5 soft 404, 13 redirect). Sitemap has 1,054 URLs: 405 `/archive/` date pages (the calendar widget's `archive` taxonomy: year, year-month and day terms per post), 166 tags, 347 pre-2020 insights. Proposed: `noindex` + drop from sitemap the `/archive/` term pages (widget still works); need the 404/soft-404 drilldown export to fix those |
| 3.3 | `resources` section | Audit: broken images, dead external links. Renamed from `resources2` 2026-12-14 (301s in `static/_redirects`); RangerTrak page unpublished (keep eoc.online apart from SteadyEOC for now) |
| 3.4 | About / author page | Add the "software and AI architect" bio line (B3) and the stake disclosure |
| 3.5 | Series landing pages | One page per series listing its parts, linked from each post |
| 3.6 | RSS | Check the insights feed works and is linked; LinkedIn and readers use it |

## Phase 4: keep it current

- Monthly: `pnpm update`, `hugo mod get -u`, Hugo upgrade, build, push. Dependabot (or
  Renovate) for GitHub Actions and npm.
- Weekly link check in CI (Phase 2).
- howsmy.site Site Watch and the monthly audit keep dropping their reports here; handle
  them as they come.

---

## Order and size

| Phase | Size | Blocked on |
|---|---|---|
| ~~0.1 Push Part 7~~ | done 2026-11-27 | |
| 0.2 + SITE-0002 | 30 min | B6 |
| 1 Toolchain (without Tailwind 4) | ½ day | — |
| 1.3 Tailwind 4 | ½–1 day | — |
| 1.4 Workers move | 1–2 hours | SITE-0001 accepted |
| 2 howsmy.site + audit | 1 day | S2, S3 |
| 3a Blog queue | ongoing, ~2 h/post | B7, B8, B9 |
| 3b Site content | 1–2 days | Q-B-01, B10 |

Do the Workers move (1.4) before the header work in Phase 2, so `_headers` is written once
for the final host.
