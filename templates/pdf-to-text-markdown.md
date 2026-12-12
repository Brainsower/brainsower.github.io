---
title: "PDF to Markdown for your AI assistant or RAG knowledge base (n8n template)"
description: "Send a PDF URL to a webhook and get back one clean Markdown document: pages in order, headings and tables kept, OCR for scanned pages."
permalink: /templates/pdf-to-text-markdown/
---

# PDF to Markdown for your AI assistant or RAG knowledge base (n8n template)

<p class="lead">Send a PDF URL to a webhook and get back one clean Markdown document: pages in order, headings and tables kept, OCR for scanned pages. Drop the result into your vector store, an AI agent, Notion or a file.</p>

<p><a class="btn" href="/templates/pdf-to-text-markdown/workflow.n8n.json" download>Download the n8n workflow (JSON)</a></p>

![Canvas of the n8n workflow: PDF to Markdown for your AI assistant or RAG knowledge base (n8n template)](/templates/pdf-to-text-markdown/canvas.png)

## How it works

Nodes: Webhook (pdfUrl), Settings, Run Apify Actor, Join pages into one document, Respond with Markdown.

Trigger: **Webhook** (`POST /webhook/pdf-to-markdown`, body `{"pdfUrl": "https://…/file.pdf"}`). The response is JSON: `source`, `title`, `pageCount`, `ocrPages`, `charCount`, `markdown`.

The data comes from the Apify Actor [PDF to Text & Markdown](https://apify.com/brainsower/pdf-to-text-markdown?fpr=2vk49s), called through the Apify API (`run-sync-get-dataset-items`) with a plain HTTP Request node, so no community node is needed.

## Requirements

- n8n (cloud or self-hosted, tested on n8n 3.5.6).
- An Apify account and its API token (Apify Console > Settings > API & Integrations). The [PDF to Text & Markdown](https://apify.com/brainsower/pdf-to-text-markdown?fpr=2vk49s) Actor runs on your account.

## Setup

1. In n8n, **Import from File** > `workflow.n8n.json`.
2. Open **Run Apify Actor** > Credential > *Header Auth*: name `Authorization`, value `Bearer YOUR_APIFY_TOKEN`.
3. Edit **Settings** (below), activate the workflow and call the production webhook URL.

## Settings

All parameters are in the **Settings** node at the start of the workflow:

| Field | Meaning |
|---|---|
| `pdfUrl` | Taken from the webhook body; the fallback is an example PDF. |
| `pageRange` | Optional, e.g. `1-5,8`. Empty = all pages. |
| `maxPagesPerPdf` | Safety cap on pages per PDF (cost control). |
| `ocrLanguages` | Comma-separated Tesseract codes for scanned pages, e.g. `eng, fra`. |

## Cost per run

The Actor uses pay-per-event pricing on Apify: $0.003 per PDF + $0.0005 per text page ($0.004 per OCR page). You pay only these events, no Apify compute.

Example: a 10-page text PDF = 0.003 + 10 × 0.0005 = **$0.008**; a 10-page scan = 0.003 + 10 × 0.004 = **$0.043**.

Measured test run (2026-12-12): 1 PDF + 2 pages = $0.004 in events, 6.0 s.

Set **Maximum cost per run** on the Actor in Apify if you want a hard cap.

## Links

- Actor page on this site: [Actor details and prices](/actors/pdf-to-text-markdown/)
- Run the Actor on Apify: [apify.com/brainsower/pdf-to-text-markdown](https://apify.com/brainsower/pdf-to-text-markdown?fpr=2vk49s) (affiliate link, see [about](/about/#affiliate-links))
- Tutorial: [step-by-step guide](/tutorials/pdf-to-markdown-for-llm/)
- All templates and source: [github.com/Brainsower/n8n-make-templates](https://github.com/Brainsower/n8n-make-templates)
- Back to [all templates](/templates/)

The workflow file contains no credential: you add your own Apify token and destination account after the import. No result or income is promised; the measured test run above is one real execution.
