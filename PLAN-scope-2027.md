# eoc.online: widening the scope (plan and roadmap)

Written 2026-12-17. Companion to `ROADMAP.md`, which covers the toolchain, the howsmy.site fixes
and the blog queue. This plan covers what the site *is for*: from "a blog plus a few of our own
tools" to **the practical starting point for people who staff and support local EOCs**, mostly
by pointing well at other people's resources.

Open questions are at the end (P1 onward), each with a recommended answer.

---

## 1. Where the site is today

Counted from the live sitemap and the repo on 2026-12-17:

| What | Count | Comment |
|---|---|---|
| Insights (blog posts) | 422 | ~400 are 2010–2024 legacy posts; 2 from 2026 |
| Resource pages | 5 | Mostly our own projects (sitemaps, skillsets, software, standards) |
| Taxonomy pages | 215 | 170 tags, 20 keywords, 15 categories, 10 topics: four overlapping vocabularies, most terms with 1–2 pages |
| Directories in progress | 2 | Preparedness channels (131 rows) and local disaster groups (368 rows); `data/`, both `draft: true` (SITE-0003) |

Navigation is Insights / Resources / About. The home page still says "Open Source Tools &
Resources for your EOC" and shows RangerTrak and openFemaNgClient, which ROADMAP 3.1 already
flags. So the site *looks* like a vendor's blog, and an emergency manager arriving from search
finds old posts and very little to use.

Accessibility: howsmy.site gives 100, but that is an automated score. Quick manual checks found:
no skip-to-content link; 4 images on the home page with empty or missing `alt` text; the calendar
widget puts a link inside a `<button>` (nested interactive controls, which screen readers
handle badly) and draws its calendars at a size nobody can read; the 131-row and 368-row
directory tables will need keyboard-usable filters and proper table headers.

## 2. What other sites do, and the gap

| Site | Who it serves | What to borrow | What it doesn't do |
|---|---|---|---|
| **PreventionWeb** (UNDRR) | Global DRR researchers and policy staff | 75,000+ item knowledge base filtered by **theme, hazard, country and content type**; four weekly newsletters | Mostly international and academic; ~100 items a week is too many for a county EM to read |
| **Ready.gov** | The public | Navigation **by hazard** (~27 pages) and **by audience** (disabilities, older adults, pets, business); "Last updated" date on each page | Not for practitioners |
| **FEMA** (fema.gov, NDEMU/EMI) | Everyone, at federal scale | "Tools for Practitioners" (planning guides, case-study library, PrepTalks, Community Lifelines); free Independent Study courses | Enormous and hard to navigate; no RSS any more |
| **MRSC** (Washington local government) | City and county staff | Short, **curated** topic pages with one-line descriptions, a sample-document library, "Last modified" dates | Four EM pages, no hazard or role filters |
| **UNC School of Government** EM index | NC local officials | A **"select list, starting point"** of resources, organized by topic and by type (training, publications, laws, contacts), and **browse by role** | One state; a 48-page PDF, updated yearly |
| **Natural Hazards Center** | Researchers and practitioners | Monthly *Disaster Research* digest; research briefs by hazard | No feed; research-led |

**The gap eoc.online can fill:** nobody keeps a short, *checked*, practitioner-first guide for
the small or mid-sized EOC (county, city, tribe, island, special district) that says **what a
resource is, who it's for, why it's worth your time, and when someone last checked it**, and that
cuts the weekly flood of news down to the handful of items that matter to someone running or
staffing an EOC. MRSC and UNC do this well for one state each; eoc.online can do it nationally
(and borrow from abroad), with a neutral, non-vendor voice.

## 3. What will help the community most (ranked)

1. **A curated resource directory** for local EOCs: a few hundred outside resources, each with
   a one-line "why use it", type, topics, hazards, roles, cost, and a last-checked date. Highest
   value, steady effort, and it makes the site useful on the first visit.
