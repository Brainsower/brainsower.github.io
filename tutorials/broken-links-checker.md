---
title: "Find broken links and redirect chains on your website"
description: "Check every link of your site from a page or a sitemap: 404s, redirect chains, redirect loops and DNS or TLS errors, then schedule it to get only the new problems."
permalink: /tutorials/broken-links-checker/
layout_type: article
product: "broken-links-checker"
---

# How to find broken links and redirect chains on your website

Links break slowly: a page is renamed, a partner site closes, an old redirect points to another redirect. Visitors hit 404s and every extra redirect hop adds a delay. Checking by hand does not scale beyond a few pages.

This tutorial uses **[Broken Link & Redirect Checker](https://apify.com/brainsower/broken-links-checker?fpr=2vk49s)**, an Apify Actor that reads the pages of **your** site, collects every link and checks each target once, then returns the problems with the pages that contain them.

## What you need

- An Apify account (the run is billed to it, see [cost](#what-it-costs)).
- A site you own or manage: a home page, a list of pages or a sitemap.

## Step 1: run a first audit

Quick audit of a small site:

```json
{ "startUrls": [{ "url": "https://www.example.com/" }], "maxPages": 200 }
```

The Actor reads your pages (the given URLs, sitemap pages, then internal links, breadth first) up to `maxPages`. Only your own host (with or without `www`) is read. Every other link target is verified **once**, however many pages link to it.

For a site with a sitemap, with outbound links included and only broken ones returned:

```json
{ "sitemaps": ["example.com"], "followInternalLinks": false, "checkExternalLinks": true, "include": "broken" }
```

`checkExternalLinks` is off by default. When on, each outbound link gets one light request (`HEAD`, or a `GET` whose body is not downloaded) and those sites are never crawled.

## Step 2: read the result

One dataset row per checked URL (with `include: problems`, the default, only the problems):

| Field | Meaning |
|---|---|
| `url`, `finalUrl` | the link, and where it ends up after redirects |
| `status` | `broken`, `redirect`, `blocked`, `ok` or `skipped` |
| `httpStatus`, `errorCode` | for example `404` / `http-404`, `dns`, `timeout`, `tls`, `redirect-loop` |
| `redirectChain`, `redirectCount`, `redirectLoop` | each hop with its status code |
| `foundOn`, `foundOnCount` | the pages of your site that contain the link |

How to read `status`:

- **broken**: 4xx or 5xx, host not found, connection refused, timeout, TLS error, redirect loop, more than 10 redirects.
- **redirect**: it works, but only after one or more hops. Update the link to the final URL.
- **blocked**: the server answered 401, 403 or 429, so it refuses automated checks. The Actor does **not** claim the link is broken: open it in a browser.
- **skipped**: not requested because robots.txt disallows it or a limit was reached.

The `OUTPUT` record holds a summary per domain: links checked, counts per status and error code, redirect loops, chains longer than one hop, and whether the run was complete.

## Step 3: monitor, and get only new problems

```json
{ "startUrls": [{ "url": "https://www.example.com/" }], "onlyNew": true, "include": "broken" }
```

With `onlyNew`, the first run returns every current problem, which is your baseline. Later runs return only problems absent from the previous state. A problem not seen again is remembered for 30 days, so a page that is briefly down is not reported as new twice. Save the input as a task and add a **Schedule** (for example `0 6 * * *`).

## Automation recipe

- **Slack or e-mail**: on the task page open *Integrations*, pick *Run succeeded*. With `onlyNew`, a run that returns rows means new broken links.
- **Webhook / n8n / Make / Zapier**: trigger on *Actor run finished*, fetch the dataset items and notify only when there is at least one.
- **Google Sheets**: through Make or Zapier, one row per problem with its `foundOn` pages.
- **Code**: call the Actor through the Apify API, see the [example clients](/actors/#example-code).

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~broken-links-checker/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"urlsToCheck": ["https://www.sitemaps.org/this-page-does-not-exist"]}'
```

Output, one item per line (shortened, real run of 2026-12-11):

```json
{"url": "https://www.sitemaps.org/this-page-does-not-exist", "status": "broken", "httpStatus": 404, "errorCode": "http-404", "linkType": "listed"}
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }} on the Actor page:

- **$0.001 per page** of your site read and scanned (`page-scanned`).
- **$0.0005 per unique link target** verified (`link-checked`): ok, redirected, broken or blocked. Skipped URLs are not billed.

Example: a site of 100 pages with 2,000 unique links costs about $0.10 + $1.00 = **$1.10** for a full check. Note that you pay for each link verified, **even on a healthy site**, because the work is the verification, not the number of rows returned. Set **Maximum cost per run**, and use `maxPages` and `maxLinksToCheck` to bound the run.

## Limits to know

- Politeness sets the speed: one request per second to your site, one every two seconds per external host. 2,000 internal links take about 35 minutes. `maxRunSecs` (default 1,800) stops the run cleanly; what was not checked stays `skipped` and the run is marked incomplete.
- Links produced by JavaScript are not seen: it reads the HTML only.
- Sites that block automated requests show up as `blocked`, never bypassed. No proxy, no browser disguise.
- `mailto:` and `tel:` links are ignored, and no link text is kept.
- Use it on websites you own or manage.

## Related tutorials

- Comparing methods first? Read [how to find broken links on a whole website and export them to CSV](/guides/find-broken-links-export-csv/).
- Want the full list of URLs of a site first? See [Export all URLs from a sitemap](/tutorials/sitemap-url-inventory-diff/).
- Auditing markup too? See [Validate Schema.org structured data](/tutorials/schema-org-structured-data-validator/).
- Want to know when a competitor publishes a page? See [Competitor new pages alert](/tutorials/competitor-new-pages-alert/).

**Actor page:** [Broken Link & Redirect Checker on the Apify Store](https://apify.com/brainsower/broken-links-checker?fpr=2vk49s)

> **Try it on Apify:** [Broken Link & Redirect Checker](https://apify.com/brainsower/broken-links-checker?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

Prefer a ready-made report? [Order a broken link audit](/services/#broken-link-audit).

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).

**Need it done for you?** We can run the check and send you the report: [see the Fiverr offer](https://www.fiverr.com/s/yedya4A).

## Ready-made n8n template

If you use n8n, import the free template [Weekly broken links report by email](/templates/broken-links-checker/): the workflow is already wired to this tool, with the settings in one node and the real cost of a test run.
