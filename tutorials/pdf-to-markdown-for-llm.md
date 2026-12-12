---
title: "Convert PDF to Markdown for LLMs and RAG (with OCR)"
description: "Turn your PDFs into clean Markdown page by page: headings, lists and ruled tables kept, multi-column reading order, local OCR for scans. About $0.05 for 100 pages."
permalink: /tutorials/pdf-to-markdown-for-llm/
layout_type: article
product: "pdf-to-text-markdown"
---

# How to convert PDF to Markdown for an LLM or a RAG pipeline

Language models and vector databases work much better with **Markdown** than with raw PDF text: headings give natural split points, tables stay readable, and multi-column pages come out in the right order. This tutorial converts your PDFs to Markdown, one record per page, ready to chunk and embed.

It uses **[PDF to Text & Markdown](https://apify.com/brainsower/pdf-to-text-markdown?fpr=2vk49s)**, an Apify Actor that extracts text locally (OCR included, no third-party OCR service).

## What you need

- An Apify account (the run is billed to it, see [cost](#what-it-costs)).
- **Direct, public links to PDFs you have the right to process.** Private storage, local network addresses and pages behind a login are refused.

## Step 1: give it your PDF links

```json
{
  "pdfUrls": ["https://www.irs.gov/pub/irs-pdf/p1.pdf"],
  "outputFormat": "markdown",
  "ocr": true
}
```

Useful options:

- `pageRange`: for example `1-5,8,10-` (empty = all pages).
- `maxPagesPerPdf`: hard cap per file (default 100).
- `ocrLanguages`: `eng`, `fra`, `deu`, `spa`, `ita`, `por`, `nld`.
- `pdfPassword`: for protected files (secret input, never logged).

## Step 2: read the result

Each page becomes one dataset record with `source`, `fileName`, `page`, `pageCount`, `text`, `markdown`, `charCount`, `tableCount`, `hasTextLayer`, `scanned`, `ocrApplied`, `warning` and the `document` metadata (title, creator, dates, encrypted, size, PDF version). A file that cannot be read gives one `error` record (for example `password-required` or `not-a-pdf`) and is not charged.

## Step 3: chunk for RAG

Use the `markdown` field and split on headings (`\n\n#`). A minimal Python example, after downloading the dataset items as JSON:

```python
import json, re

pages = json.load(open("dataset.json"))
doc = "\n\n".join(p["markdown"] for p in pages if p.get("type") == "page" and p.get("markdown"))
chunks = [c.strip() for c in re.split(r"\n\n(?=#)", doc) if c.strip()]
print(len(chunks), "chunks")
```

Or call it in one step through the API (`run-sync-get-dataset-items`), see the [example clients](/actors/#example-code).

## Automation recipe

- **Folder of new PDFs**: when a new PDF link appears (a form, a feed, a sitemap), trigger the Actor from **Make**, **Zapier** or **n8n** with the link, then write the Markdown to your vector store, Notion or a **Google Sheet**.
- **Documents published on a site**: list a site's PDFs with [Sitemap URL Inventory & Diff](/tutorials/sitemap-url-inventory-diff/) or a feed with [RSS to JSON](/tutorials/rss-to-json-new-items/), then pass the new links here.
- **Webhook**: add a webhook on *Run succeeded* to notify your pipeline that the dataset is ready.

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~pdf-to-text-markdown/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"pdfUrls": ["https://www.irs.gov/pub/irs-pdf/p1.pdf"]}'
```

Output, one item per line (shortened, real run of 2026-12-11):

```json
{"fileName": "p1.pdf", "page": 1, "pageCount": 2, "charCount": 3905, "scanned": false}
{"fileName": "p1.pdf", "page": 2, "pageCount": 2, "charCount": 7469, "scanned": false}
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }} on the Actor page:

- **$0.003 per PDF** opened successfully.
- **$0.0005 per page with text**.
- **$0.004 per page read by OCR** (instead of the text price, never both).
- Files that fail and pages without any text are not charged.

Examples: a 100-page text PDF costs $0.003 + 100 × $0.0005 = **$0.053**; a 10-page scan costs $0.003 + 10 × $0.004 = **$0.043**. Set **Maximum cost per run** to cap spending; OCR is skipped (page flagged) when its budget is used up.

## Limits to know

- Tables are detected from ruling lines; tables drawn without lines come out as aligned text.
- Headings are inferred from font size and bold; OCR pages give plain paragraphs.
- OCR takes a few seconds to about 20 seconds per page: plan for about 150 OCR pages per run with the default 1-hour timeout.
- Forms, annotations, images and charts are not extracted. PDFs may contain personal data: you are responsible for having the right to process them.

**Actor page:** [PDF to Text & Markdown on the Apify Store](https://apify.com/brainsower/pdf-to-text-markdown?fpr=2vk49s)

> **Try it on Apify:** [PDF to Text & Markdown](https://apify.com/brainsower/pdf-to-text-markdown?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).

## Ready-made n8n template

If you use n8n, import the free template [PDF to Markdown for your AI assistant or RAG knowledge base](/templates/pdf-to-text-markdown/): the workflow is already wired to this tool, with the settings in one node and the real cost of a test run.
