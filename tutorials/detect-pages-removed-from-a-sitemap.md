---
title: "How to get alerted when pages disappear from a website's sitemap"
description: "Detect pages removed from a sitemap, yours or a site you are allowed to monitor: catch accidental removals after a deployment, or see which pages a competitor retired. Daily check, path filters, webhook."
permalink: /guides/detect-pages-removed-from-a-sitemap/
layout_type: article
product: "competitor-new-pages-alert"
---

<script type="application/ld+json">{"@context": "https://schema.org", "@graph": [{"@type": "HowTo", "name": "How to get alerted when pages disappear from a website's sitemap", "description": "Detect pages removed from a sitemap, yours or a site you are allowed to monitor: catch accidental removals after a deployment, or see which pages a competitor retired. Daily check, path filters, webhook.", "tool": [{"@type": "HowToTool", "name": "Competitor New Pages Alert (Apify Actor)"}], "step": [{"@type": "HowToStep", "position": 1, "name": "Choose the domain and the paths to protect", "url": "https://tools.brainsower.com/guides/detect-pages-removed-from-a-sitemap/#step-1"}, {"@type": "HowToStep", "position": 2, "name": "Create the baseline", "url": "https://tools.brainsower.com/guides/detect-pages-removed-from-a-sitemap/#step-2"}, {"@type": "HowToStep", "position": 3, "name": "Schedule a daily check", "url": "https://tools.brainsower.com/guides/detect-pages-removed-from-a-sitemap/#step-3"}, {"@type": "HowToStep", "position": 4, "name": "Route the removed pages to an alert", "url": "https://tools.brainsower.com/guides/detect-pages-removed-from-a-sitemap/#step-4"}]}, {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Does a removed URL mean the page is deleted?", "acceptedAnswer": {"@type": "Answer", "text": "Not necessarily: it means the URL is no longer in the sitemap. It could have been redirected, excluded or deleted. Open it to find out."}}, {"@type": "Question", "name": "Will a temporary sitemap error trigger an alert?", "acceptedAnswer": {"@type": "Answer", "text": "No. If a sitemap cannot be read completely, nothing is reported as removed for that run and the history is kept."}}, {"@type": "Question", "name": "Can I get new and removed pages together?", "acceptedAnswer": {"@type": "Answer", "text": "Yes, set alertOn to both. Each alert row has a status of new or removed."}}, {"@type": "Question", "name": "Why did my run fail with a permission error?", "acceptedAnswer": {"@type": "Answer", "text": "A stateStoreName already used by another Actor of your account cannot be opened by this one. Use a store name that only this Actor uses, or leave the default."}}]}]}</script>

# How to get alerted when pages disappear from a website's sitemap

Pages leave a sitemap for good reasons (a product is discontinued) and bad ones (a deployment broke the sitemap generator, a plugin excluded a section, a migration dropped a language). The bad ones go unnoticed for weeks, because no page shows an error: the URLs are simply no longer announced to search engines. The same signal on another site shows what a competitor retired.

This guide watches the sitemap of a domain and tells you which URLs were **removed** since the last check.

<h3 id="step-1">Step 1: choose the domain and the paths to protect</h3>

Give the domain and, with path filters, the sections whose disappearance matters:

```json
{
  "domains": ["example.com"],
  "includePatterns": ["/products/", "/blog/"],
  "alertOn": "removed"
}
```

`alertOn` is `new`, `removed` or `both`. Pattern syntax: `/blog/` is a path prefix, `/docs/*/api*` a wildcard on the path, `*pricing*` a wildcard on the full URL. Filters apply to the output only: the stored history always covers the whole site.

<h3 id="step-2">Step 2: create the baseline</h3>

The first run reads every sitemap of the domain and records the current pages. It **sends no alert by default** (`firstRunMaxUrlsPerDomain` is 0), so you pay only the domain check. Look at the run's `OUTPUT` record: the domain should have the status `baseline`. A site with no sitemap gets the status `error`, and this method cannot watch it.

<h3 id="step-3">Step 3: schedule a daily check</h3>

Save the input as a **task** and add a **Schedule** (for example `0 7 * * *`). Keep the same `stateStoreName` for the same watch list. Use one name per Actor: a store name used by another Actor of your account is not accessible to this one and the run fails.

<h3 id="step-4">Step 4: route the removed pages to an alert</h3>

Add a `webhookUrl` (Slack workflow, Make, Zapier or n8n) to receive one summary per run, sent only when something changed. The webhook URL is stored as a secret and never appears in the logs. A page that disappears for a day and comes back is not reported as new again: pages that left are remembered for 30 days.

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~competitor-new-pages-alert/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"domains": ["nodejs.org"], "alertOn": "removed"}'
```

Output of the first run, which is the baseline (real run of 2026-12-12): the dataset is empty and no alert is billed. Later runs list one row per removed URL.

```json
[]
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }} on the Actor page:

- **$0.002 per domain checked** (sitemaps read completely, even when nothing changed). A domain that cannot be read or is truncated is not charged.
- **$0.001 per alert** (one new or removed page in the dataset).

5 domains checked every day with nothing removed cost 5 × $0.002 = **$0.01 per day** (about $0.30 per month). Each alert adds $0.001. Set **Maximum cost per run** to cap spending.

## Limits to know

- Only sites that publish an XML sitemap can be watched, and a removal is seen when the site drops the URL from its sitemap, which is not the same as the page returning a 404.
- A site larger than `maxUrlsPerDomain` (100,000 by default) is reported as `truncated` and gets no alert until you raise the limit.
- If a sitemap fails to load, no page is reported as removed for that run, so a temporary error does not trigger a false alarm.
- Use it on your own sites, or on public sitemaps of sites you are allowed to monitor.

## FAQ

**Does a removed URL mean the page is deleted?** Not necessarily: it means the URL is no longer in the sitemap. It could have been redirected, excluded or deleted. Open it to find out.

**Will a temporary sitemap error trigger an alert?** No. If a sitemap cannot be read completely, nothing is reported as removed for that run and the history is kept.

**Can I get new and removed pages together?** Yes, set alertOn to both. Each alert row has a status of new or removed.

**Why did my run fail with a permission error?** A stateStoreName already used by another Actor of your account cannot be opened by this one. Use a store name that only this Actor uses, or leave the default.

## Related

- [Competitor New Pages Alert tutorial](/tutorials/competitor-new-pages-alert/): new pages, filters, webhook
- [How to find out when a competitor adds new pages](/guides/monitor-competitor-sitemap-new-pages/): three methods compared

**Actor page:** [Competitor New Pages Alert on the Apify Store](https://apify.com/brainsower/competitor-new-pages-alert?fpr=2vk49s)

> **Try it on Apify:** [Competitor New Pages Alert](https://apify.com/brainsower/competitor-new-pages-alert?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
