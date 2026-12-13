---
title: "Bulk image to text: OCR hundreds of images in one run (API, no software to install)"
description: "Run OCR on a batch of image URLs or an Apify dataset and get text, Markdown, language and confidence per image. Real measured result, cost per 1,000 images and a price comparison with other Apify OCR Actors."
permalink: /tutorials/bulk-image-to-text-ocr/
layout_type: article
product: "image-ocr-text-extractor"
---

# Bulk image to text: OCR for a whole batch of images

One screenshot is easy: any free online tool does it. **Two hundred** receipts, scans or product photos is another story: you want to send the list, wait, and get back one row per image with the text, ready for a spreadsheet, a search index or your own script, plus a way to know which rows to proofread.

This guide uses **[Image to Text OCR (Bulk)](https://apify.com/brainsower/image-ocr-text-extractor?fpr=2vk49s)**, an Apify Actor that runs the open-source **Tesseract** OCR engine inside the run. Your images are only downloaded from the addresses you give; they are not sent to any third-party OCR service.

## What you need

- An Apify account (the run is billed to it, see [what it costs](#what-it-costs)).
- Images as a list of public URLs, an Apify dataset (scraper output), or files you uploaded to an Apify key-value store.

## The shortest possible run

```json
{
  "imageUrls": ["https://example.com/scan-001.jpg", "https://example.com/receipt.png"],
  "ocrLanguages": ["eng"],
  "compactOutput": true
}
```

`compactOutput` returns one small record per image (source, text, language, confidence). Languages: `eng`, `fra`, `deu`, `spa`, `ita`, `por`, `nld`; list every language that appears in the images. For a dataset, pick it in the dataset picker and use `copyFields` (for example `sku`) to carry your own columns into each result, so the text can be joined back to your data. The full inputs are in the [step-by-step tutorial](/tutorials/image-ocr-text-extractor/).

## A real measured result

Run of 12 December 2026 on a public 200 dpi scan of the first page of IRS Publication 1 (1700 × 2201 pixels, 3.74 MP):

| Measure | Value |
|---|---|
| Words read | 636 |
| Words flagged low confidence | 2 (99 % recognised) |
| Overall confidence | 96.1 / 100 |
| Language detected | English |
| Time for a dense A4 page, once warm, at 1 GB of memory | about 15 seconds |

A logo next to the title was read as "‘al": OCR does that. That is why every record carries `confidence` and `lowConfidenceWords`: use them to decide which images to proofread instead of reading everything. These figures are for a **clean printed page**. Photos, small print, stamps, perspective and low light do worse, and names, amounts, dates and reference numbers should always be checked against the image.

## Text or Markdown

`outputFormat`: `text` keeps the line breaks of the image, `markdown` joins the lines of a paragraph and marks headings and lists, `both` returns the two. `pageSegmentation` is `auto` for documents, `single-block` for a cropped paragraph or a receipt, `sparse` for signs and labels. `includeWordBoxes` adds every word with its position (highlighting, redaction).

## What it costs

Pay per event, no start fee:

- **$0.002 per image where text was found** (**$2 per 1,000 images**).
- $0.001 per started block of 12 megapixels above the first 12 MP: a phone photo up to 12 MP pays nothing extra, a 34 MP scan costs $0.004.
- Failed downloads, unsupported files and **images without text are free**.

So 200 receipts photographed with a phone cost about **$0.40**. Set Apify's **Maximum cost per run** and the Actor stops cleanly when it is reached.

## What it costs, compared

Public prices on the Apify Store, 13 December 2026, free-plan tier (paid Apify plans get discounts on several of them):

| Actor | Price per image | Start fee |
|---|---|---|
| Image to Text OCR (Bulk) (this one) | $0.002 (images with text only) | none |
| Image to Text OCR (zenomastro) | $0.005 | $0.0001 |
| Google Lens OCR API (s-r) | $0.006 | $0.005 |

The Actors do not read images the same way (this one is local Tesseract, printed text only; others use a search engine's image service and may read handwriting). The table compares price only: test each on a few of your own images.

## Call it from code

Put your Apify API token in `APIFY_TOKEN`. One synchronous call starts the Actor and returns the records (300 seconds at most; for bigger batches start the run with `/runs` and read the dataset at the end).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~image-ocr-text-extractor/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"imageUrls": ["https://example.com/scan-001.jpg"], "ocrLanguages": ["eng"], "compactOutput": true}'
```

## Limits to know

- Printed text works best. **Handwriting is not supported**; stylised fonts and curved or perspective text reduce accuracy.
- An image that cannot be read gets an `error` record (`http-error`, `not-an-image`, `too-large`, `too-many-pixels`, `ocr-timeout`…) and is not charged.
- Animated GIF and multi-page TIFF: first frame only. HEIC and SVG are not read. For PDFs use [PDF to Text & Markdown](/tutorials/pdf-to-markdown-for-llm/).
- Only process images you own or have the right to use. The Actor respects robots.txt, waits between requests to the same site and refuses private network addresses.

## Related

- [Step-by-step OCR tutorial](/tutorials/image-ocr-text-extractor/): every input and error code
- [Bulk download images from a list of URLs](/tutorials/bulk-download-images-from-url-list/): collect the images first
- [How to turn a scanned PDF into text](/guides/ocr-scanned-pdf-to-text/): when your scans are PDFs
- [n8n template: receipts and scans to Google Sheets](/templates/image-ocr-text-extractor/)

**Actor page:** [Image to Text OCR (Bulk) on the Apify Store](https://apify.com/brainsower/image-ocr-text-extractor?fpr=2vk49s)

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
