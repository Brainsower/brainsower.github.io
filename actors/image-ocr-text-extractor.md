---
title: "Image to Text OCR (Bulk): text and Markdown from thousands of images"
description: "Reads the text of your images in bulk with local OCR: scans, screenshots, receipts, labels. Text, Markdown, detected language and confidence per image. Input: URLs, datasets or key-value stores. Images without text are free."
permalink: /actors/image-ocr-text-extractor/
---

# Image to Text OCR (Bulk)

Extracts the text of the images you give it, in bulk: scans, screenshots, receipts, posters, labels. Each image gets plain text, Markdown, the detected language and a confidence score. The open-source Tesseract engine runs inside the Actor, so your images are not sent to a third-party OCR service.

- **Apify Store page:** [apify.com/brainsower/image-ocr-text-extractor](https://apify.com/brainsower/image-ocr-text-extractor?fpr=2vk49s)
- **API id:** `brainsower~image-ocr-text-extractor`
- **Tutorial:** [step-by-step guide](/tutorials/image-ocr-text-extractor/)
- **Use case:** [Bulk image to text (OCR)](/tutorials/bulk-image-to-text-ocr/)

## Pricing (pay per event, as set on 2026-12-12)

| Price | Charged | Event |
|---|---|---|
| $0.002 | per image where text was found | `image-ocr` |
| $0.001 | per started block of 12 megapixels above the first 12 MP | `extra-megapixels` |

No start fee. Failed images and images without text are free. Set **Maximum cost per run** in Apify: the Actor stops cleanly when it is reached. The Actor page is the reference if prices change.

## Main inputs

`imageUrls`, `datasetIds`, `urlFields`, `copyFields`, `keyValueStoreIds`, `keyValueStoreKeys`, `ocrLanguages`, `pageSegmentation`, `outputFormat`, `compactOutput`, `includeWordBoxes`, `maxImages`, `timeoutSecsPerImage`

## Good to know

Printed text only: handwriting is not supported. Languages: English, French, German, Spanish, Italian, Portuguese, Dutch. Only process images you own or have the right to use. For PDFs, use [PDF to Text & Markdown](/actors/pdf-to-text-markdown/).
