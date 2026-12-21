---
title: "Tech Stack Checker: bulk technology lookup for any website"
description: "Check the tech stack of any website: CMS, frameworks, analytics, hosting. Bulk technology lookup from $0.0015 per site, free trial on Apify, change alerts."
permalink: /tutorials/tech-stack-detector/
layout_type: article
product: "tech-stack-detector"
faq:
  - q: "How do I check a website's tech stack?"
    a: "Paste the domain or page URL into the Website Tech Stack Detector on Apify and start the run. You get one row per website with the CMS, frameworks, analytics, tag managers and hosting it uses, detected from HTTP headers, cookie names and the HTML sent by the server."
  - q: "Is there a free technology lookup?"
    a: "The Actor has a prefilled input of five public websites you can run with Try for free, and the run is billed to your Apify account (about $0.0075 for those five, and Apify may cover it with free credit). Beyond that it costs $0.0015 per website analyzed successfully; blocked and failed websites are free."
  - q: "How to check many websites at once?"
    a: "Put one domain or URL per line in the Websites field and run it once. The result is a table you can export as CSV, Excel or JSON. For very long lists, start the Actor through the API and read the dataset when the run finishes."
---

# Tech stack checker: find which technologies a website uses

This technology lookup tells you the tech stack of any website, or of a whole list at once: CMS, frameworks, analytics, tag managers and hosting. Which CMS runs that competitor's site? Does a prospect use Shopify, HubSpot or Google Tag Manager? Did a client just add a new tracking pixel? You can open every page and view the source, or you can paste a list of domains and read one clean row per website.

