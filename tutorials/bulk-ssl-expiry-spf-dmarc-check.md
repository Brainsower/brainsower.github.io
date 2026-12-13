---
title: "Bulk check SSL certificate expiry, SPF and DMARC for a list of domains"
description: "Check the SSL expiry date, domain expiry, SPF, DMARC and DKIM of hundreds of domains in one run, one row per domain, with alerts before a certificate or registration expires. Real 50-domain run and price comparison."
permalink: /tutorials/bulk-ssl-expiry-spf-dmarc-check/
layout_type: article
product: "domain-report"
---

# Bulk check SSL expiry, SPF and DMARC for many domains

An expired certificate takes a site down; a missing DMARC record lets your mail land in spam. If you look after 5 domains you check them by hand. At **50 or 500** (client sites, a brand portfolio, prospects) you need one table: for every domain, **when does the certificate expire, when does the registration end, are SPF and DMARC published**, and which ones need action now.

This guide uses **[Domain Report](https://apify.com/brainsower/domain-report?fpr=2vk49s)**, an Apify Actor that returns one flat row per domain, ready for CSV, Excel or Google Sheets.

## The run

```json
{
  "domains": ["apify.com", "python.org", "go.dev", "lemonde.fr", "bund.de"],
  "sslExpiryWarningDays": 21,
  "domainExpiryWarningDays": 30
}
```

One domain per line (URLs are accepted: `www.` and paths are removed, duplicates merged), up to 10,000 per run. The two thresholds set when an alert is raised. DKIM is looked up on 15 common selectors (`checkDkim`).

## Measured result: 50 domains, 12 December 2026

Real run on 50 well-known domains with the default settings: **58.8 seconds, 49 billed domains, $0.098**. Six rows:

| Domain | Status | SSL days left | DMARC | Alerts |
|---|---|---|---|---|
| apify.com | ok | 189 | reject | 0 |
| python.org | ok | 64 | none | 0 |
| cloudflare.com | ok | 51 | reject | 0 |
| go.dev | ok | 42 | **missing** | 2 |
| lemonde.fr | ok | 32 | quarantine | 0 |
| bund.de | partial (no public RDAP for .de) | 187 | reject | 0 |

`go.dev` shows what the alerts are for: the domain receives mail (it has MX records) but publishes **no SPF and no DMARC record**, so the run returns two `info` alerts, `no-spf` and `no-dmarc`. Across the 50 domains, 37 were `ok`, 12 `partial` and 1 not registered. The row fields you will use most:

```json
{
  "domain": "go.dev",
  "status": "ok",
  "alerts": [
    { "type": "no-spf", "severity": "info", "message": "The domain receives e-mail (MX) but publishes no SPF record." },
    { "type": "no-dmarc", "severity": "info", "message": "The domain receives e-mail (MX) but publishes no DMARC record." }
  ],
  "domainDaysToExpiry": 63,
  "sslDaysRemaining": 42,
  "hasSpf": false,
  "hasDmarc": false
}
```

Sort the dataset by `sslDaysRemaining` and the domains to renew first are at the top.

## Be warned before it expires

Schedule the Actor every day or week in Apify, then connect an e-mail, Slack or webhook integration to the run. Add `onlyChanges` (with `trackChanges`) to receive only domains with a change or a warning. With `confirmChanges` (the default) a change must be seen twice in a row, which avoids false alerts from CDNs that rotate IP addresses: a 20-domain tracking test returned 0 false changes on the second run. The ready-made [n8n template](/templates/domain-report/) e-mails the domains close to expiry every Monday.

## What it costs

**$0.002 per domain checked** ($2 per 1,000), no start fee: 50 domains cost about $0.10; the same 200 domains every day cost about $0.40 per run. A domain that does not exist, whose DNS cannot be read or whose registry returns an error is free. Set Apify's **Maximum cost per run** to cap a run.

## What it costs, compared

Public prices on the Apify Store, 13 December 2026, free-plan tier (paid Apify plans get discounts on several of them):

| Actor | Price per domain | Start fee |
|---|---|---|
| Domain Report (this one) | $0.002 | none |
| Domain Intelligence Scraper (lergassy) | $0.004 | none |
| Domain WHOIS & DNS Lookup (santamaria-automations) | $0.003 | $0.001 per run |
| Domain Availability, Expiry, WHOIS, DNS (datascoutapi) | $0.00049 | $0.00005 per run |

The scope differs, so the table compares price only: Domain Report covers DNS, SPF/DMARC/DKIM, certificate, RDAP registration, security-headers grade and `llms.txt` in one row. Check on each Actor page which of those checks it includes.

## Call it from code

Put your Apify API token in `APIFY_TOKEN`. One synchronous call starts the Actor and returns the rows (300 seconds at most; for bigger lists start the run with `/runs`).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~domain-report/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"domains": ["go.dev"]}'
```

## Limits to know

- **No public RDAP for some country TLDs** (`.de`, `.io`, `.it` among others): the registrar and registration expiry are empty (`failedSections` says why), the certificate, DNS and mail records are still delivered. Such a domain stays charged. In the run above, 5 of the 50 domains were in this case.
- **Bot-protected sites** (a challenge page, a 403) have no headers grade; nothing is bypassed. robots.txt is always respected, one request per second per site at most.
- DKIM is found only on the known selectors; a custom selector shows `hasDkim: false`.
- **No personal data:** RDAP contact entities are never read and e-mail addresses in DNS TXT records are masked.

## Related

- [Full tutorial: audit a list of domains](/tutorials/domain-report/): every section, input and FAQ
- [Find which technologies a website uses](/tutorials/tech-stack-detector/)
- [n8n template: weekly SSL and domain expiry alerts by e-mail](/templates/domain-report/)

**Actor page:** [Domain Report on the Apify Store](https://apify.com/brainsower/domain-report?fpr=2vk49s)

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
