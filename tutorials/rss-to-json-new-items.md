---
title: "rss2json alternative: RSS to JSON API, only new items"
description: "RSS to JSON API alternative to rss2json: get only new feed items, filter by keyword, unlimited feeds. Pay per use ($0.001/item), free first run."
permalink: /tutorials/rss-to-json-new-items/
layout_type: article
product: "rss-atom-monitor"
faq:
  - q: "Is there a free rss2json alternative?"
    a: "RSS & Atom Feed Monitor is a pay-per-use alternative, not a free-forever one: $0.001 per new item and $0.001 per feed read, with no subscription and no feed limit. Apify's free plan covers the first runs, so you can test it at no cost. It is a different service from rss2json, with a different feature set."
  - q: "How do I convert an RSS feed to JSON?"
    a: "Give the feed URL to the Actor, by API call or in the Apify Console. It reads RSS 2.0, Atom 1.0 and RSS 1.0 feeds and returns one JSON object per item, with title, link, published date, summary and categories."
  - q: "How do I get only new items from an RSS feed?"
    a: "The Actor remembers the items it already returned for each feed and outputs only the new ones on every scheduled run. You can also filter by keyword and exclude words, then send the result to Slack, Google Sheets, Make or n8n."
---

# rss2json alternative: convert RSS to JSON and get only new items

Looking for an **rss2json alternative**, an RSS to JSON API that returns only the new items? Converting a feed to JSON is easy. The hard part is **not getting the same items again on every run**: GUIDs change, aggregators repeat articles, feeds break. This tutorial sets up a feed watch that returns **only the items you have not seen yet**, filtered by keyword, on a schedule.

It uses **[RSS & Atom Feed Monitor](https://apify.com/brainsower/rss-atom-monitor?fpr=2vk49s)**, an Apify Actor that reads RSS 2.0, Atom 1.0 and RSS 1.0 (RDF) feeds and remembers which items it already returned.

## What you need

- An Apify account (the run is billed to it, see [cost](#what-it-costs)).
- Feed URLs, or web pages that declare their feed with `<link rel="alternate">` (they are detected automatically).

## Step 1: list your feeds and keywords

Example: security announcements from two sources, keeping only items that mention security:

```json
{
  "feeds": ["https://blog.rust-lang.org/feed.xml", "https://www.debian.org/security/dsa-long"],
  "includeKeywords": ["security"]
}
```

Keyword filters apply to the title, summary and categories, and ignore case and accents. Use `excludeKeywords` to drop noise.

## Step 2: run it once

A feed can hold thousands of items, and each item returned is billed. By default the first run returns only the **20 most recent items per feed** (`firstRunMaxItemsPerFeed`) and records the others as seen. Set it to `0` for everything, or turn on `skipExistingOnFirstRun` to start from zero.

## Step 3: schedule it

Save the input as a task and create a **Schedule** (hourly: `0 * * * *`, daily: `0 8 * * *`). Unchanged feeds answer `304 Not Modified` and cost almost nothing in platform time.

## Example output

```json
{
  "feedUrl": "https://www.debian.org/security/dsa-long",
  "feedTitle": "Debian Security",
  "feedFormat": "rss1",
  "id": "https://lists.debian.org/debian-security-announce/2026/msg00605.html",
  "title": "DSA-6683-1 rtpengine - security update",
  "link": "https://lists.debian.org/debian-security-announce/2026/msg00605.html",
  "published": "2026-12-04T00:00:00.000Z",
  "updated": null,
  "summary": "It was discovered that incorrect origin validation in the rtpengine…",
  "categories": [],
  "enclosures": [],
  "checkedAt": "2026-12-06T09:35:20.614Z"
}
```

Links are absolute and stripped of `utm_*` parameters. Author fields are never extracted.

## Automation recipe

- **Slack**: task page > *Integrations > Slack* > event *Run succeeded* > channel. Customise the message with the Handlebars template.
- **Google Sheets**: via Zapier (*Apify: Actor run finished* > *Apify: Get dataset items* > *Google Sheets: Create spreadsheet row*) or Make.
- **n8n**: install the Apify community node, trigger on the task's run, fetch the dataset items, then post them where you need.
- **Make**: Apify module, trigger on Actor runs plus an action that gets the dataset items.
- **Newsletter or LLM summary**: feed the dataset (new items only, no duplicates) to your summariser.

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~rss-atom-monitor/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"feeds": ["https://blog.rust-lang.org/feed.xml"], "firstRunMaxItemsPerFeed": 3}'
```

Output, one item per line (shortened, real run of 2026-12-11):

```json
{"feedTitle": "Rust Blog", "title": "Announcing Rust 1.100.1", "link": "https://blog.rust-lang.org/2026/11/27/Rust-1.100.1/", "published": "2026-11-27T00:00:00.000Z"}
{"feedTitle": "Rust Blog", "title": "Enabling the parallel frontend on nightly", "link": "https://blog.rust-lang.org/2026/11/16/enabling-parallel-frontend-on-nightly/", "published": "2026-11-16T00:00:00.000Z"}
{"feedTitle": "Rust Blog", "title": "Announcing Rust 1.100.0", "link": "https://blog.rust-lang.org/2026/11/12/Rust-1.100.0/", "published": "2026-11-12T00:00:00.000Z"}
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }} on the Actor page:

- **$0.001 per new item** written to the dataset.
- **$0.001 per feed** read successfully, including feeds with no new item. Feeds that cannot be read are not charged.

Examples: 10 feeds checked daily cost **$0.01 per day** plus $0.001 per new item; with about 5 new items a day, that is about $0.45 per month. The first run of those 10 feeds costs at most 10 × $0.001 + 200 × $0.001 = $0.21. Set **Maximum cost per run** to cap spending.

## Limits to know

- JSON Feed is not supported; no JavaScript rendering, no login, no paywalled feeds.
- Keyword matching is substring-based (no stemming).
- A feed that cannot be read completely produces no output and no charge, and its history is untouched.

## Related tutorials

- Comparing methods first? Read [how to get new RSS items as JSON in Slack or Google Sheets without duplicates](/guides/rss-feed-new-articles-slack-google-sheets/).
- Following software releases? [Release notes and changelog alerts](/tutorials/release-notes-changelog-alerts/) normalises version numbers.
- Pair with [Hacker News alerts](/tutorials/hacker-news-alerts/) and [Competitor new pages alert](/tutorials/competitor-new-pages-alert/) in the same Slack channel.

**Actor page:** [RSS & Atom Feed Monitor on the Apify Store](https://apify.com/brainsower/rss-atom-monitor?fpr=2vk49s)

> **Try it on Apify:** [RSS & Atom Feed Monitor](https://apify.com/brainsower/rss-atom-monitor?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).

## Ready-made n8n template

If you use n8n, import the free template [New RSS items filtered by keyword to Google Sheets](/templates/rss-atom-monitor/): the workflow is already wired to this tool, with the settings in one node and the real cost of a test run.