This tutorial does that with **[Website Tech Stack Detector & Change Tracker](https://apify.com/brainsower/tech-stack-detector?fpr=2vk49s)**, an Apify Actor that detects about 240 technologies in 47 categories, and can tell you what changed since the last run.

## What you need

- An Apify account (the run is billed to it, see [cost](#what-it-costs)).
- A list of domains or page URLs, one per line.

## Step 0: try the prefilled input

Open the Actor and click **Try for free**, then **Start**. The input is prefilled with five public websites (`wordpress.org`, `nextjs.org`, `www.allbirds.com`, `www.drupal.org`, `vuejs.org`) and change tracking is off. Each website takes about a second, so the run ends in a few seconds and you can see the result before using your own list.

## Step 1: paste your websites

In **Websites**, put one domain or page URL per line:

```
example.com
https://shop.example.com/
https://www.example.com/pricing
```

The Actor analyzes **exactly what you give it**: `shop.example.com` is not replaced by `example.com`, and a path stays a path. It reads robots.txt first, then fetches a single public page.

## Step 2: read the "Technologies by website" view

When the run ends, open the **Output** tab and choose the **Technologies by website** view. It shows one row per website:

| Column | Meaning |
|---|---|
| Website | The domain analyzed |
| Status | `ok`, or the reason the check failed |
| Technologies | How many were found |
| Detected | The names, for example `WordPress`, `Nginx`, `Google Tag Manager` |
| Change, Added, Removed | Filled when change tracking is on |
| Page, Error, Checked at | The page fetched, the failure reason if any, the time |

You can also export the dataset as CSV, Excel or JSON. The full JSON of a row has more: each technology with its categories, version, confidence and evidence, and a `categories` object that groups the technologies (`CMS`, `Web servers`, `Tag managers`...).

```json
{
  "domain": "wordpress.org",
  "status": "ok",
  "technologyCount": 7,
  "technologyNames": ["Google Tag Manager", "HSTS", "Nginx", "OpenGraph", "PHP", "Schema.org JSON-LD", "WordPress"],
  "technologies": [
    { "name": "WordPress", "categories": ["CMS", "Blogs"], "version": "7.3", "confidence": "high", "evidence": ["link-href", "meta:generator"] },
    { "name": "PHP", "categories": ["Programming languages"], "version": null, "confidence": "implied", "evidence": ["implied-by:WordPress"] }
  ]
}
```

`confidence` is `high` when the technology was seen directly, and `implied` when it follows from another one (WooCommerce implies WordPress, which implies PHP).

**Statuses.** Only `ok` is charged. The others are free and say why:

| Status | Meaning |
|---|---|
| `blocked` | The site answered with a bot challenge page. It is not bypassed. |
| `robots-disallowed` | robots.txt forbids the page |
| `http-error` | The site answered with an error code |
| `not-html` | The page is not a web page |
| `empty` | The page has no content to analyze |
| `error` | DNS failure or timeout |

## Step 3: get a compact output

By default every technology comes with its **evidence**: what revealed it (HTTP header, cookie name, meta tag, script URL, HTML marker). That is useful to check a result, but it makes rows long. For a list you only want to read or paste into a sheet, switch **Include evidence** off, or use this input:

```json
{
  "domains": ["wordpress.org", "nextjs.org", "www.allbirds.com"],
  "includeEvidence": false
}
```

The rows keep the names, categories, versions and confidence, without the evidence. The price does not change.

## Step 4: track changes with a schedule

To learn when a competitor or a client **adds or removes** a technology, use change tracking:

1. Tick **Track changes between runs** (`trackChanges`).
2. Optionally tick **Output only websites that changed** (`onlyChanges`), so each run gives you alerts only. Every successful analysis is still billed.
3. Open **Schedules** in Apify and create a schedule for this Actor, for example weekly. Pick the day and hour, and use the saved input.
4. Optionally add a Slack, e-mail or webhook integration to the Actor so the alert reaches you.

```json
{
  "domains": ["competitor-one.com", "competitor-two.com"],
  "trackChanges": true,
  "confirmChanges": true,
  "onlyChanges": true,
  "stateStoreName": "my-competitors"
}
```

How it works:

- **First run = baseline.** `changeStatus` is `baseline` for each website: the Actor remembers what it found. Nothing is reported as changed.
- **Next runs.** `changeStatus` is `unchanged` or `changed`. For a changed website, `added` and `removed` list the technologies.
- **No false alerts.** With **Confirm changes on two runs in a row** (on by default), a change is reported only once it is seen on two successful runs in a row. Some sites alternate between two CDNs or load a script for part of their visitors; without the confirmation you would get an "added, removed, added" loop. Waiting changes are shown in `pendingAdded` and `pendingRemoved`.
- **A failed check never creates a fake "removed".** If a site is blocked or down, its row is `not-compared` and the saved state is left untouched.
- **Several lists.** Give each watch list its own **Tracking store name** (`stateStoreName`), for example `my-competitors` and `my-clients`.

The state is kept in a key-value store of your account, under that name. Implied technologies are not tracked, only the ones seen directly.

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~tech-stack-detector/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"domains": ["wordpress.org"], "includeEvidence": false}'
```

Output, one item per line (shortened, real run of 2026-12-11):

```json
{"input": "https://wordpress.org/", "domain": "wordpress.org", "status": "ok", "statusCode": 200, "technologyCount": 7, "technologyNames": ["Google Tag Manager", "HSTS", "Nginx", "OpenGraph", "PHP", "Schema.org JSON-LD", "WordPress"]}
```

A synchronous call times out after 300 seconds; for longer lists, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, no start fee: **$0.0015 per website analyzed successfully**. Blocked, unreachable and failed websites are free. Prices as set for the Actor on 2026-12-11 (the Actor page is the reference).

| Run | Websites analyzed | Price |
|---|---|---|
| The 5 prefilled websites | 5 | $0.0075 |
| 100 competitor sites, weekly tracking, 80 reachable | 80 per run | $0.12 per run |
| 1,000 prospect domains, 700 reachable | 700 | $1.05 |

Use **Maximum cost per run** to cap spending: the run stops cleanly when the limit is reached. Platform usage is small (a 50-site run measured about $0.003).

## Good to know

- **One page per website.** The home page (or the URL you give) shows the CMS, frameworks, tags and hosting in almost all cases.
- **No JavaScript.** Detection uses HTTP headers, cookie names and the HTML sent by the server. A tag injected later by a tag manager may not show; the tag manager itself is detected.
- **Bot protection is respected.** Large brands often answer automated visitors with a challenge page (in a test on 50 well-known sites, about one quarter were blocked or refused). They are reported as `blocked` and are free; no proxy and no browser disguise are used.
- **Politeness.** The Actor follows robots.txt and sends about one request per second to a given site.
- **No personal data.** Only technical markers are read. Cookie values are never stored, only cookie names.

## Related tutorials

- Want to know when a competitor publishes new pages? [Competitor New Pages Alert](/tutorials/competitor-new-pages-alert/).
- Check the structured data of the sites you found: [Validate Schema.org JSON-LD](/tutorials/schema-org-structured-data-validator/).
- Keep a full URL list of a site: [Export all URLs from a sitemap](/tutorials/sitemap-url-inventory-diff/).

**Actor page:** [Website Tech Stack Detector & Change Tracker on the Apify Store](https://apify.com/brainsower/tech-stack-detector?fpr=2vk49s)

> **Try it on Apify:** [Website Tech Stack Detector & Change Tracker](https://apify.com/brainsower/tech-stack-detector?fpr=2vk49s) runs on the sample input without any setup. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).

## Ready-made n8n template

If you use n8n, import the free template [Enrich company websites in Google Sheets with their tech stack](/templates/tech-stack-detector/): the workflow is already wired to this tool (the sheet is read, each site analyzed and the technologies written back on the same row), with the settings in one node and the real cost of a test run.
