---
title: "Free JSON-LD structured data checker for one page"
description: "Paste the HTML source or a JSON-LD block of one page and see JSON syntax errors with line and column, plus missing required and recommended properties. Runs in your browser, nothing is uploaded."
permalink: /free-tools/json-ld-checker/
---

# JSON-LD checker

<p class="lead">Paste the HTML source of a page, or just a JSON-LD block. The tool reads every JSON-LD script, reports JSON syntax errors with line and column, and lists missing required and recommended properties for common types. Your text never leaves your browser.</p>

<div class="ft" markdown="0">
<form id="ld-form" class="ft-form" novalidate>
  <label for="ld-input">HTML source or JSON-LD</label>
  <textarea id="ld-input" name="q" rows="12" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="&lt;script type=&quot;application/ld+json&quot;&gt;{ &quot;@context&quot;: &quot;https://schema.org&quot;, &quot;@type&quot;: &quot;Product&quot;, ... }&lt;/script&gt;"></textarea>
  <div class="ft-row"><button class="btn" type="submit">Check</button></div>
</form>
<p id="ld-status" class="ft-status" role="status" aria-live="polite"></p>
<div id="ld-out" aria-live="polite"></div>
</div>

{% include bulk-cta.html tool="json-ld-checker" %}

## What the free version does

To get the HTML, open your page, press `Ctrl+U` (view source), copy everything and paste it here. The tool finds the `application/ld+json` scripts, parses each one and checks the types it knows: Product and Offer, Article (also NewsArticle and BlogPosting), FAQPage, BreadcrumbList, Organization, LocalBusiness, Recipe, Event, VideoObject, JobPosting, SoftwareApplication, WebSite and Person. The required and recommended properties follow what Google Search documents for rich results. For any other type, only the syntax is checked.

## What it does not do

- It does not fetch a URL: a web page cannot read another site's HTML, so you paste it. That also means a page that builds its structured data with JavaScript after loading needs the rendered HTML, not the source.
- It reads JSON-LD only, not Microdata or RDFa.
- It checks a subset of types and properties, not the full Schema.org vocabulary, and it does not tell you whether Google will show a rich result.
- One page at a time.

## Common questions

**Why does the checker say my JSON is invalid at a line that looks fine?** The error is usually just before the reported position: a trailing comma, a missing comma between two properties, or a straight quote inside a string that should be escaped. The tool shows the faulty line.

**Required or recommended?** A missing required property makes the item ineligible for the rich result. A missing recommended property does not, but gives search engines less to work with.

<script type="application/ld+json">
{"@context": "https://schema.org", "@graph": [{"@type": "WebApplication", "name": "JSON-LD checker", "url": "https://tools.brainsower.com/free-tools/json-ld-checker/", "description": "Paste the HTML source or a JSON-LD block of one page and see JSON syntax errors with line and column, plus missing required and recommended properties. Runs in your browser, nothing is uploaded.", "applicationCategory": "DeveloperApplication", "operatingSystem": "Any (web browser)", "browserRequirements": "Requires JavaScript", "isAccessibleForFree": true, "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "publisher": {"@id": "https://tools.brainsower.com/#org"}}, {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Is this structured data checker free?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. It runs in your browser, needs no account and uploads nothing."}}, {"@type": "Question", "name": "Does it support Microdata and RDFa?", "acceptedAnswer": {"@type": "Answer", "text": "No, only JSON-LD. The bulk Schema.org Structured Data Validator Actor reads JSON-LD, Microdata and RDFa."}}, {"@type": "Question", "name": "Can it check a whole site?", "acceptedAnswer": {"@type": "Answer", "text": "Not here: the free tool handles one pasted page. The bulk Actor reads pages from a list or a sitemap and returns one row per problem."}}]}]}
</script>
<script src="{{ '/assets/free-tools.js' | relative_url }}" defer></script>
