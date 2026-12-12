---
title: "How to get an alert when your brand or domain is posted on Hacker News"
description: "Track new Hacker News stories that mention your product name or link to your domain, with a minimum points threshold, using the official HN APIs. No scraping, no login, only new stories."
permalink: /guides/get-hacker-news-alerts-for-your-brand/
layout_type: article
product: "hacker-news-watch"
---

<script type="application/ld+json">{"@context": "https://schema.org", "@graph": [{"@type": "HowTo", "name": "How to get an alert when your brand or domain is posted on Hacker News", "description": "Track new Hacker News stories that mention your product name or link to your domain, with a minimum points threshold, using the official HN APIs. No scraping, no login, only new stories.", "tool": [{"@type": "HowToTool", "name": "Hacker News Watch (Apify Actor)"}], "step": [{"@type": "HowToStep", "position": 1, "name": "Decide what counts as a mention", "url": "https://tools.brainsower.com/guides/get-hacker-news-alerts-for-your-brand/#step-1"}, {"@type": "HowToStep", "position": 2, "name": "Run a search-only watch", "url": "https://tools.brainsower.com/guides/get-hacker-news-alerts-for-your-brand/#step-2"}, {"@type": "HowToStep", "position": 3, "name": "Schedule it and keep only new stories", "url": "https://tools.brainsower.com/guides/get-hacker-news-alerts-for-your-brand/#step-3"}, {"@type": "HowToStep", "position": 4, "name": "Send the alerts where you work", "url": "https://tools.brainsower.com/guides/get-hacker-news-alerts-for-your-brand/#step-4"}]}, {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How fast is the alert?", "acceptedAnswer": {"@type": "Answer", "text": "As fast as your schedule: an hourly run notices a story within the hour, plus the small lag of the Algolia index."}}, {"@type": "Question", "name": "Does it catch posts that link to my site without naming it?", "acceptedAnswer": {"@type": "Answer", "text": "Yes, with the domains option: any story whose link points to your domain or a subdomain is returned."}}, {"@type": "Question", "name": "Can I watch comments that mention my brand?", "acceptedAnswer": {"@type": "Answer", "text": "No. Only story titles and URLs are matched, and comments are not collected."}}, {"@type": "Question", "name": "Is it allowed?", "acceptedAnswer": {"@type": "Answer", "text": "It uses the official public Hacker News APIs (Firebase and Algolia), with no scraping and no login."}}]}]}</script>

# How to get an alert when your brand or domain is posted on Hacker News

When your product or a post about it reaches Hacker News, the first hours decide how it goes: replies to answer, a server to scale, a founder to warn. You want to know in minutes, not the next morning. The site has no e-mail alert of its own for a keyword, so the usual way is to check by hand.

This guide builds a watch on your **brand name** and your **domain**, using the official public Hacker News APIs.

<h3 id="step-1">Step 1: decide what counts as a mention</h3>

Two signals, combined with OR:

- **Keywords**: your product name, as it appears in titles. Matching uses the title and the URL, not the post text or the comments, so a product with a common word as its name will give noise: add the company name or raise the points threshold.
- **Domains**: stories whose link points at your site (subdomains included). This is the most reliable signal, because it catches posts that never write your name.

<h3 id="step-2">Step 2: run a search-only watch</h3>

You do not need to watch the front page for this. Leave `lists` empty and let each keyword and domain run one search over all HN stories, newest first:

```json
{
  "lists": [],
  "keywords": ["your-product"],
  "domains": ["your-site.com"],
  "searchAllStories": true,
  "minPoints": 20,
  "firstRunMaxItemsPerSource": 20
}
```

A story under your points threshold is not forgotten: it is output on the run where it reaches the threshold. Use `minComments`, `maxAgeHours` and `storyTypes` (for example Show HN only) to refine.

<h3 id="step-3">Step 3: schedule it and keep only new stories</h3>

The first run returns at most `firstRunMaxItemsPerSource` stories per search and remembers the rest without charging them. Then save the input as a task and add a **Schedule**: hourly (`0 * * * *`) if reaction time matters, daily (`0 8 * * *`) otherwise. Each run returns only stories not returned before.

<h3 id="step-4">Step 4: send the alerts where you work</h3>

On the task page open *Integrations → Slack*, choose the event *Run succeeded* and a channel; or add a webhook on *Run succeeded* to Make, Zapier or n8n and send an e-mail or a message per story. A Google Sheets row per story gives you a log of every mention over time.

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~hacker-news-watch/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"lists": [], "keywords": ["postgres"], "minPoints": 100, "searchAllStories": true, "firstRunMaxItemsPerSource": 3}'
```

Output (shortened, real run of 2026-12-12; `postgres` stands in for a product name):

```json
{"id": 50835970, "title": "Why Postgres synchronous replication doesn't have to cost 3x", "domain": "clickhouse.com", "points": 115, "numComments": 30, "hnUrl": "https://news.ycombinator.com/item?id=50835970"}
{"id": 50630294, "title": "Show HN: Mason – A lightweight Postgres read-replica, built on columnar storage", "domain": "masondata.ai", "points": 114, "numComments": 23, "hnUrl": "https://news.ycombinator.com/item?id=50630294"}
{"id": 50569516, "title": "Postgres 19 Repack: Faster, Built-In Table Bloat Cleanup", "domain": "snowflake.com", "points": 185, "numComments": 29, "hnUrl": "https://news.ycombinator.com/item?id=50569516"}
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }} on the Actor page:

- **$0.001 per new story** written to the dataset.
- **$0.0005 per list or search** read completely, including when nothing is new. A source that cannot be read is not charged.

The input above has 1 keyword and 1 domain = 2 searches, so **$0.001 per run** plus $0.001 per new story. Run daily, that is about $0.03 per month; run hourly, about $0.72 per month, before stories. Set **Maximum cost per run** to cap spending.

## Limits to know

- Keyword matching uses the title and URL only, not the post text or the comments.
- Points and comment counts come from the Algolia index and can lag the site by a few minutes.
- Search returns at most 1,000 stories per keyword.
- No usernames, post text or comments are collected: only story metadata.
- Hacker News is a trademark of Y Combinator; this Actor is not affiliated with it.

## FAQ

**How fast is the alert?** As fast as your schedule: an hourly run notices a story within the hour, plus the small lag of the Algolia index.

**Does it catch posts that link to my site without naming it?** Yes, with the domains option: any story whose link points to your domain or a subdomain is returned.

**Can I watch comments that mention my brand?** No. Only story titles and URLs are matched, and comments are not collected.

**Is it allowed?** It uses the official public Hacker News APIs (Firebase and Algolia), with no scraping and no login.

## Related

- [Hacker News alerts for your keywords or domain, in Slack](/tutorials/hacker-news-alerts/): full tutorial, with a plain REST API alternative
- [RSS to JSON: only new items](/tutorials/rss-to-json-new-items/): the same pattern for feeds

**Actor page:** [Hacker News Watch on the Apify Store](https://apify.com/brainsower/hacker-news-watch?fpr=2vk49s)

> **Try it on Apify:** [Hacker News Watch](https://apify.com/brainsower/hacker-news-watch?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
