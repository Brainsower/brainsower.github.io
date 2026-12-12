---
title: "How to validate Schema.org JSON-LD on every page of a website"
description: "Four ways to check structured data across a whole site, not one URL at a time: Google's tools, a free script, a desktop crawler, and a sitemap-based Apify Actor that exports the errors."
permalink: /guides/validate-schema-org-json-ld-whole-site/
layout_type: article
product: "schema-org-structured-data-validator"
---

# How to validate Schema.org JSON-LD on every page of a website

Google's Rich Results Test and the Schema Markup Validator check **one URL at a time**. That is fine for a new template, but not for a shop with 500 products, where a template change can silently drop a `price` on all of them. This guide compares four ways to audit structured data across a whole site and export the errors.

## Method 1: Google Search Console (free, your own site only)

Search Console's *Enhancements* reports list, per type (Product, FAQ, Breadcrumb and others), the number of valid items, items with warnings and items with errors, grouped by issue. It covers a whole site at no cost, but only for **sites you have verified**, only for the types Google supports, and with a delay of days. It also does not let you audit a site you do not own, such as a client prospect.

## Method 2: a free script (syntax only)

The most common failure is plain invalid JSON, such as a trailing comma. This checks that every JSON-LD block on a list of pages parses:

```python
import re, sys, json, urllib.request
for u in sys.stdin.read().split():
    html = urllib.request.urlopen(u, timeout=20).read().decode("utf8", "replace")
    pattern = r'<script[^>]+application/ld\+json[^>]*>(.*?)</script>'
    for i, block in enumerate(re.findall(pattern, html, re.S | re.I)):
        try:
            json.loads(block); print("ok   ", u, i)
        except Exception as e:
            print("ERROR", u, i, e)
```

Feed it your sitemap URLs (`curl -s https://example.com/sitemap.xml | grep -o '<loc>[^<]*' | sed 's/<loc>//' | python3 check.py`). On a block containing `{"@type":"Product",}` it prints `ERROR ... Illegal trailing comma before end of object: line 1 column 19`. It **does not check required properties** such as `offers.price`, which is where most real problems are.

## Method 3: a desktop crawler

Crawlers such as Screaming Frog can extract and validate structured data while crawling a whole site, and export the issues to CSV. Check which structured-data features your licence includes, as some are limited in the free version. A good choice if you already crawl sites on your machine.

## Method 4: Schema.org Structured Data Validator on Apify

**[Schema.org Structured Data Validator](https://apify.com/brainsower/schema-org-structured-data-validator?fpr=2vk49s)** takes a sitemap, reads the pages of the same site, extracts JSON-LD, Microdata and RDFa, and checks required and recommended properties following Google Search Central's documentation. The result is one row per page plus a summary per domain, exportable as CSV, Excel or JSON.

### Step 1: fill in the input

```json
{
  "sitemaps": ["https://example.com/sitemap.xml"],
  "maxPagesPerSitemap": 100,
  "maxPages": 500
}
```

Start with a sample: one page per template (product, article, FAQ, event) usually reveals the systematic problems. Only pages of the **same site** are read.

### Step 2: read the result

Each page gets a `validation` of `valid`, `warnings`, `errors` or `no-data`. An illustrative row (the URL is a placeholder, not a real site):

```json
{
  "url": "https://example.com/product/1",
  "validation": "errors",
  "types": ["Product", "BreadcrumbList"],
  "errorCount": 1,
  "jsonSyntaxErrors": [],
  "entities": [{
    "validatedAs": "Product",
    "issues": [{ "severity": "error", "path": "$.offers.price", "code": "missing-required", "message": "Offer: missing price (or priceSpecification)" }]
  }]
}
```

Broken JSON is reported with the **line and column**. The run's `OUTPUT` record holds the summary per domain, including the most frequent missing properties: one property missing on 68 pages is one template to fix, not 68 pages.

### Step 3: export the errors

Open the dataset, filter on `validation` equal to `errors`, and download CSV or Excel. For a weekly audit, save the input as a task and add a **Schedule** (for example `0 7 * * 1`), then use *Integrations* for Slack or e-mail on *Run succeeded*.

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~schema-org-structured-data-validator/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"urls": ["https://www.python.org/"]}'
```

Output, one item per line (shortened, real run of 2026-12-11):

```json
{"url": "https://www.python.org/", "status": "ok", "validation": "valid", "types": ["WebSite"], "errorCount": 0, "warningCount": 0}
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event on your Apify account (price checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }}): **$0.003 per page** read and analysed. Pages that cannot be read (404, not HTML, blocked by robots.txt) are free. These figures come from the published price, not from a measured large run.

A 100-page sample costs $0.30, and the default maximum of 500 pages costs at most **$1.50**. **Maximum cost per run** caps any run.

## Which method should you choose?

- Your own site, Google's supported types, no budget: **method 1**.
- You only want to catch broken JSON: **method 2**.
- You already use a desktop crawler: **method 3**.
- Any site you are allowed to audit, a per-page and per-domain report, repeatable on a schedule: **method 4**.

## FAQ

**Does it see JSON-LD added by JavaScript or a tag manager?** No. It reads the HTML as served, so markup injected after page load is not seen.

**Which types are validated?** Article and subtypes, Product with Offer, Organization, BreadcrumbList, FAQPage, Event and LocalBusiness with about 100 subtypes. Other types are listed but not validated.

**Does "valid" mean Google will show a rich result?** No. It is a bulk audit tool based on a subset of Google's rules, not a ranking guarantee.

**What if a site answers 403?** The page is reported as `http-403`. The Actor respects `robots.txt`, uses no proxy and does not bypass bot protection.

**Does it output personal data?** No. `Person` nodes are reduced to property names, and e-mail addresses, phone numbers and plain-text author names are masked.

## Go further

- Full tutorial and limits: [Validate Schema.org structured data on all your pages](/tutorials/schema-org-structured-data-validator/).
- Need the page list first? [Export all URLs from a sitemap](/tutorials/sitemap-url-inventory-diff/).
- Checking links too? [Find broken links on a whole website](/guides/find-broken-links-export-csv/).

**Actor page:** [Schema.org Structured Data Validator on the Apify Store](https://apify.com/brainsower/schema-org-structured-data-validator?fpr=2vk49s)

> **Try it on Apify:** [Schema.org Structured Data Validator](https://apify.com/brainsower/schema-org-structured-data-validator?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

Need it set up for you? See [services](/services/).

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
