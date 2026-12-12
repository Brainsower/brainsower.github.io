---
title: "How to get new RSS or Atom items as JSON, in Slack or Google Sheets, without duplicates"
description: "Four ways to turn an RSS or Atom feed into JSON and get only the new articles in Slack or Google Sheets: a free shell script, Slack's feed app, IMPORTFEED, and a scheduled Apify Actor."
permalink: /guides/rss-feed-new-articles-slack-google-sheets/
layout_type: article
product: "rss-atom-monitor"
---

# How to get new RSS or Atom items as JSON, in Slack or Google Sheets, without duplicates

You follow a few blogs, release feeds or security bulletins, and you want each **new** article as a clean row or message, once. Converting a feed to JSON is the easy half. The hard half is **remembering what you already saw**, because feeds repeat items, change their IDs and sometimes disappear for a day.

This guide compares four ways, from free to automated.

## Method 1: a shell script (free)

An Atom feed is plain XML. This prints the ID of each entry, and `comm` keeps only the ones you have not seen:

```bash
curl -s https://blog.rust-lang.org/feed.xml \
  | grep -o '<id>[^<]*' | sed 's/<id>//' | sort > today.txt

# new items = in today.txt but not in seen.txt
comm -13 seen.txt today.txt
cat today.txt seen.txt | sort -u > seen.new && mv seen.new seen.txt
```

Run it from cron. On that feed it prints the entry URLs, for example `https://blog.rust-lang.org/2026/11/27/Rust-1.100.1/`. Limits: RSS 2.0 uses `<guid>` or `<link>` instead of `<id>`, you must handle each format, and you still have to send the result somewhere. Good for one feed you control.

## Method 2: Slack's built-in feed app (free)

In Slack, the RSS app lets you run `/feed subscribe https://example.com/feed.xml` in a channel, and new items are posted there. It is the quickest way to get articles in Slack. It posts links, not JSON, you cannot filter by keyword, and on a free Slack plan the number of apps is limited.

## Method 3: Google Sheets `IMPORTFEED` (free)

In a sheet, `=IMPORTFEED("https://blog.rust-lang.org/feed.xml", "items", TRUE)` fills a table with the latest items. It is a **live view, not a history**: when the feed rotates old items out, they disappear from the sheet, and refresh timing is not under your control. To keep a log you need a script that copies new rows. Good for a quick look, weak for a record.

## Method 4: RSS & Atom Feed Monitor on Apify

**[RSS & Atom Feed Monitor](https://apify.com/brainsower/rss-atom-monitor?fpr=2vk49s)** reads RSS 2.0, Atom 1.0 and RSS 1.0 feeds, stores which items it already returned, and outputs **only new items as JSON**. If a feed cannot be read completely, it outputs nothing for it and keeps its history, so the next run does not invent "new" items.

### Step 1: fill in the input

```json
{
  "feeds": ["https://blog.rust-lang.org/feed.xml", "https://www.debian.org/security/dsa-long"],
  "includeKeywords": ["security"]
}
```

You can also give a web page URL: if it declares its feed with `<link rel="alternate">`, the feed is detected. Keywords match title, summary and categories, ignoring case and accents.

### Step 2: the first run

By default the first run returns the **20 most recent items per feed** and records the rest as seen, so you do not pay for years of archive. Set `skipExistingOnFirstRun` to start from zero.

### Step 3: schedule it

Save the input as a task and add an Apify **Schedule**, for example `0 8 * * *` for every morning. Each new item is one row:

```json
{
  "feedUrl": "https://www.debian.org/security/dsa-long",
  "feedTitle": "Debian Security",
  "id": "https://lists.debian.org/debian-security-announce/2026/msg00605.html",
  "title": "DSA-6683-1 rtpengine - security update",
  "link": "https://lists.debian.org/debian-security-announce/2026/msg00605.html",
  "published": "2026-12-04T00:00:00.000Z",
  "categories": [],
  "checkedAt": "2026-12-06T09:35:20.614Z"
}
```

This is a real row from one of our runs (trimmed to the main fields). Links are absolute and stripped of `utm_*` tracking parameters, and author fields are never extracted.

### Step 4: send it to Slack or Google Sheets

- **Slack:** on the task page open *Integrations*, choose *Slack*, event *Run succeeded*, and pick a channel.
- **Google Sheets:** with Zapier use *Apify: Actor run finished*, then *Apify: Get dataset items*, then *Google Sheets: Create spreadsheet row*. Make works the same way. The sheet receives each new item once and keeps the full history.
- **n8n:** use the Apify community node to trigger on the run and fetch the dataset items.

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

Pay per event on your Apify account (prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }}): **$0.001 per new item** and **$0.001 per feed read successfully**. These figures are computed from the published prices, not measured on a long run.

Ten feeds checked daily cost $0.01 per day, plus $0.001 per new item. With about 5 new items a day that is roughly **$0.45 per month**. The first run of those ten feeds costs at most $0.21. Unreadable feeds are not charged, and **Maximum cost per run** caps any run.

## Which method should you choose?

- One feed, you like scripts: **method 1**.
- Links in a Slack channel are enough: **method 2**.
- A throwaway look at a feed: **method 3**.
- Many feeds, keyword filters, JSON output, a durable history in Sheets or a database: **method 4**.

## FAQ

**Does it support JSON Feed?** No, only RSS 2.0, Atom 1.0 and RSS 1.0 (RDF).

**Will I get duplicates if a feed changes its IDs?** The Actor tracks items it has seen and is built to avoid repeats, but a publisher that rewrites every ID and link at once can make old items look new. The first-run cap and Maximum cost per run limit that surprise.

**Can it read paywalled or logged-in feeds?** No. Public feeds only.

**Does keyword matching handle word forms?** No, it is a substring match without stemming. Use short stems such as `secur`.

**Is it allowed?** Feeds are published for machines to read. The Actor respects `robots.txt`, uses no proxy and collects no personal data.

## Go further

- Full tutorial with filters and limits: [RSS to JSON: get only new feed items](/tutorials/rss-to-json-new-items/).
- Tracking software versions? [Release notes and changelog alerts](/tutorials/release-notes-changelog-alerts/).
- Want pages, not posts? [Competitor new pages alert](/tutorials/competitor-new-pages-alert/).

**Actor page:** [RSS & Atom Feed Monitor on the Apify Store](https://apify.com/brainsower/rss-atom-monitor?fpr=2vk49s)

> **Try it on Apify:** [RSS & Atom Feed Monitor](https://apify.com/brainsower/rss-atom-monitor?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

Need it set up for you? See [services](/services/).

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).

**Need it done for you?** We can set up your change alerts and export them to Sheets, Slack or CSV: [see the Fiverr offer](https://www.fiverr.com/s/WeomXL7).
