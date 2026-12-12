---
title: "Hacker News Watch: new stories by keyword, domain and points"
description: "Returns only new Hacker News stories matching your keywords, domains and points threshold, from the official HN APIs."
permalink: /actors/hacker-news-watch/
---

# Hacker News Watch

Watches Hacker News lists and searches (official Firebase and Algolia APIs) and returns only new stories matching your keywords, domains, points and story types.

- **Apify Store page:** [apify.com/brainsower/hacker-news-watch](https://apify.com/brainsower/hacker-news-watch?fpr=2vk49s)
- **API id:** `brainsower~hacker-news-watch`
- **Tutorial:** [step-by-step guide](/tutorials/hacker-news-alerts/)
- **n8n template:** [Hacker News keyword and domain alerts to Slack](/templates/hacker-news-watch/)
- **Also available as an API on RapidAPI:** [Hacker News New Stories Alerts API](https://rapidapi.com/MrVrops/api/hacker-news-new-stories-alerts-api)

## Pricing (pay per event, checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }}) {#pricing}

| Price | Charged | Event |
|---|---|---|
| $0.001 | per new story | `item-result` |
| $0.0005 | per list or search read completely | `source-checked` |

Platform usage is included, no start fee. Set **Maximum cost per run** in Apify to cap spending. The Actor page is the reference if prices change.

## Main inputs

`lists`, `keywords`, `domains`, `searchAllStories`, `minPoints`, `minComments`, `maxAgeHours`, `storyTypes`, `firstRunMaxItemsPerSource` (default 20)

## Good to know

Story metadata only: no usernames, post text or comments. Not affiliated with Y Combinator.
