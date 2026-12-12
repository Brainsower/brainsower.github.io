---
title: "How to track new releases of your Python dependencies from requirements.txt"
description: "Turn the package names in your requirements.txt into a daily list of new versions, with prerelease filtering, a major-only mode and GitLab projects or changelog feeds as extra sources."
permalink: /guides/track-release-notes-of-your-dependencies/
layout_type: article
product: "release-notes-changelog-monitor"
---

<script type="application/ld+json">{"@context": "https://schema.org", "@graph": [{"@type": "HowTo", "name": "How to track new releases of your Python dependencies from requirements.txt", "description": "Turn the package names in your requirements.txt into a daily list of new versions, with prerelease filtering, a major-only mode and GitLab projects or changelog feeds as extra sources.", "tool": [{"@type": "HowToTool", "name": "Release Notes & Changelog Monitor (Apify Actor)"}], "step": [{"@type": "HowToStep", "position": 1, "name": "Extract the package names", "url": "https://tools.brainsower.com/guides/track-release-notes-of-your-dependencies/#step-1"}, {"@type": "HowToStep", "position": 2, "name": "Choose which versions matter", "url": "https://tools.brainsower.com/guides/track-release-notes-of-your-dependencies/#step-2"}, {"@type": "HowToStep", "position": 3, "name": "Run it once, then schedule it", "url": "https://tools.brainsower.com/guides/track-release-notes-of-your-dependencies/#step-3"}, {"@type": "HowToStep", "position": 4, "name": "Route the new releases to your team", "url": "https://tools.brainsower.com/guides/track-release-notes-of-your-dependencies/#step-4"}]}, {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Does it read my requirements.txt directly?", "acceptedAnswer": {"@type": "Answer", "text": "No. It takes package names. The short script in step 1 extracts them, and you paste the result in the input."}}, {"@type": "Question", "name": "Will it alert me about pre-releases?", "acceptedAnswer": {"@type": "Answer", "text": "Not if excludePrereleases is on. Without it, pre-releases are returned and flagged with isPrerelease."}}, {"@type": "Question", "name": "Can it watch npm or other ecosystems?", "acceptedAnswer": {"@type": "Answer", "text": "Not directly: the supported sources are PyPI packages, gitlab.com projects and RSS or Atom changelog feeds. If a project publishes a feed, add its URL to feedUrls."}}, {"@type": "Question", "name": "Does it tell me if a release is a breaking change?", "acceptedAnswer": {"@type": "Answer", "text": "It flags the semver type (major, minor, patch). Whether a major release breaks your code is for the project's own notes to say, so follow the url."}}]}]}</script>

# How to track new releases of your Python dependencies from requirements.txt

Dependencies move all the time, and the releases that matter (a new major version, a security fix) are easy to miss between two `pip list --outdated` runs. Tools that open update pull requests are excellent for projects that use them; this guide is for the other cases: a team that wants a **daily list of new versions** of the packages it depends on, in Slack or a sheet, independent of any repository.

<h3 id="step-1">Step 1: extract the package names</h3>

Start from your `requirements.txt`. This script prints the input JSON for the Actor:

```python
import json, re

names = [re.split(r"[=<>~!\[; ]", l.strip())[0]
         for l in open("requirements.txt")
         if l.strip() and not l.startswith(("#", "-"))]
print(json.dumps({"pypiPackages": names, "excludePrereleases": True}))
```

For `requests==2.34.0` and `fastapi>=0.100` it prints `{"pypiPackages": ["requests", "fastapi"], "excludePrereleases": true}`.

<h3 id="step-2">Step 2: choose which versions matter</h3>

- `excludePrereleases`: hides versions such as `2.0b1`, `rc` and `.post1`. Versions are normalised to `x.y.z[-pre]` and flagged with `isPrerelease` and `semverType` (`major`, `minor`, `patch`).
- `majorOnly`: only major releases, which is the short list of upgrades that can break your code.
- `minVersion`: ignore anything below a version.
- Other sources in the same list: `gitlabProjects` (gitlab.com projects, `group/project`) and `feedUrls` for any changelog RSS or Atom feed.

<h3 id="step-3">Step 3: run it once, then schedule it</h3>

The first run of each source outputs the 10 newest releases (`firstRunMaxItemsPerSource`) and remembers the rest without charging them. Set `skipExistingOnFirstRun` to start from zero. Save the input as a task and add a daily **Schedule** (`0 8 * * *`): later runs return only releases you have not seen.

<h3 id="step-4">Step 4: route the new releases to your team</h3>

Use *Integrations > Slack* on the task, or the `webhookUrl` input to post to a Make, Zapier or n8n scenario that writes to a channel or a sheet. Each item holds `sourceName`, `version`, `publishedAt`, `semverType`, `url` and a plain-text excerpt.

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~release-notes-monitor/run-sync-get-dataset-items&fields=sourceName,version,publishedAt,semverType,url" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"pypiPackages": ["fastapi"], "excludePrereleases": true, "firstRunMaxItemsPerSource": 2}'
```

Output (shortened, real run of 2026-12-12):

```json
{"sourceName": "fastapi", "version": "0.168.0", "publishedAt": "2026-12-11T22:46:15.000Z", "semverType": "minor", "url": "https://pypi.org/project/fastapi/0.168.0/"}
{"sourceName": "fastapi", "version": "0.167.0", "publishedAt": "2026-12-10T18:07:17.000Z", "semverType": "minor", "url": "https://pypi.org/project/fastapi/0.167.0/"}
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }} on the Actor page:

- **$0.001 per new release** written to the dataset.
- **$0.0005 per source** read completely, including when nothing is new. A source that fails is not charged.

Checking 20 packages daily costs **$0.01 per day** (about $0.30 per month) plus $0.001 per new release. The first run costs at most 20 × 10 × $0.001 = $0.20 in releases. Set **Maximum cost per run** to cap spending.

## Limits to know

- For PyPI, the text is the package summary: PyPI's feed carries no release notes. Follow the `url` for the changelog.
- gitlab.com only (no self-hosted instances): last 100 releases and last 20 tags.
- For generic feeds, the version is read from the title, so a blog that mixes posts and releases can yield articles as "releases".
- PyPI and GitLab are trademarks of their owners; the Actor is not affiliated with them.

## FAQ

**Does it read my requirements.txt directly?** No. It takes package names. The short script in step 1 extracts them, and you paste the result in the input.

**Will it alert me about pre-releases?** Not if excludePrereleases is on. Without it, pre-releases are returned and flagged with isPrerelease.

**Can it watch npm or other ecosystems?** Not directly: the supported sources are PyPI packages, gitlab.com projects and RSS or Atom changelog feeds. If a project publishes a feed, add its URL to feedUrls.

**Does it tell me if a release is a breaking change?** It flags the semver type (major, minor, patch). Whether a major release breaks your code is for the project's own notes to say, so follow the url.

## Related

- [Release notes & changelog alerts](/tutorials/release-notes-changelog-alerts/): full tutorial
- [RSS to JSON: only new items](/tutorials/rss-to-json-new-items/): for changelogs that are plain feeds

**Actor page:** [Release Notes & Changelog Monitor on the Apify Store](https://apify.com/brainsower/release-notes-monitor?fpr=2vk49s)

> **Try it on Apify:** [Release Notes & Changelog Monitor](https://apify.com/brainsower/release-notes-monitor?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
