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

Hacker News alerts are also available as a plain REST API: [Hacker News New Stories Alerts API on RapidAPI](https://rapidapi.com/MrVrops/api/hacker-news-new-stories-alerts-api) (free plan available).

## How these tools behave

- **New items only.** The monitoring tools remember what they already returned (in a named key-value store in your account) and output only what is new.
- **Silent rather than wrong.** If a source cannot be read completely, the tool outputs nothing for it and keeps its history unchanged, so the next run does not invent "new" items.
- **Machine-readable sources, or your own pages.** Sitemaps, RSS/Atom feeds, official public APIs (Hacker News, TED), files you provide, or, for the two site-audit tools, the pages of sites you own or manage. `robots.txt` is respected, no proxy, no anti-bot bypass, no personal data collected.
- **You control the cost.** Every Actor supports Apify's *Maximum cost per run* setting, and first runs are capped by default.

See [all Actors and their prices](/actors/) or read [how pricing works](/about/).
