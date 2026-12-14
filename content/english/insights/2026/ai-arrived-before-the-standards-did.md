---
title: "AI Arrived Before the Standards Did"
meta_title: "AI Arrived Before the Standards Did — provenance for emergency data"
description: "Every emergency data standard assumes a human wrote the message. That stopped being true. The fix is a small provenance record, bound inside the signature, profiled from work that already exists — not a new standard."
date: 2026-11-27T09:00:00-08:00
archive: ["2026", "2026-11", "2026-11-27"]
image: "images/insights/2026/ai-provenance-signed-envelope.png"
authors: "John Cornelison"
categories: ["Standards", "AI"]
tags: ["AI", "provenance", "CAP", "NIEM", "EDXL", "alerting", "architecture"]
topics: ["standards", "ai"]
keywords: ["AI provenance", "Common Alerting Protocol", "machine-generated alerts", "emergency data standards", "human review"]
draft: false
---

The comment record closed on September 29 on an FCC proposal to require that every
emergency alert be authenticated before it is transmitted. As of late November, the
Commission has not acted on it. It is the right proposal. It also exposes something the rest of
emergency management data has not caught up with: authentication is coming for alerts, and
for nothing else.

In September I audited the standards archive I have accumulated over years of emergency
management technology work — a little over seven thousand files. The finding that mattered
most was not a stale version or a dead committee. It was an assumption.

Every emergency data exchange standard on that shelf — CAP, the EDXL family, EIDO, the NIEM
emergency management domain, NFIRS, the ICS forms underneath all of it — was written
assuming that a human authority asserted the content. As far as I can find, not one of
them has a place to say *a machine produced this*.

That assumption was correct when those standards were written, roughly 2004 to 2013. It is
not correct now. And the gap it leaves is not a minor omission. It is the load-bearing one.

## Where AI already is

This is not speculative.

