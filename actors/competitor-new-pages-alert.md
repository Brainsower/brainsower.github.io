---
title: "Competitor New Pages Alert: a marketing watch of competitor new pages"
description: "Alerts on new (or removed) pages of the websites you choose, from their public XML sitemaps, with path filters and an optional JSON webhook."
permalink: /actors/competitor-new-pages-alert/
---

# Competitor New Pages Alert

Watches the XML sitemaps of competitor websites and reports only the pages that are new (or removed) since the previous run, with path filters and a JSON webhook.

**A marketing watch tool.** Built for marketing, product and sales teams who want to know the day a competitor publishes a new pricing page, landing page, blog post, docs page or job offer. To inventory and audit the URLs of your own site for SEO, use [Sitemap URL Inventory & Diff](/actors/sitemap-url-inventory-diff/) instead.

- **Apify Store page:** [apify.com/brainsower/competitor-new-pages-alert](https://apify.com/brainsower/competitor-new-pages-alert?fpr=2vk49s)
- **API id:** `brainsower~competitor-new-pages-alert`
- **Tutorial:** [step-by-step guide](/tutorials/competitor-new-pages-alert/)
- **n8n template:** [New pages on a competitor website to Slack](/templates/competitor-new-pages-alert/)

## Pricing (pay per event, checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }}) {#pricing}

| Price | Charged | Event |
|---|---|---|
| $0.001 | per alert (new or removed page) | `page-alert` |
| $0.002 | per domain whose sitemaps were read completely | `domain-checked` |

Platform usage is included, no start fee. Set **Maximum cost per run** in Apify to cap spending. The Actor page is the reference if prices change.

## Main inputs

`domains`, `includePatterns`, `excludePatterns`, `alertOn` (`new`/`removed`/`both`), `webhookUrl`, `firstRunMaxUrlsPerDomain` (default 0 = baseline only)

## Good to know

First run records a baseline and sends no alert by default. Sites without a sitemap cannot be watched.
