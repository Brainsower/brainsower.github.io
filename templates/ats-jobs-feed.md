---
title: "New job postings from Greenhouse, Lever and Ashby to Slack (n8n template)"
description: "Posts one Slack message with the new job postings of the companies you follow on Greenhouse, Lever, Ashby and more. Free n8n workflow to import."
permalink: /templates/ats-jobs-feed/
---

# New job postings from Greenhouse, Lever and Ashby to Slack (n8n template)

<p class="lead">Every hour, posts one Slack message listing the job postings that appeared since the last run on the career pages you follow (Greenhouse, Lever, Ashby and other ATS public job boards), filtered by keyword, location or remote. No message when nothing is new.</p>

<p><a class="btn" href="/templates/ats-jobs-feed/workflow.n8n.json" download>Download the n8n workflow (JSON)</a></p>

![Canvas of the n8n workflow: New job postings from Greenhouse, Lever and Ashby to Slack (n8n template)](/templates/ats-jobs-feed/canvas.png)

## How it works

Nodes: Schedule, Settings, Run Apify Actor, Format Slack message, Post to Slack.

Trigger: **Schedule**, every hour.

The data comes from the Apify Actor [ATS Job Postings Feed](https://apify.com/brainsower/ats-jobs-feed?fpr=2vk49s), called through the Apify API (`run-sync-get-dataset-items`) with a plain HTTP Request node, so no community node is needed.

## Requirements

- n8n (cloud or self-hosted, tested on n8n 3.5.6).
- An Apify account and its API token (Apify Console > Settings > API & Integrations). The [ATS Job Postings Feed](https://apify.com/brainsower/ats-jobs-feed?fpr=2vk49s) Actor runs on your account.
- A credential for the destination: Slack (`Post to Slack`, channel from Settings).

## Setup

1. In n8n, **Import from File** > `workflow.n8n.json`.
2. Open **Run Apify Actor** > Credential > *Header Auth*: name `Authorization`, value `Bearer YOUR_APIFY_TOKEN`.
3. Open the destination node and select your credential (Slack (`Post to Slack`, channel from Settings)).
4. Edit **Settings** (below), run once with **Execute workflow**, then activate.

## Settings

All parameters are in the **Settings** node at the start of the workflow:

| Field | Meaning |
|---|---|
| `companies` | Comma-separated `ats:board` list, e.g. `greenhouse:stripe, lever:palantir, ashby:ramp`. |
| `keywords` | Keep jobs whose title matches one of these words (empty = all). |
| `locations` | Keep jobs in these locations (empty = all). |
| `remoteOnly` | `true` to keep remote jobs only. |
| `slackChannel` | Channel name, e.g. `#jobs`. |

## Cost per run

The Actor uses pay-per-event pricing on Apify: $0.001 per job returned. You pay only these events, no Apify compute.

Example: 5 boards with 3 new matching jobs per hour = **$0.003 per run**; a run with no new job costs nothing in events.

Measured test run (2026-12-12): 3 jobs = $0.003 in events, 3.3 s.

Set **Maximum cost per run** on the Actor in Apify if you want a hard cap.

## Links

- Actor page on this site: [Actor details and prices](/actors/ats-jobs-feed/)
- Run the Actor on Apify: [apify.com/brainsower/ats-jobs-feed](https://apify.com/brainsower/ats-jobs-feed?fpr=2vk49s) (affiliate link, see [about](/about/#affiliate-links))
- Tutorial: [step-by-step guide](/tutorials/ats-jobs-feed/)
- All templates and source: [github.com/Brainsower/n8n-make-templates](https://github.com/Brainsower/n8n-make-templates)
- Back to [all templates](/templates/)

The workflow file contains no credential: you add your own Apify token and destination account after the import. No result or income is promised; the measured test run above is one real execution.
