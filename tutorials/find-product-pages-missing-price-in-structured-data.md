---
title: "How to find product pages with a missing price in their JSON-LD"
description: "Audit the Product structured data of a shop in bulk: list the pages whose offers have no price, no availability or broken JSON, with the exact path and the line and column of syntax errors."
permalink: /guides/find-product-pages-missing-price-in-structured-data/
layout_type: article
product: "schema-org-structured-data-validator"
---

<script type="application/ld+json">{"@context": "https://schema.org", "@graph": [{"@type": "HowTo", "name": "How to find product pages with a missing price in their JSON-LD", "description": "Audit the Product structured data of a shop in bulk: list the pages whose offers have no price, no availability or broken JSON, with the exact path and the line and column of syntax errors.", "tool": [{"@type": "HowToTool", "name": "Schema.org Structured Data Validator (Apify Actor)"}], "step": [{"@type": "HowToStep", "position": 1, "name": "Pick one page per template", "url": "https://tools.brainsower.com/guides/find-product-pages-missing-price-in-structured-data/#step-1"}, {"@type": "HowToStep", "position": 2, "name": "Run the validator on the sample", "url": "https://tools.brainsower.com/guides/find-product-pages-missing-price-in-structured-data/#step-2"}, {"@type": "HowToStep", "position": 3, "name": "Filter the rows with missing required properties", "url": "https://tools.brainsower.com/guides/find-product-pages-missing-price-in-structured-data/#step-3"}, {"@type": "HowToStep", "position": 4, "name": "Fix the template and re-check the whole site", "url": "https://tools.brainsower.com/guides/find-product-pages-missing-price-in-structured-data/#step-4"}]}, {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Which price problems does it catch?", "acceptedAnswer": {"@type": "Answer", "text": "A missing price on an Offer (or priceSpecification), prices written with a currency symbol, currencies that are not ISO 4217 codes, and dates that are not ISO 8601. Anything else is listed in the issues of the row."}}, {"@type": "Question", "name": "Why does a page look fine but still fail?", "acceptedAnswer": {"@type": "Answer", "text": "The check reads the structured data, not the visible page. A template can drop the markup while the page itself looks unchanged."}}, {"@type": "Question", "name": "Does it see markup added by Google Tag Manager?", "acceptedAnswer": {"@type": "Answer", "text": "No. It reads the HTML as served, so markup injected after load is not seen."}}, {"@type": "Question", "name": "Do I need to own the site?", "acceptedAnswer": {"@type": "Answer", "text": "Use it on sites you own or are allowed to audit. It respects robots.txt and does not bypass bot protection."}}]}]}</script>

# How to find product pages with a missing price in their JSON-LD

A product page can look perfect in the browser while its structured data has lost the `offers.price` after a template change. Search engines may then drop the price from a result, and nobody sees it, because the page itself did not change. Checking pages one by one in a testing tool is slow when you have hundreds of products.

<h3 id="step-1">Step 1: pick one page per template</h3>

A problem is almost always **systematic**: it comes from a template, not from a single product. Take one URL per template (a simple product, a product with variants, a sale item, a product without stock) and start there.

<h3 id="step-2">Step 2: run the validator on the sample</h3>

```json
{
  "urls": ["https://example.com/product/1", "https://example.com/product/sale-item"],
  "sitemaps": ["https://example.com/sitemap-products.xml"],
  "maxPagesPerSitemap": 100
}
```

Only pages of the **same site** are read, up to `maxPagesPerSitemap` (default 100) per sitemap and `maxPages` (default 500) per run. The validator reads JSON-LD, Microdata and RDFa Lite, and checks Product with Offer against Google's required and recommended properties.

<h3 id="step-3">Step 3: filter the rows with missing required properties</h3>

Each page is one dataset row. For a product whose offer lost its price, the row has this shape (documented example; `example.com` is a placeholder):

```json
{
  "url": "https://example.com/product/1",
  "status": "ok",
  "validation": "errors",
  "types": ["Product", "BreadcrumbList"],
  "errorCount": 1,
  "entities": [{
    "validatedAs": "Product",
    "missingRecommended": ["sku"],
    "issues": [{ "severity": "error", "path": "$.offers.price", "code": "missing-required", "message": "Offer: missing price (or priceSpecification)" }]
  }]
}
```

To list only the affected URLs from a downloaded dataset:

```python
import json
rows = json.load(open("dataset.json"))
bad = [r["url"] for r in rows for e in r.get("entities", []) for i in e["issues"]
       if i["code"] == "missing-required" and i["path"].startswith("$.offers")]
print("\n".join(sorted(set(bad))))
```

Broken JSON is reported separately in `jsonSyntaxErrors` with the **line and column** of the problem. The run's `OUTPUT` record summarises each domain, including the most frequent missing properties: one property missing on 68 pages is one template to fix.

<h3 id="step-4">Step 4: fix the template and re-check the whole site</h3>

After the fix, run the same input again. Because pages that cannot be read are free, re-running on a large sitemap only costs the pages that were actually analysed.

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~schema-org-structured-data-validator/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"urls": ["https://www.python.org/"]}'
```

Output for a page that has structured data (shortened, real run of 2026-12-11; this page has a `WebSite` entity and no errors):

```json
{"url": "https://www.python.org/", "status": "ok", "validation": "valid", "types": ["WebSite"], "errorCount": 0, "warningCount": 0}
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }} on the Actor page:

- **$0.003 per page** read and analysed.
- Pages that cannot be read (404, not HTML, blocked by robots.txt, network error) are **free**. No start fee.

A sample of 20 pages costs $0.06, and a full run of 500 pages, the default maximum, costs at most $1.50. Set **Maximum cost per run** to cap spending.

## Limits to know

- It reads the HTML **as served**: structured data injected by JavaScript after page load, for example by a tag manager, is not seen.
- It checks a subset of Schema.org based on Google's documentation. A page marked `valid` can still be judged differently by a search engine: it is an audit tool, not a ranking guarantee.
- Sites that answer 403 to automated requests are reported as `http-403`: the Actor respects robots.txt and never bypasses bot protection.
- `Person` nodes are reduced to property names, and e-mail addresses, phone numbers and plain-text author names are masked.

## FAQ

**Which price problems does it catch?** A missing price on an Offer (or priceSpecification), prices written with a currency symbol, currencies that are not ISO 4217 codes, and dates that are not ISO 8601. Anything else is listed in the issues of the row.

**Why does a page look fine but still fail?** The check reads the structured data, not the visible page. A template can drop the markup while the page itself looks unchanged.

**Does it see markup added by Google Tag Manager?** No. It reads the HTML as served, so markup injected after load is not seen.

**Do I need to own the site?** Use it on sites you own or are allowed to audit. It respects robots.txt and does not bypass bot protection.

## Related

- [How to validate Schema.org JSON-LD on every page of a website](/guides/validate-schema-org-json-ld-whole-site/): four methods compared
- [Validate Schema.org structured data on all your pages](/tutorials/schema-org-structured-data-validator/): full tutorial

**Actor page:** [Schema.org Structured Data Validator on the Apify Store](https://apify.com/brainsower/schema-org-structured-data-validator?fpr=2vk49s)

> **Try it on Apify:** [Schema.org Structured Data Validator](https://apify.com/brainsower/schema-org-structured-data-validator?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
