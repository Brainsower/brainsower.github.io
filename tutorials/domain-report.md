---
title: "Audit a list of domains in one run: DNS, SSL expiry, RDAP, security headers, llms.txt"
description: "Check hundreds of domains at once: DNS, SPF/DMARC/DKIM, certificate expiry, registrar and expiry date, security headers grade and llms.txt, one row per domain, with a real result, the limits and the cost."
permalink: /tutorials/domain-report/
layout_type: article
---

<script type="application/ld+json">{"@context": "https://schema.org", "@graph": [{"@type": "HowTo", "name": "How to audit a list of domains in one run", "description": "Check DNS, e-mail authentication, SSL expiry, registration dates, security headers and llms.txt for a list of domains, one row each.", "tool": [{"@type": "HowToTool", "name": "Domain Report (Apify Actor)"}], "step": [{"@type": "HowToStep", "position": 1, "name": "Paste your domains", "url": "https://tools.brainsower.com/tutorials/domain-report/#step-1"}, {"@type": "HowToStep", "position": 2, "name": "Choose what to check", "url": "https://tools.brainsower.com/tutorials/domain-report/#step-2"}, {"@type": "HowToStep", "position": 3, "name": "Run and read the result", "url": "https://tools.brainsower.com/tutorials/domain-report/#step-3"}, {"@type": "HowToStep", "position": 4, "name": "Get alerts and track changes", "url": "https://tools.brainsower.com/tutorials/domain-report/#step-4"}]}, {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Is this a WHOIS lookup?", "acceptedAnswer": {"@type": "Answer", "text": "It uses RDAP, the official machine-readable replacement of WHOIS run by the registries. Only registrar, dates, statuses and name servers are kept; registrant, admin and tech contacts are never read."}}, {"@type": "Question", "name": "Why do .de, .io and .it domains show a partial result?", "acceptedAnswer": {"@type": "Answer", "text": "Their registries publish no public RDAP service, so the registration part cannot be read. The DNS, certificate and website sections are still delivered and failedSections says what is missing. These domains are still charged."}}, {"@type": "Question", "name": "What does a run cost?", "acceptedAnswer": {"@type": "Answer", "text": "$0.002 per domain checked, no start fee. 50 domains cost about $0.10. Domains that do not exist, whose DNS cannot be read or whose registry answers with an error are free."}}, {"@type": "Question", "name": "Does it bypass bot protection?", "acceptedAnswer": {"@type": "Answer", "text": "No. A bot challenge page is reported as blocked and nothing is bypassed. robots.txt is read first and always respected."}}]}]}</script>

# How to audit a list of domains in one run

You manage a portfolio of domains, a list of client websites or a list of prospects, and you want to know for each one: does the certificate expire soon, when does the registration end, are SPF and DMARC set, how good are the security headers, is there an `llms.txt`? Chaining a WHOIS tool, a DNS tool, an SSL checker and a header scanner for every domain does not scale. This guide uses **Domain Report**, an Apify Actor that returns **one flat row per domain**, ready for CSV, Excel or Google Sheets, with the details in nested sections.

## What you need

- An Apify account (the run is billed to it, see [what it costs](#what-it-costs)).
- A list of domains, one per line. URLs are accepted: `www.` and paths are removed and duplicates merged. Up to 10,000 per run.

<h3 id="step-1">Step 1: paste your domains</h3>

```json
{
  "domains": ["apify.com", "python.org", "go.dev", "lemonde.fr", "bund.de"]
}
```

The defaults are the useful ones: DNS, certificate, registration, security headers and public files for each domain. DKIM is looked up on 15 common selectors.

<h3 id="step-2">Step 2: choose what to check</h3>

- `checkDkim` (default `true`): DKIM keys on 15 common selectors. A custom selector shows `hasDkim: false`.
- `sslExpiryWarningDays` (default `21`) and `domainExpiryWarningDays` (default `30`): when to raise an alert.
- `techStack` (default `false`): also detect the technologies of the home page, from the same page fetch.
- `maxConcurrency` (default `10`, up to 25) and `requestTimeoutSecs` (default `15`).

Per domain, the Actor makes DNS queries, one TLS handshake, one RDAP lookup and **one page fetch, plus robots.txt (always respected) and, when present, llms.txt and sitemap.xml**. It waits at least one second between requests to the same site and identifies itself as `DomainReportBot`.

<h3 id="step-3">Step 3: run and read the result</h3>

This is a real run on 12 December 2026: 50 well-known domains with the default settings, 58.8 seconds. Eight of its rows:

![Domain Report: eight rows of a real run](https://api.apify.com/v2/key-value-stores/X4Eqxs3zss3sfMZz4/records/domain-report.png)

| Domain | Status | Registrar | SSL days left | DMARC | Headers | llms.txt | Alerts |
|---|---|---|---|---|---|---|---|
| apify.com | ok | Amazon Registrar, Inc. | 189 | reject | A | yes | 0 |
| python.org | ok | Gandi SAS | 64 | none | D | no | 0 |
| cloudflare.com | ok | Cloudflare, Inc. | 51 | reject | A+ | yes | 0 |
| go.dev | ok | MarkMonitor Inc. | 42 | missing | C | no | 2 |
| lemonde.fr | ok | NAMESHIELD | 32 | quarantine | B | no | 0 |
| bund.de | partial | – | 187 | reject | A | no | 0 |
| nytimes.com | partial | MarkMonitor Inc. | 97 | reject | – | no | 0 |
| (a domain that does not exist) | not-registered | | | | | | |

`go.dev` shows what the alerts are for: it receives mail (MX) but publishes no SPF and no DMARC record, so it gets two `info` alerts. Over the 50 domains, 37 were `ok`, 12 `partial` and 1 `not-registered`; 14 published an `llms.txt`.

One dataset item (shortened):

```json
{
  "domain": "go.dev",
  "status": "ok",
  "alertCount": 2,
  "alerts": [
    { "type": "no-spf", "severity": "info", "message": "The domain receives e-mail (MX) but publishes no SPF record." },
    { "type": "no-dmarc", "severity": "info", "message": "The domain receives e-mail (MX) but publishes no DMARC record." }
  ],
  "registrar": "MarkMonitor Inc.",
  "domainExpiresAt": "2027-02-13T16:28:35.767Z",
  "domainDaysToExpiry": 63,
  "sslIssuer": "Google Trust Services",
  "sslDaysRemaining": 42,
  "mailProvider": "Google Workspace",
  "hasSpf": false,
  "hasDmarc": false,
  "securityHeadersGrade": "C",
  "hasRobotsTxt": true,
  "hasSitemap": false,
  "hasLlmsTxt": false
}
```

`status` is `ok` (every section succeeded), `partial` (some sections failed; `failedSections` lists them), `not-registered` or `error`. The run summary is in the `OUTPUT` record of the key-value store. Export the dataset as CSV or Excel from the Storage tab.

<h3 id="step-4">Step 4: get alerts and track changes</h3>

Turn on `trackChanges` to compare each domain with the previous run: DNS, name servers, registrar, certificate and public files. With `confirmChanges` (default), a change is reported only when two runs in a row see it, which avoids false alerts from CDNs that rotate IP addresses. Add `onlyChanges` to output only the domains with a change or a warning. Keep one `stateStoreName` per list.

Schedule the Actor daily in Apify and connect an e-mail, Slack or webhook integration to the run: you are warned before a certificate or a registration expires. In a real tracking test on 20 domains, the second run reported 0 false changes.

## Call it from code

Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). One synchronous call starts the Actor, waits for the run to end and returns the dataset items; the run is billed to your account.

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~domain-report/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"domains": ["go.dev"]}'
```

A synchronous call times out after 300 seconds; for bigger lists start the Actor with `/runs` and read the dataset when it finishes.

## What it costs

Pay per event, no start fee: **$0.002 per domain checked** ($2 per 1,000). A typical case, **50 domains, costs about $0.10** (the run above: 49 billed domains, $0.098). Scheduling the same 200 domains every day costs about $0.40 per run.

A domain that does not exist, whose DNS cannot be read, or whose registry answers with an error is **free**. A domain whose DNS and registration data were read stays charged if only the website part fails (bot challenge page, timeout) or if its TLD has no public RDAP service, because the rest of the report is delivered. Set **Maximum cost per run** in Apify: the Actor stops cleanly when it is reached. The Actor page is the reference if prices change.

## Limits to know

- **No public RDAP for some country TLDs**: `.de`, `.io` and `.it` (among others). The `rdap` section says `unsupported-tld`, the registrar and expiry date are empty, the rest of the report is delivered. In the run above, 5 of the 50 domains were in this case.
- **Registry quotas**: some registries apply strict daily limits (for example `.uk`). When they refuse, the domain is returned without being charged; retry later.
- **Bot challenge pages and refusals**: sites such as npmjs.com or nytimes.com answer with a challenge page, and others with 403 or a timeout. The headers grade is then missing and `failedSections` says `httpHeaders`. Nothing is bypassed.
- DKIM is found only on known selectors. The security headers grade looks at the home page response only. `www.` is merged into the bare domain; subdomains are checked as given, with the registration data of their parent domain.
- **No personal data**: RDAP contact entities are ignored and e-mail addresses found in DNS TXT records are masked.

## FAQ

**Is this a WHOIS lookup?** It uses RDAP, the official machine-readable replacement of WHOIS run by the registries. Only registrar, dates, statuses and name servers are kept; registrant, admin and tech contacts are never read.

**Why do .de, .io and .it domains show a partial result?** Their registries publish no public RDAP service, so the registration part cannot be read. The DNS, certificate and website sections are still delivered and `failedSections` says what is missing. These domains are still charged.

**What does a run cost?** $0.002 per domain checked, no start fee. 50 domains cost about $0.10. Domains that do not exist, whose DNS cannot be read or whose registry answers with an error are free.

**Does it bypass bot protection?** No. A bot challenge page is reported as `blocked` and nothing is bypassed. robots.txt is read first and always respected.

## Related

- [Bulk check SSL expiry, SPF and DMARC for many domains](/tutorials/bulk-ssl-expiry-spf-dmarc-check/): the short version with a 50-domain run and a price comparison
- [Find which technologies a website uses](/tutorials/tech-stack-detector/): the detection engine behind the `techStack` option
- [Check Schema.org structured data on every page](/guides/validate-schema-org-json-ld-whole-site/): the page-level audit

**Actor page:** [Domain Report on the Apify Store](https://apify.com/brainsower/domain-report?fpr=2vk49s)

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).

## Ready-made n8n template

If you use n8n, import the free template [Weekly SSL certificate and domain expiry alerts by email](/templates/domain-report/): the workflow is already wired to this tool (your domains are checked every Monday and the ones close to expiry are e-mailed), with the settings in one node and the real cost of a test run.
