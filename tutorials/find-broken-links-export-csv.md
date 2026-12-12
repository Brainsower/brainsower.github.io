---
title: "Find broken links on a whole website and export them to CSV"
description: "Four ways to check every link of a website and get a CSV of the 404s, redirect chains and dead hosts, with the pages that contain them: free tools, a command line, and a pay-per-result Apify Actor."
permalink: /guides/find-broken-links-export-csv/
layout_type: article
product: "broken-links-checker"
---

# How to find broken links on an entire website and export them to CSV

Checking one page for dead links is easy. Checking **every page of a site**, listing each broken URL together with the pages that link to it, and keeping the result in a spreadsheet is the real job. This guide compares four ways to do it, from free to automated, so you can pick the one that fits the size of your site.

A good result has one row per bad link, with: the link, the HTTP status (404, 410, 500...) or the network error, where it redirects, and **which of your pages contain it**. That last column is what lets you fix the link instead of only knowing it exists.

## Method 1: a free online checker

Tools such as the W3C Link Checker or free web-based checkers work well for **one page or a small site**. Paste a URL, read the report.

- Good for: a quick look at a handful of pages, no install.
- Limits: most online checkers cap the number of pages or links per run, and exporting to a file is often missing or paid.

## Method 2: a desktop crawler

Desktop SEO crawlers (Screaming Frog is the best known; its free version crawls up to 500 URLs) list every link with its status code and let you export tabs to CSV.

- Good for: a full audit on your own machine, with many extra SEO columns.
- Limits: the free tier stops at 500 URLs, you must run it by hand, and it is not a scheduled check.

## Method 3: a command line checker

If you are comfortable in a terminal, the open source `linkchecker` (a Python tool) crawls a site and can write CSV directly:

```bash
pip install linkchecker
linkchecker --check-extern -ocsv https://www.example.com/ > links.csv
```

- Good for: free, scriptable, runs on your own server or CI.
- Limits: you maintain it, it checks everything in one pass (no "only new problems" memory unless you build one), and the CSV contains all links, not just the broken ones, so you filter it yourself.

## Method 4: Broken Link & Redirect Checker on Apify

**[Broken Link & Redirect Checker](https://apify.com/brainsower/broken-links-checker?fpr=2vk49s)** is an Apify Actor made for exactly this report. It reads the pages of **your** site (a start page, a list of pages or your sitemap), collects every link, checks each target **once**, and returns one row per problem. The result is stored in a dataset that you can download as CSV, Excel, JSON or HTML, or fetch by API.

Only use it on sites you own or manage: it respects `robots.txt`, uses no proxy and does not disguise itself.

### Step 1: run it with a ready input

Open the Actor, paste this input and start the run:

```json
{
  "startUrls": [{ "url": "https://www.example.com/" }],
  "maxPages": 200,
  "checkExternalLinks": true,
  "include": "problems"
}
```

- `maxPages` limits how many of your pages are read.
- `checkExternalLinks` also verifies links that point to other websites (one light request each; those sites are never crawled).
- `include: "problems"` returns only broken links, redirects and blocked links, not the healthy ones.

If your site has a sitemap, you can start from it instead: `{ "sitemaps": ["example.com"], "followInternalLinks": false }`.

### Step 2: read a real output row

This is a row returned by a run on `sitemaps.org` (the Actor's prefilled example), shortened:

```json
{
  "url": "http://asg.web.cmu.edu/rfc/rfc3986.php",
  "status": "broken",
  "errorCode": "dns",
  "linkType": "external",
  "foundOn": [{ "page": "https://www.sitemaps.org/faq.php", "tag": "a" }],
  "foundOnCount": 1
}
```

The link points to a host that no longer exists (`dns`), and `foundOn` tells you the page to edit. A second kind of row is a **redirect chain**:

```json
{
  "url": "http://www.sitemaps.org/protocol.php",
  "finalUrl": "https://www.sitemaps.org/protocol.html",
  "status": "redirect",
  "redirectChain": [
    { "url": "http://www.sitemaps.org/protocol.php", "status": 307 },
    { "url": "https://www.sitemaps.org/protocol.php", "status": 301 }
  ]
}
```

The link works, but only after two hops. Replace it with `finalUrl` and visitors save two requests.

`status` is one of `broken`, `redirect`, `blocked`, `ok` or `skipped`. A server that answers 401, 403 or 429 is reported as `blocked`, not `broken`: it refuses automated checks, so open the link in a browser before deciding.

### Step 3: export to CSV

When the run has finished, open the **Output** tab, choose **Export**, then **CSV** (pick the columns you want, for example `url`, `status`, `httpStatus`, `errorCode`, `finalUrl`, `foundOn`). To download it by API, add `?format=csv` to the dataset items URL.

### Step 4 (optional): only new problems, every day

Add `"onlyNew": true` and create a **Schedule** in Apify. The first run returns all current problems as your baseline; later runs return only links that broke since the previous run, so a run with rows means "something new to fix".

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~broken-links-checker/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"urlsToCheck": ["https://www.sitemaps.org/this-page-does-not-exist"]}'
```

Output, one item per line (shortened, real run of 2026-12-11):

```json
{"url": "https://www.sitemaps.org/this-page-does-not-exist", "status": "broken", "httpStatus": 404, "errorCode": "http-404", "linkType": "listed"}
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

The Actor is paid per result on your Apify account (prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }}):

