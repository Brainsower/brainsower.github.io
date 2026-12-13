---
title: "Newsletter Monitor: new articles from Substack, Ghost and Beehiiv as LLM-ready Markdown"
description: "Get only the new articles of the newsletters you follow, from their public feeds, as clean Markdown. Paid previews flagged. No author names, comments or subscriber data. $0.001 per new article + $0.0005 per newsletter checked."
publish_before_actor: true  # CEO decision BRA-204: online before the Actor is public; remove when public
permalink: /actors/newsletter-monitor/
---

# Newsletter Monitor

Paste the addresses of the Substack, Ghost, Beehiiv, WordPress, Buttondown or Medium newsletters you follow. Each run returns **only the articles published since the previous run**: title, link, date and the article text as **LLM-ready Markdown** whenever the public feed contains it. Paid previews and summary-only feeds are flagged with `contentStatus`. The Actor never outputs author names, comments or subscriber data, never logs in and never bypasses a paywall.

- **Apify Store page:** [apify.com/brainsower/newsletter-monitor](https://apify.com/brainsower/newsletter-monitor?fpr=2vk49s)
- **API id:** `brainsower~newsletter-monitor`
- **Tutorial:** [step-by-step guide](/tutorials/newsletter-monitor/)

## Pricing (pay per event)

| Price | Charged | Event |
|---|---|---|
| $0.0005 | per newsletter read successfully in a run, with or without news | `source-checked` |
| $0.001 | per new article written to the dataset | `article` |

No start fee. Newsletters that cannot be read, filtered articles, skipped paid previews and the "no-change" status row are free. Set **Maximum cost per run** in Apify to cap spending. The Actor page is the reference if prices change.

## Main inputs

`newsletters`, `includeContent`, `maxContentChars`, `skipPaywalledPreviews`, `includeKeywords`, `excludeKeywords`, `skipExistingOnFirstRun`, `firstRunMaxItemsPerFeed`, `maxItemAgeDays`, `stateStoreName`

## Good to know

Public feeds only, robots.txt, `Crawl-delay` and `Retry-After` respected, one request per second per host by default, no proxy, no anti-bot bypass. You get what the feed contains: paid and members-only posts are previews or summaries.
