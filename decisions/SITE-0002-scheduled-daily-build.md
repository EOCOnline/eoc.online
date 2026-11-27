# SITE-0002: Rebuild daily so future-dated posts publish themselves

**Status:** proposed (answers research-side question B6)
**Date:** 2026-11-27 · **Deciders:** John · **Supersedes:** —

## Context

`deploy.yml` only runs on a push to `main`, and Hugo leaves out posts dated in the future.
So a post scheduled for a date goes live only if somebody pushes on or after that date.

That has already failed once. Standards Shelf Part 7 was committed on 2026-11-08 for a
2026-11-09 06:00 PT publish (commit `76c9af1`). The commit was never pushed. On 2026-11-27
it is still not live, 18 days late, and the Workstreams row still reads "scheduled".

The research-side question B6 offered three ways out: (a) John pushes on the day; (b) a chat
session pushes on the day, which needs push credentials the device shell lacks; (c) a
scheduled rebuild.

## Decision

We will add a `schedule` trigger to `deploy.yml` that builds and deploys once a day at
14:30 UTC (06:30 PST / 07:30 PDT, just after the usual 06:00 PT publish time), alongside the
existing push trigger and a `workflow_dispatch` for manual runs. Publishing a post then means:
set its final `date`, set `draft: false`, commit, and push **any time before** that date.

## Consequences

- Scheduled posts go live on their date with nobody at a keyboard. A queue of finished posts
  can sit in `main` weeks ahead.
- Pushing `main` early no longer leaks a post: Hugo still hides it until its date.
- One build a day costs a few Actions minutes on a public repo; nothing on Cloudflare.
- A post appears up to ~30 minutes after its stated time. Fine for a blog.
- GitHub turns off scheduled workflows in a repo with no activity for 60 days. A regular
  posting cadence prevents that; if posting stops, re-enable it in the Actions tab.
- Anything pushed to `main` is now effectively released. Unfinished posts must stay
  `draft: true`, which is already the rule.
- The LinkedIn companion and the publishing-log row are still manual on the day.

**This would be wrong if** posts needed to go live at an exact minute, or if a bad build on a
schedule could take the site down. It can't: a failed build doesn't deploy, and the last good
deploy stays up.

## Alternatives considered

- **(a) John pushes on the day.** Already failed once; depends on memory and being at a PC.
- **(b) A Claude session pushes on the day.** Needs credentials in a cloud shell and a
  session that fires on time; more moving parts than a cron line.
- **Hourly build.** Finer timing, 24× the runs, no real benefit for a fortnightly blog.
- **Cloudflare Deploy Hook / cron Worker triggering a build.** Workable, but splits the
  deploy logic between two places. The GitHub schedule keeps it all in `deploy.yml`.
