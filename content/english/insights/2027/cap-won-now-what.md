---
title: "CAP Won. Now What?"
meta_title: "CAP Won. Now What? — the Common Alerting Protocol's success and its real problem"
description: "The Common Alerting Protocol is emergency management's one global standards success. Its problem now is not adoption but permissiveness — and the fix is to constrain, not extend."
date: 2027-01-06T09:00:00-08:00
archive: ["2027", "2027-1", "2027-1-6"]
authors: "John Cornelison"
categories: ["Standards"]
tags: ["CAP", "alerting", "IPAWS", "EAS", "WEA", "WMO", "profiles"]
topics: ["standards"]
keywords: ["Common Alerting Protocol", "CAP profile", "IPAWS", "alert authentication", "FCC 26-38", "Early Warnings for All", "MeteoAlarm"]
draft: true
---

The Common Alerting Protocol is the only emergency management data standard that can
fairly be called a global success. It is worth being precise about what that means,
because the shape of CAP's success tells you a lot about why the rest of the field's
standards did not travel as far — and its current problems are not the problems people
expect.

This is Part 2 of The Standards Shelf.
[Part 1](/insights/2026/the-standards-shelf-is-dusty/) audited a practitioner's standards
folder and found one standard thriving while its siblings sat unused. This is that
standard.

## The evidence that it won

