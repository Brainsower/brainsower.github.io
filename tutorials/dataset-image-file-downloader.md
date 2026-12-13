---
title: "Download all images and files from an Apify dataset (ZIP or separate files)"
description: "Save the images, PDFs and other files linked in an Apify dataset: pick the dataset, choose the URL fields or auto-detection, get separate files or ZIP, read the report, resume a run."
permalink: /tutorials/dataset-image-file-downloader/
layout_type: article
product: "dataset-image-file-downloader"
---

# How to download all the images and files of an Apify dataset

Your scraper returned a dataset full of links: product photos, thumbnails, PDFs. You want the **files themselves**, stored in one place, each one tied back to its row, with a clear report of what worked and what did not.

This tutorial does that with **[Dataset Image & File Downloader](https://apify.com/brainsower/dataset-image-file-downloader?fpr=2vk49s)**, an Apify Actor that reads your datasets, downloads every file once and saves it to a key-value store, as separate files or as ZIP archives.

## What you need

- An Apify account (the run is billed to it, see [cost](#what-it-costs)).
- A dataset with file URLs, for example the output of a scraper, **or** a plain list of URLs.

## Step 0: try the sample input

Open the Actor and click **Try for free**, then **Start**. The input is prefilled with five public URLs: a PDF, a PNG, an SVG, a JPEG and one address that does not exist (404). In a few seconds you get four saved files and one failed row, so you can see the report before using your own data. Then continue with your data.

## Step 1: pick your dataset

In **Datasets**, use the **dataset picker** and select one or more of your datasets.

**Why the picker?** The Actor runs with *limited permissions*: it cannot read everything in your account, only what you explicitly give it. Selecting a dataset in the picker grants read access to that dataset for this run. If you paste the ID of a private dataset instead, Apify refuses the read. Datasets shared as "anyone with the ID can read" can go in **Dataset IDs or URLs** (an ID, `username~dataset-name` or a dataset URL).

No dataset? Put file addresses, one per line, in **File URLs**.

## Step 2: tell it where the URLs are, or let it find them

In **Fields with file URLs**, enter the field(s) that hold the links. Use dots for nested fields:

```json
{
  "urlFields": ["image", "thumbnail.source", "images.url"]
}
```

A field can hold one URL, a list of URLs, or objects with a `url`, `src` or `href` key (`images.url` reads every `url` of an `images` list).

**Or leave the list empty for auto-detection.** The Actor then picks up URLs ending with a file extension (`.jpg`, `.png`, `.pdf`...) and URLs found in fields named like *image, photo, thumbnail, logo, file, pdf, attachment*. Auto-detection is handy for a first look. For a precise result, name the fields.

To join the files back to your data later, add fields to **Item fields to copy into the report**, for example `id` and `title`.

## Step 3: choose separate files or ZIP

**Save files as**:

- **Separate files**: one record per file in the run's key-value store, each with its own link. Good when you need to open or link individual files.
- **ZIP**: archives split into parts (**ZIP part size**, 200 MB by default), named `files-001.zip`, `files-002.zip`... Good when you want to download everything at once.

**File names**: *content hash* (the SHA-256 of the file, so the same file always gets the same name) or *original* (the name from the URL, with a short hash added if two different files share a name). You can add a prefix such as `products-`.

Useful limits: **Allowed file types** (for example `image/*` or `application/pdf`; the real type is read from the file content), **Max file size** (25 MB by default) and **Max files to save**.

```json
{
  "datasetIds": ["<your dataset>"],
  "urlFields": ["images.url"],
  "copyFields": ["id", "title"],
  "outputMode": "zip",
  "fileNaming": "original",
  "allowedTypes": ["image/*"],
  "maxFileSizeMb": 25
}
```

## Step 4: read the report

Run it. The run's dataset has **one row per unique URL**:

```json
{
  "url": "https://www.w3.org/Icons/w3c_home.png",
  "status": "saved",
  "httpStatus": 200,
  "contentType": "image/png",
  "sizeBytes": 1848,
  "sha256": "590608bf256237f22d84bbab2a0a1afc...",
  "key": "590608bf256237f22d84bbab2a0a1afc.png",
  "fileUrl": "https://api.apify.com/v2/key-value-stores/<storeId>/records/590608bf256237f22d84bbab2a0a1afc.png",
  "chargedEvents": 1,
  "sourceDataset": "urls",
  "itemIndex": 1
}
```

Your files are in the **Storage > Key-value store** tab of the run (in ZIP mode, the `files-001.zip` parts). `sourceDataset` and `itemIndex` point to the row the URL came from, and your copied fields sit next to them. `fileUrl` links open when you are signed in to Apify, or with your API token.

The `status` column tells you what happened:

| Status | Meaning | Charged? |
|---|---|---|
| `saved` | File downloaded and stored | Yes |
| `duplicate` | Same content (same SHA-256) as a file already saved: stored once, the row points to the first file | No |
| `failed` | Reason in `reason`: `not-found`, `access-denied`, `server-error`, `rate-limited`, `network-error`, `empty-file`, `html-page-instead-of-file`, `invalid-url` | No |
| `skipped` | Reason in `reason`: `robots-disallowed`, `robots-unreachable`, `host-refusing-requests`, `too-large`, `type-not-allowed` | No |

**Two cases worth knowing:**

- **A web page instead of a file.** Many addresses that look like images return an HTML page (an error page, a login page, a block page). The Actor reads the real type from the file's first bytes, so it reports `failed` with `html-page-instead-of-file` and saves nothing, instead of giving you a "photo.jpg" that is really a web page.
- **Duplicates.** The same URL found in many rows is downloaded once. Two different URLs that return identical bytes are stored once; the second is a `duplicate`.

A summary (counts per status and reason, bytes saved, ZIP parts) is in the `OUTPUT` record of the key-value store.

## Step 5: resume from a report

A run can stop before the end: you aborted it, it timed out, or a website refused requests. Start a **new run** with the same input and pick the previous run's report dataset in **Resume: skip files already saved in these reports**. Files already saved are skipped (not downloaded, not charged again); everything else is retried.

This is also the way to finish after `host-refusing-requests`: after 5 refusals in a row (403 or 429) from one website, the Actor stops asking that host and skips its other URLs instead of hammering it. Wait, then resume.

If the platform moves a run to another server during the run, the Actor continues on its own and does not charge the saved files twice.

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~dataset-image-file-downloader/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"urls": ["https://www.w3.org/Icons/w3c_home.png"]}'
```

Output, one item per line (shortened, real run of 2026-12-11):

```json
{"url": "https://www.w3.org/Icons/w3c_home.png", "status": "saved", "httpStatus": 200, "contentType": "image/png", "sizeBytes": 1848}
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, no start fee. Prices as set for the Actor on 2026-12-11 (the Actor page is the reference):

- **$0.001 per saved file**, counted once per **started 5 MB**. A typical image counts as 1; a 12 MB PDF counts as 3.
- Duplicates, failed downloads and skipped files are free.

Examples:

| Run | Saved files | Charged events | Price |
|---|---|---|---|
| 277 Wikipedia thumbnails (9.7 MB in total) | 277 | 277 | $0.277 |
| 25 NASA images, 32.5 MB in total, all under 5 MB each | 25 | 25 | $0.025 |
| 10 PDFs of 12 MB | 10 | 30 | $0.030 |

Use **Max files to save** or **Maximum cost per run** to cap spending: the run stops cleanly when the limit is reached.

## Good to know

- **Copyright and terms of use are your responsibility.** Only download files you have the right to copy and store, and respect the terms of the websites you download from. The Actor is a tool; it does not check rights.
- It **respects robots.txt** (including Crawl-delay) and sends at most 2 requests per second per host by default. No proxy, no cookies, no login: URLs that need an account are reported as `access-denied`.
- It **does not scrape pages** to find images. Use it on the output of a scraper or on your own URL list.
- **Signed or expiring URLs** (some social media CDNs) stop working after a while. Download soon after scraping.
- Uploading to your own S3 bucket is not supported: download the ZIP or use the Apify API to move files.

## Related tutorials

- Only a list of URLs, no dataset? [Bulk download images from a list of URLs](/tutorials/bulk-download-images-from-url-list/).
- Then read the text of the images: [Bulk image to text (OCR)](/tutorials/bulk-image-to-text-ocr/).
- Several scrapes with overlapping rows? [Merge and deduplicate datasets](/tutorials/merge-dedup-datasets/) first, then download the files once.
- Need the list of pages first? [Export all URLs from a sitemap](/tutorials/sitemap-url-inventory-diff/).
- Collecting PDFs? [Convert PDF to Markdown](/tutorials/pdf-to-markdown-for-llm/) on the files you saved.

**Actor page:** [Dataset Image & File Downloader on the Apify Store](https://apify.com/brainsower/dataset-image-file-downloader?fpr=2vk49s)

> **Try it on Apify:** [Dataset Image & File Downloader](https://apify.com/brainsower/dataset-image-file-downloader?fpr=2vk49s) runs on the sample input without any setup. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
