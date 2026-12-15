---
title: "All tools: web monitoring, document extraction and website audits"
description: "Every Brainsower tool on the Apify Store: release notes, competitor new pages, newsletters as Markdown, domain reports and EU tenders first, then every tool grouped by job. Exact pay-per-result prices, tutorials and example API clients."
permalink: /actors/
---

# All tools

<p class="lead">Every tool does one job, runs on your own Apify account and is paid per result. Pick a job, then a tool.</p>

<nav class="use-filter" aria-label="Jump to a job">
{%- for u in site.data.uses %}<a href="#{{ u.key }}">{{ u.title }}</a>{% endfor %}
</nav>

<section class="catalog-group" id="start-here">
  <h2>Start here</h2>
  <p class="muted">The tools that do something you will not easily find elsewhere: release notes from PyPI, GitLab and changelogs, a marketing watch of competitor pages, newsletters as Markdown, a full domain report with llms.txt, and EU tenders.</p>
{% include cards.html featured=true %}
</section>

{% include cards.html grouped=true %}

All prices are pay per event on your Apify account; see [how pricing works](/about/).

Also available as an API on RapidAPI: [Hacker News New Stories Alerts API](https://rapidapi.com/MrVrops/api/hacker-news-new-stories-alerts-api) (the same "new stories only" idea as [Hacker News Watch](/actors/hacker-news-watch/), as a plain REST endpoint).

## Example code

Two minimal, dependency-free clients that start any of these Actors through the Apify API and print the results. The API token is read from the `APIFY_TOKEN` environment variable, never written in the code.

- Python: [apify-actor-client-python](https://github.com/brainsower/apify-actor-client-python)
- Node.js: [apify-actor-client-node](https://github.com/brainsower/apify-actor-client-node)

```bash
export APIFY_TOKEN=...   # from Apify Console > Settings > API & Integrations
python run_actor.py brainsower~hacker-news-watch '{"lists":["show"],"minPoints":100}'
```
