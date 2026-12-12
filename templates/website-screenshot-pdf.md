---
title: "Daily website screenshots saved to Google Drive (n8n template)"
description: "Every morning, captures the pages you list in a real browser and saves each image or PDF to a Google Drive folder, named with the date and the page."
permalink: /templates/website-screenshot-pdf/
---
# Daily website screenshots saved to Google Drive (n8n template)

<p class="lead">Every morning, captures the pages you list in a real browser (cookie banners hidden, lazy images loaded) and saves each file to a Google Drive folder, named with the date and the page. A visual archive of your site, of competitor pages or of landing pages.</p>

<p><a class="btn" href="/templates/website-screenshot-pdf/workflow.n8n.json" download>Download the n8n workflow (JSON)</a></p>

![Canvas of the n8n workflow: Daily website screenshots saved to Google Drive (n8n template)](/templates/website-screenshot-pdf/canvas.png)

## How it works

Nodes: Schedule, Settings, Run Apify Actor, One item per capture, Download capture, Upload to Google Drive.

Trigger: **Schedule**, every day at 6:00.

The data comes from the Apify Actor [Website Screenshot & PDF](https://apify.com/brainsower/website-screenshot-pdf?fpr=2vk49s), called through the Apify API (`run-sync-get-dataset-items`) with a plain HTTP Request node, so no community node is needed.

## Requirements

- n8n (cloud or self-hosted, tested on n8n 3.5.6).
- An Apify account and its API token (Apify Console, Settings, API & Integrations). The [Website Screenshot & PDF](https://apify.com/brainsower/website-screenshot-pdf?fpr=2vk49s) Actor runs on your account.
- A credential for the destination: Google Drive (`Upload to Google Drive`).

## Setup

1. In n8n, **Import from File** and pick `workflow.n8n.json`.
2. On every HTTP Request node, choose Credential *Header Auth*: name `Authorization`, value `Bearer YOUR_APIFY_TOKEN`.
3. Select your credential on the destination node (Google Drive (`Upload to Google Drive`)).
4. Edit **Settings** (below), run once with **Execute workflow**, then activate.

## Settings

All parameters are in the **Settings** node at the start of the workflow:

| Field | Meaning |
|---|---|
| `urls` | Comma-separated page URLs. |
| `format` | `viewport`, `fullPage` or `pdf`. |
| `driveFolderId` | The ID in your folder URL (`/folders/<ID>`). |

## Cost per run

The Actor uses pay-per-event pricing on Apify: $0.003 per viewport image, $0.004 per full-page image or PDF; failed captures are free. You pay only these events, no Apify compute.

Example: 5 full pages a day = 5 x 0.004 = **$0.02 per run** (about $0.60 a month).

Measured test run (2026-12-12): 1 fullpage-capture = $0.004 in events at list prices, 6.4 s on Apify.

Set **Maximum cost per run** on the Actor in Apify if you want a hard cap.

## Links

- Actor page on this site: [Actor details and prices](/actors/website-screenshot-pdf/)
- Run the Actor on Apify: [apify.com/brainsower/website-screenshot-pdf](https://apify.com/brainsower/website-screenshot-pdf?fpr=2vk49s) (affiliate link, see [about](/about/#affiliate-links))
- Tutorial: [step-by-step guide](/tutorials/website-screenshot-pdf/)
- All templates and source: [github.com/Brainsower/n8n-make-templates](https://github.com/Brainsower/n8n-make-templates)
- Back to [all templates](/templates/)

The workflow file contains no credential: you add your own Apify token and destination account after the import. No result or income is promised; the measured test run above is one real execution.
