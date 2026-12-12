---
title: "Sitemap URL Inventory & Diff: all URLs and what changed"
description: "Lists every URL a site publishes in its sitemaps (indexes and .gz included) and returns only new and removed URLs on scheduled runs."
permalink: /actors/sitemap-url-inventory-diff/
---

# Sitemap URL Inventory & Diff

Reads robots.txt and sitemaps (indexes, gzip, plain text), lists every URL (inventory mode) or only the URLs added or removed since the last run (diff mode).

- **Apify Store page:** [apify.com/brainsower/sitemap-url-inventory-diff](https://apify.com/brainsower/sitemap-url-inventory-diff?fpr=2vk49s)
- **API id:** `brainsower~sitemap-url-inventory-diff`
- **Tutorial:** [step-by-step guide](/tutorials/sitemap-url-inventory-diff/)

## Pricing (pay per event, checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }}) {#pricing}

| Price | Charged | Event |
|---|---|---|
| $0.0005 | per URL returned in the dataset | `url-result` |
| $0.002 | per target read successfully | `target-checked` |

Platform usage is included, no start fee. Set **Maximum cost per run** in Apify to cap spending. The Actor page is the reference if prices change.

## Main inputs

`targets`, `mode` (`diff`/`inventory`), `maxUrlsPerTarget`, `maxSitemapsPerTarget`, `stateStoreName`

## Good to know

The first diff run reports every URL as new (baseline, billed per URL). Only URLs present in sitemaps are listed.
