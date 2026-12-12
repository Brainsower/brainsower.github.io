---
title: "Hacker News alerts for your keywords or domain, in Slack"
description: "Get notified when your product, a competitor's domain or a topic appears on Hacker News, with a points threshold. Official HN APIs, new stories only, pay per story."
permalink: /tutorials/hacker-news-alerts/
layout_type: article
product: "hacker-news-watch"
---

# How to get Hacker News alerts for a keyword or a domain

When your product, your company or a competitor's domain is posted on Hacker News, the discussion moves fast. This tutorial sets up an alert that returns **only the stories that are new since the last run** and match your keywords, domains and points threshold, then sends them to Slack.

It uses **[Hacker News Watch](https://apify.com/brainsower/hacker-news-watch?fpr=2vk49s)**, an Apify Actor that reads the official public Hacker News APIs (Firebase and Algolia). No scraping, no login.

## What you need

- An Apify account (the run is billed to it, see [cost](#what-it-costs)).
- The keywords and/or domains you want to watch.

## Step 1: choose what to watch

Example: watch the front page and Show HN, plus every story mentioning two technologies or linking to a domain, with at least 50 points:

```json
{
  "lists": ["top", "show"],
  "keywords": ["rust", "postgres"],
  "domains": ["github.com"],
  "minPoints": 50
}
```

- **Domain watch** includes subdomains. Keywords and domains are combined with OR.
- With `searchAllStories` (on by default), each keyword and each domain also runs one search over all HN stories, newest first.
- A story below your points threshold is not forgotten: it is output on the run where it reaches the threshold.

## Step 2: run once, then schedule

The first run of each list or search outputs at most 20 stories (`firstRunMaxItemsPerSource`) and remembers the rest without charging them. Then save the input as a task and add a **Schedule** (hourly `0 * * * *` or daily `0 8 * * *`).

## Example output

```json
{
  "id": 50781297,
  "title": "OpenSSH adds support for composite ML-DSA 87 / ECDSA p384",
  "url": "https://github.com/openssh/openssh-portable/commit/fc6f2653…",
  "domain": "github.com",
  "points": 167,
  "numComments": 30,
  "createdAt": "2026-12-06T05:37:18.000Z",
  "type": "story",
  "hnUrl": "https://news.ycombinator.com/item?id=50781297",
  "sources": ["top", "domain:github.com"],
  "listRank": 1,
  "checkedAt": "2026-12-06T10:22:08.254Z"
}
```

No usernames, post text or comments are collected: only story metadata.

## Automation recipe: Slack

1. On the task page open *Integrations > Slack* and log in with your Slack account.
2. Pick the event *Run succeeded*, the workspace and the channel.
3. Customise the message (Handlebars template); link to the run's dataset.

Other routes: a webhook on *Run succeeded* to **n8n** or **Make** (read the dataset, post one message per story), or **Google Sheets** through Make or Zapier to keep a log of every mention.

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~hacker-news-watch/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"lists": ["top"], "firstRunMaxItemsPerSource": 3}'
```

Output, one item per line (shortened, real run of 2026-12-11):

```json
{"id": 50854703, "title": "Stop the STOP CSAM Act", "domain": "blog.cryptographyengineering.com", "points": 274, "hnUrl": "https://news.ycombinator.com/item?id=50854703"}
{"id": 50850418, "title": "OpenFace – a permanent archive for open-source AI models", "domain": "openface.co", "points": 372, "hnUrl": "https://news.ycombinator.com/item?id=50850418"}
{"id": 50853931, "title": "Radius", "domain": "earendil.com", "points": 126, "hnUrl": "https://news.ycombinator.com/item?id=50853931"}
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }} on the Actor page:

- **$0.001 per new story** written to the dataset.
- **$0.0005 per list or search** read completely, including when nothing is new. A source that cannot be read is not charged.

Example: the input above uses 2 lists + 3 searches (2 keywords, 1 domain) = 5 sources, so **$0.0025 per run** plus $0.001 per new story. Run daily, that is about $0.08 per month before stories; run hourly, about $1.80 per month. Set **Maximum cost per run** to cap spending.

## Limits to know

- Keyword matching uses the title and URL only (not post text or comments).
- Points and comment counts come from the Algolia index and may lag the site by a few minutes.
- Search returns at most 1,000 stories per keyword.
- Hacker News is a trademark of Y Combinator; this Actor is not affiliated with it.

## Prefer a plain REST API?

If you would rather call an HTTP endpoint than run an Apify Actor, the same "new stories only" idea is also available as a REST API on RapidAPI: [Hacker News New Stories Alerts API](https://rapidapi.com/MrVrops/api/hacker-news-new-stories-alerts-api). No Apify account needed.

Call `GET /v1/hn/new` with `keywords` (up to 5, comma-separated) and/or `lists` (`top`, `new`, `best`, `ask`, `show`, `job`), plus optional `minPoints` and `limit`. The response contains `items`, a `cursor` and `hasMore`. Send the `cursor` back unchanged on the next call to get only what is new since then:

```bash
curl --request GET \
  --url 'https://hacker-news-new-stories-alerts-api.p.rapidapi.com/v1/hn/new?keywords=rust,postgres&minPoints=50' \
  --header 'X-RapidAPI-Key: YOUR_KEY' \
  --header 'X-RapidAPI-Host: hacker-news-new-stories-alerts-api.p.rapidapi.com'

# next call: add &cursor=<value returned by the previous call>
```

Replace `YOUR_KEY` with the key shown in your own RapidAPI account. The BASIC plan is free (300 requests per month); the PRO plan is $9 per month (10,000 requests per month). See the [API page](https://rapidapi.com/MrVrops/api/hacker-news-new-stories-alerts-api) for current plans.

## Related tutorials

- [Competitor new pages alert](/tutorials/competitor-new-pages-alert/) and [RSS to JSON](/tutorials/rss-to-json-new-items/): the same "new items only" pattern for sites and feeds.

**Actor page:** [Hacker News Watch on the Apify Store](https://apify.com/brainsower/hacker-news-watch?fpr=2vk49s)

> **Try it on Apify:** [Hacker News Watch](https://apify.com/brainsower/hacker-news-watch?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).

**Need it done for you?** We can set up your change alerts and export them to Sheets, Slack or CSV: [see the Fiverr offer](https://www.fiverr.com/s/WeomXL7).

## Ready-made n8n template

If you use n8n, import the free template [Hacker News keyword and domain alerts to Slack](/templates/hacker-news-watch/): the workflow is already wired to this tool, with the settings in one node and the real cost of a test run.
