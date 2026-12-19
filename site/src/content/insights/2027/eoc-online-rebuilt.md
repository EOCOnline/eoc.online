---
title: "eoc.online, Rebuilt: A Starting Point, Not a Blog"
meta_title: "eoc.online, rebuilt — a practitioner-first starting point for local EOCs"
description: "eoc.online has a new design and a new focus: a short, checked guide to the resources, directories and field notes that help people run small and mid-sized emergency operations centers."
date: 2027-01-02T09:00:00-08:00
draft: true
authors: John Cornelison
categories:
  - eoc.online
tags:
  - eoc.online
  - site news
topics:
  - EOC operations
  - data and technology
---

<!-- DRAFT for John. Publish on cutover day: set `date` to that day and `draft: false`.
     Check the counts below against the live build the morning it runs. -->

For most of its life, eoc.online looked like a software project with a blog attached. The home
page talked about our own tools. Behind it sat more than 400 posts going back to 2010, four
overlapping sets of tags, and very little that a busy emergency manager could use on a first
visit.

The new site starts from a different question: **what does someone staffing or supporting a
local EOC need, and where is it already done well?**

## What changed

**A new focus.** eoc.online is now meant to be the practical starting point for people who
run and staff small and mid-sized EOCs: counties, cities, tribes, islands, special districts.
Mostly that means pointing, clearly and honestly, at other people's good work. Each resource
says what it is, who it is for, why it is worth your time, and when someone last checked it.

**A neutral voice.** This is not a vendor site. Where I write about tools I have built or
worked on, the post says so.

**New ways in.** You can now start by **role** (EM director, EOC section staff, PIO, GIS/IT,
volunteer coordinator, elected official), by **topic** (twelve of them, from alerts and
warnings to mass care) or by **hazard** (fifteen, from earthquake to cyber). One small, fixed
vocabulary replaces the four sprawling ones.

**Directories you can use.** The preparedness channels directory (131 entries: alert sources,
news lists and official feeds) and the local disaster groups directory (368 entries) are now
public, with filters that work from the keyboard. They list organizations, never private
individuals.

**A briefing.** A short set of picks, each with one plain sentence on why it matters to a
local EOC, published here with an RSS feed. There is no email list and no promised schedule,
so it can pause in a busy season without letting anyone down.

**The archive stays.** The older posts are still here at their old addresses, and the images
that went missing in earlier moves have been restored.

## Under the hood

The site moved from Hugo to Astro and runs on Cloudflare. In practice that means it is faster,
it has a real dark mode, there is a skip-to-content link and site search, and the directories
and the role, topic and hazard pages are built from structured data. So when a resource
changes, it changes in one place.

Accessibility is a requirement, not a polish step. Many of the people this site is for will
soon need their own public web content to meet WCAG 2.1 AA under the ADA Title II rule
<!-- VERIFY current deadlines before publishing -->, and a site that offers guidance on that
had better meet the bar itself.

## What's next

- **The resource directory grows** from a handful of entries to a few hundred, starting with
  FEMA and EMI, Ready.gov, PreventionWeb, NWS, USGS, NACCHO, the Natural Hazards Center, IAEM,
  NEMA, state EM agencies, CERT, VOAD and amateur radio.
- **Guides** arrive, starting with practical accessibility help for emergency management web
  content, plus refreshed job aids.
- **The Standards Shelf** series continues. Part 1, [The Standards Shelf Is
  Dusty](/insights/2026/the-standards-shelf-is-dusty/), and Part 7, [AI Arrived Before the
  Standards Did](/insights/2026/ai-arrived-before-the-standards-did/), are already up.

## Help wanted

If you know a resource that belongs here, or spot one that is wrong or out of date, please
[tell me](/contact/). Every entry carries a last-checked date for a reason: this only stays
useful if it stays current.

Start with [Start here](/start-here/), or just pick your role on the home page.
