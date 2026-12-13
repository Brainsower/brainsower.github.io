---
title: "Dataset Image & File Downloader: save the files linked in a dataset"
description: "Downloads the images, PDFs and other files linked in your Apify datasets or URL lists, as separate files or ZIP, with a report per URL. Failed downloads are free."
permalink: /actors/dataset-image-file-downloader/
---

# Dataset Image & File Downloader

Downloads the images, PDFs and other files linked in your Apify datasets (or in a plain list of URLs) and saves them to a key-value store, as separate files or as ZIP archives. Every URL gets a report row with its status, size, real file type and SHA-256 hash. Identical files are stored once, and failed downloads are free.

- **Apify Store page:** [apify.com/brainsower/dataset-image-file-downloader](https://apify.com/brainsower/dataset-image-file-downloader?fpr=2vk49s)
- **API id:** `brainsower~dataset-image-file-downloader`
- **Tutorial:** [step-by-step guide](/tutorials/dataset-image-file-downloader/)
- **Use case:** [Bulk download images from a list of URLs](/tutorials/bulk-download-images-from-url-list/)

## Pricing (pay per event, as set on 2026-12-11)

| Price | Charged | Event |
|---|---|---|
| $0.001 | per saved file, counted once per started 5 MB (a 12 MB file counts 3) | `file-saved` |

No start fee. Duplicates, failed and skipped URLs are free. Set **Max files to save** or **Maximum cost per run** in Apify to cap spending. The Actor page is the reference if prices change.

## Main inputs

`datasetIds` (picker), `datasetUrls`, `urls`, `urlFields`, `copyFields`, `outputMode`, `fileNaming`, `allowedTypes`, `maxFileSizeMb`, `maxFiles`, `skipFromReports`

## Good to know

Copyright and terms of use are your responsibility: download only files you have the right to copy. The Actor does not scrape pages to find images; use it on the output of a scraper or on your own list of URLs.
