---
title: "Weekly SSL certificate and domain expiry alerts by email (n8n template)"
description: "Every Monday at 8:00, checks your domains and e-mails an HTML table of the TLS certificates and registrations close to expiry. No e-mail when all is fine."
published: false  # Actor not public yet: remove this line, move the folder _pending/templates/domain-report/ to templates/domain-report/ and set public: true in _data/templates.yml when it is on the Apify Store
permalink: /templates/domain-report/
---
# Weekly SSL certificate and domain expiry alerts by email (n8n template)

<p class="lead">Every Monday at 8:00, checks your domains and e-mails an HTML table of the ones that need attention: TLS certificate expiring soon, expired, untrusted or not matching the host, and domain registration close to expiry. No e-mail when every domain is fine.</p>

<p><a class="btn" href="/templates/domain-report/workflow.n8n.json" download>Download the n8n workflow (JSON)</a></p>

![Canvas of the n8n workflow: Weekly SSL certificate and domain expiry alerts by email (n8n template)](/templates/domain-report/canvas.png)

## How it works

Nodes: Schedule, Settings, Run Apify Actor, Build HTML report, Send report.

Trigger: **Schedule**, weekly (Monday 8:00).

The data comes from the Apify Actor [Domain Report](https://apify.com/brainsower/domain-report?fpr=2vk49s), called through the Apify API (`run-sync-get-dataset-items`) with a plain HTTP Request node, so no community node is needed.

## Requirements

- n8n (cloud or self-hosted, tested on n8n 3.5.6).
- An Apify account and its API token (Apify Console, Settings, API & Integrations). The [Domain Report](https://apify.com/brainsower/domain-report?fpr=2vk49s) Actor runs on your account.
- A credential for the destination: E-mail (`Send report`, SMTP).

## Setup

1. In n8n, **Import from File** and pick `workflow.n8n.json`.
2. On every HTTP Request node, choose Credential *Header Auth*: name `Authorization`, value `Bearer YOUR_APIFY_TOKEN`.
3. Select your credential on the destination node (E-mail (`Send report`, SMTP)).
4. Edit **Settings** (below), run once with **Execute workflow**, then activate.

## Settings

All parameters are in the **Settings** node at the start of the workflow:

| Field | Meaning |
|---|---|
| `domains` | Comma-separated domains, e.g. `example.com, example.org`. |
| `sslWarningDays` | Alert when the certificate expires within this many days. |
| `domainWarningDays` | Alert when the registration expires within this many days. |
| `includeInfo` | `true` to also list e-mail security notes (no SPF, no DMARC). |
| `emailTo` | Recipient. |
| `emailFrom` | Sender allowed by your SMTP server. |

## Cost per run

The Actor uses pay-per-event pricing on Apify: $0.002 per domain checked. You pay only these events, no Apify compute.

Example: 20 domains every week = 20 x 0.002 = **$0.04 per run** (about $0.17 a month).

Measured test run (2026-12-12): 3 domain-checked = $0.006 in events at list prices, 9.4 s on Apify.

Set **Maximum cost per run** on the Actor in Apify if you want a hard cap.

## Links

- Actor page on this site: [Actor details and prices](/actors/domain-report/)
- Run the Actor on Apify: [apify.com/brainsower/domain-report](https://apify.com/brainsower/domain-report?fpr=2vk49s) (affiliate link, see [about](/about/#affiliate-links))
- Tutorial: [step-by-step guide](/tutorials/domain-report/)
- All templates and source: [github.com/Brainsower/n8n-make-templates](https://github.com/Brainsower/n8n-make-templates)
- Back to [all templates](/templates/)

The workflow file contains no credential: you add your own Apify token and destination account after the import. No result or income is promised; the measured test run above is one real execution.
