---
title: "Export all URLs from a sitemap and track added or removed pages"
description: "List every URL a website publishes in its sitemaps (indexes and .gz included), export it as JSON or CSV, and get only the added or removed pages on each run."
permalink: /tutorials/sitemap-url-inventory-diff/
layout_type: article
product: "sitemap-url-inventory-diff"
---

# How to export all URLs from a sitemap and track added or removed pages

Before an SEO migration, after a CMS change, or to build a seed list for a crawler, you often need **the complete list of URLs a site publishes**, then the list of pages that were **added or removed** since last time. Sitemaps hold that list, but they are split into indexes, gzip files and dozens of sub-sitemaps.

This tutorial uses **[Sitemap URL Inventory & Diff](https://apify.com/brainsower/sitemap-url-inventory-diff?fpr=2vk49s)**, an Apify Actor that discovers sitemaps from `robots.txt`, follows indexes and `.gz` files, and returns either the full inventory or only the differences.

## What you need

- An Apify account (the run is billed to it, see [cost](#what-it-costs)).
- A domain (`example.com`) or a sitemap URL.

## Step 1: get the full inventory

```json
{ "targets": ["example.com"], "mode": "inventory" }
```

The Actor reads `robots.txt` for `Sitemap:` lines, falls back to `/sitemap.xml` then `/sitemap_index.xml`, follows nested indexes and reads gzip and plain-text sitemaps. Every URL becomes one dataset item. Export the dataset as JSON, CSV or Excel from the run page.

## Step 2: switch to diff mode and schedule it

```json
{ "targets": ["example.com", "https://www.example.org/sitemap_index.xml"], "mode": "diff" }
```

The first diff run has no history, so every URL is reported as `new`: that is your baseline. Each later run returns **only `new` and `removed` URLs**. Save the input as a task and add a **Schedule** (for example `0 8 * * *`). Keep the same `stateStoreName` so each run compares with the previous one.

## Example output

```json
{
  "url": "https://www.example.com/products/blue-widget",
  "lastmod": "2026-09-30T10:33:54+01:00",
  "changefreq": null,
  "priority": 0.5,
  "sitemap": "https://www.example.com/sitemap_1.xml",
  "status": "new",
  "target": "https://www.example.com",
  "checkedAt": "2026-12-06T06:52:07.597Z"
}
```

`status` is `new`, `removed`, or `unchanged` (inventory mode only). A summary per target (discovery method, sitemap files read, URL counts, errors, completeness) is saved under `OUTPUT`.

## Automation recipe

- **Slack**: on the task page open *Integrations → Slack*, pick the event *Run succeeded* and a channel.
- **Webhook / n8n / Make**: add a webhook on *Run succeeded*; your workflow reads the run's default dataset and acts only when the item count is above zero. In n8n, the Apify community node can trigger on the run and fetch the dataset items; in Make, use the Apify module.
- **Google Sheets**: through Make or Zapier (*Apify: Actor run finished* → *Get dataset items* → *Google Sheets: Create spreadsheet row*), or save results as files with the Google Drive integration.
- **Code**: call the Actor through the Apify API, see the [example clients](/actors/#example-code).

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~sitemap-url-inventory-diff/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"targets": ["www.sitemaps.org"], "mode": "inventory", "maxUrlsPerTarget": 3}'
```

Output, one item per line (shortened, real run of 2026-12-11):

```json
{"url": "https://www.sitemaps.org/", "lastmod": "2016-11-21", "status": "unchanged", "target": "https://www.sitemaps.org"}
{"url": "https://www.sitemaps.org/protocol.html", "lastmod": "2022-12-15", "status": "unchanged", "target": "https://www.sitemaps.org"}
{"url": "https://www.sitemaps.org/faq.html", "lastmod": "2016-11-21", "status": "unchanged", "target": "https://www.sitemaps.org"}
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }} on the Actor page:

- **$0.0005 per URL** returned in the dataset (in diff mode, only new and removed URLs).
- **$0.002 per target** read successfully, including runs with no change.

Examples: the baseline of a 1,000-URL site costs $0.50 + $0.002 once. After that, a quiet day costs **$0.002** per site, and each new or removed URL adds $0.0005. Set **Maximum cost per run** to cap spending.

## Limits to know

- Only URLs published in sitemaps are listed: the Actor does not crawl HTML pages, and some sites publish no sitemap.
- If any sitemap of a target fails, no URL is reported as `removed` for that run (no false alarms).
- If a limit (`maxUrlsPerTarget`, `maxSitemapsPerTarget`, `maxRunSecs`) cuts a target short, diff mode reports nothing for it and keeps the history: raise the limit to cover the whole site.
- It detects pages added to or removed from sitemaps, not edits to page text.

## Related tutorials

- Only want alerts for new pages of competitors, with path filters and a webhook? See [Competitor new pages alert](/tutorials/competitor-new-pages-alert/).
- Found PDFs in the inventory? Convert them with [PDF to Markdown for LLMs](/tutorials/pdf-to-markdown-for-llm/).

**Actor page:** [Sitemap URL Inventory & Diff on the Apify Store](https://apify.com/brainsower/sitemap-url-inventory-diff?fpr=2vk49s)

> **Try it on Apify:** [Sitemap URL Inventory & Diff](https://apify.com/brainsower/sitemap-url-inventory-diff?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).

**Need it done for you?** We can set up your change alerts and export them to Sheets, Slack or CSV: [see the Fiverr offer](https://www.fiverr.com/s/WeomXL7).
