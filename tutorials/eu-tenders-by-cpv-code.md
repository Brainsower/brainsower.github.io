---
title: "Monitor EU public tenders by CPV code (TED alerts)"
description: "Search and monitor EU public tenders from the official TED API by CPV code, country, value and deadline, and get only new notices each day in Slack or a spreadsheet."
permalink: /tutorials/eu-tenders-by-cpv-code/
layout_type: article
product: "eu-tenders-ted-monitor"
---

# How to monitor EU public tenders by CPV code

Every public tender above the EU thresholds is published on **TED** (Tenders Electronic Daily), about 3,000 notices per working day. If you sell to the public sector, you need the few notices that match **your CPV codes, your countries and your deal size**, and only the ones you have not seen yet.

This tutorial uses **[EU Tenders (TED) Monitor](https://apify.com/brainsower/eu-tenders-ted-monitor?fpr=2vk49s)**, an Apify Actor that queries the official TED Search API (no API key, no scraping) and returns clean, flat JSON.

## What you need

- An Apify account (the run is billed to it, see [cost](#what-it-costs)).
- Your CPV codes (8 digits, or a prefix: trailing zeros mean the whole family, `72000000` = all IT services) and target countries.

## Step 1: search once

IT services calls for tender in Germany and Austria, still open:

```json
{
  "cpvCodes": ["72000000"],
  "countries": ["DE", "AT"],
  "onlyCallsForCompetition": true,
  "onlyFutureDeadline": true
}
```

This is **search mode** (default): every matching notice of the last 7 days (`publishedWithinDays`), most recent first. Refine with `keywords` (full text, any EU language), `minValue`/`maxValue`, `procedureTypes` or deadline dates.

## Step 2: turn it into a daily monitor

Set `"mode": "new"`. The first run saves a baseline and outputs nothing (unless `firstRunMaxNotices` > 0). Each next run outputs **only notices not seen before for the same filters**. Changing a filter starts a new baseline, so you never get a flood of old notices.

Example: works above €1M in Belgium, with a webhook:

```json
{
  "mode": "new",
  "cpvCodes": ["45000000"],
  "countries": ["BE"],
  "minValue": 1000000,
  "currencies": ["EUR"],
  "webhookUrl": "https://hook.eu1.make.com/your-webhook-id"
}
```

Save it as a task and add a **Schedule**, for example `0 8 * * 1-5` (working days at 08:00): TED publishes Monday to Friday. One search per task: for several profiles, create several tasks.

## Example output

| Field | Example |
|---|---|
| `noticeId` | `846739-2026` |
| `title` | `Germany – Software package and information systems – ITDZ Berlin: …` |
| `buyerName` | `IT-Dienstleistungszentrum Berlin (AöR)` |
| `buyerCountry` | `DEU` |
| `cpvCodes`, `mainCpv` | `["48000000","72318000"]`, `48000000` |
| `estimatedValue`, `currency` | `723800`, `EUR` |
| `publicationDate` | `2026-12-04` |
| `deadline` | `2026-12-21T10:00:00+01:00` |
| `noticeType`, `procedureType`, `contractNature` | `cn-standard`, `open`, `supplies` |
| `tedUrl`, `pdfUrl`, `xmlUrl` | links to the official notice |

No contact persons: the output contains the buying organisation only, with the link to the full official notice.

## Automation recipe

- **Built-in webhook**: put a Make, Zapier or n8n webhook URL in `webhookUrl` (secret input, never logged). A JSON summary with the count and up to 10 notices is sent only when notices are found; your scenario then posts it to Slack, e-mail or a sheet.
- **Slack**: on the task page open *Integrations > Slack*, event *Run succeeded*, and pick the channel.
- **Google Sheets / CRM**: Make or Zapier (*Apify: Actor run finished* > *Get dataset items* > *Google Sheets: Create spreadsheet row*), one row per notice.
- **n8n**: a *Webhook* node on `webhookUrl`, or the Apify community node triggered by the run, then filter and route notices.

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~eu-tenders-ted-monitor/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"cpvCodes": ["72000000"], "publishedWithinDays": 7, "maxResults": 3}'
```

Output, one item per line (shortened, real run of 2026-12-11):

```json
{"noticeId": "864458-2026", "buyerCountry": "GRC", "mainCpv": "72212000", "publicationDate": "2026-12-11", "deadline": "2026-12-18T13:59:00+02:00", "tedUrl": "https://ted.europa.eu/en/notice/-/detail/864458-2026"}
{"noticeId": "864454-2026", "buyerCountry": "CZE", "mainCpv": "48814000", "publicationDate": "2026-12-11", "deadline": "2027-01-11T10:00:00+01:00", "tedUrl": "https://ted.europa.eu/en/notice/-/detail/864454-2026"}
{"noticeId": "864440-2026", "buyerCountry": "DEU", "mainCpv": "72000000", "publicationDate": "2026-12-11", "deadline": "2026-12-29", "tedUrl": "https://ted.europa.eu/en/notice/-/detail/864440-2026"}
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }} on the Actor page:

- **$0.002 per notice** written to the dataset (in new mode, only new notices).
- **$0.002 per search** in new mode, read completely and compared with your history, including the baseline run and runs with nothing new. Not charged in search mode, nor when a search fails.

Example: one monitor run on working days (about 22 runs a month) costs about **$0.044 per month** in searches, plus $0.002 per new notice; with 5 new notices a day, about $0.26 per month. Set **Maximum cost per run** to cap spending.

## Limits to know

- Values are compared in the notice currency (no conversion); about 30 % of notices publish no value (`includeWithoutValue` keeps them).
- In new mode, a search matching more than `maxResults` notices reports nothing: narrow the filters.
- Notices published before eForms (November 2023) have fewer fields.
- Data source: TED, published by the Publications Office of the European Union. The Actor is not affiliated with the European Union. TED states that notices can be freely reused, with the source mentioned.

**Actor page:** [EU Tenders (TED) Monitor on the Apify Store](https://apify.com/brainsower/eu-tenders-ted-monitor?fpr=2vk49s)

> **Try it on Apify:** [EU Tenders (TED) Monitor](https://apify.com/brainsower/eu-tenders-ted-monitor?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).

**Need it done for you?** We can set up your change alerts and export them to Sheets, Slack or CSV: [see the Fiverr offer](https://www.fiverr.com/s/WeomXL7).
