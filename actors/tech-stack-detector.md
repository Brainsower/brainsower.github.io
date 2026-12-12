---
title: "Website Tech Stack Detector & Change Tracker: find the technologies of any website"
description: "Detects the CMS, e-commerce platform, frameworks, analytics, tag managers, CDN and hosting of websites, with the evidence for each. Optional change tracking between runs. Failed sites are free."
permalink: /actors/tech-stack-detector/
---

# Website Tech Stack Detector & Change Tracker

Paste a list of domains and get one row per website with the technologies it uses: CMS, e-commerce platform, JavaScript frameworks, analytics and tag managers, ad pixels, CDN and hosting, web server, live chat, cookie banner, payment. Each technology comes with what revealed it and a version when the site shows it. Turn on change tracking and schedule the Actor to learn when a website adds or removes a technology. Unreachable, blocked and failed websites are free.

- **Apify Store page:** [apify.com/brainsower/tech-stack-detector](https://apify.com/brainsower/tech-stack-detector?fpr=2vk49s)
- **API id:** `brainsower~tech-stack-detector`
- **Tutorial:** [step-by-step guide](/tutorials/tech-stack-detector/)
- **n8n template:** [Enrich company websites in Google Sheets with their tech stack](/templates/tech-stack-detector/)

## Pricing (pay per event, as set on 2026-12-11)

| Price | Charged | Event |
|---|---|---|
| $0.0015 | per website analyzed successfully | `site-analyzed` |

No start fee. Blocked, unreachable and failed websites are free. Set **Maximum cost per run** in Apify to cap spending. The Actor page is the reference if prices change.

## Main inputs

`domains`, `trackChanges`, `confirmChanges`, `onlyChanges`, `stateStoreName`, `includeEvidence`, `maxConcurrency`, `requestTimeoutSecs`

## Good to know

It reads robots.txt, then fetches one public page per website, without running JavaScript. Bot challenge pages are reported as `blocked`; the Actor does not bypass them.
