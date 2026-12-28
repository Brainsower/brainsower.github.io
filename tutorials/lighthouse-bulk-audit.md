---
title: "Monitor Lighthouse scores in bulk, with score-drop alerts"
description: "Monitor Lighthouse scores on many URLs: no Google API key or quota, Core Web Vitals per URL, alert when a score drops. $0.004 per audit, free trial."
permalink: /tutorials/lighthouse-bulk-audit/
layout_type: article
product: "lighthouse-bulk-audit"
faq:
  - q: "How do I monitor Lighthouse scores over time?"
    a: "Run the Actor on a schedule (for example every night or after each release) with Track score changes between runs switched on. The first run is the baseline; later runs compare each category score with the median of the last 3 runs and flag a page when it falls more than the threshold (10 points by default). Add a Slack, e-mail or webhook integration to get the alert."
  - q: "Can I run Lighthouse on many URLs at once?"
    a: "Yes. Paste one URL per line (up to 200 per run by default) and choose mobile, desktop or both. Audits run one after another on purpose, because parallel audits would disturb each other's speed measurements. Count 15 to 40 seconds per audit."
  - q: "Do I need a PageSpeed Insights API key?"
    a: "No. Lighthouse runs inside the Actor, so there is no Google API key and no daily quota. The cost is $0.004 per successful audit; failed, blocked and robots.txt-excluded pages are free. Scores are lab data and can differ slightly from PageSpeed Insights."
---

# How to monitor Lighthouse scores on many URLs and catch regressions

You shipped a release on Tuesday. On Friday someone notices the pricing page feels slow. Which release did it? Which other pages dropped? Opening DevTools page by page does not scale, and the PageSpeed Insights API needs a Google key and has a daily quota.

