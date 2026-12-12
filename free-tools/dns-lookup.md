---
title: "Free DNS lookup: A, AAAA, MX, NS, TXT, CAA, SPF and DMARC records"
description: "Look up the DNS records of any domain in your browser: A, AAAA, CNAME, MX, NS, TXT, SOA and CAA, plus an SPF and DMARC check. Free, no account, one domain at a time."
permalink: /free-tools/dns-lookup/
---

# DNS lookup

<p class="lead">Type a domain and read its A, AAAA, CNAME, MX, NS, TXT, SOA and CAA records, with a quick check of its SPF and DMARC. It runs in your browser: the domain name is sent to a public DNS resolver, nothing else.</p>

<div class="ft" markdown="0">
<form id="dns-form" class="ft-form" novalidate>
  <label for="dns-q">Domain</label>
  <div class="ft-row"><input id="dns-q" name="q" type="text" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="example.com" required><button class="btn" type="submit">Look up</button></div>
</form>
<p id="dns-status" class="ft-status" role="status" aria-live="polite"></p>
<div id="dns-out" aria-live="polite"></div>
</div>

{% include bulk-cta.html tool="dns-lookup" %}

## What the free version does

One domain per lookup. It asks Google Public DNS over HTTPS (Cloudflare if Google does not answer) for eight record types and for the `_dmarc` record, then shows what is published right now, with the TTL of each record. The SPF check tells you whether the record is strict or soft, whether several SPF records exist (receivers treat that as an error) and whether it is near the limit of 10 DNS lookups. The DMARC check shows the policy.

## What it does not do

- It reads the public DNS answer of a resolver, which can be cached for up to the TTL. A change you made a minute ago may not show yet.
- DKIM is not checked: the selector name is not public, so a single lookup cannot find it.
- One domain at a time, nothing is saved, no history and no alerts.

## Common questions

**What is the difference between SPF and DMARC?** SPF lists the servers allowed to send mail for your domain. DMARC tells receivers what to do when a message fails SPF and DKIM, and where to send reports. A domain with SPF and a DMARC policy of `none` is monitored, not protected.

**Why does a TXT record look cut in pieces?** A single TXT string is limited to 255 characters, so long records are published as several strings. The tool joins them.

**Is the lookup private?** The domain you type goes to Google Public DNS or Cloudflare, like any DNS query from your browser. Our server receives nothing: this page is static.

<script type="application/ld+json">
{"@context": "https://schema.org", "@graph": [{"@type": "WebApplication", "name": "DNS lookup", "url": "https://tools.brainsower.com/free-tools/dns-lookup/", "description": "Look up the DNS records of any domain in your browser: A, AAAA, CNAME, MX, NS, TXT, SOA and CAA, plus an SPF and DMARC check. Free, no account, one domain at a time.", "applicationCategory": "DeveloperApplication", "operatingSystem": "Any (web browser)", "browserRequirements": "Requires JavaScript", "isAccessibleForFree": true, "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "publisher": {"@id": "https://tools.brainsower.com/#org"}}, {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Is this DNS lookup free?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. It runs in your browser, needs no account and has no daily limit set by us. The public DNS resolvers it uses may rate limit very heavy use."}}, {"@type": "Question", "name": "Which record types does it show?", "acceptedAnswer": {"@type": "Answer", "text": "A, AAAA, CNAME, MX, NS, TXT, SOA and CAA for the domain, plus the TXT record at _dmarc for the DMARC check."}}, {"@type": "Question", "name": "Can I check many domains at once?", "acceptedAnswer": {"@type": "Answer", "text": "Not here: the free tool handles one domain per lookup. The bulk Domain Report Actor takes a list and returns one row per domain."}}]}]}
</script>
<script src="{{ '/assets/free-tools.js' | relative_url }}" defer></script>