At the [2025 CAP Implementation Workshop](https://cap-workshop.alert-hub.org/2025/report.pdf)
in Rome, a session on AI in alerting described automatic alert-message generation,
automated channel and zone selection, and automatic updating of CAP alerts. The position
it landed on was sensible: AI is "a force multiplier rather than a substitute for human
judgement," and "human validation remains essential."

In December 2025, Europe's scientific advice mechanism published a
[rapid evidence review on AI in emergency and crisis management](https://research-and-innovation.ec.europa.eu/news/all-research-and-innovation-news/artificial-intelligence-has-potential-improve-emergency-and-crisis-management-struggles-interpret-2025-12-11_en),
requested by the EU's Emergency Response Coordination Centre. It found AI excels at
standardized, data-heavy tasks — early-warning monitoring, damage assessment, social media
processing — and struggles with complex context and novel situations lacking training data.
It called for benchmarks, guidelines and codes of conduct, and for keeping humans at the
center of decisions.

OCHA's [*State of Open Humanitarian Data 2026*](https://centre.humdata.org/the-state-of-open-humanitarian-data-2026/)
reports AI crawler traffic on the Humanitarian Data Exchange climbing from 2.6 percent of
verified bot requests in January 2025 to more than 10.1 percent by the end of that
September — enough to distort measurement of human use.

And in December 2025, OASIS approved NIEM Model 6.0 under the banner of
[AI-ready data interoperability](https://www.oasis-open.org/2025/12/09/oasis-approves-two-niemopen-standards-to-advance-ai-ready-data-interoperability/).

So models are drafting alerts, classifying damage and reading humanitarian data at scale,
and NIEM — the vocabulary much of U.S. public-safety data exchange is built on — has
repositioned itself around machine consumption. Meanwhile, the wire formats that carry emergency information
cannot express the most basic fact about any of it.

## Seven gaps

**1. Nothing records machine authorship or human review.** Rome asserted human validation
as a principle. There is no mechanism to record it. Nothing in CAP, EDXL, EIDO or NIEM EM
distinguishes:

- a human wrote this
- a model drafted it and a named human approved it
- a model generated and released it automatically
- a number in this record is a model's estimate, not a measurement

A downstream aggregator, a broadcaster, a partner agency or a member of the public cannot
tell which one they are looking at. This is the largest gap in the field, and the cheapest
to fill.

**2. Authentication is arriving for alerts and nowhere else.** The FCC's
[June 2026 Further Notice (FCC 26-38)](https://www.federalregister.gov/documents/2026/07/31/2026-15600/wireless-emergency-alerts-the-emergency-alert-system-modernization-of-the-nations-alerting-systems)
seeks comment on requiring authentication of all alerts before transmission — today, EAS
participants must reject a CAP message with an *invalid* signature but may still pass one
with *no* signature — and on a universal alert message ID. Good. But situation reports,
resource requests, damage assessments and shared map layers are all easier to fabricate
than an alert, all cross organizational trust boundaries, and none of them are getting an
authentication regime. Mutual aid is a federated architecture. Every crossing is an
unauthenticated assertion.

**3. There are no evaluation baselines.** The European review's call for benchmarks names
the question a purchasing official should be asking and cannot answer: *is this model any
good at this task, compared to what?* No standards body currently owns that agenda.

**4. Reform is proceeding without a data model.** The
[FEMA Review Council's May 2026 final report](https://www.dhs.gov/sites/default/files/2026-05/26_0507_fema%20review%20council_final%20report.pdf)
proposes shifting more responsibility to states and tribes, including a parametric funding
model that would release money on preset severity triggers. The House's
[FEMA Act (H.R. 4669)](https://www.congress.gov/bill/119th-congress/house-bill/4669) —
approved in committee 57–3 in September 2025 but, as of July 2026,
[still without a floor vote](https://www.eenews.net/articles/graves-larsen-renew-push-for-fema-overhaul-bill/)
— would make FEMA an independent, cabinet-level agency. A new administrator,
[Cameron Hamilton, was confirmed in August](https://www.eenews.net/articles/fema-overhaul-now-likely-as-agency-gets-new-leader-backed-by-congress/)
and is expected to act on the Review Council's recommendations. Per the Congressional Research
Service, neither [the report](https://www.everycrsreport.com/reports/IN12693.html) nor
[the bill](https://www.everycrsreport.com/reports/R48856.html) addresses information
exchange between agencies. If a parametric trigger is adopted, the measurement behind it
becomes one of the most consequential data standards in U.S. emergency management
overnight — and nobody is specifying it.

**5. The place layer is eroding.** In OCHA's same report, year-on-year availability of
up-to-date baseline population data fell 45 percent across the crises it tracks, and
administrative boundaries fell 28 percent. A retrieval-augmented system answers with
whatever boundary set it retrieved, and nothing in that retrieval path currently carries
an as-of date.

**6. Machine consumption is operational reality without operational controls.** Anything
published openly is now crawled at volume and used as grounding material. Licensing
signals, provenance metadata and machine-readable terms have become functional
requirements. Few emergency data publishers attach them.

**7. Permissiveness, not absence, is the failure mode.** CAP's problem is a permissive
core and proliferating profiles. EDXL's problem is good standards that few implement.
Neither is fixed by writing more schema. An AI interoperability problem answered with a new
standards effort will produce another well-designed, dormant specification — unless it
comes with a forcing function.

## The design: a small record, profiled, inside the signature

"We need provenance" is a sentence everyone agrees with and nobody implements. So here is
the smallest version I think is honest.

**The record is four things.** Origin (human, machine-assisted, machine-generated). Review
(approved by a named human authority, or not). Producer (what system, what version, what
model). Estimates (which values are modeled rather than observed, by what method, at what
confidence).

In a JSON exchange — EIDO, an internal situation report, an API response — it looks like
this:

```json
"provenance": {
  "origin": "machine-assisted",
  "review": {
    "status": "approved",
    "by": "Duty Officer, Example County EOC",
    "at": "2026-11-09T14:05:00-08:00"
  },
  "producer": { "system": "sitrep-drafter", "version": "2.3", "model": "example-model-2026-06" },
  "estimates": [
    { "path": "/damage/structuresAffected", "method": "imagery-classifier 1.4", "confidence": 0.71 }
  ]
}
```

In CAP it needs no schema change at all. CAP 1.2 already carries named parameters, and
national CAP profiles already define their own namespaced ones:

```xml
<parameter>
  <valueName>provenance:origin</valueName>
  <value>machine-assisted</value>
</parameter>
<parameter>
  <valueName>provenance:review</valueName>
  <value>approved; Duty Officer, Example County EOC; 2026-11-09T14:05:00-08:00</value>
</parameter>
```

Five decisions sit behind that shape, and they are the part worth arguing about.

**Additive and optional, not a new version.** Every existing parser keeps working. The
cost is that optional fields get ignored — which is why the forcing function matters more
than the schema (below).

**Inside the signed payload, not beside it.** Provenance without authentication is just
another unverifiable claim. Put the record inside the alert and the same signature the FCC
proposal would require covers it. A "human-approved" flag that can be stripped or forged in
transit is worse than none, because people will trust it.

**Recorded at creation, never reconstructed.** Provenance cannot be recovered after the
fact. An alert issued today without it is permanently unattributable. That asymmetry — a
small cost now against an unanswerable question later — is the whole case for doing this
before a standards body does.

**Origin per object, confidence per value.** Whether a model drafted a situation report is
a property of the report. Whether a damage count is estimated is a property of one number.
Collapsing those into a single flag is how you end up with "AI-assisted" stamped on
everything and meaning nothing.

**Profile, don't invent.** This is the decision I changed my mind on. Cross-industry
provenance work already exists: the OASIS Data Provenance Standards TC — the same standards
body that holds CAP and EDXL — put its
[Data Provenance Metadata 1.0 out for public review](https://www.oasis-open.org/2026/05/18/invitation-to-comment-on-dps-tcs-data-provenance-metadata-version-1-0-csd01/)
in May 2026. [C2PA](https://c2pa.org/) is the backbone for signed media, which is exactly
right for drone footage and damage photos. And the EU AI Act's
[Article 50](https://digital-strategy.ec.europa.eu/en/factpages/quick-facts-transparency-rules-ai-systems)
has required machine-readable marking of AI-generated content since August 2, 2026. What
none of them say is what provenance *means* for an alert, a situation report or a resource
request — "was this machine-drafted and human-approved before release." That is an
emergency management profile, not a new standard. It is smaller, more credible, and
something a practitioner community can actually land. Mapping the four fields onto the DPS
vocabulary is the next piece of work, and I haven't finished it.

**What would make this wrong.** Three things. If review becomes universal and perfunctory,
the review field says "approved" on everything and carries no signal — the record needs
the reviewer's identity to stay meaningful. If the DPS vocabulary already expresses review
semantics well enough, an EM profile adds a layer nobody needs; that is worth finding out
before building one. And if machine drafting becomes so pervasive that "a human wrote
this" is the rare case, the valuable field inverts — what matters is who approved, not who
typed.

## Three things worth doing

**If you operate:** start recording, internally, whether emergency information was
machine-drafted and who reviewed it. No standard requires it. You will be asked eventually,
and you cannot answer for the past.

**If you build:** put an origin-and-review structure in your data model in the next
release, inside whatever you sign, and emit it in your exports. Document it publicly. If
two or three vendors converge on something similar independently, that convergence *is*
the standard, and it will be formalized faster than any committee process could produce
it.

**If you have standing in a standards body:** the venue for an emergency management
provenance profile is OASIS — alongside the DPS work, and with the
[NIEM emergency management domain](https://www.niem.gov/communities/emergency-management)
as the natural second home. As far as I can determine, nobody has proposed one.

The technology arrived first. It usually does. The useful response is not to wait for the
standard, and not to complain that it is missing. It is to build the smallest honest
version of it now, in the open, so that when the standard comes there is something real
to standardize.

---

## Sources

- 2025 CAP Implementation Workshop report, Rome, 21–23 October 2025 — <https://cap-workshop.alert-hub.org/2025/report.pdf>
- European Commission, *AI has potential to improve emergency and crisis management but struggles to interpret complex contexts* (SAM/SAPEA rapid evidence review, 11 December 2025) — <https://research-and-innovation.ec.europa.eu/news/all-research-and-innovation-news/artificial-intelligence-has-potential-improve-emergency-and-crisis-management-struggles-interpret-2025-12-11_en>; full report — <https://scientificadvice.eu/scientific-outputs/artificial-intelligence-in-emergency-and-crisis-management-rapid-evidence-review-report/>
- OCHA Centre for Humanitarian Data, *The State of Open Humanitarian Data 2026* (pp. 7, 10) — <https://centre.humdata.org/the-state-of-open-humanitarian-data-2026/>
- OASIS, *OASIS Approves Two NIEMOpen Standards to Advance AI-Ready Data Interoperability* (9 December 2025) — <https://www.oasis-open.org/2025/12/09/oasis-approves-two-niemopen-standards-to-advance-ai-ready-data-interoperability/>
- FCC 26-38, Further Notice of Proposed Rulemaking, *Modernization of the Nation's Alerting Systems* (adopted 25 June 2026; Federal Register 31 July 2026) — <https://www.federalregister.gov/documents/2026/07/31/2026-15600/wireless-emergency-alerts-the-emergency-alert-system-modernization-of-the-nations-alerting-systems>
- FEMA Review Council, Final Report (May 2026) — <https://www.dhs.gov/sites/default/files/2026-05/26_0507_fema%20review%20council_final%20report.pdf>; CRS Insight IN12693 — <https://www.everycrsreport.com/reports/IN12693.html>
- H.R. 4669, FEMA Act of 2025 — <https://www.congress.gov/bill/119th-congress/house-bill/4669>; CRS R48856 — <https://www.everycrsreport.com/reports/R48856.html>; Bipartisan Policy Center comparison (26 May 2026) — <https://bipartisanpolicy.org/issue-brief/fema-reform-comparing-the-review-councils-recommendations-and-congressional-proposals/>; E&E News, *Graves, Larsen renew push for FEMA overhaul bill* (16 July 2026) — <https://www.eenews.net/articles/graves-larsen-renew-push-for-fema-overhaul-bill/>; E&E News on Cameron Hamilton's confirmation (August 2026) — <https://www.eenews.net/articles/fema-overhaul-now-likely-as-agency-gets-new-leader-backed-by-congress/>
- OASIS, invitation to comment on Data Provenance Metadata Version 1.0 CSD01 (18 May 2026) — <https://www.oasis-open.org/2026/05/18/invitation-to-comment-on-dps-tcs-data-provenance-metadata-version-1-0-csd01/>
- C2PA — <https://c2pa.org/>
- European Commission, *Quick facts: transparency rules for AI systems* (Article 50) — <https://digital-strategy.ec.europa.eu/en/factpages/quick-facts-transparency-rules-ai-systems>
- NIEM Emergency Management domain — <https://www.niem.gov/communities/emergency-management>

*John Cornelison is a software and AI architect who has worked on emergency
management technology, federal health IT interoperability and AI evaluation. He runs
Vashon Software and eoc.online.*
