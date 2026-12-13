---
title: "Bulk download images from a list of URLs (separate files or one ZIP)"
description: "Paste a list of image or file URLs, get the files saved and zipped, with a report per URL: saved, duplicate, failed or skipped. Real run, real cost, and a price comparison with other Apify downloaders."
permalink: /tutorials/bulk-download-images-from-url-list/
layout_type: article
product: "dataset-image-file-downloader"
---

# How to bulk download images from a list of URLs

You have a list of image links (a spreadsheet column, a scraper export, a text file) and you want the **files**, not the links: all in one place, as a ZIP if you like, with a clear answer for every address that did not work. Saving them one by one does not scale, and a plain `wget` loop gives you no report and happily saves an HTML error page under the name `photo.jpg`.

This guide uses **[Dataset Image & File Downloader](https://apify.com/brainsower/dataset-image-file-downloader?fpr=2vk49s)**, an Apify Actor. It takes a list of URLs (or an Apify dataset), downloads every file once, and returns **one report row per unique URL**.

## What you need

- An Apify account (the run is billed to it, see [what it costs](#what-it-costs)).
- A list of direct file URLs, one per line. Images, PDFs and other files all work.

## Step 1: paste the URLs

Open the Actor, click **Try for free**, and paste your links in **File URLs**:

```json
{
  "urls": [
    "https://www.w3.org/Icons/w3c_home.png",
    "https://www.w3.org/Icons/WWW/w3c_home_nb.png",
    "https://upload.wikimedia.org/wikipedia/commons/4/47/PNG_transparency_demonstration_1.png"
  ],
  "outputMode": "zip"
}
```

Your links come from a scraper instead? Pick its dataset in the dataset picker and name the field that holds the URLs (`urlFields`), see the [dataset tutorial](/tutorials/dataset-image-file-downloader/).

## Step 2: choose separate files or a ZIP

- **`outputMode: "zip"`**: archives named `files-001.zip`, `files-002.zip`..., cut into parts of 200 MB by default (**ZIP part size**). One click to download everything.
- **`outputMode`: separate files**: one record per file in the run's key-value store, each with its own link.

**File names**: `content hash` (the SHA-256 of the file, so the same file always has the same name) or `original` (the name from the URL, with a short hash added if two different files share a name). Optional filters: **Allowed file types** (`image/*`, `application/pdf`...), **Max file size** (25 MB by default) and **Max files to save**.

## Step 3: read the report

The run's dataset has one row per unique URL:

```json
{
  "url": "https://www.w3.org/Icons/w3c_home.png",
  "status": "saved",
  "httpStatus": 200,
  "contentType": "image/png",
  "sizeBytes": 1848,
  "sha256": "590608bf256237f22d84bbab2a0a1afc…",
  "key": "590608bf256237f22d84bbab2a0a1afc.png"
}
```

| Status | Meaning | Charged? |
|---|---|---|
| `saved` | File downloaded and stored | Yes |
| `duplicate` | Same content as a file already saved: stored once | No |
| `failed` | Reason given: `not-found`, `access-denied`, `server-error`, `rate-limited`, `network-error`, `empty-file`, `html-page-instead-of-file`, `invalid-url` | No |
| `skipped` | Reason given: `robots-disallowed`, `host-refusing-requests`, `too-large`, `type-not-allowed` | No |

Two things a simple download loop does not tell you:

- **An address that looks like an image but is a web page** (error page, login page, block page) is reported as `html-page-instead-of-file` and nothing is saved. The real type is read from the first bytes of the file, not from the extension.
- **The same picture under two addresses** is stored once; the second row points to the first.

Your files are in the **Storage > Key-value store** tab of the run. A summary (counts per status, bytes saved, ZIP parts) is in the `OUTPUT` record.

## A real example

Public test run of 11 December 2026: **277 Wikipedia thumbnails, 9.7 MB in total**, all saved, 277 charged events, **$0.277**. A run of 25 NASA images (32.5 MB, each under 5 MB) cost $0.025. Failed addresses in these runs cost nothing.

## If the run stops: resume it

Start a new run with the same input and pick the previous report in **Resume: skip files already saved in these reports**. Files already saved are not downloaded or charged again; the rest is retried. Use this too after `host-refusing-requests`: after 5 refusals in a row (403 or 429) from one site, the Actor stops asking that site instead of hammering it.

## Call it from code

Put your Apify API token in `APIFY_TOKEN`. One synchronous call starts the Actor and returns the report rows (it times out after 300 seconds; for long lists start the run with `/runs` and read the dataset at the end).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~dataset-image-file-downloader/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"urls": ["https://www.w3.org/Icons/w3c_home.png"]}'
```

## What it costs

Pay per event, no start fee: **$0.001 per saved file**, counted once per started 5 MB (a 12 MB PDF counts as 3). Duplicates, failed and skipped files are free. Set **Max files to save** or Apify's **Maximum cost per run** to cap a run.

## What it costs, compared

Public prices on the Apify Store, 13 December 2026, free-plan tier (paid Apify plans get discounts on several of them):

| Actor | Price per file | Other events |
|---|---|---|
| Dataset Image & File Downloader (this one) | $0.001 (per started 5 MB) | none |
| Bulk File Downloader (rationalistic_candle_ucn) | $0.002 | $0.001 per 10 MB transferred |
| Bulk File Downloader (automa-flow) | $0.002 | $0.002 per 10 MiB stored, $0.00005 per start |
| Download Files from URLs (neverempty) | $0.0049 | $0.006 per run, $0.00295 per extra 10 MB |

These Actors do not all do the same thing (video and audio, S3 upload, page extraction, different report formats): the table compares price only. Read each Actor page for what it includes before choosing.

## Good to know

- **Copyright and terms of use are your responsibility.** Only download files you have the right to copy and store.
- It respects robots.txt (including Crawl-delay), makes at most 2 requests per second per site by default, uses no proxy, no cookies and no login. URLs that need an account are reported as `access-denied`.
- It does not scrape web pages to find images: give it the image URLs. Signed or expiring URLs (some social media CDNs) stop working after a while.
- Uploading to your own S3 bucket is not supported: download the ZIP or use the Apify API.

## Related

- [Download all images and files from an Apify dataset](/tutorials/dataset-image-file-downloader/): the same Actor, fed by a scraper's dataset
- [Extract text from many images at once](/tutorials/bulk-image-to-text-ocr/): read the images you just saved
- [Merge and deduplicate datasets](/tutorials/merge-dedup-datasets/): clean the list before downloading

**Actor page:** [Dataset Image & File Downloader on the Apify Store](https://apify.com/brainsower/dataset-image-file-downloader?fpr=2vk49s)

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
