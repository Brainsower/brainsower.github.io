---
title: "Release Notes & Changelog Monitor: new PyPI and GitLab releases"
description: "Returns only new releases from PyPI, GitLab and changelog feeds, with normalized versions and pre-release filters. GitHub is not supported."
permalink: /actors/release-notes-changelog-monitor/
---

# Release Notes & Changelog Monitor

Watches PyPI packages, gitlab.com projects and changelog RSS/Atom feeds and returns only new releases, with normalized versions, semverType and version filters.

- **Apify Store page:** [apify.com/brainsower/release-notes-monitor](https://apify.com/brainsower/release-notes-monitor?fpr=2vk49s)
- **API id:** `brainsower~release-notes-monitor`
- **Tutorial:** [step-by-step guide](/tutorials/release-notes-changelog-alerts/)

## Pricing (pay per event, checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }}) {#pricing}

| Price | Charged | Event |
|---|---|---|
| $0.001 | per new release | `item-result` |
| $0.0005 | per source read completely | `source-checked` |

Platform usage is included, no start fee. Set **Maximum cost per run** in Apify to cap spending. The Actor page is the reference if prices change.

## Main inputs

`pypiPackages`, `gitlabProjects`, `gitlabIncludeTags`, `feedUrls`, `excludePrereleases`, `majorOnly`, `minVersion`, `firstRunMaxItemsPerSource` (default 10), `webhookUrl`

## Good to know

GitHub is not supported (robots.txt and acceptable-use policy). gitlab.com only.
