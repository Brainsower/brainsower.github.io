---
title: "How to audit all your client domains at once: SSL and domain expiry, SPF and DMARC, security headers, llms.txt"
description: "A checklist for agencies and IT teams that look after many domains: what to check, the free commands for one domain, a bulk method with one row per domain, a worked example on a real 50-domain run and the cost."
permalink: /guides/audit-client-domains-ssl-domain-expiry-email-security-llms-txt/
layout_type: article
date: 2026-12-15
updated: 2026-12-15
faq:
  - q: "What should I check on each domain?"
    a: "Five things: when the TLS certificate expires, when the domain registration expires, whether SPF and DMARC are published for domains that receive or send e-mail, the security headers of the home page, and the public files (robots.txt, sitemap, llms.txt)."
  - q: "How do I find when a domain registration expires without WHOIS?"
    a: "Use RDAP, the machine-readable replacement of WHOIS run by the registries. For example: curl -sL https://rdap.org/domain/example.com and read the event whose eventAction is expiration. Some country TLDs (.de, .io, .it among them) publish no public RDAP service."
  - q: "Why do SPF and DMARC matter in 2026?"
    a: "Large mailbox providers such as Gmail and Yahoo have required SPF or DKIM, and DMARC for bulk senders, since 2024. A domain without them is more likely to land in spam or to be spoofed in phishing e-mails."
  - q: "What is llms.txt and why check it?"
    a: "llms.txt is a proposed plain-text file at the root of a site that points AI assistants to its most useful pages. It is optional. Checking whether a client site has one tells you whether that work has been done, nothing more."
  - q: "How often should I run the audit?"
    a: "Weekly is enough for most portfolios, with alerts set a few weeks before a certificate or a registration expires. Run it daily only if certificates are short-lived and renewal has failed before."
  - q: "What does the bulk method cost?"
    a: "$0.002 per domain checked, with no start fee. 40 domains cost $0.08 per run, about $0.35 a month if checked weekly. Domains that do not exist, whose DNS cannot be read or whose registry answers with an error are free."
  - q: "Does the audit collect personal data?"
    a: "No. RDAP contact entities (registrant, admin, tech) are ignored, and e-mail addresses found in DNS TXT records are masked. Only registrar, dates, statuses and name servers are kept."
  - q: "What if a site blocks automated requests?"
    a: "The bot challenge page is reported as blocked and nothing is bypassed. The DNS, certificate and registration parts are still delivered; only the website part (headers, files) is missing."
---

<p class="lead">An agency or a small IT team often looks after dozens of domains: client sites, old campaign domains, the company's own. The incidents are always the same: a certificate that was not renewed, a domain that lapsed because the card on file expired, mail going to spam because DMARC was never set. Each takes two minutes to check on one domain and an afternoon on forty. This guide gives the checklist, the free commands for one domain, and a way to get one row per domain for the whole list.</p>

*Updated 15 December 2026. The figures below come from a real run on 12 December 2026 and from the listed prices; they are cost examples, not a forecast.*

## 1. The checklist

| Check | Why | Warn when |
|---|---|---|
| TLS certificate expiry | An expired certificate blocks visitors with a browser warning | fewer than 21 days left |
| Domain registration expiry | A lapsed domain takes the site and the mail down, and can be bought by someone else | fewer than 30 days left |
| SPF and DMARC (and DKIM) | Without them, mail lands in spam and the domain is easier to spoof | missing on a domain that has MX records |
| Security headers | HSTS, Content-Security-Policy and others protect visitors | grade below B |
| robots.txt, sitemap, llms.txt | Search engines and AI assistants find the right pages | missing where you expect them |

## 2. The free way: five commands per domain

For one domain, a terminal is enough (replace `example.com`):