This tutorial shows how to monitor Lighthouse scores in bulk: it runs Lighthouse on a whole list of URLs with **[Bulk Lighthouse Audit & Performance Regression Alerts](https://apify.com/brainsower/lighthouse-bulk-audit?fpr=2vk49s)**, an Apify Actor where Lighthouse runs inside the Actor: **no Google API key, no quota**. Then it shows how to schedule the audit so that pages whose score dropped are flagged for you.

## What you need

- An Apify account (the run is billed to it, see [cost](#what-it-costs)).
- A list of public URLs you own or are allowed to test, one per line.

## Step 0: try the prefilled input

Open the Actor, click **Try for free**, then **Start**. The input is prefilled with two public pages (`https://example.com/` and `https://www.python.org/`), on mobile. Each audit takes roughly 15 to 25 seconds, so the run ends within a minute and you see the result before using your own list.

## Step 1: paste your URLs

In **URLs to audit**, put one URL per line:

```
https://www.example.com/
https://www.example.com/pricing
https://www.example.com/blog/
```

Then choose the **device**:

- `mobile` (default): the Lighthouse mobile preset, with a simulated slow 4G connection and CPU slowdown.
- `desktop`: the Lighthouse desktop preset.
- `both`: two audits per URL (and two charges).

Audits run one at a time on purpose: Lighthouse measures speed, and parallel audits would disturb each other's results. Count 15 to 40 seconds per audit.

## Step 2: read the results

Open the **Output** tab and choose the **Scores and Core Web Vitals** view: one row per URL and device.

| Field | Meaning |
|---|---|
| `scores` | Performance, accessibility, best practices and SEO, 0 to 100 |
| `metrics` | LCP, FCP, TBT, CLS, Speed Index, TTFB, page weight, request count |
| `topIssues` | The 3 to 5 fixes with the biggest estimated gain, for example `Render-blocking requests (est. 1,330 ms)` |
| `status` | `ok`, or `failed`, `blocked`, `skipped` with an `errorCode` |

A shortened real row (audit of 2026-12-11, mobile):

```json
{
  "url": "https://www.python.org/",
  "device": "mobile",
  "status": "ok",
  "scores": { "performance": 88, "accessibility": 76, "bestPractices": 100, "seo": 92 },
  "metrics": { "lcpMs": 3609, "fcpMs": 2149, "tbtMs": 58, "cls": 0.003, "pageWeightBytes": 528407, "requestCount": 34 },
  "topIssues": [
    { "category": "performance", "title": "Render-blocking requests", "savingsMs": 1350 },
    { "category": "performance", "title": "Reduce unused CSS", "savingsMs": 600 }
  ],
  "lighthouseVersion": "13.8.0"
}
```

Real mobile scores from the same day, for reference:

| Page | Performance | Accessibility | Best practices | SEO | LCP |
|---|---|---|---|---|---|
| example.com | 100 | 96 | 100 | 80 | 1.0 s |
| w3.org | 100 | 100 | 100 | 100 | 1.3 s |
| developer.mozilla.org | 92 | 97 | 96 | 100 | 1.1 s |
| python.org | 88 | 76 | 100 | 92 | 3.6 s |
| gov.uk | 75 | 100 | 100 | 100 | 1.8 s |
| bbc.com/news | 48 | 95 | 100 | 100 | 5.9 s |

Statuses other than `ok` are free: a 404 is `failed`, a site that answers automated browsers with 403, 429 or a bot challenge is `blocked`, and a page excluded by robots.txt is `skipped`.

## Step 3: get a compact output

For a spreadsheet or to feed a report, switch **Compact output** on. Each audit becomes one flat row: scores, LCP, CLS, TBT, FCP, page weight in KB, and the top fixes as one text. The price does not change.

```json
{
  "urls": ["https://www.example.com/", "https://www.example.com/pricing"],
  "device": "mobile",
  "compactOutput": true,
  "maxIssues": 3
}
```

## Step 4: track regressions with a schedule

1. Tick **Track score changes between runs** (`trackRegressions`).
2. Choose the **threshold** (`regressionThreshold`, default 10 points). Lighthouse varies by a few points between runs, so keep 5 or more.
3. Open **Schedules** in Apify and create a schedule for this Actor, for example every night, or after each release.
4. Optionally add a Slack, e-mail or webhook integration so the alert reaches you.

```json
{
  "urls": ["https://www.example.com/", "https://www.example.com/pricing"],
  "device": "mobile",
  "trackRegressions": true,
  "regressionThreshold": 10,
  "stateStoreName": "my-website"
}
```

How it works:

- **First run = baseline.** Nothing is flagged: the Actor remembers the scores.
- **The baseline is the median of the last 3 runs**, not only the previous one. One unlucky run does not trigger an alert, and does not hide a real drop either. The Actor keeps the last 5 successful audits per URL and device.
- **A regression** is a category score more than the threshold below its baseline. The row then has `regression: true` and a summary such as `performance 90 → 72 (-18)`, plus `baselineScores` and `scoreChanges`. The **Regressions** view lists only those rows.
- **A failed audit never changes the history.** A page that is down for one night does not create a fake drop.
- **Several sites.** Give each project its own **History store name** (`stateStoreName`).

Tracking costs nothing extra.

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~lighthouse-bulk-audit/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"urls": ["https://www.python.org/"], "device": "mobile", "compactOutput": true}'
```

A synchronous call times out after 300 seconds, so use it for a handful of URLs. For a long list, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, no start fee:

- **$0.004 per successful audit** (one URL on one device). The first 30 seconds of audit time are included, which is enough for most pages.
- **$0.004 per started 30-second block beyond the first 30 seconds**, for very heavy pages only.
- Failed, blocked and robots.txt-excluded pages are free. Each page is stopped after 60 seconds, so one page costs $0.008 at most. A page that times out twice in a row is skipped for free (`repeated-timeout`).

Prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }} (the Actor page is the reference).

| Page | Audit time | Price |
|---|---|---|
| Normal page | 20 s | $0.004 |
| Heavy page | 50 s | $0.008 (1 extra block) |
| Very heavy page | 60 s (hard limit) | $0.008 (1 extra block), the most one page can cost |
| Page that returns 404 or blocks robots | n/a | free |

| Run | Audits | Price |
|---|---|---|
| The 2 prefilled URLs, mobile | 2 | $0.008 |
| 50 pages, nightly tracking, mobile | 50 per run | $0.20 per run |
| 50 pages, mobile and desktop | 100 | $0.40 |

Each row shows `auditMs` and `extraTimeUnits`, so you can see exactly what was billed. Use **Maximum cost per run** to cap spending: the run stops cleanly before the limit, extra time included.

## Good to know

- **Lab data, not field data.** Scores come from a Lighthouse lab run on Apify servers, like Lighthouse in Chrome DevTools. They can differ from PageSpeed Insights (another machine and network) and do not include real-user CrUX data. Compare runs of this Actor with each other, on the same device setting.
- **Polite.** robots.txt is always respected, pages of the same site are audited one after another with at least 1 second between them, no proxy is used, and blocks are never bypassed.
- **Public pages only**, no login.
- **Very heavy pages.** Every audit is stopped after 60 seconds. A page that does not finish loading in time is reported as failed and not charged, and a page that times out twice in a row is skipped for free (`repeated-timeout`). A run takes up to 200 URLs by default (`maxUrls`).

## Related tutorials

- Check links on the pages you audit: [Find broken links and redirect chains](/tutorials/broken-links-checker/).
- Validate their structured data: [Validate Schema.org JSON-LD](/tutorials/schema-org-structured-data-validator/).
- Get the URL list from a sitemap: [Export all URLs from a sitemap](/tutorials/sitemap-url-inventory-diff/).

**Actor page:** [Bulk Lighthouse Audit & Performance Regression Alerts on the Apify Store](https://apify.com/brainsower/lighthouse-bulk-audit?fpr=2vk49s)

> **Try it on Apify:** [Bulk Lighthouse Audit & Performance Regression Alerts](https://apify.com/brainsower/lighthouse-bulk-audit?fpr=2vk49s) runs on the sample input without any setup. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
