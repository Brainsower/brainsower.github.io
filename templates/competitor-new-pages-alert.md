---
title: "New pages on a competitor website to Slack (n8n template)"
description: "Every morning, reads your competitors' sitemaps and posts one Slack message with the pages published since the last run (blog posts, pricing, integrations, docs…)."
permalink: /templates/competitor-new-pages-alert/
---

# New pages on a competitor website to Slack (n8n template)

<p class="lead">Every morning, reads your competitors' sitemaps and posts one Slack message with the pages published since the last run (blog posts, pricing, integrations, docs…). The first run records the current pages and shows the most recent ones as a preview.</p>

<p><a class="btn" href="/templates/competitor-new-pages-alert/workflow.n8n.json" download>Download the n8n workflow (JSON)</a></p>

![Canvas of the n8n workflow: New pages on a competitor website to Slack (n8n template)](/templates/competitor-new-pages-alert/canvas.png)

## How it works

Nodes: Schedule, Settings, Run Apify Actor, Format Slack message, Post to Slack.

Trigger: **Schedule**, every day at 8:00.

The data comes from the Apify Actor [Competitor New Pages Alert](https://apify.com/brainsower/competitor-new-pages-alert?fpr=2vk49s), called through the Apify API (`run-sync-get-dataset-items`) with a plain HTTP Request node, so no community node is needed.

## Requirements

- n8n (cloud or self-hosted, tested on n8n 3.5.6).
- An Apify account and its API token (Apify Console > Settings > API & Integrations). The [Competitor New Pages Alert](https://apify.com/brainsower/competitor-new-pages-alert?fpr=2vk49s) Actor runs on your account.
- A credential for the destination: Slack (`Post to Slack`).

## Setup

1. In n8n, **Import from File** > `workflow.n8n.json`.
2. Open **Run Apify Actor** > Credential > *Header Auth*: name `Authorization`, value `Bearer YOUR_APIFY_TOKEN`.
3. Open the destination node and select your credential (Slack (`Post to Slack`)).
4. Edit **Settings** (below), run once with **Execute workflow**, then activate.

## Settings

All parameters are in the **Settings** node at the start of the workflow:

| Field | Meaning |
|---|---|
| `domains` | Comma-separated competitor domains. |
| `includePatterns` | Keep matching URLs: `/blog/` = path prefix, `blog` = text in the URL, `*pricing*` = wildcard. Empty = all. |
| `excludePatterns` | Drop matching URLs, e.g. `/tag/, /author/`. |
| `firstRunPreview` | Pages shown on the first run (0 = baseline only). |
| `slackChannel` | Channel name. |

## Cost per run

The Actor uses pay-per-event pricing on Apify: $0.001 per new page alert + $0.002 per domain checked. You pay only these events, no Apify compute.

Example: 3 competitors, 2 new pages = 0.006 + 0.002 = **$0.008 per day** (≈ $0.25 a month).

Measured test run (2026-12-12): 1 domain + 5 alerts = $0.007 in events, 4.0 s.

Set **Maximum cost per run** on the Actor in Apify if you want a hard cap.

## Links

- Actor page on this site: [Actor details and prices](/actors/competitor-new-pages-alert/)
- Run the Actor on Apify: [apify.com/brainsower/competitor-new-pages-alert](https://apify.com/brainsower/competitor-new-pages-alert?fpr=2vk49s) (affiliate link, see [about](/about/#affiliate-links))
- Tutorial: [step-by-step guide](/tutorials/competitor-new-pages-alert/)
- All templates and source: [github.com/Brainsower/n8n-make-templates](https://github.com/Brainsower/n8n-make-templates)
- Back to [all templates](/templates/)

The workflow file contains no credential: you add your own Apify token and destination account after the import. No result or income is promised; the measured test run above is one real execution.
