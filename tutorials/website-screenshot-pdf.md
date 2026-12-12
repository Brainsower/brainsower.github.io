---
title: "Take screenshots and PDFs of many web pages in one run (full page, element, mobile)"
description: "Capture the viewport, the full page, one element or a PDF for a list of URLs at a fixed price per successful capture, with desktop, tablet and mobile presets."
permalink: /tutorials/website-screenshot-pdf/
layout_type: article
product: "website-screenshot-pdf"
---

# How to take screenshots and PDFs of many web pages

Taking one screenshot by hand is easy. Taking 200, every week, on desktop and mobile, with the same size each time, is not. This tutorial uses **[Website Screenshot & PDF](https://apify.com/brainsower/website-screenshot-pdf?fpr=2vk49s)**, an Apify Actor that turns a list of URLs into image and PDF files, with a direct link to each file.

## What you need

- An Apify account (the run is billed to it, see [cost](#what-it-costs)).
- URLs of pages you own or are allowed to capture.

## Step 1: give it URLs and pick formats

```json
{
  "urls": ["https://example.com/", "https://example.com/pricing"],
  "formats": ["viewport", "fullPage", "pdf"],
  "device": "desktop",
  "imageType": "png"
}
```

- `viewport`: the visible area. `fullPage`: the whole page, cut at `maxFullPageHeight` (default 15 000 px, flagged `truncated: true`). `element`: one element picked by `elementSelector` (`#pricing`, `.hero`). `pdf`: print version.
- `device`: `desktop` (1280×800), `desktop-hd`, `laptop`, `tablet`, `mobile`, or `custom` width, height and pixel density.

## Step 2: read the result

One dataset row per URL, with a link to each file:

```json
{
  "url": "https://example.com/",
  "status": "ok",
  "httpStatus": 200,
  "captures": [
    { "format": "viewport", "url": "https://api.apify.com/v2/key-value-stores/…/records/example-com-viewport.png", "width": 1280, "height": 800 },
    { "format": "pdf", "url": "…-pdf.pdf", "pages": 2 }
  ],
  "failedCaptures": []
}
```

`status` is `ok`, `partial` (some formats made), `failed`, `blocked` or `skipped`. The `OUTPUT` record has a summary: counts per status and format, error codes, billable captures.

## Make the capture clean

- **Cookie banners** are hidden with CSS by default. Nothing is accepted or refused for you. Add your own selectors in `hideSelectors` to hide chat widgets or popups.
- **Lazy images**: the Actor scrolls once before a full-page capture or PDF. Add `waitForSelector` or `delaySecs` for pages that render late.
- **Retina**: `deviceScaleFactor` 2 gives sharper images with four times more pixels and bigger files. Use `imageType: jpeg` for smaller files.

## Automation recipe

- **Weekly visual archive**: save the input as a task and add a **Schedule** (for example `0 7 * * 1`).
- **Make, Zapier, n8n**: trigger on *Actor run finished*, fetch the dataset items and use the file links.
- **Code**: call the Actor with the Apify API, see the [example clients](/actors/).

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~website-screenshot-pdf/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"urls": ["https://example.com/"], "formats": ["viewport"]}'
```

Output, one item per line (shortened, real run of 2026-12-11):

```json
{"url": "https://example.com/", "status": "ok", "httpStatus": 200, "title": "Example Domain"}
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, fixed price per **successful** capture, no start fee (the Actor page is the reference if prices change):

- Viewport or element screenshot: **$0.003**
- Full-page screenshot or PDF: **$0.004**
- Failed, blocked and robots.txt-skipped pages are **free**.

Example: 100 pages, each as viewport + full page + PDF = 300 captures = $1.10. Set **Maximum cost per run** to cap spending.

## Limits to know

- It captures only the pages you give it. It does not crawl.
- It **never bypasses** a block: 401, 403, 429, CAPTCHA or bot challenge give `blocked` and are free. No proxy, no browser disguise, no login, no paywall bypass.
- It respects robots.txt by default and waits 1 s between pages of the same site.
- Sites that detect phones from the User-Agent may still serve the desktop layout in `mobile` mode.
- Very heavy pages can exceed the 30 s limit with the default 1 GB. Raise the memory or `pageTimeoutSecs`.
- Pages with an almost empty body or an error page served with HTTP 200 are reported as `failed` and not charged.

## Related tutorials

- [Find broken links on your website](/tutorials/broken-links-checker/)
- [Validate Schema.org structured data on all your pages](/tutorials/schema-org-structured-data-validator/)

**Actor page:** [Website Screenshot & PDF on the Apify Store](https://apify.com/brainsower/website-screenshot-pdf?fpr=2vk49s)

> **Try it on Apify:** [Website Screenshot & PDF](https://apify.com/brainsower/website-screenshot-pdf?fpr=2vk49s) runs on the sample input without any setup. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).

## Ready-made n8n template

If you use n8n, import the free template [Daily website screenshots saved to Google Drive](/templates/website-screenshot-pdf/): the workflow is already wired to this tool (the pages you list are captured every morning and saved to a Drive folder), with the settings in one node and the real cost of a test run.
