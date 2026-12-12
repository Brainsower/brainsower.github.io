---
title: "Broken Link & Redirect Checker: broken links, chains and loops"
description: "Finds broken links, redirect chains and redirect loops on your own website, from a page, a list of pages or a sitemap. Monitoring mode returns only new problems."
permalink: /actors/broken-links-checker/
---

# Broken Link & Redirect Checker

Reads your pages, collects every link and checks each target once: HTTP status, every redirect hop, loops, DNS, timeout and TLS errors. In monitoring mode (`onlyNew`) a scheduled run returns only the problems not reported before.

- **Apify Store page:** [apify.com/brainsower/broken-links-checker](https://apify.com/brainsower/broken-links-checker?fpr=2vk49s)
- **API id:** `brainsower~broken-links-checker`
- **Tutorial:** [step-by-step guide](/tutorials/broken-links-checker/)
- **n8n template:** [Weekly broken links report by email](/templates/broken-links-checker/)

## Pricing (pay per event, checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }}) {#pricing}

| Price | Charged | Event |
|---|---|---|
| $0.001 | per page of your site read and scanned | `page-scanned` |
| $0.0005 | per unique link target verified (ok, redirected, broken or blocked) | `link-checked` |

Skipped URLs are not billed. Platform usage is included, no start fee. Set **Maximum cost per run** in Apify to cap spending. The Actor page is the reference if prices change.

## Main inputs

`startUrls`, `sitemaps`, `followInternalLinks`, `maxPages`, `checkExternalLinks`, `include` (`broken`/`problems`/`all`), `onlyNew`, `maxLinksToCheck`

## Good to know

Use it on sites you own or manage. robots.txt is respected, one request per second to your site, no proxy. Servers that answer 401, 403 or 429 are reported as `blocked`, never as broken. JavaScript-rendered links are not seen.
