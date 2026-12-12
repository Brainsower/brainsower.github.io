---
title: "Website, feed and tender monitoring tutorials (Apify)"
description: "Practical tutorials: competitor new pages alerts, sitemap diff, RSS to JSON, Hacker News alerts, PDF to Markdown for LLMs, EU tenders by CPV code, release notes, Schema.org validation and broken links."
permalink: /
---

<section class="hero">
  <h1>Monitoring tutorials: get only what is new</h1>
  <p class="lead">Seventeen small tools, one pattern: <strong>give it sources, run it on a schedule, get results</strong> (for most of them, only what changed since the last run), as clean JSON you can send to Slack, Google Sheets, Make, Zapier or n8n.</p>
  <p><a class="button" href="{{ '/tutorials/' | relative_url }}">Browse the tutorials</a> <a class="button ghost" href="{{ '/actors/' | relative_url }}">See Actors and prices</a></p>
</section>

Each tool is an [Apify](https://apify.com?fpr=2vk49s) Actor, **paid per result** (pay per event) on your own Apify account. Every card shows the real price, so you can estimate the cost before you run anything.

## Tutorials and Actors

{% include cards.html %}

## Practical guides

- [How to find broken links on a whole website and export them to CSV](/guides/find-broken-links-export-csv/): four methods, free and automated.
- [How to find out when a competitor adds new pages to its website](/guides/monitor-competitor-sitemap-new-pages/): three methods, from a sitemap diff to a daily Slack alert.
- [How to get new RSS or Atom items as JSON, in Slack or Google Sheets, without duplicates](/guides/rss-feed-new-articles-slack-google-sheets/): four methods, free and automated.
- [How to validate Schema.org JSON-LD on every page of a website](/guides/validate-schema-org-json-ld-whole-site/): four methods, from Search Console to a sitemap-based audit.
- [How to export all URLs of a website to a CSV file](/guides/export-all-urls-of-a-website-to-csv/): a one-line command for small sites, an Actor for nested or gzipped sitemaps.
- [How to get EU tender alerts by CPV code in your inbox](/guides/monitor-eu-tenders-by-cpv-code-by-email/): a daily new-only search by CPV code, country and value, sent by e-mail.
- [How to find redirect chains and redirect loops on your website](/guides/find-redirect-chains-and-loops-on-your-website/): curl for one URL, a whole-site scan with the page that contains each link.
- [How to find product pages with a missing price in their JSON-LD](/guides/find-product-pages-missing-price-in-structured-data/): a bulk audit of Product and Offer markup, with the exact path of each error.
- [How to convert PDFs to Markdown chunks that keep their page numbers](/guides/pdf-to-markdown-for-rag-with-page-numbers/): Markdown per page and a short script that keeps file and page in each chunk.
- [How to turn a scanned PDF into text (OCR) without installing anything](/guides/ocr-scanned-pdf-to-text/): local OCR, supported languages, cost per page and what OCR gets wrong.
- [How to get an alert when your brand or domain is posted on Hacker News](/guides/get-hacker-news-alerts-for-your-brand/): watch your product name and your domain, new stories only.
- [How to track new releases of your Python dependencies from requirements.txt](/guides/track-release-notes-of-your-dependencies/): from requirements.txt to a daily list of new versions.
- [How to turn an RSS or Atom feed into a JSON API call](/guides/turn-an-rss-feed-into-a-json-api/): one HTTP call, clean JSON, keyword filters, only new items.
- [How to get alerted when pages disappear from a website's sitemap](/guides/detect-pages-removed-from-a-sitemap/): catch accidental removals after a deployment, or pages a competitor retired.

Hacker News alerts are also available as a plain REST API: [Hacker News New Stories Alerts API on RapidAPI](https://rapidapi.com/MrVrops/api/hacker-news-new-stories-alerts-api) (free plan available).

## How these tools behave

- **New items only.** The monitoring tools remember what they already returned (in a named key-value store in your account) and output only what is new.
- **Silent rather than wrong.** If a source cannot be read completely, the tool outputs nothing for it and keeps its history unchanged, so the next run does not invent "new" items.
- **Machine-readable sources, or your own pages.** Sitemaps, RSS/Atom feeds, official public APIs (Hacker News, TED), files you provide, or, for the two site-audit tools, the pages of sites you own or manage. `robots.txt` is respected, no proxy, no anti-bot bypass, no personal data collected.
- **You control the cost.** Every Actor supports Apify's *Maximum cost per run* setting, and first runs are capped by default.

See [all Actors and their prices](/actors/) or read [how pricing works](/about/).
