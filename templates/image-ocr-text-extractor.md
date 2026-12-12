---
title: "Extract text from receipts and scanned images to Google Sheets (n8n template)"
description: "POST image URLs (receipts, invoices, scanned letters) to a webhook: each image is read by OCR and one row per image is appended to a Google Sheet."
published: false  # Actor not public yet: remove this line, move the folder _pending/templates/image-ocr-text-extractor/ to templates/image-ocr-text-extractor/ and set public: true in _data/templates.yml when it is on the Apify Store
permalink: /templates/image-ocr-text-extractor/
---
# Extract text from receipts and scanned images to Google Sheets (n8n template)

<p class="lead">POST image URLs (receipts, invoices, scanned letters, screenshots) to a webhook. Each image is read by OCR and one row per image is appended to a Google Sheet: date, source URL, file name, OCR confidence, word count and full text.</p>

<p><a class="btn" href="/templates/image-ocr-text-extractor/workflow.n8n.json" download>Download the n8n workflow (JSON)</a></p>

![Canvas of the n8n workflow: Extract text from receipts and scanned images to Google Sheets (n8n template)](/templates/image-ocr-text-extractor/canvas.png)

## How it works

Nodes: Webhook (imageUrls), Settings, Run Apify Actor, One row per image, Append to Google Sheets.

Trigger: **Webhook** (`POST /webhook/image-ocr-to-sheets`, body `{"imageUrls": ["https://.../receipt.jpg"]}`). The webhook answers at once; the rows arrive when the OCR is done.

The data comes from the Apify Actor [Image to Text OCR (Bulk)](https://apify.com/brainsower/image-ocr-text-extractor?fpr=2vk49s), called through the Apify API (`run-sync-get-dataset-items`) with a plain HTTP Request node, so no community node is needed.

## Requirements

- n8n (cloud or self-hosted, tested on n8n 3.5.6).
- An Apify account and its API token (Apify Console, Settings, API & Integrations). The [Image to Text OCR (Bulk)](https://apify.com/brainsower/image-ocr-text-extractor?fpr=2vk49s) Actor runs on your account.
- A credential for the destination: Google Sheets (`Append to Google Sheets`).

## Setup

1. In n8n, **Import from File** and pick `workflow.n8n.json`.
2. On every HTTP Request node, choose Credential *Header Auth*: name `Authorization`, value `Bearer YOUR_APIFY_TOKEN`.
3. Select your credential on the destination node (Google Sheets (`Append to Google Sheets`)).
4. Edit **Settings** (below), activate the workflow and call the production webhook URL.

## Settings

All parameters are in the **Settings** node at the start of the workflow:

| Field | Meaning |
|---|---|
| `imageUrls` | Taken from the webhook body; the fallback is an example image. |
| `ocrLanguages` | Comma-separated Tesseract codes, e.g. `eng, fra`. |
| `spreadsheetId` | The ID in your sheet URL (`/d/<ID>/edit`). |
| `sheetName` | Tab name. Header row: `extractedAt, source, fileName, confidence, wordCount, text`. |

## Cost per run

The Actor uses pay-per-event pricing on Apify: $0.002 per image with text, plus $0.001 per 12 MP above 12 MP; images without text are free. You pay only these events, no Apify compute.

Example: 100 receipt photos of 3 to 12 MP = 100 x 0.002 = **$0.20**.

Measured test run (2026-12-12): 2 image-ocr = $0.004 in events at list prices, 6.3 s on Apify.

Set **Maximum cost per run** on the Actor in Apify if you want a hard cap.

## Links

- Run the Actor on Apify: [apify.com/brainsower/image-ocr-text-extractor](https://apify.com/brainsower/image-ocr-text-extractor?fpr=2vk49s) (affiliate link, see [about](/about/#affiliate-links))
- Tutorial: [step-by-step guide](/tutorials/image-ocr-text-extractor/)
- All templates and source: [github.com/Brainsower/n8n-make-templates](https://github.com/Brainsower/n8n-make-templates)
- Back to [all templates](/templates/)

The workflow file contains no credential: you add your own Apify token and destination account after the import. No result or income is promised; the measured test run above is one real execution.
