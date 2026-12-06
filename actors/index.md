---
title: "BrainSower Actors on Apify: prices and inputs"
description: "The five BrainSower monitoring Actors on the Apify Store, with their pay-per-event prices, main inputs, tutorials and example API clients in Python and Node.js."
permalink: /actors/
---

# Actors

| Actor | What it returns | Price (checked 2026-12-06) |
|---|---|---|
| [Sitemap URL Inventory & Diff](/actors/sitemap-url-inventory-diff/) | Every URL of a site, or only added and removed URLs | $0.0005 / URL + $0.002 / target |
| [RSS & Atom Feed Monitor](/actors/rss-atom-monitor/) | New feed items as JSON, keyword filters | $0.001 / item + $0.001 / feed |
| [Hacker News Watch](/actors/hacker-news-watch/) | New HN stories by keyword, domain, points | $0.001 / story + $0.0005 / source |
| [PDF to Text & Markdown](/actors/pdf-to-text-markdown/) | Text and Markdown per page, OCR for scans | $0.003 / PDF + $0.0005 / page (OCR $0.004) |
| [EU Tenders (TED) Monitor](/actors/eu-tenders-ted-monitor/) | EU tender notices by CPV, country, value | $0.002 / notice + $0.002 / search (new mode) |

All prices are pay per event on your Apify account; see [how pricing works](/about/).

## Example code

Two minimal, dependency-free clients that start any of these Actors through the Apify API and print the results. The API token is read from the `APIFY_TOKEN` environment variable, never written in the code.

- Python: [apify-actor-client-python](https://github.com/brainsower/apify-actor-client-python)
- Node.js: [apify-actor-client-node](https://github.com/brainsower/apify-actor-client-node)

```bash
export APIFY_TOKEN=...   # from Apify Console > Settings > API & Integrations
python run_actor.py brainsower~hacker-news-watch '{"lists":["show"],"minPoints":100}'
```
