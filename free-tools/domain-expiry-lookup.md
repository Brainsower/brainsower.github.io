---
title: "Free domain expiry and registrar lookup (RDAP)"
description: "See when a domain was registered, when it expires, its registrar, status and name servers, from the registry RDAP service. Free, in your browser, one domain at a time."
permalink: /free-tools/domain-expiry-lookup/
---

# Domain expiry lookup

<p class="lead">Type a domain and see its registration date, its expiry date with the days left, its registrar, its status and its name servers. The answer comes from the registry itself through RDAP, the successor of WHOIS.</p>

<div class="ft" markdown="0">
<form id="rdap-form" class="ft-form" novalidate>
  <label for="rdap-q">Domain</label>
  <div class="ft-row"><input id="rdap-q" name="q" type="text" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="example.com" required><button class="btn" type="submit">Check expiry</button></div>
</form>
<p id="rdap-status" class="ft-status" role="status" aria-live="polite"></p>
<div id="rdap-out" aria-live="polite"></div>
</div>

{% include bulk-cta.html tool="domain-expiry-lookup" %}

## What the free version does

One domain per lookup. Your browser asks `rdap.org`, which redirects the request to the RDAP server of the domain's registry (Verisign for `.com`, Public Interest Registry for `.org` and so on). The page shows the registration date, the expiry date with the number of days left (highlighted under 30), the registrar, the status codes and the name servers.

## What it does not do

- Some country registries have no public RDAP service or do not allow requests from a web page. `.de`, `.io` and `.it` are examples: the tool then says so instead of guessing.
- The expiry date is the registry's date. A registrar can add a grace period after it, and a domain on auto-renew may be renewed before the date.
- Registrant names, e-mail addresses and phone numbers are never shown. Registries mostly redact them, and this tool does not display personal data.
- One domain at a time, no reminder before expiry.

## Common questions

**What is RDAP?** The Registration Data Access Protocol is the JSON replacement for WHOIS, run by registries and registrars under ICANN rules. It has a fixed format, which is why a web page can read it without a server.

**Why does the tool say "not found" for a domain I can browse?** The registry answered 404 for that name. This happens for subdomains (use the registered domain, for example `example.com` and not `www.example.com`) and for some country domains served by another registry.

<script type="application/ld+json">
{"@context": "https://schema.org", "@graph": [{"@type": "WebApplication", "name": "Domain expiry lookup", "url": "https://tools.brainsower.com/free-tools/domain-expiry-lookup/", "description": "See when a domain was registered, when it expires, its registrar, status and name servers, from the registry RDAP service. Free, in your browser, one domain at a time.", "applicationCategory": "DeveloperApplication", "operatingSystem": "Any (web browser)", "browserRequirements": "Requires JavaScript", "isAccessibleForFree": true, "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "publisher": {"@id": "https://tools.brainsower.com/#org"}}, {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Is this domain expiry checker free?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. It runs in your browser and needs no account."}}, {"@type": "Question", "name": "Where does the data come from?", "acceptedAnswer": {"@type": "Answer", "text": "From the registry RDAP service of the domain's extension, reached through rdap.org. No third-party database is involved."}}, {"@type": "Question", "name": "Can I check a whole portfolio of domains?", "acceptedAnswer": {"@type": "Answer", "text": "Not here: one domain per lookup. The bulk Domain Report Actor reads a list of domains and can alert you before a registration or a certificate expires."}}]}]}
</script>
<script src="{{ '/assets/free-tools.js' | relative_url }}" defer></script>