```bash
# 1. Certificate expiry date
echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null \
  | openssl x509 -noout -enddate

# 2. Registration expiry date (RDAP)
curl -sL https://rdap.org/domain/example.com \
  | jq -r '.events[] | select(.eventAction=="expiration") | .eventDate'

# 3. SPF and DMARC
dig +short TXT example.com | grep -i spf1
dig +short TXT _dmarc.example.com

# 4. Main security headers
curl -sI https://example.com | grep -i -E 'strict-transport-security|content-security-policy|x-content-type-options'

# 5. Is there an llms.txt? (200 = yes)
curl -s -o /dev/null -w '%{http_code}\n' https://example.com/llms.txt
```

Without a terminal, our free browser tools do the DNS and expiry parts one domain at a time: [DNS lookup](/free-tools/dns-lookup/) and [domain expiry lookup](/free-tools/domain-expiry-lookup/).

This works well for a handful of domains. On forty, you have to loop over them, put the results in one table, handle the registries that refuse or time out, and turn dates into "days left". That is where a bulk tool saves the afternoon.

## 3. The bulk way: one row per domain

[Domain Report](https://apify.com/brainsower/domain-report) runs the same checks on a whole list and returns **one flat row per domain**, ready for CSV, Excel or Google Sheets: DNS, mail provider, SPF, DMARC and DKIM, certificate issuer and days left, registrar and registration expiry from RDAP, a security headers grade from F to A+, and whether robots.txt, a sitemap and llms.txt exist. Each row also has an `alerts` list, for example "receives e-mail but publishes no DMARC record".

What a real run on 50 well-known domains gave on 12 December 2026, with the default settings:

| Result | Count |
|---|---|
| Domains checked | 50, in 58.8 seconds |
| `ok` (every section read) | 37 |
| `partial` (some sections missing, listed in `failedSections`) | 12 |
| `not-registered` | 1 (free) |
| Published an `llms.txt` | 14 |
| No public RDAP for the TLD (`.de`, `.io`, `.it`…) | 5 |
| **Billed** | **49 domains, $0.098** |

One row from that run shows what the alerts are for: `go.dev` receives mail (MX records) but publishes no SPF and no DMARC record, so it gets two alerts; its certificate had 42 days left and its registration 63.

The [step-by-step tutorial](/tutorials/domain-report/) lists every input, the full output and an API example.

## 4. Worked example: an agency with 40 client domains

The agency pastes its 40 domains once, saves the input as a task and schedules it **every Monday**, with an e-mail integration on the run.

| Item | Calculation | Cost |
|---|---|---|
| One run | 40 domains × $0.002 | $0.08 |
| A month of weekly runs | 4.3 runs × $0.08 | about $0.35 |
| The same list checked daily | 30 runs × $0.08 | $2.40 a month |

With the default thresholds, a certificate with fewer than 21 days left or a registration with fewer than 30 days left raises an alert, so a weekly run leaves at least two weeks to act. Turn on `trackChanges` (with `onlyChanges`) and the weekly e-mail lists only the domains where something changed or needs attention, not all 40.

## 5. Reading the result

- **Sort by `sslDaysRemaining` and `domainDaysToExpiry`** first: those are the incidents with a date.
- **Filter the rows whose `alerts` contain `no-dmarc` or `no-spf`**: domains that receive mail without DMARC or SPF. Fix these before the next e-mail campaign.
- **`partial` is normal for some TLDs**: `.de`, `.io` and `.it` have no public RDAP, so the registration date is empty but the rest is there. Check those expiry dates with the registrar.
- **`blocked` on the website part** means the site answered with a bot challenge page. Nothing is bypassed; check the headers by hand if needed.

## 6. Which method to choose

| Your situation | Best fit |
|---|---|
| 1 to 5 domains, checked now and then | The free commands or the [free browser tools](/free-tools/) |
| Dozens or hundreds of domains, one table, alerts before expiry | A scheduled bulk report, $0.08 a run for 40 domains |
| You need the registrant's contact details | None of these: the method here deliberately does not read personal data |
