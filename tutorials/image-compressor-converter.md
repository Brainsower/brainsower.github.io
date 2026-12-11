---
title: "Convert and compress images in bulk to WebP, AVIF, JPEG or PNG (resize, remove EXIF)"
description: "Convert and compress images in bulk: choose WebP, AVIF, JPEG or PNG, resize for the web, remove EXIF metadata. Give image URLs, a scraper dataset or files in a key-value store. One flat price per image, failed images are free."
permalink: /tutorials/image-compressor-converter/
layout_type: article
product: "image-compressor-converter"
---

# How to convert and compress images in bulk (WebP, AVIF, JPEG, PNG)

Your site loads slowly because the photos are heavy, or you need a whole folder of images in another format, at a sensible size, without the GPS position and camera data hidden in them. Doing it one file at a time takes hours.

This tutorial does it in one run with **[Image Converter & Compressor](https://apify.com/brainsower/image-compressor-converter?fpr=2vk49s)**, an Apify Actor that converts, resizes and cleans images in bulk, then gives you the files and a report per image.

## What you need

- An Apify account (the run is billed to it, see [cost](#what-it-costs)).
- Images: a list of links, **or** the dataset of a scraper, **or** files you upload yourself.

## Step 0: try the sample input

Open the Actor and click **Try for free**, then **Start**. The input is prefilled with 4 public sample images (a JPEG photo, a transparent PNG, an animated GIF and an SVG logo) and converts them to WebP. Together they come out about **65 % lighter**. You can read the report before using your own images.

## Step 1: choose the output format

In **Output format**, pick:

- **WebP**: the best choice for websites, small files and wide support. Animated GIFs stay animated.
- **AVIF**: the smallest files, but slower to encode. Keep the default size limit for large batches.
- **JPEG**: works everywhere (transparent areas are filled with a background color).
- **PNG**: lossless, or with a reduced color palette for smaller files.
- **Same as input**: only re-compress, keep each image's format.

The Actor reads JPEG, PNG, WebP, AVIF, GIF, TIFF and SVG. HEIC/HEIF (iPhone) is not supported: export those photos as JPEG first (iPhone: Settings, Camera, Formats, Most Compatible).

## Step 2: resize for the web

By default every image is shrunk to fit **2560 × 2560 px**, keeping proportions and **never enlarging**. Set your own **Max width** and **Max height**, and choose the mode:

- **Fit inside**: the whole image fits in the box (default).
- **Cover**: the box is filled, the excess is cropped.
- **Contain**: the whole image fits, the rest is padded.
- **Stretch**: forced to the exact size.

```json
{
  "format": "webp",
  "maxWidth": 1200,
  "maxHeight": 1200
}
```

## Step 3: remove the EXIF metadata

**Remove metadata (EXIF, GPS, camera)** is on by default. It removes EXIF (GPS position, camera model, date), XMP and the embedded color profile. The photo orientation is applied first, so portrait photos stay portrait. Untick the option if you want to keep the metadata. Each report row says whether it was removed (`metadataStripped`).

## Step 4: give the images, in one of three ways

**A. Image URLs.** Paste direct links in **Image URLs**: your website, a CDN, a public S3 or R2 bucket, a Dropbox link ending in `?dl=1`.

**B. A dataset (picker).** Convert the images found by a scraper: in **Datasets**, use the dataset picker and select the scraper's dataset. Then name the field with the links in **Fields with image URLs** (`image`, `images.url`...), or leave it empty and let the Actor detect it. To join the results back to your data, add fields such as `sku` to **Dataset fields to copy into the report**.

```json
{
  "datasetIds": ["<your dataset>"],
  "urlFields": ["images.url"],
  "copyFields": ["sku"],
  "format": "webp"
}
```

**C. A key-value store (picker), with your own files.** Upload your files in Apify Console: **Storage**, **Key-value stores**, create or open a store, then drag and drop your images into it. Back in the Actor input, pick that store in **Key-value stores**. All image records are converted, or only the keys you list.

**Why pickers?** The Actor runs with *limited permissions*: it cannot read everything in your account, only what you select in the picker, and only for this run. Access is checked **before any conversion**: if a source is missing or unreadable, the run stops with a clear message and nothing is charged.

## Step 5: read the report and get your files

Run it. The run's dataset has **one row per image**:

```json
{
  "source": "https://upload.wikimedia.org/wikipedia/commons/4/47/PNG_transparency_demonstration_1.png",
  "sourceType": "url",
  "status": "converted",
  "inputFormat": "png",
  "inputBytes": 224566,
  "outputFormat": "webp",
  "outputBytes": 70106,
  "savedPercent": 68.8,
  "metadataStripped": true,
  "key": "PNG_transparency_demonstration_1.webp",
  "fileUrl": "https://api.apify.com/v2/key-value-stores/<storeId>/records/PNG_transparency_demonstration_1.webp",
  "chargedEvents": { "image-converted": 1 }
}
```

Your converted files are in the **Storage, Key-value store** tab of the run. File names are kept: `photo.jpg` becomes `photo.webp`. `fileUrl` links open when you are signed in to Apify, or with your API token.

The `status` column tells you what happened:

| Status | Meaning | Charged? |
|---|---|---|
| `converted` | Image converted and saved | Yes |
| `duplicate` | Same bytes as an image already converted in this run: converted once | No |
| `failed` | Reason in `reason`: `not-found`, `access-denied`, `server-error`, `rate-limited`, `network-error`, `not-an-image`, `heic-not-supported`, `decode-error`, `processing-timeout`, `invalid-url`, `empty-file` | No |
| `skipped` | Reason in `reason`: `too-large`, `too-many-pixels`, `robots-disallowed`, `robots-unreachable`, `host-refusing-requests` | No |

One broken link never fails the whole run. A summary (counts per status and reason, bytes before and after) is in the `OUTPUT` record of the key-value store. WebP output of an image that is already a well-compressed WebP can be slightly larger: check `savedPercent`.

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the report rows. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account.

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~image-compressor-converter/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"imageUrls": ["https://upload.wikimedia.org/wikipedia/commons/4/47/PNG_transparency_demonstration_1.png"], "format": "webp"}'
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, no start fee. Prices as set for the Actor on 2026-12-11 (the Actor page is the reference):

- **$0.002 per converted image**, for source files **up to 25 MB** and outputs up to 10 megapixels. With the default 2560 px limit, every camera photo stays at this flat price: a 20 MB photo costs the same as a 50 KB icon.
- Extra only for very large files: $0.002 per additional 25 MB of source file, and $0.002 per additional 10 megapixels of output if you raise or remove the size limit.
- **Failed, skipped and duplicate images are free.**

| Run | Converted | Price |
|---|---|---|
| 4 sample images | 4 | $0.008 |
| 500 product photos | 500 | $1.00 |
| 2,000 photos of 5 to 20 MB | 2,000 | $4.00 |

Use **Max images to convert** or **Maximum cost per run** to cap spending: the run stops cleanly at the limit.

## Good to know

- **Only process images you own or have the right to use**, and respect the terms of the websites you download from.
- It **respects robots.txt** (including Crawl-delay) and makes at most 2 downloads per second per website by default. No proxy, no cookies, no login: images that need an account are reported as `access-denied`.
- It **does not scrape pages** to find images. Use it on your own links, the output of a scraper, or your uploaded files.
- Default limits: 50 MB and 100 megapixels per source image (adjustable). Default memory is 1 GB; give 2 GB or more for images above 50 MP kept at full size.
- If the platform moves the run to another server, converted images are not processed or charged again.

## Related tutorials

- Need the images first? [Download all images and files from a dataset](/tutorials/dataset-image-file-downloader/), then convert them.
- Several scrapes with overlapping rows? [Merge and deduplicate datasets](/tutorials/merge-dedup-datasets/) before converting.
- Need the page links first? [Export all URLs from a sitemap](/tutorials/sitemap-url-inventory-diff/).

**Actor page:** [Image Converter & Compressor on the Apify Store](https://apify.com/brainsower/image-compressor-converter?fpr=2vk49s)

> **Try it on Apify:** [Image Converter & Compressor](https://apify.com/brainsower/image-compressor-converter?fpr=2vk49s) runs on the sample input without any setup. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
