---
title: "Website, feed and tender monitoring tutorials (Apify)"
description: "Practical tutorials: competitor new pages alerts, sitemap diff, RSS to JSON, Hacker News alerts, PDF to Markdown for LLMs, EU tenders by CPV code and release notes."
permalink: /
---

<section class="hero">
  <h1>Monitoring tutorials: get only what is new</h1>
  <p class="lead">Seven small tools, one pattern: <strong>give it sources, run it on a schedule, get only what changed since the last run</strong>, as clean JSON you can send to Slack, Google Sheets, Make, Zapier or n8n.</p>
  <p><a class="button" href="{{ '/tutorials/' | relative_url }}">Browse the tutorials</a> <a class="button ghost" href="{{ '/actors/' | relative_url }}">See Actors and prices</a></p>
</section>

Each tool is an [Apify](https://apify.com) Actor, **paid per result** (pay per event) on your own Apify account. Every card shows the real price, so you can estimate the cost before you run anything.

## Tutorials and Actors

{% include cards.html %}

## How these tools behave

- **New items only.** Each tool remembers what it already returned (in a named key-value store in your account) and outputs only what is new.
- **Silent rather than wrong.** If a source cannot be read completely, the tool outputs nothing for it and keeps its history unchanged, so the next run does not invent "new" items.
- **Machine-readable sources only.** Sitemaps, RSS/Atom feeds, official public APIs (Hacker News, TED) or files you provide. `robots.txt` is respected, no proxy, no anti-bot bypass, no personal data collected.
- **You control the cost.** Every Actor supports Apify's *Maximum cost per run* setting, and first runs are capped by default.

See [all Actors and their prices](/actors/) or read [how pricing works](/about/).
