---
title: "How to get EU tender alerts by CPV code in your inbox"
description: "Receive new TED (Tenders Electronic Daily) notices that match your CPV codes, countries and minimum value by e-mail: a daily Apify run, a webhook, and a Make, Zapier or n8n e-mail step."
permalink: /guides/monitor-eu-tenders-by-cpv-code-by-email/
layout_type: article
product: "eu-tenders-ted-monitor"
---

<script type="application/ld+json">{"@context": "https://schema.org", "@graph": [{"@type": "HowTo", "name": "How to get EU tender alerts by CPV code in your inbox", "description": "Receive new TED (Tenders Electronic Daily) notices that match your CPV codes, countries and minimum value by e-mail: a daily Apify run, a webhook, and a Make, Zapier or n8n e-mail step.", "tool": [{"@type": "HowToTool", "name": "EU Tenders (TED) Monitor (Apify Actor)"}], "step": [{"@type": "HowToStep", "position": 1, "name": "Find your CPV codes", "url": "https://tools.brainsower.com/guides/monitor-eu-tenders-by-cpv-code-by-email/#step-1"}, {"@type": "HowToStep", "position": 2, "name": "Test the search once", "url": "https://tools.brainsower.com/guides/monitor-eu-tenders-by-cpv-code-by-email/#step-2"}, {"@type": "HowToStep", "position": 3, "name": "Switch to new-only mode", "url": "https://tools.brainsower.com/guides/monitor-eu-tenders-by-cpv-code-by-email/#step-3"}, {"@type": "HowToStep", "position": 4, "name": "Send the result by e-mail", "url": "https://tools.brainsower.com/guides/monitor-eu-tenders-by-cpv-code-by-email/#step-4"}]}, {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What is a CPV code?", "acceptedAnswer": {"@type": "Answer", "text": "An 8-digit code of the EU Common Procurement Vocabulary that classifies what is being bought. 72000000 means IT services, and codes ending in zeros cover the whole family."}}, {"@type": "Question", "name": "Will I get the same notice twice?", "acceptedAnswer": {"@type": "Answer", "text": "No. In new mode the Actor remembers the notices it already returned for the same filters. Changing a filter starts a new baseline, so you do not receive a flood of old notices."}}, {"@type": "Question", "name": "Can the alert go to Slack or a sheet instead of e-mail?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. The webhook output is generic JSON: your Make, Zapier or n8n scenario decides where it goes."}}, {"@type": "Question", "name": "Does it cover tenders outside the EU?", "acceptedAnswer": {"@type": "Answer", "text": "No. It reads TED, so it covers notices published by EU public buyers and a few related bodies that publish there."}}]}]}</script>

# How to get EU tender alerts by CPV code in your inbox

Public buyers across the EU publish contract notices on **TED** (Tenders Electronic Daily). If you sell IT services, construction works or consulting, the useful part is a short daily e-mail with the new calls that match your trade, in your countries, above a minimum value, before the deadline is close.

TED has its own saved searches and alerts. This guide covers the case where you want the notices as structured data under your control (a mailbox, a sheet, a CRM), with your own filters, for several profiles at once.

<h3 id="step-1">Step 1: find your CPV codes</h3>

CPV (Common Procurement Vocabulary) codes are 8 digits. Trailing zeros mean "the whole family": `72000000` is all IT services, `45000000` is construction work. You can also give a more specific code such as `72212000`. The Actor accepts codes or prefixes.

<h3 id="step-2">Step 2: test the search once</h3>

Search mode shows what the filters would have returned in the last days, so you can tune them before automating anything:

```json
{
  "cpvCodes": ["72000000"],
  "countries": ["DE"],
  "publishedWithinDays": 7,
  "onlyCallsForCompetition": true,
  "onlyFutureDeadline": true,
  "minValue": 100000,
  "currencies": ["EUR"]
}
```

Add `keywords` (full text, any EU language) to narrow further. About 30 % of notices publish no estimated value, and `includeWithoutValue` decides whether they are kept when you set `minValue`.

<h3 id="step-3">Step 3: switch to new-only mode</h3>

Set `"mode": "new"`. The first run saves a baseline and outputs nothing; each next run outputs **only notices not seen before for the same filters**. Save it as a task and schedule it on working days (`0 8 * * 1-5`), because TED publishes Monday to Friday. One task per profile: for three trades, create three tasks.

<h3 id="step-4">Step 4: send the result by e-mail</h3>

Put the webhook URL of a Make, Zapier or n8n scenario in `webhookUrl` (it is a secret input, never written to the logs). When, and only when, new notices are found, the Actor sends one JSON summary with the count and up to 10 notices. In the scenario, add an e-mail step (Make: *Email* module; n8n: *Send Email* node; Zapier: *Email by Zapier*) and put the notice titles and `tedUrl` links in the body. If you prefer a spreadsheet, replace the e-mail step with a Google Sheets row.

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~eu-tenders-ted-monitor/run-sync-get-dataset-items&fields=noticeId,buyerCountry,mainCpv,estimatedValue,currency,deadline,tedUrl" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"cpvCodes": ["72000000"], "countries": ["DE"], "publishedWithinDays": 7, "maxResults": 3}'
```

Output (shortened, real run of 2026-12-12):

```json
{"noticeId": "864440-2026", "buyerCountry": "DEU", "mainCpv": "72000000", "estimatedValue": 10713897, "currency": "EUR", "deadline": "2026-12-29", "tedUrl": "https://ted.europa.eu/en/notice/-/detail/864440-2026"}
{"noticeId": "864319-2026", "buyerCountry": "DEU", "mainCpv": "72000000", "estimatedValue": null, "currency": null, "deadline": null, "tedUrl": "https://ted.europa.eu/en/notice/-/detail/864319-2026"}
{"noticeId": "864292-2026", "buyerCountry": "DEU", "mainCpv": "72268000", "estimatedValue": 2262457, "currency": "EUR", "deadline": null, "tedUrl": "https://ted.europa.eu/en/notice/-/detail/864292-2026"}
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }} on the Actor page:

- **$0.002 per notice** written to the dataset (in new mode, only new notices).
- **$0.002 per search** in new mode, read completely and compared with your history, including the baseline and runs with nothing new. Search mode is not charged per search.

A monitor run on working days (about 22 runs a month) costs about **$0.044 per month** in searches, plus $0.002 per new notice. With 5 new notices a day, that is about $0.26 per month. Set **Maximum cost per run** to cap spending.

## Limits to know

- Values are compared in the notice currency, with no conversion.
- In new mode, a search matching more than `maxResults` notices reports nothing: narrow the filters rather than raising the cap blindly.
- Notices published before eForms (November 2023) have fewer fields.
- The output holds the buying organisation only, with the link to the full official notice: no contact persons.
- Data source: TED, Publications Office of the European Union. The Actor is not affiliated with the European Union.

## FAQ

**What is a CPV code?** An 8-digit code of the EU Common Procurement Vocabulary that classifies what is being bought. 72000000 means IT services, and codes ending in zeros cover the whole family.

**Will I get the same notice twice?** No. In new mode the Actor remembers the notices it already returned for the same filters. Changing a filter starts a new baseline, so you do not receive a flood of old notices.

**Can the alert go to Slack or a sheet instead of e-mail?** Yes. The webhook output is generic JSON: your Make, Zapier or n8n scenario decides where it goes.

**Does it cover tenders outside the EU?** No. It reads TED, so it covers notices published by EU public buyers and a few related bodies that publish there.

## Related

- [Monitor EU public tenders by CPV code (TED alerts)](/tutorials/eu-tenders-by-cpv-code/): full tutorial with the output fields
- [RSS to JSON: only new items](/tutorials/rss-to-json-new-items/): the same new-only pattern for feeds

**Actor page:** [EU Tenders (TED) Monitor on the Apify Store](https://apify.com/brainsower/eu-tenders-ted-monitor?fpr=2vk49s)

> **Try it on Apify:** [EU Tenders (TED) Monitor](https://apify.com/brainsower/eu-tenders-ted-monitor?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