2. **A weekly briefing**: 5–10 items picked from PreventionWeb, FEMA, the Federal Register, WA EMD,
   NACCHO and others, each with one plain sentence on why it matters to a local EOC. Saves readers
   hours, gives the email list a reason to exist, and brings people back every week.
3. **The two directories already built** (preparedness channels, local disaster groups):
   publish them (they are `draft: true` now).
4. **Accessibility help for EM public communications.** The DOJ's ADA Title II web rule requires
   state and local government web content (alerts pages, PDFs, maps) to meet WCAG 2.1 AA, with the
   first deadline in April 2026 for larger governments and April 2027 for smaller ones (verify the
   current dates before publishing). Small EM offices will struggle with this. A practical guide
   and checklist, written by an accessible site, is both useful and on-brand.
5. **Job aids and templates** (position checklists, EOC activation levels, sitemaps): the site's
   own originals, kept small and current; the 2024 resource pages are a start.
6. **The Insights blog** continues (ROADMAP Phase 3a) but stops being the front door.

Deliberately *not* in scope: public-facing "make a kit" advice (Ready.gov and local offices do
it); news reporting; anything that names private individuals (SITE-0003 tiers apply to every
directory).

## 4. New information architecture

### Navigation (top level)

| Menu | Contents |
|---|---|
| **Start here** | What eoc.online is; paths for "new to EM", "EOC staff", "volunteer and VOAD", "EM director" |
| **Briefing** | This week's picks; past weeks; RSS; email sign-up |
| **Resources** | The directory, browsable by topic, hazard, role and type, with one search box and filters |
| **Directories** | Preparedness channels; local disaster groups; later: state EM agencies, free training |
| **Guides** | Our own job aids, templates, the accessibility guide |
| **Insights** | The blog (series pages, archive) |
| **About** | About, contact, corrections policy, privacy |

### One controlled vocabulary, not four

Replace categories / tags / topics / keywords with:

- **topics** (~12, fixed): EOC operations, planning, alerts and warnings, public information,
  communications and radio, volunteers and VOAD, mass care and shelter, recovery, mitigation,
  data and technology, standards, training and exercises.
- **hazards** (~15, fixed): Ready.gov's list, trimmed (earthquake, tsunami, flood, wildfire, winter
  storm, extreme heat, landslide, volcano, pandemic, power outage, cyber, hazmat, and so on).
- **roles** (~6, fixed): EM director, EOC section staff, PIO, GIS/IT, volunteer coordinator,
  elected official.
- **tags**: free-form, but only rendered as pages when a term has 3 or more items (others are
  `noindex` and left out of the sitemap, the same way `/archive/` was handled on 2026-12-14).

Map the old terms across once with a script (categories → topics, keywords → tags) and add 301s
for any term page with inbound links. The legacy posts keep their tags but get no new ones.

### How resources are stored

Like the two directories: **data, not one page per resource.** `data/resources/*.yaml` (one file
per topic, easier to review), each entry:

```yaml
- id: fema-is-100
  name: "IS-100.c: Introduction to the Incident Command System"
  url: https://training.fema.gov/is/courseoverview.aspx?code=IS-100.c
  publisher: FEMA NDEMU (EMI)
  type: course            # tool | guide | template | course | dataset | newsletter | organization | standard
  topics: [training and exercises, EOC operations]
  hazards: []
  roles: [EOC section staff, volunteer coordinator]
  cost: free
  region: US
  why: "The baseline ICS course nearly every EOC position expects; about 3 hours, online."
  last_checked: 2026-12-17
```

Topic, hazard and role landing pages are generated from this data with Hugo **content adapters**
(Hugo ≥ 0.126), so each landing page is a real, indexable page with its own intro text, and the
directory table is the same shortcode pattern as `channels-table`. A weekly link check (ROADMAP
Phase 4) flags dead URLs; a resource not checked for 12 months shows "not recently checked".

### Sitemap

- Include: home, Start here, each topic/hazard/role landing page, each guide, each briefing week,
  the 2020+ insights, the directories.