- **$0.001 per page** of your site read (`page-scanned`);
- **$0.0005 per unique link** checked (`link-checked`), billed once however many pages contain it.

Real example: a run on a government site with 100 pages and 2,087 unique links checked cost 100 × $0.001 + 2,087 × $0.0005 = **about $1.14**. A small site of 50 pages and 300 unique links costs about **$0.20**. You pay for each link verified, including the healthy ones, because the check is the work. Set **Maximum cost per run** in the run options to cap the spending.

## How long does it take?

The Actor is polite: about one request per second to your site and one every two seconds per external host. The 100-page, 2,087-link run above took about 36 minutes. A site of a few dozen pages takes a few minutes.

## Which method should you choose?

- A few pages, once: **method 1**.
- A one-off audit with SEO columns on your computer: **method 2**.
- You like scripts and run your own server: **method 3**.
- A CSV without installing anything, or a daily check that tells you only about new broken links: **method 4**.

## FAQ

**Does it find broken links created by JavaScript?** No. It reads the HTML, like most link checkers that do not run a browser. Links added only by scripts are not seen.

**Does it check images, scripts and stylesheets?** Not by default. Set `includeResources` to check them too.

**Can I check a site that is not mine?** Please do not. The Actor is meant for sites you own or manage, and it will not bypass a site that blocks automated requests.

**What is the difference between "broken" and "blocked"?** `broken` means the link failed (4xx/5xx, host not found, timeout, TLS error, redirect loop). `blocked` means the server refused the automated check; the link may work in a browser.

**Can I send the result to Google Sheets or Slack?** Yes: add an Apify integration on the task, or follow the automation recipes in the [full tutorial](/tutorials/broken-links-checker/).

## Go further

- Step-by-step tutorial with all options: [Find broken links and redirect chains on your website](/tutorials/broken-links-checker/).
- Get the list of every URL of your site first: [Export all URLs from a sitemap](/tutorials/sitemap-url-inventory-diff/).

**Actor page:** [Broken Link & Redirect Checker on the Apify Store](https://apify.com/brainsower/broken-links-checker?fpr=2vk49s)

> **Try it on Apify:** [Broken Link & Redirect Checker](https://apify.com/brainsower/broken-links-checker?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

Need it set up for you? See [services](/services/).

Prefer a ready-made report? [Order a broken link audit](/services/#broken-link-audit).

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).

**Need it done for you?** We can run the check and send you the report: [see the Fiverr offer](https://www.fiverr.com/s/yedya4A).
