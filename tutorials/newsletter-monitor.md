---
title: "Get the new articles of your newsletters (Substack, Ghost, Beehiiv) as Markdown"
description: "Follow Substack, Ghost and Beehiiv newsletters and receive only the new articles, as clean LLM-ready Markdown, on a schedule. Paid previews flagged, no author names, comments or subscriber data."
publish_before_actor: true  # CEO decision BRA-204: online before the Actor is public; remove when public
permalink: /tutorials/newsletter-monitor/
layout_type: article
product: "newsletter-monitor"
---

# How to get only the new articles of the newsletters you follow, as Markdown

You follow a dozen newsletters. Reading them all, or copying their posts somewhere to search, summarise or archive them, is slow. A plain RSS reader shows everything again and again, and the text comes as raw HTML. What you want is **a daily list of what is new, with the article text already clean**.

This tutorial uses **[Newsletter Monitor](https://apify.com/brainsower/newsletter-monitor?fpr=2vk49s)**, an Apify Actor that reads the **public feed** of each newsletter, remembers what it has already returned, and gives you only the **new articles**, with the text converted to Markdown.

## What you need

- An Apify account (the run is billed to it, see [cost](#what-it-costs)).
- The addresses of the newsletters. You do not need their feed URLs.

## What you get, and what you never get

You get, per article: title, subtitle, link, publication date, the article text as Markdown, word count, reading time, tags, cover image and podcast audio link when there is one.

You **never** get author names, comments or subscriber data: those fields are not read at all. The Actor only reads public feeds, with no login and no paywall bypass.

## Step 1: paste the newsletters

Put one address per line in **Newsletter URLs**. All of these work:

| You write | Notes |
|---|---|
| `https://www.lennysnewsletter.com` | Substack on a custom domain |
| `https://name.substack.com` or `https://open.substack.com/pub/name` | Substack |
| `https://www.platformer.news` | Ghost |
| `https://www.neatprompts.com` | Beehiiv (the feed on `rss.beehiiv.com` is found for you) |
| `https://medium.com/@name`, `https://buttondown.com/name` | Medium, Buttondown |
| `https://example.com/feed` | A feed URL works too (RSS 2.0, Atom, RSS 1.0) |

The Actor tries `/feed`, then `/rss/`, then the feed declared by the home page. Substack profile pages (`substack.com/@name`) are not supported: use the newsletter's own address.

## Step 2: first run

```json
{
  "newsletters": [
    "https://www.lennysnewsletter.com",
    "https://www.platformer.news",
    "https://newsletter.pragmaticengineer.com",
    "https://www.astralcodexten.com",
    "https://www.neatprompts.com"
  ],
  "firstRunMaxItemsPerFeed": 5
}
```

A newsletter feed usually holds its last 10 to 50 articles. By default the first run returns the **10 most recent articles of each newsletter** (here 5, to keep the test small) and records the older ones as already seen: they are never returned or charged later. Set `firstRunMaxItemsPerFeed` to `0` for everything, or turn on `skipExistingOnFirstRun` to receive only future articles.

In a real test of this input, the run took 18 seconds and returned **25 articles** (5 per newsletter): 25 × $0.001 + 5 newsletters × $0.0005 = $0.0275. One row, shortened:

```json
{
  "newsletterTitle": "Platformer",
  "platform": "ghost",
  "title": "The first big social media ban isn't working",
  "url": "https://www.platformer.news/australia-teen-social-media-ban-report/",
  "published": "2026-12-11T01:43:03.000Z",
  "contentStatus": "full",
  "contentMarkdown": "![The first big social media ban isn't working](https://storage.ghost.io/…)\n\nNext week, I’ll end the year with some predictions for 2027, along with …",
  "contentTruncated": false,
  "wordCount": 1957,
  "readingTimeMinutes": 9,
  "summary": "Australia's move to remove teens from platforms resulted in more of them using social media than before",
  "categories": ["Social Media"]
}
```

## Step 3: know what the feed gave you (`contentStatus`)

The feed contains what the publisher chose to put in it. `contentStatus` tells you, per article:

| Value | Meaning |
|---|---|
| `full` | The whole article is in `contentMarkdown` |
| `paywalledPreview` | Substack paid post: the opening paragraphs only |
| `summary` | The feed only has a short excerpt (Ghost members-only posts, some Beehiiv-based sites) |
| `none` | No text in the feed |

In the 25 articles of the test above, 20 were `full`, 4 `paywalledPreview` and 1 `summary`. The Actor does not log in and never gets around a paywall. If you do not want previews, set `"skipPaywalledPreviews": true`: they are not output and not charged.

Beehiiv publishers sometimes leave merge tags such as `{{first_name | there}}` in their feed. They are kept as they are in the Markdown.

## Step 4: "new articles only" and how the memory works

The Actor stores, **for each newsletter**, the articles it has seen, in a named key-value store (`stateStoreName`). From the second run on, you get only articles that were not there before. Right after the test above, a second run returned **0 articles**, 5 feeds answering "not modified", and only one free status row (`"type": "no-change"`): skip it in your integrations. Set `emitNoChangeRecord` to `false` for an empty dataset instead.

- An article is recognised by its id **and** its link: a feed that changes one of them does not create a duplicate.
- An article that leaves the feed and comes back is not new again.
- A newsletter that cannot be read completely (error, robots.txt refusal, no feed found) returns nothing, costs nothing, and its memory is untouched: no false "new" next time.
- Use a different `stateStoreName` for each separate watchlist.

## Step 5: schedule it

1. Save your input as a **task** (Actor page, *Save as a new task*).
2. In Apify, open **Schedules**, create one such as `0 7 * * *` (every day at 07:00 UTC), and add the task.
3. Optional: on the task, open *Integrations* and send each run to Slack, email, Google Sheets, Notion, Make, Zapier or n8n.

Substack feeds list the 20 most recent articles and Ghost feeds 15. If a newsletter publishes more than that between two runs, the oldest are missed, so a daily schedule is plenty for almost everyone.

## Step 6: filters

| Input | What it does |
|---|---|
| `includeKeywords` | keep articles whose title, summary or tags contain at least one of the words, e.g. `["pricing", "onboarding"]` |
| `excludeKeywords` | drop articles containing one of the words, e.g. `["sponsored"]` |
| `maxItemAgeDays` | ignore articles older than N days |
| `includeContent` | `false` to get links and summaries only, without Markdown |
| `maxContentChars` | cut the Markdown to N characters (`contentTruncated` tells you) |
| `skipPaywalledPreviews` | skip previews of paid posts |

Filtered-out articles are never charged (the newsletter check still is).

## Use the Markdown in a pipeline

`contentMarkdown` keeps headings, lists, links, images and code, drops subscribe, share and comment buttons, and makes every link absolute. That is what you want to feed a search index, a summariser, a notes app or your own scripts without cleaning HTML first.

One synchronous call starts the Actor, waits for the end of the run and returns the new articles. Put your Apify API token in `APIFY_TOKEN` (Apify Console, Settings, API and Integrations). The run is billed to your account.

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~newsletter-monitor/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"newsletters": ["https://www.platformer.news"], "firstRunMaxItemsPerFeed": 3}'
```

A synchronous call times out after 300 seconds. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, no start fee:

- **$0.0005 per newsletter checked** (`source-checked`): each newsletter read successfully in a run, with or without news (a feed answering "not modified" counts).
- **$0.001 per new article** (`article`).
- A newsletter that cannot be read, a filtered article, a skipped preview and the `no-change` status row are **free**.

Prices as set for the Actor in December 2026 (the Actor page is the reference).

| Case | Price |
|---|---|
| First run of the test above: 5 newsletters, 25 articles | $0.0275 |
| A run right after it: 5 newsletters, 0 articles | $0.0025 |
| 1 newsletter checked every hour | about $0.36 a month in checks |
| 1 newsletter checked once a day | about $0.015 a month in checks |
| 10 newsletters checked every day, about one new article each per week | about $0.19 a month ($0.15 in checks + $0.04 in articles) |

Set Apify's **Maximum cost per run** to cap a run: the Actor stops cleanly, and undelivered articles stay "new" for the next run.

## Good to know

- **Public feeds only.** No login, no paywall bypass, no proxy, no anti-bot bypass. robots.txt, `Crawl-delay` and `Retry-After` are respected, with one request per second per host by default.
- **Article text belongs to its publisher.** You are responsible for using it in line with their terms and copyright.
- **Limits:** feeds only (no JSON Feed, no JavaScript rendering); keyword filters look at title, summary and tags, not the full text.

## Related tutorials

- Any other feed, as JSON: [RSS to JSON: get only new feed items](/tutorials/rss-to-json-new-items/).
- Follow product announcements: [Get alerts for new releases](/tutorials/release-notes-changelog-alerts/).
- Follow a competitor's website itself: [Get an alert when a competitor publishes a new page](/tutorials/competitor-new-pages-alert/).

**Actor page:** [Newsletter Monitor on the Apify Store](https://apify.com/brainsower/newsletter-monitor?fpr=2vk49s)

> **Try it on Apify:** [Newsletter Monitor](https://apify.com/brainsower/newsletter-monitor?fpr=2vk49s) runs on the sample input without any setup. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
