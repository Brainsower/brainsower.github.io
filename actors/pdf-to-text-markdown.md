---
title: "PDF to Text & Markdown (with OCR): page-by-page output for LLMs"
description: "Converts your PDFs to plain text and Markdown, page by page, with headings, lists, ruled tables and local OCR for scanned pages."
permalink: /actors/pdf-to-text-markdown/
---

# PDF to Text & Markdown

Converts the PDFs you link to clean text and Markdown, one record per page: headings, lists, ruled tables, multi-column reading order, local OCR for scans.

- **Apify Store page:** [apify.com/brainsower/pdf-to-text-markdown](https://apify.com/brainsower/pdf-to-text-markdown?fpr=2vk49s)
- **API id:** `brainsower~pdf-to-text-markdown`
- **Tutorial:** [step-by-step guide](/tutorials/pdf-to-markdown-for-llm/)
- **n8n template:** [PDF to Markdown for your AI assistant or RAG knowledge base](/templates/pdf-to-text-markdown/)

## Pricing (pay per event, checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }}) {#pricing}

| Price | Charged | Event |
|---|---|---|
| $0.003 | per PDF opened successfully | `pdf-processed` |
| $0.0005 | per page with text | `page-extracted` |
| $0.004 | per page read by OCR (instead of the text price) | `page-ocr` |

Platform usage is included, no start fee. Set **Maximum cost per run** in Apify to cap spending. The Actor page is the reference if prices change.

## Main inputs

`pdfUrls`, `pageRange`, `maxPagesPerPdf` (default 100), `outputFormat`, `ocr`, `forceOcr`, `ocrLanguages`, `pdfPassword`

## Good to know

Public direct links only; no crawling. Files that fail are not charged.
