---
title: "New RSS items filtered by keyword to Google Sheets (n8n template)"
description: "Every hour, appends only the new items of your RSS or Atom feeds that match your keywords to a Google Sheet (published date, feed, title, link, summary)."
permalink: /templates/rss-atom-monitor/
---

# New RSS items filtered by keyword to Google Sheets (n8n template)

<p class="lead">Every hour, appends only the new items of your RSS or Atom feeds that match your keywords to a Google Sheet (published date, feed, title, link, summary). Items are deduplicated across runs and across feeds, so each one is added once.</p>

<p><a class="btn" href="/templates/rss-atom-monitor/workflow.n8n.json" download>Download the n8n workflow (JSON)</a></p>

![Canvas of the n8n workflow: New RSS items filtered by keyword to Google Sheets (n8n template)](/templates/rss-atom-monitor/canvas.png)

## How it works

Nodes: Schedule, Settings, Run Apify Actor, Pick columns, Append to Google Sheets.

Trigger: **Schedule**, every hour.

The data comes from the Apify Actor [RSS & Atom Feed Monitor](https://apify.com/brainsower/rss-atom-monitor?fpr=2vk49s), called through the Apify API (`run-sync-get-dataset-items`) with a plain HTTP Request node, so no community node is needed.

## Requirements

- n8n (cloud or self-hosted, tested on n8n 3.5.6).
- An Apify account and its API token (Apify Console > Settings > API & Integrations). The [RSS & Atom Feed Monitor](https://apify.com/brainsower/rss-atom-monitor?fpr=2vk49s) Actor runs on your account.
- A credential for the destination: Google Sheets (`Append to Google Sheets`).

## Setup

1. In n8n, **Import from File** > `workflow.n8n.json`.
2. Open **Run Apify Actor** > Credential > *Header Auth*: name `Authorization`, value `Bearer YOUR_APIFY_TOKEN`.
3. Open the destination node and select your credential (Google Sheets (`Append to Google Sheets`)).
4. Edit **Settings** (below), run once with **Execute workflow**, then activate.

## Settings

All parameters are in the **Settings** node at the start of the workflow:

| Field | Meaning |
|---|---|
| `feeds` | Comma-separated feed URLs (a website URL also works: its feed is discovered). |
| `includeKeywords` | Keep items that mention one of these words (empty = all). |
| `excludeKeywords` | Drop items that mention these words. |
| `spreadsheetId` | The ID in your sheet URL (`/d/<ID>/edit`). |
| `sheetName` | Tab name. Add a header row: `published, feed, title, link, summary`. |

## Cost per run

The Actor uses pay-per-event pricing on Apify: $0.001 per new item + $0.001 per feed checked. You pay only these events, no Apify compute.

Example: 3 feeds, 4 new items = 0.003 + 0.004 = **$0.007 per run**; 24 runs a day with no news = $0.072 a day.

Measured test run (2026-12-12): 1 feed + 5 items = $0.006 in events, 3.6 s.

Set **Maximum cost per run** on the Actor in Apify if you want a hard cap.

## Links

- Actor page on this site: [Actor details and prices](/actors/rss-atom-monitor/)
- Run the Actor on Apify: [apify.com/brainsower/rss-atom-monitor](https://apify.com/brainsower/rss-atom-monitor?fpr=2vk49s) (affiliate link, see [about](/about/#affiliate-links))
- Tutorial: [step-by-step guide](/tutorials/rss-to-json-new-items/)
- All templates and source: [github.com/Brainsower/n8n-make-templates](https://github.com/Brainsower/n8n-make-templates)
- Back to [all templates](/templates/)

The workflow file contains no credential: you add your own Apify token and destination account after the import. No result or income is promised; the measured test run above is one real execution.
