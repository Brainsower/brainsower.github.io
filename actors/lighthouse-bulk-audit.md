---
title: "Bulk Lighthouse Audit & Performance Regression Alerts: Lighthouse on many URLs, no API key"
description: "Run Google Lighthouse on a list of URLs: performance, accessibility, best practices and SEO scores, Core Web Vitals, page weight and top fixes. No Google API key or quota. Optional tracking flags score drops between runs. Failed pages are free."
published: false  # Actor not public yet: remove this line when it is on the Apify Store
permalink: /actors/lighthouse-bulk-audit/
---

# Bulk Lighthouse Audit & Performance Regression Alerts

Paste a list of URLs and get one row per page and device: the four Lighthouse scores, Core Web Vitals (LCP, CLS, TBT, FCP), page weight and the top fixes ranked by estimated gain. Lighthouse runs inside the Actor, so there is no Google API key and no PageSpeed quota to manage. Turn on tracking and schedule the Actor to learn which pages got slower after a release. Pages that fail to load, block automated browsers or are excluded by robots.txt are free.

- **Apify Store page:** [apify.com/brainsower/lighthouse-bulk-audit](https://apify.com/brainsower/lighthouse-bulk-audit?fpr=2vk49s)
- **API id:** `brainsower~lighthouse-bulk-audit`
- **Tutorial:** [step-by-step guide](/tutorials/lighthouse-bulk-audit/)

## Pricing (pay per event)

| Price | Charged | Event |
|---|---|---|
| $0.004 | per successful audit (one URL on one device), first 30 seconds included | `page-audited` |
| $0.004 | per started 30-second block beyond the first 30 seconds, very heavy pages only | `extra-audit-time` |

No start fee. A normal page takes 15 to 25 seconds and costs $0.004. A page that needs 50 seconds costs $0.008. Failed, blocked and robots.txt-excluded pages are free. Set **Maximum cost per run** in Apify to cap spending. The Actor page is the reference if prices change.

## Main inputs

`urls`, `device`, `categories`, `compactOutput`, `maxIssues`, `trackRegressions`, `regressionThreshold`, `stateStoreName`, `pageTimeoutSecs`, `maxUrls`

## Good to know

Lab data from a Lighthouse run on Apify servers, not field data: compare runs of this Actor with each other. robots.txt is always respected, no proxy is used, and a site that blocks automated browsers is reported as `blocked`, not bypassed.
