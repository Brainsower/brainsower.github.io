---
title: "Schema.org Structured Data Validator: JSON-LD, Microdata, RDFa"
description: "Checks the structured data of your pages in bulk from URLs or a sitemap: types, missing required and recommended properties, JSON syntax errors by line and column."
permalink: /actors/schema-org-structured-data-validator/
---

# Schema.org Structured Data Validator

Reads the pages you give it (a list of URLs and/or a sitemap), extracts JSON-LD, Microdata and RDFa, and checks Article, Product, Organization, BreadcrumbList, FAQPage, Event and LocalBusiness data against the required and recommended properties of Google Search Central. JSON syntax errors are reported with line and column.

- **Apify Store page:** [apify.com/brainsower/schema-org-structured-data-validator](https://apify.com/brainsower/schema-org-structured-data-validator?fpr=2vk49s)
- **API id:** `brainsower~schema-org-structured-data-validator`
- **Tutorial:** [step-by-step guide](/tutorials/schema-org-structured-data-validator/)

## Pricing (pay per event, checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }}) {#pricing}

| Price | Charged | Event |
|---|---|---|
| $0.003 | per page read and analysed | `page-checked` |

Pages in error (404, not HTML, blocked by robots.txt, network) are free. Platform usage is included, no start fee. Set **Maximum cost per run** in Apify to cap spending. The Actor page is the reference if prices change.

## Main inputs

`urls`, `sitemaps`, `maxPagesPerSitemap` (default 100), `maxPages` (default 500)

## Good to know

Use it on sites you own or are allowed to audit. It reads the HTML as served: data injected by JavaScript (for example by a tag manager) is not seen. Other Schema.org types are listed but not validated.
