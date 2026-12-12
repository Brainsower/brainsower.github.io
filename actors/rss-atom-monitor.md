---
title: "RSS & Atom Feed Monitor: RSS to JSON, new items only"
description: "Monitors RSS 2.0, Atom and RSS 1.0 feeds and returns only items that are new since the last run, with keyword filters and cross-feed deduplication."
permalink: /actors/rss-atom-monitor/
---

# RSS & Atom Feed Monitor

Reads RSS 2.0, Atom 1.0 and RSS 1.0 feeds, remembers what it already returned, and outputs only new items as JSON, with include/exclude keyword filters.

- **Apify Store page:** [apify.com/brainsower/rss-atom-monitor](https://apify.com/brainsower/rss-atom-monitor?fpr=2vk49s)
- **API id:** `brainsower~rss-atom-monitor`
- **Tutorial:** [step-by-step guide](/tutorials/rss-to-json-new-items/)
- **n8n template:** [New RSS items filtered by keyword to Google Sheets](/templates/rss-atom-monitor/)

## Pricing (pay per event, checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }}) {#pricing}

| Price | Charged | Event |
|---|---|---|
| $0.001 | per new item | `item-result` |
| $0.001 | per feed read successfully | `feed-checked` |

Platform usage is included, no start fee. Set **Maximum cost per run** in Apify to cap spending. The Actor page is the reference if prices change.

## Main inputs

`feeds`, `includeKeywords`, `excludeKeywords`, `firstRunMaxItemsPerFeed` (default 20), `skipExistingOnFirstRun`, `maxItemAgeDays`

## Good to know

JSON Feed is not supported. Feeds that cannot be read are not charged.