CAP was
[endorsed at the World Meteorological Congress in 2023](https://wmo.int/media/magazine-article/common-alerting-protocol-milestones-of-early-warnings-all)
and now sits inside WMO Technical Regulations. WMO keeps a Register of Alerting
Authorities so that a CAP message's source can be checked. CAP is the technical
substrate of Early Warnings for All, the UN initiative to put every person on Earth under
an early warning system by 2027.

The [2025 CAP Implementation Workshop](https://cap-workshop.alert-hub.org/2025/report.pdf),
held in Rome that October, drew about 900 registered participants from 143 countries and
territories. In Africa, 20 countries are implementing the CAP Composer editing tool, 18 of
them already issuing alerts with it, and their alert volume went from 22 in 2023 to 456 in
2024. In Europe, MeteoAlarm aggregates warnings from 41 national meteorological and
hydrological services.

In the United States, CAP is the format IPAWS speaks, and
[FCC rules](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-A/part-11) require
broadcast EAS participants to receive CAP-formatted alerts from it.

No other standard in the emergency management data-exchange family is within an order of
magnitude of that.

Winning globally is not the same as reaching everyone, though. The Congressional Research
Service, [citing a 2020 GAO finding](https://www.everycrsreport.com/reports/R48363.html),
puts IPAWS coverage at about 70 percent of the U.S. population — the share covered by a
local alerting authority authorised to use it. It lists the cost of IPAWS-compliant
software, and of sustaining it after grant funding ends, among the reasons local
officials hold back. The standard won. The last mile is still open.

## Why it won

Three things CAP had that its siblings did not.

**A public.** CAP's output ends up on a phone in someone's hand. That creates political
attention, and political attention creates regulators willing to make rules and budgets
willing to fund implementation. EDXL-SitRep's output ends up in a duty officer's
workflow. Nobody's constituent complains about a missing situation report.

**A regulator.** The FCC required CAP handling. Mandates are what turn a good standard
into a deployed one. This is not a subtle finding and the field keeps rediscovering it.

**A narrow job.** CAP describes one thing: a warning about a hazard, with a geography, a
severity, an urgency, a certainty and an expiry. It does not attempt to model an
organisation, a resource state machine, a command structure or an operational period. It
is small enough to implement in an afternoon and small enough to argue about
productively.

## The problem is now permissiveness

Here is the part that surprises people who have not been close to it recently. CAP's
central interoperability problem is not that too few systems implement it. It is that
the standard is loose enough that two conforming implementations may not interoperate.

The 2025 workshop report puts it plainly: CAP's documentation is solid, but "the
standard is permissive — this allows many different implementations and creates
interoperability challenges for third-party integrators." It singles out administrative
area geocodes and complex polygons as a source of trouble. Profiles proliferate — a
Canadian profile, EU-Alert, national profiles, agency profiles — each reasonable on its
own terms.

Aggregators absorb the cost. MeteoAlarm's answer to 41 national feeds was to write its
own CAP Profile (now v2.0), which fixes the critical parameters and leaves room for
country-specific detail. That is integration work a tighter standard would have saved.
The workshop's recommendations point the same way: standardise implementation rules,
improve geocoding standardisation, strengthen feed reliability. Not one of them proposes
extending the schema. The direction of travel is to *constrain*, not to add.

This is a general lesson and I will keep returning to it in this series. The field's
instinct when interoperability fails is to write another standard. CAP's experience says
the more common failure is a standard that is fine and a profile space that is
unmanaged.

**What would make this wrong.** Profiles are also how CAP fits many different national
legal regimes, and that flexibility is part of why it won. Constrain too hard and you get
a standard that is interoperable and adopted by fewer countries. The right reading is
probably not "fewer profiles" but "profiles that declare themselves and can be validated
against" — which is a tooling problem more than a standards problem.

**Practical consequence for anyone specifying software:** stop writing "must support
CAP." Here is the difference:

| Weak requirement | Strong requirement |
| --- | --- |
| Must support CAP | Must support CAP v1.2 conforming to *[named profile and version]* |
| Must receive CAP alerts | Must validate incoming alerts against that profile and log failures, with the reason |
| Must support geographic targeting | Must state which area forms it emits and accepts (polygon, circle, geocode), and what it does with the ones it can't resolve |
| Must interoperate with partners | Must name the partner feeds tested against, and provide the test results |

## What is coming: authentication and identity

The most consequential near-term development is not from OASIS. It is from the FCC.

In June 2026 the Commission adopted a
[Report and Order and Further Notice (FCC 26-38)](https://www.federalregister.gov/documents/2026/07/31/2026-15600/wireless-emergency-alerts-the-emergency-alert-system-modernization-of-the-nations-alerting-systems).
The [Order](https://www.wiley.law/alert-FCC-Adopts-New-Rules-to-Modernize-Emergency-Alert-System-and-Seeks-Comment-on-Additional-Changes)
imposes three cybersecurity requirements on EAS participants — change default passwords
or use strong passwords or other authentication measures, promptly install security
patches and firmware updates, and use a firewall or network segmentation to limit remote
management access — with compliance due 60 days after Federal Register publication.

The Further Notice seeks comment on, among other things:

- **authenticating every alert before it is transmitted**
- **a universal alert identifier** to detect and block duplicates
- using the detailed location information already in CAP messages for EAS geotargeting
- recognisable symbols for alert types
- software-based EAS processing instead of dedicated hardware
- retiring the 90-character version of wireless emergency alerts

The first two are the structural ones. Mandatory alert authentication and a universal
alert identifier would change what a CAP message *is* in U.S. practice — from a document
whose authority derives from the channel it arrived on, to a document that carries its
own proof. The comment record closed on September 29; the Commission has not yet acted.

That is a rational response to a world where producing a convincing fake alert has
become cheap. It is also, so far, being solved only for alerts.
[Part 7](/insights/2026/ai-arrived-before-the-standards-did/) of this series takes up
what that leaves out — situation reports, resource requests and damage assessments get
no such regime — and the gap next to it: nothing in CAP can say whether an alert was
written by a person, drafted by a model and approved by a person, or released by a model
on its own. The Rome workshop called human validation essential. The wire format has no
place to record it.

If alert authentication does advance, that is the moment to ask for authorship
provenance alongside it. Proving *who* sent an alert and recording *what produced it*
want the same plumbing, and one of them is being built right now.

## What to do about it

If you operate alerting:

- Know which profile you emit and which you accept, and validate against it
- Watch what the FCC does with the Further Notice; alert authentication is the item that
  will affect your equipment
- Start recording, internally, whether an alert was machine-drafted and who approved it —
  even if no standard asks you to yet. You will be asked eventually, and reconstructing
  it later is impossible

If you build software:

- Build to a named profile, never to bare CAP
- Leave room in the alert record for an authentication envelope and a stable universal
  identifier. Both are visibly coming
- Carry an authorship-and-review field of your own now;
  [Part 7](/insights/2026/ai-arrived-before-the-standards-did/) sketches one

---

*Coming in this series: **Ratified, Rarely Implemented** — what happened to the rest of
the EDXL family.*

## Sources

- WMO, *Common Alerting Protocol: milestones of Early Warnings for All* — <https://wmo.int/media/magazine-article/common-alerting-protocol-milestones-of-early-warnings-all>
- Report of the 2025 CAP Implementation Workshop and Training, Rome, 21–23 October 2025 — <https://cap-workshop.alert-hub.org/2025/report.pdf>
- 47 CFR Part 11, Emergency Alert System — <https://www.ecfr.gov/current/title-47/chapter-I/subchapter-A/part-11>
- Congressional Research Service, R48363, *IPAWS: Primer and Issues for Congress* (15 January 2026) — <https://www.everycrsreport.com/reports/R48363.html>
- FCC 26-38, Report and Order and Further Notice of Proposed Rulemaking (adopted 25 June 2026; Federal Register 31 July 2026) — <https://www.federalregister.gov/documents/2026/07/31/2026-15600/wireless-emergency-alerts-the-emergency-alert-system-modernization-of-the-nations-alerting-systems>; full text — <https://docs.fcc.gov/public/attachments/FCC-26-38A1.pdf>
- Wiley, *FCC Adopts New Rules to Modernize Emergency Alert System and Seeks Comment on Additional Changes* (13 July 2026) — <https://www.wiley.law/alert-FCC-Adopts-New-Rules-to-Modernize-Emergency-Alert-System-and-Seeks-Comment-on-Additional-Changes>

*John Cornelison is a software and AI architect who has worked on emergency
management technology, federal health IT interoperability and AI evaluation. He runs
Vashon Software and eoc.online.*
