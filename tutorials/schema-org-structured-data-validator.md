---
title: "Validate Schema.org structured data (JSON-LD) on all your pages"
description: "Audit the JSON-LD, Microdata and RDFa of your site in bulk from a sitemap: missing required properties, JSON syntax errors by line and column, and a summary per domain."
permalink: /tutorials/schema-org-structured-data-validator/
layout_type: article
product: "schema-org-structured-data-validator"
---

# How to validate Schema.org structured data on all your pages

Testing one page at a time in a validator does not scale to a shop with 500 products or a blog with 300 articles. Structured data (JSON-LD, Microdata, RDFa) breaks quietly: a template change drops a `price`, a stray comma invalidates a whole JSON-LD block, and nobody notices until the rich results disappear.

This tutorial uses **[Schema.org Structured Data Validator](https://apify.com/brainsower/schema-org-structured-data-validator?fpr=2vk49s)**, an Apify Actor that reads your pages, extracts the structured data and lists what is missing or malformed, page by page and per domain.

## What you need

- An Apify account (the run is billed to it, see [cost](#what-it-costs)).
- Page URLs of a site you own or are allowed to audit, or its sitemap.

## Step 1: give it pages or a sitemap

```json
{
  "urls": ["https://example.com/", "https://example.com/product/1"],
  "sitemaps": ["https://example.com/sitemap.xml"],
  "maxPagesPerSitemap": 100
}
```

`sitemaps` accepts a sitemap URL or a bare domain. Only pages of the **same site** are read, up to `maxPagesPerSitemap` (default 100) per sitemap and `maxPages` (default 500) per run. Start with a small sample: one page of each template (product, article, FAQ, event, store page) is usually enough to find systematic problems.

## Step 2: read the result

One dataset row per page:

```json
{
  "url": "https://example.com/product/1",
  "status": "ok",
  "validation": "errors",
  "formats": { "jsonLd": 2, "microdata": 0, "rdfa": 0 },
  "types": ["Product", "BreadcrumbList"],
  "errorCount": 1,
  "warningCount": 2,
  "jsonSyntaxErrors": [],
  "entities": [
    {
      "validatedAs": "Product",
      "missingRecommended": ["sku", "gtin|gtin8|gtin12|gtin13|gtin14|mpn"],
      "issues": [
        { "severity": "error", "path": "$.offers.price", "code": "missing-required", "message": "Offer: missing price (or priceSpecification)" }
      ]
    }
  ]
}
```

`validation` is `valid`, `warnings`, `errors` or `no-data`. Broken JSON is reported in `jsonSyntaxErrors` with the **line and column** of the problem. The `OUTPUT` record of the run holds a **summary per domain**: pages with structured data, pages valid / with warnings / with errors, types found, and the most frequent missing properties. Start there: one property missing on 68 pages is one template to fix, not 68 pages.

## What it checks

- **Types validated:** Article (and subtypes such as NewsArticle, BlogPosting), Product with Offer, Organization, BreadcrumbList, FAQPage, Event, and LocalBusiness with about 100 subtypes. The rules follow Google Search Central's required and recommended properties.
- **Common mistakes:** dates that are not ISO 8601, relative URLs where an absolute URL is expected, prices with a currency symbol, currencies that are not ISO 4217 codes, a missing or non-schema.org `@context`, entities without `@type`.
- **Other types** are extracted and listed, but not validated.

## Automation recipe

- **Weekly audit**: save the input as a task and add a **Schedule** (for example `0 7 * * 1`).
- **Slack or e-mail**: on the task page open *Integrations*, pick the event *Run succeeded*. To alert only on problems, read the `OUTPUT` record in a webhook workflow and notify when `errorCount` is above zero.
- **Make, Zapier, n8n**: trigger on *Actor run finished*, fetch the dataset items, filter on `validation` equal to `errors`.
- **Code**: call the Actor through the Apify API, see the [example clients](/actors/#example-code).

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

Pay per event, prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }} on the Actor page:

- **$0.003 per page** read and analysed (event `page-checked`).
- Pages that cannot be read (404, not HTML, blocked by robots.txt, network error) are **free**. No start fee.

Examples: 100 pages cost $0.30; a run of 500 pages, the default maximum, costs at most $1.50. Set **Maximum cost per run** to cap spending.

## Limits to know

- It reads the HTML **as served**. Structured data injected by JavaScript after page load, for example by a tag manager, is not seen.
- RDFa support is RDFa Lite with the schema.org vocabulary. JSON-LD is not expanded: remote `@context` files are not fetched and `@id` references are not followed.
- Pages larger than 5 MB are skipped (`too-large`).
- Sites that answer 403 to automated requests are reported as `http-403`: the Actor respects robots.txt, uses no proxy and never tries to bypass bot protection.
- It checks a subset of Schema.org based on Google's documentation. A page marked `valid` here can still be judged differently by a search engine: it is a bulk audit tool, not a ranking guarantee.
- Personal data is never output: `Person` nodes are reduced to their property names, and e-mail addresses, phone numbers and plain-text author names are masked.

## Related tutorials

- Comparing methods first? Read [how to validate Schema.org JSON-LD on every page of a website](/guides/validate-schema-org-json-ld-whole-site/).
- Need the list of pages to audit first? See [Export all URLs from a sitemap](/tutorials/sitemap-url-inventory-diff/).
- Want to know when new pages appear on a site? See [Competitor new pages alert](/tutorials/competitor-new-pages-alert/).
- Checking links rather than markup? See [Find broken links and redirect chains](/tutorials/broken-links-checker/).

**Actor page:** [Schema.org Structured Data Validator on the Apify Store](https://apify.com/brainsower/schema-org-structured-data-validator?fpr=2vk49s)

> **Try it on Apify:** [Schema.org Structured Data Validator](https://apify.com/brainsower/schema-org-structured-data-validator?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
