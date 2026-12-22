# SITE-0005: A faceted vocabulary mapped to existing EM lists, not a formal ontology

**Status:** accepted (John, 2026-12-21). Adopted with topics "animal care" and "positions and job aids" (added when an entry uses them) and an optional mission-area facet.
**Date:** 2026-12-21 · **Deciders:** John · **Supersedes:** —

## Context

`site/src/data/vocab.ts` holds three fixed lists (topics, hazards, roles) that tag directory
entries and posts; a term not on a list fails the build. The lists were drafted by hand and
marked "John to confirm". ROADMAP N3 asked whether an existing EM ontology or vocabulary
should shape them instead.

The survey (`D:\eoc.online\claude\research\ontologies-survey.md`, 2026-12-21) found:

- **No EM ontology is both current and fit for tagging web pages.** The domain ontologies
  (EMPATHI 2018, MOAC ~2012, the W3C incubator) are dormant research artefacts; BFO/CCO are
  upper-level models for data integration, far heavier than a site needs.
- **The data-exchange standards** (EDXL/CAP, NIEM, EIDD, HXL) describe messages between
  systems, not what a guide or tool is about. They are subjects for the Standards series.
- **A few authoritative lists are current, free and widely known**: the UNDRR–ISC Hazard
  Information Profiles (2025 edition, 281 hazards in 8 types, with identifiers), FEMA's Core
  Capabilities and mission areas, Community Lifelines (toolkit 2.1, 2023), the Emergency Support
  Functions, and NQS positions. Readers recognise them; none covers EOC practice itself, which is
  the site's niche.
- **schema.org** already gives the page-type vocabulary search engines and AI tools read.

## Decision

We will keep our own short, reader-facing labels, organised as **facets**, and record how each
term maps to the authoritative lists. We will not adopt a formal ontology.

1. **Topic facet** (our list) stays the main navigation. Add two topics from the ROADMAP list
   that the current vocabulary lacks: `animal care` and `positions and job aids`, once at least
   one entry uses each (same rule as directory batch 1). Each topic records its matching Core
   Capabilities, ESFs and Lifelines where they exist.
2. **Hazard facet** keeps the 15 plain-language hazards; each gets its HIP 2025 identifier and
   HIP type, so hazard pages can group by type and new hazards come from the HIP list.
3. **Mission area** (prevention, protection, mitigation, response, recovery) becomes an optional
   facet, from the National Preparedness Goal. It is derived from topics by default; an entry
   may override it.
4. **Role facet** unchanged; map roles to NQS positions where one exists.
5. **Resource type** values map to schema.org classes in the JSON-LD the site already emits
   (guide → `HowTo`/`CreativeWork`, tool → `SoftwareApplication` or `WebApplication`, course →
   `Course`, dataset → `Dataset`, journal → `Periodical`, organization → `Organization`,
   standard → `CreativeWork` with `additionalType`).
6. **Publish the vocabulary as SKOS JSON-LD** at `/vocab.json` (built from `vocab.ts`), with
   `skos:exactMatch` / `closeMatch` links to the HIP, Core Capability, ESF and Lifeline terms,
   and list it in `llms.txt`. Do this after John approves the mappings, not before.

Mappings live next to the terms in `vocab.ts` (or a sibling `vocab-mappings.ts`) so one file
stays the source of truth.

## Consequences

- No URL changes: existing topic and hazard slugs stay. New facets add pages; they don't move any.
- The build keeps failing on unknown terms, so the mappings can't drift silently.
- Cost: one session to write the mappings (about 20 topics × 3 FEMA lists, 15 hazards × HIP IDs),
  then small template changes for the mission-area facet and `/vocab.json`.
- If a formal model is ever wanted (for example for an AI tool over the directory), the SKOS file
  is the bridge: it can be loaded into an OWL/CCO setting without changing the site.
- Gaps stay ours to cover: EOC operations practice, community-based response, animal care,
  international models. These are also the site's editorial strengths.

## Open points (resolved 2026-12-21)

- NRF: FEMA's NRF page (updated 2026-10-13) still describes the 4th edition (2019); no newer edition found. The ESF list stands (14 in use; ESF 14 is superseded by the NDRF).
- ISO 22300: the current edition is ISO 22300:2025 (4th ed., November 2025; replaces 2021). Cite 2025.
- John agreed the two new topics and the mission-area facet (see Status).
- Mappings written 2026-12-21 in `site/src/data/vocab-mappings.ts`. John to review them before they are used on pages or in `/vocab.json`.
- HIP identifiers there come from the 8 May 2025 draft review; confirm each against the final 2025 release before publishing `/vocab.json`.
