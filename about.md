---
title: "About Brainsower Tools and how pricing works"
description: "Who publishes these tutorials, how pay-per-event pricing on Apify works, how to cap spending, and what these monitoring Actors do not do."
permalink: /about/
---

# About Brainsower Tools and how pricing works

**Report a problem.** Open an issue from the *Issues* tab of the Actor page on the Apify Store. For the example clients, open an issue in their repository.

## Who publishes this

This site is published by [Brainsower Solutions](https://brainsower.com/en/), an IT consulting company that builds and maintains these tools on the Apify Store. It is **not neutral**: every tutorial uses one of our own tools. We try to make each page useful on its own, and we say where a tool is **not** a good fit.

## How pricing works

All Actors use Apify's **pay-per-event** pricing: you pay for results (one new page, one new feed item, one PDF page, one page checked, one link verified…) and, for most Actors, for each source read, at the prices shown on the Actor page. Platform usage is included in these prices and there is no start fee. Costs are charged to **your Apify account**; check your plan and its included credit on [apify.com/pricing](https://apify.com/pricing?fpr=2vk49s).

| Actor | What you pay for (prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }}) |
|---|---|
| Competitor New Pages Alert | $0.001 per alert (new or removed page), plus $0.002 per domain checked |
| Sitemap URL Inventory & Diff | $0.0005 per URL returned, plus $0.002 per target checked |
| RSS & Atom Feed Monitor | $0.001 per new item, plus $0.001 per feed checked |
| Hacker News Watch | $0.001 per new story, plus $0.0005 per list or search checked |
| PDF to Text & Markdown | $0.003 per PDF, plus $0.0005 per text page, plus $0.004 per OCR page |
| EU Tenders (TED) Monitor | $0.002 per notice, plus $0.002 per search checked (new mode only) |
| Release Notes & Changelog Monitor | $0.001 per new release, plus $0.0005 per source checked |
| Schema.org Structured Data Validator | $0.003 per page checked (pages in error are free) |
| Broken Link & Redirect Checker | $0.001 per page scanned, plus $0.0005 per unique link checked (skipped URLs are free) |

Prices can change: **the Actor page on the Apify Store is the reference**. A source that cannot be read is not charged.

## How to cap spending

1. In the run options of the Actor (or of your saved task), set **Maximum cost per run**. The Actors stop cleanly when it is reached, and items that were not delivered stay "new" for the next run.
2. Keep the first-run caps (`firstRunMax…` inputs): they stop a first run from billing hundreds of old items.
3. Start with one source, look at the run's `OUTPUT` record and the charged events, then add more.

## What these tools do not do

- They do not render JavaScript, log in, use proxies or bypass anti-bot protections.
- They do not collect personal data (no author names, usernames, contact persons or e-mails).
- They do not detect edits inside a page's text: they detect **new items** (pages in a sitemap, items in a feed, stories, notices, releases).

## Support

Questions and bug reports: open an issue on the Actor page on the Apify Store. For the example clients, open an issue in their repository.

<h2 id="affiliate-links">Affiliate links</h2>

Links to Apify on this site include our referral code. If you create an Apify account through them, Brainsower Solutions may receive a commission from Apify, at no extra cost to you. Prices are the same with or without the code.
