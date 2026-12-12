---
title: "How to export all URLs of a website to a CSV file"
description: "Get every URL a website publishes in its sitemap as a CSV with last-modified dates: a one-line command for a small site, and a scheduled Apify Actor for nested, gzipped or very large sitemaps."
permalink: /guides/export-all-urls-of-a-website-to-csv/
layout_type: article
product: "sitemap-url-inventory-diff"
---

<script type="application/ld+json">{"@context": "https://schema.org", "@graph": [{"@type": "HowTo", "name": "How to export all URLs of a website to a CSV file", "description": "Get every URL a website publishes in its sitemap as a CSV with last-modified dates: a one-line command for a small site, and a scheduled Apify Actor for nested, gzipped or very large sitemaps.", "tool": [{"@type": "HowToTool", "name": "Sitemap URL Inventory & Diff (Apify Actor)"}], "step": [{"@type": "HowToStep", "position": 1, "name": "Check which sitemap the site publishes", "url": "https://tools.brainsower.com/guides/export-all-urls-of-a-website-to-csv/#step-1"}, {"@type": "HowToStep", "position": 2, "name": "Run the inventory on the domain", "url": "https://tools.brainsower.com/guides/export-all-urls-of-a-website-to-csv/#step-2"}, {"@type": "HowToStep", "position": 3, "name": "Download the dataset as CSV", "url": "https://tools.brainsower.com/guides/export-all-urls-of-a-website-to-csv/#step-3"}, {"@type": "HowToStep", "position": 4, "name": "Re-run in diff mode to keep the list current", "url": "https://tools.brainsower.com/guides/export-all-urls-of-a-website-to-csv/#step-4"}]}, {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Does it crawl the website?", "acceptedAnswer": {"@type": "Answer", "text": "No. It reads the sitemaps the site publishes. Pages that are not in a sitemap are not exported."}}, {"@type": "Question", "name": "What if the site has no sitemap?", "acceptedAnswer": {"@type": "Answer", "text": "The target is reported with an error and nothing is billed for it. This method cannot list that site."}}, {"@type": "Question", "name": "Can I get the list in Excel?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. Export the dataset as CSV or Excel from the run page, or add format=csv to the dataset URL."}}, {"@type": "Question", "name": "Is it free?", "acceptedAnswer": {"@type": "Answer", "text": "The Actor is billed per result on your Apify account, from the credit of your plan. A small site costs a few cents; see the cost section for the formula."}}]}]}</script>

# How to export all URLs of a website to a CSV file

You need the full list of URLs of a website (yours, a client's, a site you are allowed to audit) in a spreadsheet: for a content inventory, a redirect map before a migration, or a list to feed another tool. A browser "view source" does not scale past a few pages.

The most reliable source is the site's **sitemap**: it is a file meant for machines that lists the pages the site wants indexed, often with a last-modified date. A sitemap is not a crawl, so pages that are not listed in it are not in the export.

## Method 1: a one-liner (small sites, one plain sitemap)

If the site has a single, uncompressed `sitemap.xml`:

```bash
curl -s https://example.com/sitemap.xml | grep -o '<loc>[^<]*' | sed 's/<loc>//' > urls.txt
```

This is free and fast, but it breaks as soon as the sitemap is an **index** (a sitemap of sitemaps), is gzipped (`.xml.gz`), or you do not know where it is (it is often only declared in `robots.txt`).

## Method 2: the Actor, step by step

<h3 id="step-1">Step 1: check which sitemap the site publishes</h3>

You do not have to. The Actor reads `robots.txt` for `Sitemap:` lines, falls back to `/sitemap.xml` then `/sitemap_index.xml`, follows nested indexes and reads gzip and plain-text sitemaps.

<h3 id="step-2">Step 2: run the inventory on the domain</h3>

```json
{ "targets": ["example.com"], "mode": "inventory" }
```

Every URL becomes one dataset item with `url`, `lastmod`, `sitemap` (the file it came from) and `target`. Use `maxUrlsPerTarget` to bound a first test on a large site.

<h3 id="step-3">Step 3: download the dataset as CSV</h3>

On the run page open **Output**, choose **Export**, then **CSV**, and pick the columns (for example `url`, `lastmod`). By API, add `format=csv` and a `fields` list to the dataset URL, as in the call below. The file opens directly in Excel or Google Sheets.

<h3 id="step-4">Step 4: re-run in diff mode to keep the list current</h3>

Switch to `"mode": "diff"`: the first run is the baseline, and each later run returns only the **new** and **removed** URLs. Save the input as a task and add a Schedule if you want the list kept up to date without exporting everything again.

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~sitemap-url-inventory-diff/run-sync-get-dataset-items&format=csv&fields=url,lastmod,status" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"targets": ["www.sitemaps.org"], "mode": "inventory", "maxUrlsPerTarget": 3}'
```

Output (shortened, real run of 2026-12-12):

```csv
"url","lastmod","status"
"https://www.sitemaps.org/","2016-11-21","unchanged"
"https://www.sitemaps.org/protocol.html","2022-12-15","unchanged"
"https://www.sitemaps.org/faq.html","2016-11-21","unchanged"
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }} on the Actor page:

- **$0.0005 per URL** returned in the dataset.
- **$0.002 per target** read successfully.

A site with 1,000 URLs costs $0.50 + $0.002 = about **$0.50** for the inventory; 10,000 URLs cost about **$5**. In `inventory` mode every URL is billed, so set `maxUrlsPerTarget` and **Maximum cost per run** before you point it at a large site.

## Limits to know

- Only URLs published in sitemaps are listed: the Actor does not crawl HTML pages, and some sites publish no sitemap at all.
- If a limit (`maxUrlsPerTarget`, `maxSitemapsPerTarget`, `maxRunSecs`) cuts a target short, the run says so in its `OUTPUT` summary instead of pretending the list is complete.
- `lastmod` is whatever the site declares; it is not always accurate.

## FAQ

**Does it crawl the website?** No. It reads the sitemaps the site publishes. Pages that are not in a sitemap are not exported.

**What if the site has no sitemap?** The target is reported with an error and nothing is billed for it. This method cannot list that site.

**Can I get the list in Excel?** Yes. Export the dataset as CSV or Excel from the run page, or add format=csv to the dataset URL.

**Is it free?** The Actor is billed per result on your Apify account, from the credit of your plan. A small site costs a few cents; see the cost section for the formula.

## Related

- [Export all URLs from a sitemap and track added or removed pages](/tutorials/sitemap-url-inventory-diff/): full tutorial with diff mode and limits
- [How to find out when a competitor adds new pages](/guides/monitor-competitor-sitemap-new-pages/): the same sitemap idea, as a daily alert

**Actor page:** [Sitemap URL Inventory & Diff on the Apify Store](https://apify.com/brainsower/sitemap-url-inventory-diff?fpr=2vk49s)

> **Try it on Apify:** [Sitemap URL Inventory & Diff](https://apify.com/brainsower/sitemap-url-inventory-diff?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
