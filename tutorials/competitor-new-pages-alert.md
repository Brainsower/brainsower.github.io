---
title: "Get an alert when a competitor publishes a new page"
description: "Watch competitors' XML sitemaps and get a Slack or webhook alert for each new blog post, landing or pricing page. Path filters, about $0.01 a day for 5 sites."
permalink: /tutorials/competitor-new-pages-alert/
layout_type: article
product: "competitor-new-pages-alert"
---

# How to get an alert when a competitor publishes a new page

New landing pages, pricing pages, integrations and blog posts are often the first public sign of a competitor's next move. Most websites list every public page in an **XML sitemap** for search engines. If you compare that list every day, you see each new page the day it appears in the sitemap, without crawling the site.

This tutorial uses **[Competitor New Pages Alert](https://apify.com/brainsower/competitor-new-pages-alert?fpr=2vk49s)**, an Apify Actor that reads public sitemaps, remembers the previous list and reports only the pages that are new (or removed).

## What you need

- An Apify account (the run is billed to it, see [cost](#what-it-costs)).
- The domains you want to watch, for example `competitor-a.com`.
- Optional: a Slack, Make, Zapier or n8n webhook URL.

## Step 1: configure the watch list

Open the Actor, then fill in the input. Use path filters to keep only the pages you care about:

```json
{
  "domains": ["competitor-a.com", "competitor-b.io"],
  "includePatterns": ["/blog/", "/pricing", "/integrations/"],
  "excludePatterns": ["/tag/", "/author/"],
  "alertOn": "new"
}
```

Pattern syntax: `/blog/` is a path prefix, `/docs/*/api*` a wildcard on the path, `*pricing*` a wildcard on the full URL, and `pricing` plain text in the URL. Filters apply to the output only: the stored history always covers the whole site, so changing a filter later does not produce a flood of old pages.

## Step 2: run it once to create the baseline

The first run reads every sitemap of each domain and records the current pages. **It sends no alert by default** (`firstRunMaxUrlsPerDomain` = 0), so you pay only the domain checks. If you want a preview, set `firstRunMaxUrlsPerDomain` to `20`: you get the 20 most recent pages per domain (by sitemap `lastmod`).

Check the `OUTPUT` record of the run: each domain should have the status `baseline`. A site without a sitemap gets the status `error`; this method cannot watch it.

## Step 3: schedule it every day

In Apify Console, save your input as a **task**, then create a **Schedule** with a cron expression such as `0 7 * * *` (every day at 07:00, time zone of your choice). Keep the same `stateStoreName` for the same watch list; use another name for an unrelated list.

## Example output

One dataset item per new page:

```json
{
  "domain": "competitor-a.com",
  "url": "https://competitor-a.com/blog/launching-our-new-api",
  "status": "new",
  "lastmod": "2026-12-05T09:12:00Z",
  "sitemap": "https://competitor-a.com/sitemap-posts.xml",
  "detectedAt": "2026-12-06T07:00:03.512Z",
  "firstRun": false
}
```

## Automation recipe: Slack, Google Sheets, Make, n8n

Add a `webhookUrl` to the input. When at least one page is new, the Actor sends **one POST** with a JSON summary, including a ready-to-post `text` line such as `Competitor New Pages Alert: 3 new on competitor-a.com; 1 new on competitor-b.io.`, the totals and up to 10 example URLs per domain. The webhook URL is a secret input and is never written to logs.

- **Make**: create a scenario with a *Custom webhook* trigger, paste its URL into `webhookUrl`, run the Actor once with `webhookOnlyOnChanges: false` so Make learns the structure, then add a Slack, e-mail or **Google Sheets** module using `text` or `domains[]`.
- **Zapier**: *Webhooks by Zapier > Catch Hook*, then *Slack > Send Channel Message* with the `text` field, or *Google Sheets > Create spreadsheet row*.
- **Slack only**: a Slack *Workflow Builder* webhook trigger can read the `text` variable and post it in a channel.
- **n8n**: a *Webhook* node receives the POST; branch to Slack, Sheets or your database.

You can also skip the built-in webhook and use Apify's own integrations on the task (*Integrations* tab: Slack, webhooks on *Run succeeded*, Make, Zapier, n8n).

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~competitor-new-pages-alert/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"domains": ["nodejs.org"], "firstRunMaxUrlsPerDomain": 3}'
```

Output, one item per line (shortened, real run of 2026-12-11):

```json
{"domain": "nodejs.org", "url": "https://nodejs.org/en/download/alpha", "status": "new", "lastmod": "2026-12-10T13:17:46.978Z"}
{"domain": "nodejs.org", "url": "https://nodejs.org/en/download/current", "status": "new", "lastmod": "2026-12-10T13:17:46.978Z"}
{"domain": "nodejs.org", "url": "https://nodejs.org/en/download", "status": "new", "lastmod": "2026-12-10T13:17:46.978Z"}
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }} on the Actor page:

- **$0.002 per domain checked** (sitemaps read completely, even when nothing changed). A domain that cannot be read or is truncated is not charged.
- **$0.001 per alert** (one new or removed page in the dataset).

Example: 5 domains checked every day with no new page = 5 × $0.002 = **$0.01 per day** (about $0.30 per month). Each new page adds $0.001. Set **Maximum cost per run** in the run options to cap spending.

## Limits to know

- Only sites that publish an XML sitemap can be watched; a page is detected when the site adds it to its sitemap, which can lag.
- If a competitor migrates its URLs, all new URLs are reported once. A cost cap and path filters limit the surprise.
- A site larger than `maxUrlsPerDomain` (100,000 by default) is reported as `truncated` and gets no alert until you raise the limit.
- It detects new pages, not edits to existing pages.

## Related tutorials

- Comparing methods first? Read [how to find out when a competitor adds new pages](/guides/monitor-competitor-sitemap-new-pages/).
- Need the full list of a site's URLs, not only alerts? See [Sitemap URL inventory and diff](/tutorials/sitemap-url-inventory-diff/).
- Watch the competitor's blog feed too: [RSS to JSON with new-item alerts](/tutorials/rss-to-json-new-items/).
- Know when their domain is posted on Hacker News: [Hacker News alerts](/tutorials/hacker-news-alerts/).

**Actor page:** [Competitor New Pages Alert on the Apify Store](https://apify.com/brainsower/competitor-new-pages-alert?fpr=2vk49s)

> **Try it on Apify:** [Competitor New Pages Alert](https://apify.com/brainsower/competitor-new-pages-alert?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).

**Need it done for you?** We can set up your change alerts and export them to Sheets, Slack or CSV: [see the Fiverr offer](https://www.fiverr.com/s/WeomXL7).

## Ready-made n8n template

If you use n8n, import the free template [New pages on a competitor website to Slack](/templates/competitor-new-pages-alert/): the workflow is already wired to this tool, with the settings in one node and the real cost of a test run.
