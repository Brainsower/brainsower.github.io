---
title: "How to turn an RSS or Atom feed into a JSON API call"
description: "Read any RSS or Atom feed as clean JSON with one HTTP request, filter by keyword, and get only the items you have not seen before. Includes a curl call, field selection and a Python example."
permalink: /guides/turn-an-rss-feed-into-a-json-api/
layout_type: article
product: "rss-atom-monitor"
---

<script type="application/ld+json">{"@context": "https://schema.org", "@graph": [{"@type": "HowTo", "name": "How to turn an RSS or Atom feed into a JSON API call", "description": "Read any RSS or Atom feed as clean JSON with one HTTP request, filter by keyword, and get only the items you have not seen before. Includes a curl call, field selection and a Python example.", "tool": [{"@type": "HowToTool", "name": "RSS & Atom Feed Monitor (Apify Actor)"}], "step": [{"@type": "HowToStep", "position": 1, "name": "Pick the feed URLs", "url": "https://tools.brainsower.com/guides/turn-an-rss-feed-into-a-json-api/#step-1"}, {"@type": "HowToStep", "position": 2, "name": "Call the Actor and read JSON", "url": "https://tools.brainsower.com/guides/turn-an-rss-feed-into-a-json-api/#step-2"}, {"@type": "HowToStep", "position": 3, "name": "Filter by keyword and keep only new items", "url": "https://tools.brainsower.com/guides/turn-an-rss-feed-into-a-json-api/#step-3"}, {"@type": "HowToStep", "position": 4, "name": "Use the JSON in your code", "url": "https://tools.brainsower.com/guides/turn-an-rss-feed-into-a-json-api/#step-4"}]}, {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Why not parse the XML myself?", "acceptedAnswer": {"@type": "Answer", "text": "You can for one well-formed feed. The Actor adds what is tedious to maintain: the three formats in one schema, absolute links, deduplication and a memory of what you already processed."}}, {"@type": "Question", "name": "Can I get all the items of the feed?", "acceptedAnswer": {"@type": "Answer", "text": "On the first run, yes: set firstRunMaxItemsPerFeed to 0 to return everything the feed contains. Later runs with the same input return only new items."}}, {"@type": "Question", "name": "Does it return the full article text?", "acceptedAnswer": {"@type": "Answer", "text": "It returns what the feed carries: title, link, date, a summary and categories. Whether the feed holds the full text depends on the site."}}, {"@type": "Question", "name": "Is it rate limited?", "acceptedAnswer": {"@type": "Answer", "text": "Unchanged feeds are re-requested with conditional headers and answer 304, so frequent schedules are light on the source."}}]}]}</script>

# How to turn an RSS or Atom feed into a JSON API call

A feed is XML, with variations between RSS 1.0, RSS 2.0 and Atom: relative links, tracking parameters, dates in several formats, HTML in the summary. If your code or automation wants a plain **JSON list of items**, parsing that yourself is a small project, and keeping track of what you already processed is another one.

Here is a way to get one JSON array per call, with the same field names for every feed format, and optionally **only the items not returned before**.

<h3 id="step-1">Step 1: pick the feed URLs</h3>

Give feed URLs, or web pages that declare their feed with `<link rel="alternate">` (they are detected automatically). JSON Feed is not supported, and there is no JavaScript rendering, no login and no paywalled feeds.

<h3 id="step-2">Step 2: call the Actor and read JSON</h3>

```json
{ "feeds": ["https://www.debian.org/security/dsa-long"], "firstRunMaxItemsPerFeed": 10 }
```

One call to the API (below) returns a JSON array: `feedTitle`, `title`, `link`, `published`, `summary`, `categories`, `enclosures`, `id` and `checkedAt`. Links are absolute and stripped of `utm_*` parameters, and author fields are never extracted. Use `fields=` on the call to keep only the columns you need.

<h3 id="step-3">Step 3: filter by keyword and keep only new items</h3>

`includeKeywords` and `excludeKeywords` apply to the title, the summary and the categories, ignoring case and accents. Matching is substring-based, with no stemming. Because the Actor remembers the items already returned (in a named store in your account), a second call with the same input returns **only what is new**. By default the first run returns the 20 most recent items per feed; set `firstRunMaxItemsPerFeed` to `0` for everything, or turn on `skipExistingOnFirstRun` to start from zero.

<h3 id="step-4">Step 4: use the JSON in your code</h3>

```python
import os, requests

r = requests.post(
    "https://api.apify.com/v2/acts/brainsower~rss-atom-monitor/run-sync-get-dataset-items",
    headers={"Authorization": f"Bearer {os.environ['APIFY_TOKEN']}"},
    json={"feeds": ["https://www.debian.org/security/dsa-long"], "includeKeywords": ["openssl"]},
    timeout=300,
)
for item in r.json():
    print(item["published"][:10], item["title"], item["link"])
```

Each call is a normal HTTP request, so it also works from a cron job, a serverless function or an automation tool.

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~rss-atom-monitor/run-sync-get-dataset-items&fields=feedTitle,title,link,published" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"feeds": ["https://www.debian.org/security/dsa-long"], "includeKeywords": ["openssl"], "firstRunMaxItemsPerFeed": 0}'
```

Output (shortened, real run of 2026-12-12; one item matched the keyword):

```json
{"feedTitle": "Debian Security", "title": "DSA-6682-1 openssl - security update", "link": "https://lists.debian.org/debian-security-announce/2026/msg00604.html", "published": "2026-12-04T00:00:00.000Z"}
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }} on the Actor page:

- **$0.001 per new item** written to the dataset.
- **$0.001 per feed** read successfully, including feeds with no new item. Feeds that cannot be read are not charged.

10 feeds checked daily cost **$0.01 per day** plus $0.001 per new item; with about 5 new items a day, about $0.45 per month. Set **Maximum cost per run** to cap spending.

## Limits to know

- Unchanged feeds answer `304 Not Modified` and cost almost nothing in platform time, but a feed that cannot be read completely produces no output and no charge, and its history stays untouched.
- A synchronous call returns after the run ends and times out at 300 seconds: for many feeds, start the run asynchronously.
- No JSON Feed, no JavaScript rendering, no login or paywalled feeds.

## FAQ

**Why not parse the XML myself?** You can for one well-formed feed. The Actor adds what is tedious to maintain: the three formats in one schema, absolute links, deduplication and a memory of what you already processed.

**Can I get all the items of the feed?** On the first run, yes: set firstRunMaxItemsPerFeed to 0 to return everything the feed contains. Later runs with the same input return only new items.

**Does it return the full article text?** It returns what the feed carries: title, link, date, a summary and categories. Whether the feed holds the full text depends on the site.

**Is it rate limited?** Unchanged feeds are re-requested with conditional headers and answer 304, so frequent schedules are light on the source.

## Related

- [RSS to JSON: get only new feed items, with keyword filters](/tutorials/rss-to-json-new-items/): full tutorial
- [How to get new RSS or Atom items in Slack or Google Sheets, without duplicates](/guides/rss-feed-new-articles-slack-google-sheets/): four methods compared

**Actor page:** [RSS & Atom Feed Monitor on the Apify Store](https://apify.com/brainsower/rss-atom-monitor?fpr=2vk49s)

> **Try it on Apify:** [RSS & Atom Feed Monitor](https://apify.com/brainsower/rss-atom-monitor?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
