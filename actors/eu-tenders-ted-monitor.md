---
title: "EU Tenders (TED) Monitor: search and monitor EU public tenders"
description: "Searches and monitors EU public tenders from the official TED API by CPV code, country, value and deadline, with a new-notices-only mode."
permalink: /actors/eu-tenders-ted-monitor/
---

# EU Tenders (TED) Monitor

Queries the official TED Search API by CPV code, country, value, dates, notice and procedure type, and in new mode returns only notices not seen before.

- **Apify Store page:** [apify.com/brainsower/eu-tenders-ted-monitor](https://apify.com/brainsower/eu-tenders-ted-monitor?fpr=2vk49s)
- **API id:** `brainsower~eu-tenders-ted-monitor`
- **Tutorial:** [step-by-step guide](/tutorials/eu-tenders-by-cpv-code/)

## Pricing (pay per event, checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }}) {#pricing}

| Price | Charged | Event |
|---|---|---|
| $0.002 | per notice written to the dataset | `notice-result` |
| $0.002 | per search in new mode (not charged in search mode) | `search-checked` |

Platform usage is included, no start fee. Set **Maximum cost per run** in Apify to cap spending. The Actor page is the reference if prices change.

## Main inputs

`mode` (`search`/`new`), `cpvCodes`, `countries`, `onlyCallsForCompetition`, `keywords`, `minValue`/`maxValue`, `publishedWithinDays`, `onlyFutureDeadline`, `webhookUrl`

## Good to know

Buyer organisation only, no contact persons. Data source: TED, Publications Office of the EU; not affiliated with the EU.
