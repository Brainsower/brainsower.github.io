---
title: "How to turn a scanned PDF into text (OCR) without installing anything"
description: "Extract text from a scanned or photographed PDF with local OCR: how to tell a scan from a text PDF, which languages are supported, what a page costs, and what OCR gets wrong."
permalink: /guides/ocr-scanned-pdf-to-text/
layout_type: article
product: "pdf-to-text-markdown"
---

<script type="application/ld+json">{"@context": "https://schema.org", "@graph": [{"@type": "HowTo", "name": "How to turn a scanned PDF into text (OCR) without installing anything", "description": "Extract text from a scanned or photographed PDF with local OCR: how to tell a scan from a text PDF, which languages are supported, what a page costs, and what OCR gets wrong.", "tool": [{"@type": "HowToTool", "name": "PDF to Text & Markdown (Apify Actor)"}], "step": [{"@type": "HowToStep", "position": 1, "name": "Check whether the PDF is a scan", "url": "https://tools.brainsower.com/guides/ocr-scanned-pdf-to-text/#step-1"}, {"@type": "HowToStep", "position": 2, "name": "Run it with OCR", "url": "https://tools.brainsower.com/guides/ocr-scanned-pdf-to-text/#step-2"}, {"@type": "HowToStep", "position": 3, "name": "Check the scanned and ocrApplied fields", "url": "https://tools.brainsower.com/guides/ocr-scanned-pdf-to-text/#step-3"}, {"@type": "HowToStep", "position": 4, "name": "Proofread what matters", "url": "https://tools.brainsower.com/guides/ocr-scanned-pdf-to-text/#step-4"}]}, {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Is the OCR done by a third-party service?", "acceptedAnswer": {"@type": "Answer", "text": "No. The text is extracted locally in the Actor run, so your PDF is not sent to an OCR provider."}}, {"@type": "Question", "name": "Which languages are supported?", "acceptedAnswer": {"@type": "Answer", "text": "English, French, German, Spanish, Italian, Portuguese and Dutch. List every language of the document in ocrLanguages."}}, {"@type": "Question", "name": "How do I know a page went through OCR?", "acceptedAnswer": {"@type": "Answer", "text": "The page record has ocrApplied set to true, and scanned is true when no text layer was found."}}, {"@type": "Question", "name": "Can it read handwriting?", "acceptedAnswer": {"@type": "Answer", "text": "Not reliably. OCR is meant for printed text; handwriting needs a manual check or another tool."}}]}]}</script>

# How to turn a scanned PDF into text (OCR) without installing anything

A scanned PDF is a stack of pictures: you cannot select or search its text, and a copy-paste gives nothing. **OCR** (optical character recognition) reads the picture and returns text. You can install OCR software and language packs yourself; this guide covers the no-install route, with a result you can check and a clear cost per page.

<h3 id="step-1">Step 1: check whether the PDF is a scan</h3>

Open it and try to select a sentence. If you can, it has a text layer and does not need OCR (which is cheaper and more accurate to skip). If the selection grabs a whole page as an image, it is a scan.

<h3 id="step-2">Step 2: run it with OCR</h3>

```json
{
  "pdfUrls": ["https://example.com/scanned-contract.pdf"],
  "ocr": true,
  "ocrLanguages": ["eng", "fra"],
  "outputFormat": "text"
}
```

With `ocr` on, pages that have **no text layer** are read by OCR and the other pages are extracted directly. `ocrLanguages` takes `eng`, `fra`, `deu`, `spa`, `ita`, `por` and `nld`: list every language that appears in the document. `forceOcr` makes the Actor OCR every page even if it has a text layer, which is useful for a PDF whose text layer is broken. `pdfPassword` handles protected files and is never logged.

<h3 id="step-3">Step 3: check the scanned and ocrApplied fields</h3>

Each page record tells you what happened: `scanned` (no text layer found), `ocrApplied` (the text comes from OCR) and `warning` when something is off. A file that cannot be opened gives one `error` record, for example `password-required`, and is not charged.

<h3 id="step-4">Step 4: proofread what matters</h3>

OCR makes mistakes, especially on small print, stamps, handwriting and low-resolution scans. Below, `forceOcr` was run on a page that also has a text layer, so the OCR result can be compared with the true text: the title "Your Rights as a Taxpayer" came out as "as a laxpayer". Names, amounts, dates and reference numbers should always be checked against the image.

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~pdf-to-text-markdown/run-sync-get-dataset-items&fields=fileName,page,scanned,ocrApplied,charCount,text" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"pdfUrls": ["https://www.irs.gov/pub/irs-pdf/p1.pdf"], "pageRange": "1", "forceOcr": true, "ocrLanguages": ["eng"]}'
```

Output (shortened to the first characters of `text`, real run of 2026-12-12, OCR forced on a PDF that has a text layer):

```json
{"fileName": "p1.pdf", "page": 1, "scanned": false, "ocrApplied": true, "charCount": 3911, "text": "IRS\n\nYour Rights\nas a laxpayer\n\nPublication 1\n\nThis publication explains your rights as a taxpayer and the processes for examination, appeal, collection, and refunds.\n\nAlso available in Spanish.\n\nThe Taxpayer Bill of Rights\n\n1. The Right to Be Informed…"}
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }} on the Actor page:

- **$0.003 per PDF** opened successfully.
- **$0.004 per page read by OCR**, instead of the $0.0005 text price (never both).
- Files that fail and pages without any text are not charged.

A 10-page scan costs $0.003 + 10 × $0.004 = **$0.043**. When the OCR budget set by **Maximum cost per run** is used up, remaining pages are skipped and flagged instead of being charged.

## Limits to know

- OCR takes a few seconds to about 20 seconds per page: plan for about 150 OCR pages per run with the default 1-hour timeout, and split bigger files with `pageRange`.
- Accuracy depends on the scan: resolution, skew, stamps and handwriting reduce it. Verify names and figures.
- OCR pages give plain paragraphs: headings are only inferred on pages with a text layer.
- PDFs may contain personal data: you are responsible for having the right to process them.

## FAQ

**Is the OCR done by a third-party service?** No. The text is extracted locally in the Actor run, so your PDF is not sent to an OCR provider.

**Which languages are supported?** English, French, German, Spanish, Italian, Portuguese and Dutch. List every language of the document in ocrLanguages.

**How do I know a page went through OCR?** The page record has ocrApplied set to true, and scanned is true when no text layer was found.

**Can it read handwriting?** Not reliably. OCR is meant for printed text; handwriting needs a manual check or another tool.

## Related

- [How to convert PDFs to Markdown chunks that keep their page numbers](/guides/pdf-to-markdown-for-rag-with-page-numbers/): for PDFs that already have text
- [PDF to Markdown tutorial](/tutorials/pdf-to-markdown-for-llm/): all options and limits

**Actor page:** [PDF to Text & Markdown on the Apify Store](https://apify.com/brainsower/pdf-to-text-markdown?fpr=2vk49s)

> **Try it on Apify:** [PDF to Text & Markdown](https://apify.com/brainsower/pdf-to-text-markdown?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
