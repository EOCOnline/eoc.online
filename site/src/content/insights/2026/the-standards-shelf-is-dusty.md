---
title: "The Standards Shelf Is Dusty"
meta_title: "The Standards Shelf Is Dusty — auditing an emergency management standards collection"
description: "An audit of a practitioner's standards folder: NFPA 1600 is retired, EIDD is superseded, NIEM is format-agnostic, ISO has an emergency management subcommittee — and CAP thrives while its EDXL siblings sit unused."
date: 2026-12-16T09:00:00-08:00
archive: ["2026", "2026-12", "2026-12-16"]
authors: "John Cornelison"
categories: ["Standards"]
tags: ["NFPA 1660", "EIDO", "NIEM", "ISO", "EMAP", "CAP", "EDXL"]
topics: ["standards"]
keywords: ["emergency management standards", "NFPA 1660", "EIDO", "NIEM 6.0", "ISO/TC 292/SC 1", "EMAP", "Common Alerting Protocol", "EDXL"]
draft: false
---

I have a folder called `Stds`. Most people who have worked in emergency management
technology for any length of time have one. Mine has 7,152 files in it, about 345
bookmarked URLs, 76 PDFs, and a complete source checkout of a .NET reference
implementation whose hosting site no longer exists.

I built it between roughly 2018 and 2024, and I had not audited it properly since. In
September I did. The exercise turned out to be more useful than I expected, and not
because of what was in the folder. It was useful because of the distance between what the
folder says is true and what is true now.

This is the first post in a series about that distance.

## What a practitioner's standards collection actually looks like

Mine sorts into layers by vintage.

The bulk is 2018 to 2021. OASIS EDXL specifications, organised by subcommittee, which is
itself a useful artifact — the folder names are a written-down map of what the field
decided it needed: distribution, resource messaging, hospital availability, situation
reporting, patient tracking, client tracking, a reference information model. NIMS
standards lists from 2008 and 2009. IEEE 1512. NFIRS entity-relationship diagrams from
2005. NAPSG information-sharing guidance. REMS and EOP ASSIST. PULSE. ESAR-VHP. The
Disaster Information Reference Library.

Then a burst in March through June 2024, almost entirely NIEM, the OASIS Emergency
Management TC, the Sendai Framework and critical infrastructure policy.

Then, in 2026, three bookmarks from the U.S. Chamber Foundation. That is it.

So: a well-organised snapshot of the U.S. emergency data-exchange world as it stood
around 2021, with a partial 2024 top-up. That is not a criticism of past me. It is a
fair description of how most working collections age — you add things when you are
actively working a problem, and the folder stops when the project does.

## What moved while I was not looking

Here is what an audit turns up.

