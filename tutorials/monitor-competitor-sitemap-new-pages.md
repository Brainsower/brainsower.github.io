---
title: "How to find out when a competitor adds new pages to its website"
description: "Three ways to spot a competitor's new blog posts, landing pages and pricing pages: a free command line sitemap diff, search alerts, and a scheduled Apify Actor with Slack or webhook alerts."
permalink: /guides/monitor-competitor-sitemap-new-pages/
layout_type: article
product: "competitor-new-pages-alert"
---

# How to find out when a competitor adds new pages to its website

A competitor's new landing page, integration page or pricing page is often the first public sign of what they will announce next. Nobody visits a competitor's site every morning, so the question is how to get told **the day a page appears**, without checking by hand.

Most sites publish an **XML sitemap**, a file for search engines that lists their public URLs. If you keep yesterday's list and compare it with today's, the difference is the list of new pages. This guide shows three ways to do that.

## Method 1: compare the sitemap yourself (free)

A sitemap lives at `/sitemap.xml` (or is listed in `/robots.txt`). With a terminal you can save the list and compare it each day:

```bash
curl -s https://competitor.com/sitemap.xml \
  | grep -o '<loc>[^<]*' | sed 's/<loc>//' | sort > today.txt

# new pages = lines that are in today.txt but not in yesterday.txt
comm -13 yesterday.txt today.txt
```

Then `mv today.txt yesterday.txt` and run it again tomorrow, for example from a cron job. On our own site this prints exactly the URLs that were added between the two files.

Limits you will meet quickly:

- Many large sites use a **sitemap index** pointing to dozens of child sitemaps (one per section or per thousand URLs). You must read each one.
- Some child sitemaps are compressed (`.xml.gz`).
- If the sitemap is unreachable one day, a naive script reports the next day's whole site as "new". You need a rule to avoid false alerts.
- You still have to send the result to Slack or e-mail.

This is a fine method for one or two simple sites.

## Method 2: search and feed alerts (free, less precise)

- A saved search such as a `site:competitor.com` query in a search alert tool can notify you of new indexed pages, but it depends on when the search engine crawls them, which can take days.
- If the competitor has a blog, subscribe to its RSS or Atom feed (look for the feed icon or `/feed`). This covers blog posts only, not landing or pricing pages.

Good for: blog posts and big announcements. Not reliable for quiet pages.

## Method 3: Competitor New Pages Alert on Apify

**[Competitor New Pages Alert](https://apify.com/brainsower/competitor-new-pages-alert?fpr=2vk49s)** is an Apify Actor that does the comparison of method 1 for you: it reads the public sitemaps of the domains you give it (including sitemap indexes), remembers the previous list, and outputs only the pages that are new or removed. It respects `robots.txt`, uses no proxy and reads sitemaps only, never the pages themselves.

### Step 1: fill in the watch list

```json
{
  "domains": ["competitor-a.com", "competitor-b.io"],
  "includePatterns": ["/blog/", "/pricing", "/integrations/"],
  "excludePatterns": ["/tag/", "/author/"],
  "alertOn": "new"
}
```

`includePatterns` and `excludePatterns` filter what you see, so you are alerted about pricing and integrations but not tag pages. The stored history always covers the whole site, so changing a filter later does not produce a flood of old pages.

### Step 2: run once for the baseline

The first run records the current pages and sends **no alert** by default, so you pay only for the domains checked. Each domain should show the status `baseline` in the run's `OUTPUT`. A site without a sitemap shows `error`: this method cannot watch it.

### Step 3: schedule it daily

Save the input as a task and add an Apify **Schedule**, for example `0 7 * * *` for 07:00 every day. From then on, each run returns one row per new page:

```json
{
  "domain": "competitor-a.com",
  "url": "https://competitor-a.com/blog/launching-our-new-api",
  "status": "new",
  "lastmod": "2026-12-05T09:12:00Z",
  "detectedAt": "2026-12-06T07:00:03.512Z"
}
```

The URL above is an illustrative example, since we do not publish real competitors' pages.

### Step 4: get the alert in Slack or any tool

Add a `webhookUrl` (a Slack Workflow, Make, Zapier or n8n webhook) and the Actor sends **one POST per run** with a ready-to-post summary such as `3 new on competitor-a.com; 1 new on competitor-b.io`. The webhook URL is stored as a secret and never appears in logs. By default nothing is sent when nothing changed.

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

Pay per result on your Apify account (prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }}): **$0.002 per domain read in full** and **$0.001 per alert**. Watching 5 domains every day with no new page costs 5 × $0.002 = **$0.01 per day, about $0.30 per month**, and each new page adds $0.001. A domain whose sitemap cannot be read completely is not charged. You can cap any run with **Maximum cost per run**.

## Which method should you choose?

- One or two simple sites and you like scripts: **method 1**.
- Only the blog matters: **method 2** (the feed).
- Several competitors, filters, a daily schedule and a Slack message without maintaining code: **method 3**.

## FAQ

**Does it work on any website?** Only on sites that publish an XML sitemap. Without one, there is nothing to compare.

**Will it tell me when a page is edited?** No, only when a page is added to or removed from the sitemap. An edit to an existing page is not a new page.

**Is there a delay?** A page is detected when the site adds it to its sitemap, which is usually the day it is published but can lag.

**What if a competitor changes all its URLs?** Every new URL is reported once. Path filters and a maximum cost per run limit the surprise.

**Is it allowed?** It reads public sitemap files that sites publish for machines, respects `robots.txt`, collects no personal data and does not bypass any protection.

## Go further

- Full tutorial with automation recipes and limits: [Get an alert when a competitor publishes a new page](/tutorials/competitor-new-pages-alert/).
- Want the full URL list of a site, not only the changes? [Export all URLs from a sitemap](/tutorials/sitemap-url-inventory-diff/).
- Follow their blog feed too: [RSS to JSON with new-item alerts](/tutorials/rss-to-json-new-items/).

**Actor page:** [Competitor New Pages Alert on the Apify Store](https://apify.com/brainsower/competitor-new-pages-alert?fpr=2vk49s)

> **Try it on Apify:** [Competitor New Pages Alert](https://apify.com/brainsower/competitor-new-pages-alert?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

Need it set up for you? See [services](/services/).

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).

**Need it done for you?** We can set up your change alerts and export them to Sheets, Slack or CSV: [see the Fiverr offer](https://www.fiverr.com/s/WeomXL7).