- `noindex` and leave out: thin tag pages, `/archive/` (done), legacy posts per ROADMAP B10.
- Add a human-readable `/sitemap/` page (the site map as a page, grouped as above). Readers of
  small EM sites still use one, and it helps screen-reader users.

## 5. The weekly briefing, automated

### Sources

| Source | Volume | How it arrives |
|---|---|---|
| PreventionWeb (UNDRR): Highlights, News and blogs, Publications, Community bulletin | ~100 items/week | Email (Mailchimp). The website refuses automated fetches (HTTP 403, checked 2026-12-17) |
| UNDRR Monthly Update; UNDRR regional (ROECA) bulletin | monthly | Email |
| Federal Register (FEMA, DHS) | daily | Public JSON API, already in EM-NewsFeed |
| WA EMD; NACCHO Preparedness Brief; Natural Hazards Center *Disaster Research*; NWS partner | weekly/monthly | Email |
| ReliefWeb | daily | API needs a pre-approved `appname` (Google form) |

### Pipeline: reuse EM-NewsFeed, don't start over

`D:\Projects\_EOC.online\EM-NewsFeed\` already has the pieces: an Outlook macro that saves
newsletters as text, `scripts/ingest_email.py` (nine newsletter shapes, PreventionWeb included),
a scoring rubric (`scripts/rubric.py`) and a digest builder. It stalled in September 2026 because
its *cloud* fetches needed approval; the email side never depended on that.

Tested on 2026-12-17 against this fortnight's PreventionWeb mail: Highlights and News parse
(14–47 items each), but **Publications and Community bulletin return 0 items** (their entries have
no "News:" / "Publication:" prefix, and "Resource:" isn't recognised). Small parser fix.

Steps:

1. **Capture (local, scheduled):** a PowerShell + Outlook COM script on John's PC (the same
   filtered `Restrict` query used for this plan, by sender address and date only, never a broad
   Inbox scan) saves new newsletters as text to EM-NewsFeed's `inbox\`. Runs daily via Task
   Scheduler; no cloud approval needed. Replaces the manual VBA step.
2. **Parse:** fix the two PreventionWeb shapes; keep the tracking links (see P4).
3. **Score:** add a second rubric "beat", **local practitioner**, next to the existing doctrine
   and standards beat: up-weights EOC, alerting and warning, preparedness, volunteers/VOAD,
   recovery, US and Pacific Northwest, extreme heat, wildfire, earthquake and tsunami, power
   outages, tools and data; down-weights single-country academic modelling and climate finance.
   Calibrate on a month of captured mail (about 400 items) and aim for ~15 candidates a week.
4. **Pick (human):** the script writes a candidates file; John (or a Claude session he starts)
   picks 5–10 and writes the one-line "why it matters". Same principle as SITE-0003: nothing
   reaches the site without a person approving it.
5. **Publish:** the picks become `data/briefing/2027-W02.yaml`; Hugo renders `/briefing/`,
   a page per week, and an RSS feed. The deploy is the usual push.
6. **Send (later):** the same week's picks go to the email list ("Join EMail List" already in the
   header) as a short digest.

**Copyright:** link to the original and write our own one-line note; don't copy PreventionWeb's
summaries or images. Credit the source by name ("via PreventionWeb").

## 6. Accessibility plan (target: WCAG 2.2 AA, checked by hand)

1. Skip-to-content link; visible focus outlines in both themes.
2. Fix image `alt` text: empty only for decorative images, meaningful for diagrams (the Standards
   series figures need real descriptions).
3. Calendar widget: links outside buttons, a real `aria-expanded` toggle, and hide the
   thumbnail calendars from screen readers (or drop them; they are decorative at that size).
4. Directory tables: `<th scope>`, a caption, filters that are real `<select>`/`<input>` with
   labels, a result count announced with `aria-live`, and a plain list view on phones.
5. Contrast check of the dark theme and the indigo credit link.
6. Plain language: a reading-level check (aim for grade 9–10) on Start here and every "why".
7. Respect `prefers-reduced-motion` everywhere (the footer credit now does).
8. Test once per release with NVDA + Firefox and keyboard only; add axe to the CI link-check job.

## 7. Roadmap

Sizes are working time. Phases A and B can run alongside ROADMAP Phases 2–3.

| Phase | Work | Size | Depends on |
|---|---|---|---|
| **A. Foundations** (Jan 2027) | Vocabulary (topics, hazards, roles) agreed; old-term mapping script and 301s; nav restructure; Start here page; `/sitemap/` page; skip link, alt text, calendar fixes | 2–3 days | P1, P2 |
| **B. Directory v1** (Jan–Feb) | Resource schema; `resources-table` shortcode with accessible filters; content-adapter landing pages; seed **~150 resources** (FEMA/NDEMU, Ready.gov, PreventionWeb, NWS, USGS, NACCHO, Natural Hazards Center, IAEM, NEMA, state EM agencies, MRSC, UNC, CERT, VOAD, amateur radio); publish the channels and local-groups directories | 4–6 days, then ~1 h/week upkeep | P3 |
| **C. Briefing v1** (Feb) | EM-NewsFeed into git (private); daily capture script; parser fixes; practitioner beat calibrated; pick workflow; `/briefing/` + RSS; first 4 weeks published | 3–4 days, then ~30 min/week to pick | P4, P5 |
| **D. Home page and positioning** (Feb–Mar) | Home rebuilt around Start here, this week's briefing and the directory; Insights moves down; ROADMAP 3.1 | 1–2 days | SteadyEOC Q-B-01 |
| **E. Guides** (Mar–Apr) | Accessibility guide for EM public web content (ADA Title II); refresh the 2024 job aids; series landing pages | 1 day/guide | — |
| **F. Reach** (Apr onward) | Weekly email digest; directory "suggest a resource" form; corrections workflow; ReliefWeb API; partner with MRSC/WA EMD/VOADs for review | ongoing | P6 |

**Measure it:** Cloudflare Web Analytics only (no cookies). Watch visits to Start here,
resources and briefing pages, briefing RSS subscribers, email sign-ups, and correction requests
(a sign people use the directories). Review every quarter.

## 8. Risks

- **Upkeep.** A directory that isn't checked rots fast. Keep it to what one person can re-check in
  an hour a week; the link checker and "last checked" dates make age visible.
- **Neutrality.** eoc.online is the neutral venue (ROADMAP 3.1). No SteadyEOC products in the
  directory unless marked and alongside alternatives; disclose the stake on About.
- **People's data.** Directories follow SITE-0003 tiers: organizations, not people.
- **Copyright.** Link and summarize in our own words; no copied text or images.
- **Email scale.** The capture script filters by sender address and date only; it never searches the
  ~130K-item Inbox broadly.

## Open questions

1. **P1 Audience.** Primary audience = people who staff and support local EOCs (EM staff,
   EOC section volunteers, VOAD/CERT leads), not the general public? *Recommended: yes.*
2. **P2 Vocabulary.** Replace the four taxonomies with topics + hazards + roles + tags as in §4?
   *Recommended: yes; legacy posts keep their old tags, mapped once.*
3. **P3 Directory scope.** US-first with selected international resources (UK, NZ, Japan
   practice), or US only? *Recommended: US-first, international where it's the best of its kind.*
4. **P4 Tracking links.** PreventionWeb's emails only carry Mailchimp click-tracking links. Resolving
   each to the real article URL "clicks" it on John's subscription (harmless, but UNDRR sees clicks).
   OK to resolve them automatically? *Recommended: yes, for picked items only (5–10 a week).*
5. **P5 Who picks.** John picks the weekly items, or a Claude session proposes picks + notes for
   John to approve? *Recommended: Claude proposes, John approves (about 10 minutes a week).*
6. **P6 Email list.** Use the existing "Join EMail List" for the weekly digest? Which service is
   behind it? *Recommended: yes; confirm the service first.*
7. **P7 EM-NewsFeed's home** (existing question S8): keep it in `_EOC.online` now that it feeds
   eoc.online directly? *Recommended: yes, in a private repo.*
