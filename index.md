---
title: "Website, feed and tender monitoring tutorials (Apify)"
description: "Practical tutorials: sitemap diff, RSS to JSON, Hacker News alerts, PDF to Markdown for LLMs and EU tenders by CPV code."
permalink: /
---

# Monitoring tutorials: get only what is new

Five small tools, one pattern: **give it sources, run it on a schedule, get only what changed since the last run**, as clean JSON you can send to Slack, Google Sheets, Make, Zapier or n8n.

Each tool is an [Apify](https://apify.com) Actor, **paid per result** (pay per event) on your own Apify account. The tutorials below show real inputs, real output fields and the real price, so you can estimate the cost before you run anything.

## Tutorials

| You want to… | Tutorial |
|---|---|
| List every URL of a site and see which pages were added or removed | [Sitemap URL inventory and diff](/tutorials/sitemap-url-inventory-diff/) |
| Turn RSS or Atom feeds into JSON, new items only | [RSS to JSON with new-item alerts](/tutorials/rss-to-json-new-items/) |
| Be notified when your keyword or domain is on Hacker News | [Hacker News alerts in Slack](/tutorials/hacker-news-alerts/) |
| Convert PDFs to Markdown for an LLM or a RAG pipeline | [PDF to Markdown for LLMs](/tutorials/pdf-to-markdown-for-llm/) |
| Monitor EU public tenders by CPV code and country | [EU tenders by CPV code](/tutorials/eu-tenders-by-cpv-code/) |

## How these tools behave

- **New items only.** Each tool remembers what it already returned (in a named key-value store in your account) and outputs only what is new.
- **Silent rather than wrong.** If a source cannot be read completely, the tool outputs nothing for it and keeps its history unchanged, so the next run does not invent "new" items.
- **Machine-readable sources only.** Sitemaps, RSS/Atom feeds, official public APIs (Hacker News, TED) or files you provide. `robots.txt` is respected, no proxy, no anti-bot bypass, no personal data collected.
- **You control the cost.** Every Actor supports Apify's *Maximum cost per run* setting, and first runs are capped by default.

See [all Actors and their prices](/actors/) or read [how pricing works](/about/).
