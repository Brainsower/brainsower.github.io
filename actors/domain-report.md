---
title: "Domain Report: DNS, SSL, RDAP, Security Headers, llms.txt in bulk"
description: "One row per domain: DNS records, SPF, DMARC, DKIM, TLS certificate expiry, registrar and expiry date from RDAP, security headers grade, robots.txt, sitemap and llms.txt. Failed lookups are free."
permalink: /actors/domain-report/
---

# Domain Report

Paste a list of domains and get one flat row per domain that exports to CSV, Excel or Google Sheets: DNS records, mail provider, SPF, DMARC and DKIM, TLS certificate and days remaining, registrar and registration dates (RDAP, no personal data), security headers grade from F to A+, and whether robots.txt, a sitemap and llms.txt exist. Optional change tracking between runs and alerts before a certificate or a registration expires.

- **Apify Store page:** [apify.com/brainsower/domain-report](https://apify.com/brainsower/domain-report?fpr=2vk49s)
- **API id:** `brainsower~domain-report`
- **Tutorial:** [step-by-step guide](/tutorials/domain-report/)
- **Use case:** [Bulk SSL expiry, SPF and DMARC check](/tutorials/bulk-ssl-expiry-spf-dmarc-check/)
- **n8n template:** [Weekly SSL certificate and domain expiry alerts by email](/templates/domain-report/)

## Pricing (pay per event)

| Price | Charged | Event |
|---|---|---|
| $0.002 | per domain checked | `domain-checked` |

No start fee. A domain that does not exist, whose DNS cannot be read or whose registry answers with an error is free. Set **Maximum cost per run** in Apify to cap spending. The Actor page is the reference if prices change.

## Main inputs

`domains`, `techStack`, `checkDkim`, `sslExpiryWarningDays`, `domainExpiryWarningDays`, `trackChanges`, `confirmChanges`, `onlyChanges`, `stateStoreName`, `maxConcurrency`, `requestTimeoutSecs`

## Good to know

Per domain: DNS queries, one TLS handshake, one RDAP lookup and one page fetch, plus robots.txt (always respected) and, when present, llms.txt and sitemap.xml. Bot challenge pages are reported as `blocked`, never bypassed. No RDAP service exists for some country TLDs (`.de`, `.io`, `.it`): the rest of the report is still delivered.
