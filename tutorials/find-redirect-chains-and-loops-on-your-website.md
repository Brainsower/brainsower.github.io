---
title: "How to find redirect chains and redirect loops on your website"
description: "List the internal links that only work after one or several redirects, spot loops and chains longer than one hop, and see which page contains each link. A curl check for one URL, an Apify Actor for the whole site."
permalink: /guides/find-redirect-chains-and-loops-on-your-website/
layout_type: article
product: "broken-links-checker"
---

<script type="application/ld+json">{"@context": "https://schema.org", "@graph": [{"@type": "HowTo", "name": "How to find redirect chains and redirect loops on your website", "description": "List the internal links that only work after one or several redirects, spot loops and chains longer than one hop, and see which page contains each link. A curl check for one URL, an Apify Actor for the whole site.", "tool": [{"@type": "HowToTool", "name": "Broken Link & Redirect Checker (Apify Actor)"}], "step": [{"@type": "HowToStep", "position": 1, "name": "Check one URL with curl", "url": "https://tools.brainsower.com/guides/find-redirect-chains-and-loops-on-your-website/#step-1"}, {"@type": "HowToStep", "position": 2, "name": "Scan the whole site", "url": "https://tools.brainsower.com/guides/find-redirect-chains-and-loops-on-your-website/#step-2"}, {"@type": "HowToStep", "position": 3, "name": "Read the redirect fields", "url": "https://tools.brainsower.com/guides/find-redirect-chains-and-loops-on-your-website/#step-3"}, {"@type": "HowToStep", "position": 4, "name": "Fix the links and re-scan only new problems", "url": "https://tools.brainsower.com/guides/find-redirect-chains-and-loops-on-your-website/#step-4"}]}, {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Is a 301 redirect a problem?", "acceptedAnswer": {"@type": "Answer", "text": "Not by itself: it works. A chain of several hops, a loop, or an internal link that still points at the old URL is worth fixing, because each hop is an extra request."}}, {"@type": "Question", "name": "How is a redirect loop detected?", "acceptedAnswer": {"@type": "Answer", "text": "The Actor follows each hop and flags redirectLoop when the chain returns to a URL it already visited, or stops at 10 hops."}}, {"@type": "Question", "name": "Does it tell me which page contains the bad link?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. foundOn lists the pages of your site that contain the link, and foundOnCount gives the total."}}, {"@type": "Question", "name": "Can I check outbound links to other sites too?", "acceptedAnswer": {"@type": "Answer", "text": "Yes, with checkExternalLinks set to true. Each outbound link gets one light request and those sites are never crawled."}}]}]}</script>

# How to find redirect chains and redirect loops on your website

A link that answers `301` and then `200` works, so nobody notices it. But every extra hop costs a request, a chain of three redirects after a migration is common, and a **loop** (A redirects to B redirects to A) is a page that never loads. After a domain change, an HTTP to HTTPS move or a URL restructure, the internal links that still point at the old addresses are worth finding and updating.

<h3 id="step-1">Step 1: check one URL with curl</h3>

For a single link, curl tells you how many redirects it follows and where it ends:

```bash
curl -sIL -o /dev/null -w '%{num_redirects} redirects, final URL: %{url_effective}\n' http://example.com/old-page
```

This is free, but it checks one URL at a time and cannot tell you which pages of your site contain the link.

<h3 id="step-2">Step 2: scan the whole site</h3>

```json
{ "startUrls": [{ "url": "https://www.example.com/" }], "maxPages": 200, "include": "problems" }
```

The Actor reads your pages (the URLs you give, sitemap pages, then internal links, breadth first) and verifies each link target once, however many pages link to it. Redirects are followed **hop by hop** (up to 10), with `HEAD` first and a `GET` without downloading the body when needed. With `include: problems` (the default) you get redirects and broken links; use `include: all` to keep healthy ones too.

<h3 id="step-3">Step 3: read the redirect fields</h3>

| Field | Meaning |
|---|---|
| `status` | `redirect` (works after at least one hop), `broken`, `blocked` (the server refuses automated checks), `ok` |
| `finalUrl` | where the link ends: use it as the new link target |
| `redirectCount`, `redirectChain` | number of hops, and each hop with its status code |
| `redirectLoop` | `true` when the chain comes back to a URL it already visited |
| `foundOn`, `foundOnCount` | the pages of your site that contain the link |

Sort by `redirectCount` to fix the chains of two or more hops first, then the single hops. The `OUTPUT` record of the run also summarises chains longer than one hop and loops per domain.

<h3 id="step-4">Step 4: fix the links and re-scan only new problems</h3>

Replace each link with its `finalUrl` in the pages listed in `foundOn`. For follow-up runs, use `"onlyNew": true`: the first run is the baseline, and later runs return only problems that were absent before.

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~broken-links-checker/run-sync-get-dataset-items&fields=url,status,httpStatus,finalUrl,redirectCount" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"urlsToCheck": ["http://www.python.org/", "https://www.python.org/no-such-page-xyz"], "include": "problems"}'
```

Output (shortened, real run of 2026-12-12):

```json
{"url": "https://www.python.org/no-such-page-xyz", "status": "broken", "httpStatus": 404, "finalUrl": "https://www.python.org/no-such-page-xyz", "redirectCount": 0}
{"url": "http://www.python.org/", "status": "redirect", "httpStatus": 200, "finalUrl": "https://www.python.org/", "redirectCount": 1}
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }} on the Actor page:

- **$0.001 per page** of your site read and scanned.
- **$0.0005 per unique link target** verified (ok, redirected, broken or blocked).

A site of 100 pages with 2,000 unique links costs about $0.10 + $1.00 = **$1.10** for a full check. You pay for each link verified, even on a healthy site, because the work is the verification. Bound a run with `maxPages`, `maxLinksToCheck` and **Maximum cost per run**.

## Limits to know

- Politeness sets the speed: one request per second to your site and one every two seconds per external host. `maxRunSecs` (default 1,800) stops the run cleanly, and what was not checked stays `skipped`.
- It reads the HTML only: links generated by JavaScript are not seen.
- A server that answers 401, 403 or 429 is reported as `blocked`, never as broken, and never bypassed.
- Use it on websites you own or manage.

## FAQ

**Is a 301 redirect a problem?** Not by itself: it works. A chain of several hops, a loop, or an internal link that still points at the old URL is worth fixing, because each hop is an extra request.

**How is a redirect loop detected?** The Actor follows each hop and flags redirectLoop when the chain returns to a URL it already visited, or stops at 10 hops.

**Does it tell me which page contains the bad link?** Yes. foundOn lists the pages of your site that contain the link, and foundOnCount gives the total.

**Can I check outbound links to other sites too?** Yes, with checkExternalLinks set to true. Each outbound link gets one light request and those sites are never crawled.

## Related

- [How to find broken links on a whole website and export them to CSV](/guides/find-broken-links-export-csv/): four methods, free and automated
- [Broken link & redirect checker tutorial](/tutorials/broken-links-checker/): full inputs, output and limits

**Actor page:** [Broken Link & Redirect Checker on the Apify Store](https://apify.com/brainsower/broken-links-checker?fpr=2vk49s)

> **Try it on Apify:** [Broken Link & Redirect Checker](https://apify.com/brainsower/broken-links-checker?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
