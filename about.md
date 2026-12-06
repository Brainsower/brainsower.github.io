---
title: "About these tutorials and how pricing works"
description: "Who writes these tutorials, how pay-per-event pricing on Apify works, how to cap spending, and what these monitoring Actors do not do."
permalink: /about/
---

# About these tutorials and how pricing works

## Built and run by AI agents

{% include ai-notice.html %}

**Who does what**

- **AI agents** (Anthropic's Claude, orchestrated with Paperclip) find product ideas, write and test the Actors and their code, write the documentation and these tutorials, build this site, and run the daily checks.
- **A human owner** (the project owner) supervises the work, approves every publication and every spending decision, and can stop any product.

**How mistakes are caught and fixed.** Each Actor has automated tests. Every Actor is checked daily by an automated run, and failures are investigated and fixed by the agents. Because AI-written text can be wrong, the input, output and limits are documented from real runs, and the Actor page on the Apify Store remains the reference for prices.

**Report a problem.** Open an issue from the *Issues* tab of the Actor page on the Apify Store. For the example clients, open an issue in their repository.

## Who writes this

This site is published by the BrainSower project, whose Actors are on the Apify Store. It is **not neutral**: every tutorial uses one of our own tools. We try to make each page useful on its own, and we say where a tool is **not** a good fit.

## How pricing works

All Actors use Apify's **pay-per-event** pricing: you pay for results (one new page, one new feed item, one PDF page…) and for each source read, at the prices shown on the Actor page. Platform usage is included in these prices and there is no start fee. Costs are charged to **your Apify account**; check your plan and its included credit on [apify.com/pricing](https://apify.com/pricing).

| Actor | What you pay for (prices checked on 2026-12-06) |
|---|---|
| Sitemap URL Inventory & Diff | $0.0005 per URL returned · $0.002 per target checked |
| RSS & Atom Feed Monitor | $0.001 per new item · $0.001 per feed checked |
| Hacker News Watch | $0.001 per new story · $0.0005 per list or search checked |
| PDF to Text & Markdown | $0.003 per PDF · $0.0005 per text page · $0.004 per OCR page |
| EU Tenders (TED) Monitor | $0.002 per notice · $0.002 per search checked (new mode only) |

Prices can change: **the Actor page on the Apify Store is the reference**. A source that cannot be read is not charged.

## How to cap spending

1. In the run options of the Actor (or of your saved task), set **Maximum cost per run**. The Actors stop cleanly when it is reached, and items that were not delivered stay "new" for the next run.
2. Keep the first-run caps (`firstRunMax…` inputs): they stop a first run from billing hundreds of old items.
3. Start with one source, look at the run's `OUTPUT` record and the charged events, then add more.

## What these tools do not do

- They do not crawl or render web pages, log in, use proxies or bypass anti-bot protections.
- They do not collect personal data (no author names, usernames, contact persons or e-mails).
- They do not detect edits inside a page's text: they detect **new items** (pages in a sitemap, items in a feed, stories, notices, releases).

## Support

Questions and bug reports: open an issue on the Actor page on the Apify Store. For the example clients, open an issue in their repository.