**NFPA 1600 does not exist anymore.** It was folded into
[**NFPA 1660**](https://www.nfpa.org/news-blogs-and-articles/blogs/2024/04/25/what-is-the-new-nfpa-1660),
*Standard for Emergency, Continuity, and Crisis Management: Preparedness, Response, and
Recovery*, 2024 edition. If you are citing NFPA 1600 by number in a plan or a proposal,
you are citing a retired designation. My folder does not contain either document.

**The EIDD in my folder is superseded.** The 2017 APCO/NENA Emergency Incident Data
Document has been replaced by the
[**Emergency Incident Data Object (EIDO)**](https://www.nena.org/news/584569/NENA-Releases-ANSI-Approved-Emergency-Incident-Data-Object-EIDO-Standard.htm)
— JSON instead of XML, ANSI-approved, built with hundreds of NIEM elements — and NENA
published
[**NENA-STA-024.1.1-2025**](https://cdn.ymaws.com/www.nena.org/resource/resmgr/standards/NENA-STA-024.1.1-2025_EIDO_C.pdf)
covering conveyance of EIDOs between NG9-1-1 systems. This is the standard by which
incident data will actually arrive from the 9-1-1 side, and it is funded, mandated and
maintained in a way that very little else in my folder is.

**NIEM is not what my folder says it is.** In December 2025 OASIS
[approved **NIEM Model v6.0** and **NIEM Naming and Design Rules v6.0**](https://www.oasis-open.org/2025/12/09/oasis-approves-two-niemopen-standards-to-advance-ai-ready-data-interoperability/)
as OASIS Standards. NIEM is no longer an XML-schema-and-IEPD proposition. It is
format-agnostic — XML, JSON *and* RDF — with knowledge graph support, and OASIS is
explicitly framing that as making the data AI-ready. A command-line tool translates
between the formats. That is a different animal from the NIEM in my 2024 bookmarks, and
it changes the calculus for anyone deciding whether alignment with NIEM is worth the cost.

**ISO stood up a dedicated emergency management subcommittee.**
[ISO/TC 292/SC 1](https://www.iso.org/committee/9918350.html) was established in 2023,
with its secretariat at DIN in Germany and 27 participating countries. ISO's catalogue
lists ten published standards and four more in development. Its three working groups
are warning systems, cascading event management, and overview and framework. Nothing in
my folder mentions ISO at all.

**EMAP has a revision coming.** The
[Emergency Management Standard](https://emap.org/emergency-management-standard/) in force
is ANSI/EMAP 5-2022, and EMAP has said it expects to publish 5-2026, the product of its
2022–2026 review cycle, in January 2027. Also absent from my folder entirely, which is a
little embarrassing given that EMAP accreditation is the thing many emergency management
programmes actually get assessed against.

Here is the short version, for anyone who wants to check their own citations:

| If your document cites… | It now means… | What to do |
| --- | --- | --- |
| NFPA 1600 | Retired; folded into NFPA 1660 (2024) | Cite NFPA 1660 |
| APCO/NENA EIDD (2017) | Superseded by EIDO; conveyance in NENA-STA-024.1.1-2025 | Cite EIDO for 9-1-1 incident data |
| NIEM as "XML schemas and IEPDs" | NIEM 6.0: XML, JSON or RDF | Re-check the cost of alignment |
| ISO 22320 and its siblings, as stray standards | A family under ISO/TC 292/SC 1 | Watch SC 1's warning and cascading-events work |
| EMAP EMS 5-2022 | Still in force; 5-2026 expected January 2027 | Keep 5-2022; re-check in early 2027 |

## The bigger gap is what was never there

Stale versions are the easy finding. The more useful one, and the one I changed my mind
about while doing this, is what the folder never held at all. A second pass for whole
domains I had missed found three that matter more to a working EOC than anything that
went stale.

**The 9-1-1 side's map.** NENA's
[NG9-1-1 GIS Data Model](https://www.nena.org/news/725196/Publication-Announcement-of-NENAs-Standard-for-NG9-1-1-GIS-Data-Model.htm)
(NENA-STA-006.3, a 2026 edition) defines road centrelines, address points and service
boundaries. Counties already maintain that data, and maintain it well, because 9-1-1 call
routing depends on it. It is the local geography somebody is actually paid to keep
current.

**Shelter data.** I went looking for the open exchange standard for shelter status and
could not find one. There is no EDXL equivalent. The national picture lives in the
FEMA/Red Cross National Shelter System, which is a system, not a format anyone else
implements. For an EOC that spends a disaster's second week on mass care, that absence
matters more than any version number.

**Weather and hazard data.** The WMO's
[WIS 2.0](https://community.wmo.int/site/knowledge-hub/programmes-and-initiatives/wmo-information-system-wis/guidance-transition-from-gtswis1-wis2)
went live on 1 January 2025 and is replacing the decades-old Global Telecommunication
System. It moves the world's weather data over a publish-and-subscribe message queue with
open APIs for discovery. That is worth its own post later in the series.

None of those three were on my shelf, and none of them are emergency management standards
in the narrow sense. That is the point: the standards an EOC depends on increasingly come
from the neighbours — 9-1-1, mass care, meteorology — not from the emergency management
committees.

## What did not move, and that is the more interesting finding

The [OASIS Emergency Management Technical Committee](https://www.oasis-open.org/committees/emergency/)
still exists. It is not dead — it put an
[Event Terms List lookup table and user's guide](https://groups.oasis-open.org/discussion/invitation-to-comment-on-emergency-management-tcs-event-terms-list-ends-february-6-2026-1)
out for public review this past winter. But its recent output is vocabulary and guidance
notes. The exchange standards in my folder have not had a new version in years.

Meanwhile, the one standard that committee maintains which has genuine global adoption —
the Common Alerting Protocol — is thriving. It is
[endorsed in WMO Technical Regulations](https://wmo.int/media/magazine-article/common-alerting-protocol-milestones-of-early-warnings-all).
The [2025 CAP Implementation Workshop](https://cap-workshop.alert-hub.org/2025/report.pdf)
drew around 900 registered participants from 143 countries and territories to Rome in
October 2025. It is the technical backbone of the UN's push to put every person on Earth
under an early warning system by 2027.

CAP is doing fine. EDXL-RM, EDXL-SitRep, EDXL-HAVE, EDXL-TEP — all ratified, all sound,
all largely unimplemented in state and local EOCs. The resource requests and situation
reports in your county move through a WebEOC board, a state template, a spreadsheet and
email. They do not move through EDXL.

That divergence — one standard from a family succeeding enormously while its siblings
sit unused — is worth a whole post, and it gets one.

## Why this is worth your time

Two reasons.

The first is practical. If you write plans, specs, grant applications or procurement
language that cite standards, some of your citations are stale, and a few of them point
at documents that have been retired or replaced. Auditing a standards folder is a
half-day of work and it will change something you are currently writing.

The second is that the shape of the drift tells you something. The stale parts of my
folder are not randomly distributed. What went quiet is the U.S. data-exchange
standards work of the 2000s and 2010s — carefully designed XML schemas for
machine-to-machine exchange between emergency management organisations. What is alive is
alerting, health and 9-1-1 data, international early warning, and semantic data models
that have been reworked to feed knowledge graphs and AI systems.

That is not an accident. Alerting had a public with a phone in its pocket and a
regulator willing to make rules. NG9-1-1 had a funded modernisation programme. NIEM had
a federal mandate and then a genuine open-source second life. EDXL had a good design and
no forcing function.

**What would make this reading wrong.** Dormant on the public record is not the same as
unused. EDXL could be living inside vendor products and state systems that never
announce it, in which case the problem is visibility, not adoption. If you run EDXL in
production, I would like to hear about it — it would change the argument of the next
few posts.

And underneath all of it, something has changed about what interoperability is *for*.
The EDXL family was designed for one system to send a structured message to another
system so a human could read it. That is not the dominant consumption pattern anymore.
Increasingly the consumer is a model — summarising, classifying, prioritising, drafting.
No standard in my folder has anything to say about that. Not one of them has a field
that says *a machine wrote this*.

[Part 7](https://eoc.online/insights/2026/ai-arrived-before-the-standards-did/) of this series takes that
up. Part 2 starts with the standard that won.

---

*Coming in this series: **CAP Won. Now What?***

## Sources

- NFPA, *What is the new NFPA 1660?* (25 April 2024) — <https://www.nfpa.org/news-blogs-and-articles/blogs/2024/04/25/what-is-the-new-nfpa-1660>; NFPA 1660, 2024 edition — <https://www.nfpa.org/product/nfpa-1660-standard/p1660code/nfpa-1660-standard-for-emergency-continuity-and-crisis-management-preparedness-response-and-recovery-2024/166024>
- NENA, *NENA Releases ANSI-Approved Emergency Incident Data Object (EIDO) Standard* — <https://www.nena.org/news/584569/NENA-Releases-ANSI-Approved-Emergency-Incident-Data-Object-EIDO-Standard.htm>
- NENA-STA-024.1.1-2025, EIDO conveyance — <https://cdn.ymaws.com/www.nena.org/resource/resmgr/standards/NENA-STA-024.1.1-2025_EIDO_C.pdf>
- OASIS, *OASIS Approves Two NIEMOpen Standards to Advance AI-Ready Data Interoperability* (9 December 2025) — <https://www.oasis-open.org/2025/12/09/oasis-approves-two-niemopen-standards-to-advance-ai-ready-data-interoperability/>
- ISO/TC 292/SC 1, Emergency management — <https://www.iso.org/committee/9918350.html>
- EMAP, Emergency Management Standard — <https://emap.org/emergency-management-standard/>; standards review cycle 2022–2026 — <https://emap.org/wp-content/uploads/2024/05/Standards-Review-Cycle-and-Appeal-Process-2022-2026_Website-1.pdf>
- NENA, publication announcement for the NG9-1-1 GIS Data Model — <https://www.nena.org/news/725196/Publication-Announcement-of-NENAs-Standard-for-NG9-1-1-GIS-Data-Model.htm>
- WMO, guidance on the transition from GTS/WIS 1 to WIS 2.0 — <https://community.wmo.int/site/knowledge-hub/programmes-and-initiatives/wmo-information-system-wis/guidance-transition-from-gtswis1-wis2>
- OASIS Emergency Management TC — <https://www.oasis-open.org/committees/emergency/>; Event Terms List public review (closed 6 February 2026) — <https://groups.oasis-open.org/discussion/invitation-to-comment-on-emergency-management-tcs-event-terms-list-ends-february-6-2026-1>
- WMO, *Common Alerting Protocol: milestones of Early Warnings for All* — <https://wmo.int/media/magazine-article/common-alerting-protocol-milestones-of-early-warnings-all>
- 2025 CAP Implementation Workshop report, Rome, 21–23 October 2025 — <https://cap-workshop.alert-hub.org/2025/report.pdf>

*John Cornelison is a software and AI architect who has worked on emergency
management technology, federal health IT interoperability and AI evaluation. He runs
Vashon Software and eoc.online.*

