---
title: "Get alerts for new PyPI and GitLab releases (changelog monitor)"
description: "Get notified when a PyPI package, a GitLab project or a changelog feed publishes a new release, with normalized versions and pre-release filters."
permalink: /tutorials/release-notes-changelog-alerts/
layout_type: article
product: "release-notes-changelog-monitor"
---

# How to get notified of new PyPI and GitLab releases

Dependencies ship new versions all the time, and the changelog you care about is spread across PyPI, GitLab and vendor blogs. This tutorial sets up one watch that returns **only the releases that are new since the last run**, with a normalized version number, so you can filter out pre-releases or keep only major versions.

It uses **[Release Notes & Changelog Monitor](https://apify.com/brainsower/release-notes-monitor?fpr=2vk49s)**, an Apify Actor that reads public, machine-readable release feeds.

> **GitHub is not supported.** GitHub's `robots.txt` disallows `.atom` feeds for robots and its acceptable-use policy restricts automated collection, so the Actor refuses GitHub URLs with an explanation.

## What you need

- An Apify account (the run is billed to it, see [cost](#what-it-costs)).
- PyPI package names, gitlab.com projects (`group/project`) and/or changelog RSS/Atom feed URLs.

## Step 1: list your sources and filters

```json
{
  "pypiPackages": ["requests", "fastapi"],
  "gitlabProjects": ["gitlab-org/gitlab-runner"],
  "excludePrereleases": true
}
```

Other filters: `majorOnly`, `minVersion`, `includeKeywords`/`excludeKeywords`, `maxItemAgeDays`, and `gitlabIncludeTags` to also read GitLab tags. Versions such as `2.0b1`, `.post1` or `INKSCAPE_1_4` are normalized to `x.y.z[-pre]` and flagged with `isPrerelease` and `semverType` (major, minor, patch).

## Step 2: run once, then schedule

The first run of each source outputs the 10 newest releases (`firstRunMaxItemsPerSource`) and remembers the rest without charging them; `skipExistingOnFirstRun` starts from zero. Save the input as a task and add a daily **Schedule** (`0 8 * * *`).

## Example output

One dataset item per new release, with the fields `source`, `sourceName`, `feedUrl`, `version`, `tag`, `title`, `url`, `publishedAt`, `isPrerelease`, `semverType`, `notes` (plain-text excerpt), `categories` and `checkedAt`. Author fields are never read, and handles and e-mail addresses are removed from titles and notes.

## Automation recipe

- **Webhook**: set `webhookUrl` (secret input) to receive a POST only when new releases are found: point it at **n8n**, **Make**, Zapier or your own API.
- **Slack**: task page > *Integrations > Slack* > event *Run succeeded*.
- **Google Sheets**: via Make or Zapier, one row per release, to keep a dependency log.
- **Dependency review**: filter on `semverType: "major"` in your workflow to open a review ticket only for major upgrades.

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~release-notes-monitor/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"pypiPackages": ["requests"], "firstRunMaxItemsPerSource": 3}'
```

Output, one item per line (shortened, real run of 2026-12-11):

```json
{"sourceName": "requests", "version": "2.34.2", "publishedAt": "2026-05-14T19:25:26.000Z", "isPrerelease": false, "url": "https://pypi.org/project/requests/2.34.2/"}
{"sourceName": "requests", "version": "2.34.1", "publishedAt": "2026-05-13T19:20:22.000Z", "isPrerelease": false, "url": "https://pypi.org/project/requests/2.34.1/"}
{"sourceName": "requests", "version": "2.34.0", "publishedAt": "2026-05-11T19:29:49.000Z", "isPrerelease": false, "url": "https://pypi.org/project/requests/2.34.0/"}
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }} (price accepted on the Actor):

- **$0.001 per new release** written to the dataset.
- **$0.0005 per source** read completely, including when nothing is new. A source that fails is not charged.

Example: 20 packages or projects checked daily cost **$0.01 per day** (about $0.30 per month) plus $0.001 per new release. The first run costs at most 20 × $0.01 = $0.20 in releases. Set **Maximum cost per run** to cap spending.

## Limits to know

- PyPI notes are the package summary (the feed carries no release notes).
- gitlab.com only (no self-hosted instances); last 100 releases, last 20 tags.
- For generic feeds, the version is read from the title: a blog mixing posts and releases can yield articles as "releases".
- PyPI and GitLab are trademarks of their owners; the Actor is not affiliated with them.

## Related tutorials

- For feeds that are not release feeds, use [RSS to JSON with new-item alerts](/tutorials/rss-to-json-new-items/).

**Actor page:** [Release Notes & Changelog Monitor on the Apify Store](https://apify.com/brainsower/release-notes-monitor?fpr=2vk49s)

> **Try it on Apify:** [Release Notes & Changelog Monitor](https://apify.com/brainsower/release-notes-monitor?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).

**Need it done for you?** We can set up your change alerts and export them to Sheets, Slack or CSV: [see the Fiverr offer](https://www.fiverr.com/s/WeomXL7).
