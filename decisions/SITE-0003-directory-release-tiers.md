# SITE-0003: Release tiers for the channels list and local-groups directory

**Status:** accepted
**Date:** 2026-12-14 · **Deciders:** John · **Supersedes:** —

## Context

A separate research effort (the VOAD state survey, kept outside this repo) collects two
datasets from public web pages:

- **Preparedness channels:** national and state mailing lists, newsletters and associations
  that reach emergency managers and disaster organizations (131 rows, December 2026).
- **Local disaster groups:** COADs, county and regional VOADs and long-term recovery groups
  (444 rows). The source file is **Private**: 44 rows hold a named person's email as published
  on a state VOAD site, and some organization addresses are free-mail accounts that may be one
  person's own.

No group has confirmed its entry, and many entries come from pages written for 2013–2022
disasters. eoc.online wants to publish the useful part as resources without publishing people.

## Decision

We will release the data in three tiers. Only tier 1 ever reaches this repo or the site.

- **Tier 1, published on eoc.online:** organization or list name, type, area, who runs it,
  website, join or info page, status, source URL, the year it was listed, and the date checked.
  No email addresses, people's names, phone numbers or IRS identifiers. Each page carries a
  correction or removal link (the `/contact/` form) and says entries are from public sources
  and unconfirmed.
- **Tier 2, shared on request:** named contacts taken from public pages, given only to vetted
  emergency management or VOAD officers. Never on the site, never in this repo.
- **Tier 3, never released:** personal addresses the group itself didn't publish, anything
  shared in confidence (for example county lists sent in reply to a request), and IRS "in care
  of" names.

How tier 1 reaches the site:

- The research side runs an export script that writes `channels.json` and `local_groups.json`
  to its own staging folder. The script refuses to write if any email address appears (except
  one federal organization address).
- This repo copies them into `data/` only when John approves each export, and reviews the diff
  in the commit.
- The shortcodes `channels-table` and `local-groups-table` render them on
  `/resources/preparedness-channels/` and `/resources/local-disaster-groups/`.

Publication filters, which are set in the templates and don't change the data:

- Channels: only rows with status `active` (John, 2026-12-14). Rows whose link is only evidence
  (`url_kind: evidence`) show no link of their own.
- Local groups: only rows from state VOAD pages or web search. Groups known only by an IRS name
  match are left out of the export. Websites are linked only when the last check found them
  working.

## Consequences

- Visitors get a usable directory, and no individual is exposed by it.
- Updates need a human approval each time, which is slower but safe while the flow is new.
- The directory is only as current as its sources; "listed as of" makes the age visible.
- The research repo stays private; the site doesn't link to it or name it.

**This would be wrong if** a group objects to being listed at all, or a "public" source turns
out to have been private. Either way, remove the entry first and investigate after.

## Alternatives considered

- **Publish the partner build (with group addresses and EINs).** Rejected: 12 organization
  addresses look personal, and EINs add nothing for visitors.
- **Move collection into this repo.** Rejected for now: it would bring Private source files
  and tools into a public-facing repo.
- **Show all 131 channels with "not yet checked" labels.** Deferred: active only until more are
  checked.
