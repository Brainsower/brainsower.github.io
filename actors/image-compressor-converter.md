---
title: "Image Converter & Compressor: WebP, AVIF, JPEG, PNG in bulk"
description: "Converts, compresses and resizes images in bulk to WebP, AVIF, JPEG or PNG and removes EXIF metadata. Input: URLs, datasets or key-value stores. One flat price per image up to 25 MB, failed images are free."
permalink: /actors/image-compressor-converter/
---

# Image Converter & Compressor

Converts and compresses images in bulk to WebP, AVIF, JPEG or PNG, resizes them for the web and removes EXIF metadata. Give image URLs, a scraper's dataset or files uploaded to a key-value store. Every image gets a report row with its status, sizes and download link.

- **Apify Store page:** [apify.com/brainsower/image-compressor-converter](https://apify.com/brainsower/image-compressor-converter?fpr=2vk49s)
- **API id:** `brainsower~image-compressor-converter`
- **Tutorial:** [step-by-step guide](/tutorials/image-compressor-converter/)

## Pricing (pay per event, as set on 2026-12-11)

| Price | Charged | Event |
|---|---|---|
| $0.002 | per converted image (source up to 25 MB, output up to 10 megapixels) | `image-converted` |

No start fee. Failed, skipped and duplicate images are free. Set **Max images to convert** or **Maximum cost per run** in Apify to cap spending. The Actor page is the reference if prices change.

## Main inputs

`imageUrls`, `datasetIds`, `urlFields`, `copyFields`, `keyValueStoreIds`, `keyValueStoreKeys`, `format`, `maxWidth`, `maxHeight`, `stripMetadata`, `maxImages`

## Good to know

Only process images you own or have the right to use. HEIC/HEIF files are not supported (export them as JPEG first). The Actor does not scrape pages to find images.
