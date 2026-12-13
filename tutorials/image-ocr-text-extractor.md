---
title: "Extract text from many images at once (bulk OCR to text and Markdown)"
description: "Read the text of hundreds of images in one run: URLs, an Apify dataset or uploaded files. Plain text, Markdown, language and confidence per image, with a clear cost and the limits of OCR."
permalink: /tutorials/image-ocr-text-extractor/
layout_type: article
product: "image-ocr-text-extractor"
---

<script type="application/ld+json">{"@context": "https://schema.org", "@graph": [{"@type": "HowTo", "name": "How to extract text from many images at once", "description": "Read the text of hundreds of images in one run with local OCR: image URLs, an Apify dataset or uploaded files, with text, Markdown, language and confidence per image.", "tool": [{"@type": "HowToTool", "name": "Image to Text OCR (Bulk) (Apify Actor)"}], "step": [{"@type": "HowToStep", "position": 1, "name": "Choose where your images are", "url": "https://tools.brainsower.com/tutorials/image-ocr-text-extractor/#step-1"}, {"@type": "HowToStep", "position": 2, "name": "Set the language and the layout", "url": "https://tools.brainsower.com/tutorials/image-ocr-text-extractor/#step-2"}, {"@type": "HowToStep", "position": 3, "name": "Run and read the result", "url": "https://tools.brainsower.com/tutorials/image-ocr-text-extractor/#step-3"}, {"@type": "HowToStep", "position": 4, "name": "Check the confidence", "url": "https://tools.brainsower.com/tutorials/image-ocr-text-extractor/#step-4"}]}, {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Are my images sent to a third-party OCR service?", "acceptedAnswer": {"@type": "Answer", "text": "No. The open-source Tesseract engine runs inside the Actor run. The Actor only downloads the image addresses you give it."}}, {"@type": "Question", "name": "Which languages are supported?", "acceptedAnswer": {"@type": "Answer", "text": "English, French, German, Spanish, Italian, Portuguese and Dutch. List every language that appears in the images."}}, {"@type": "Question", "name": "Am I charged for images without text or for failed downloads?", "acceptedAnswer": {"@type": "Answer", "text": "No. Only images where text was found are charged."}}, {"@type": "Question", "name": "Can it read handwriting?", "acceptedAnswer": {"@type": "Answer", "text": "No. It is meant for printed text. Handwriting, curved or very stylised text give poor results."}}]}]}</script>

# How to extract text from many images at once

You have a folder of scans, screenshots, receipts or product photos and you need their **text**: to search it, to put it in a spreadsheet, or to feed it to a pipeline. Doing it one image at a time does not scale. This guide uses **Image to Text OCR (Bulk)**, an Apify Actor that reads the images you give it and returns, for each one, plain text, Markdown, the detected language and a confidence score.

## What you need

- An Apify account (the run is billed to it, see [what it costs](#what-it-costs)).
- Images in one of three places: a list of public URLs, an Apify dataset (for example the output of a scraper), or files you uploaded to an Apify key-value store.

<h3 id="step-1">Step 1: choose where your images are</h3>

- **A list of links**: put direct image URLs in `imageUrls`, one per line (your website, a CDN, a public bucket). JPEG, PNG, WebP, AVIF, GIF, TIFF and BMP are read.
- **A dataset**: pick it in the dataset picker (`datasetIds`). The Actor runs with limited permissions, so the picker is what grants it read access to your dataset. Image fields are detected automatically; give `urlFields` (dots allowed, such as `images.url`) if you want to be explicit, and `copyFields` (for example `sku`) to carry your own columns into each result so you can join the text back to your data.
- **Uploaded files**: pick a key-value store (`keyValueStoreIds`) where you dragged and dropped your images in Storage. Every image record is read; use `keyValueStoreKeys` to read only some of them.

Photos taken on a phone are turned upright from their EXIF orientation before reading.

<h3 id="step-2">Step 2: set the language and the layout</h3>

```json
{
  "imageUrls": ["https://example.com/scan-001.jpg", "https://example.com/receipt.png"],
  "ocrLanguages": ["eng", "fra"],
  "pageSegmentation": "auto",
  "outputFormat": "both"
}
```

- `ocrLanguages`: `eng`, `fra`, `deu`, `spa`, `ita`, `por`, `nld`. Pick the languages that really appear in the images: accents and special letters are read much better, but several languages make a run slower.
- `pageSegmentation`: `auto` for documents and screenshots, `single-block` for a cropped paragraph or a receipt, `sparse` for signs and labels with scattered text.
- `outputFormat`: `text` keeps the line breaks of the image, `markdown` joins paragraph lines and marks headings and lists (handy for LLM and RAG pipelines), `both` returns the two.
- `compactOutput` returns one small record per image (source, text, language, confidence), which suits automations. `includeWordBoxes` adds every word with its position, for highlighting or redaction.

<h3 id="step-3">Step 3: run and read the result</h3>

Start the run and open the dataset: one record per image. Below, the first characters of a record for a public 200 dpi scan of the first page of IRS Publication 1 (same OCR engine and settings, run on 2026-12-12):

```json
{
  "type": "image",
  "fileName": "irs-p1-page1-scan200.jpg",
  "detectedLanguage": "en",
  "confidence": 96.1,
  "wordCount": 636,
  "lowConfidenceWords": 2,
  "image": { "width": 1700, "height": 2201, "megapixels": 3.74 },
  "text": "‘al Your Rights\nas a Taxpayer\n\nThis publication explains your rights as a taxpayer and the processes for examination, appeal, collection, and refunds.\n\nAlso available in Spanish.\n\nPublication 1…"
}
```

Note the first line: a logo next to the title was read as "‘al". OCR does that, which is why the next step exists.

An image that cannot be read gets an `error` record instead (`http-error`, `not-an-image`, `too-large`, `too-many-pixels`, `ocr-timeout`, `repeated-timeout`, `robots-disallowed`…) and is not charged. An image that hit the OCR timeout is skipped (free) for 24 hours in your next runs unless you raise `timeoutSecsPerImage`, and a run stops early if 3 or more images (over 10 % of those read) time out. The run summary (images read, with text, without text, failed) is in the `OUTPUT` record of the key-value store.

<h3 id="step-4">Step 4: check the confidence</h3>

Use `confidence` (0 to 100) and `lowConfidenceWords` to decide what to proofread, rather than reading everything. On that IRS scan, **99 % of the words** were recognised. That figure is for a clean printed page; photos, small print, stamps, perspective and low light do worse. Names, amounts, dates and reference numbers should always be checked against the image.

## Call it from code

Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). One synchronous call starts the Actor, waits for the run to end and returns the dataset items; the run is billed to your account.

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~image-ocr-text-extractor/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"imageUrls": ["https://example.com/scan-001.jpg"], "ocrLanguages": ["eng"], "compactOutput": true}'
```

A synchronous call times out after 300 seconds; for bigger batches start the Actor with `/runs` and read the dataset when it finishes.

## What it costs

Pay per event, no start fee:

- **$0.002 per image where text was found** ($2 per 1,000 images).
- **$0.001 per started block of 12 megapixels above the first 12 MP**. Phone photos up to 12 MP pay nothing extra; a 34 MP scan costs $0.002 + 2 × $0.001 = $0.004.
- Failed downloads, unsupported files and images **without text are free**.

Set **Maximum cost per run** in Apify: the Actor stops cleanly when it is reached. The Actor page is the reference if prices change.

## Limits to know

- Printed text works best. **Handwriting is not supported.** Stylised fonts, curved or perspective text and poor lighting reduce accuracy.
- Speed (measured at 1 GB of memory): about 15 seconds per dense full-page A4 scan once the run is warm, and 30 to 55 seconds for 34 to 67 MP images. Give the run more memory (one CPU core per 4 GB) to read several images in parallel.
- Animated GIF and multi-page TIFF: the first frame only (flagged `first-frame-only`). HEIC and SVG are not read. Images over 60 MP are skipped by default and not charged.
- `detectedLanguage` is computed from the recognised text and is empty when the text is too short or mixed (labels, receipts, code).
- For PDFs, use [PDF to Text & Markdown](/tutorials/pdf-to-markdown-for-llm/).
- Only process images you own or have the right to use. The Actor downloads only the URLs you give it, respects robots.txt, waits between requests to the same site and refuses private network addresses.

## FAQ

**Are my images sent to a third-party OCR service?** No. The open-source Tesseract engine runs inside the Actor run. The Actor only downloads the image addresses you give it.

**Which languages are supported?** English, French, German, Spanish, Italian, Portuguese and Dutch. List every language that appears in the images.

**Am I charged for images without text or for failed downloads?** No. Only images where text was found are charged.

**Can it read handwriting?** No. It is meant for printed text. Handwriting, curved or very stylised text give poor results.

## Related

- [Bulk image to text: OCR a whole batch, cost and price comparison](/tutorials/bulk-image-to-text-ocr/)
- [How to turn a scanned PDF into text (OCR)](/guides/ocr-scanned-pdf-to-text/): when your scans are PDFs
- [Download all images and files from an Apify dataset](/tutorials/dataset-image-file-downloader/): collect the images first, then read them

**Actor page:** [Image to Text OCR (Bulk) on the Apify Store](https://apify.com/brainsower/image-ocr-text-extractor?fpr=2vk49s)

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).

## Ready-made n8n template

If you use n8n, import the free template [Extract text from receipts and scanned images to Google Sheets](/templates/image-ocr-text-extractor/): the workflow is already wired to this tool (a webhook receives image URLs and one row per image is appended to a sheet), with the settings in one node and the real cost of a test run.
