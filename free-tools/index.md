---
title: "Free web tools: DNS lookup, domain expiry and JSON-LD checker"
description: "Three free tools that run in your browser, one domain or page at a time: DNS records with SPF and DMARC, domain expiry and registrar, and JSON-LD structured data. Bulk versions run on Apify."
permalink: /free-tools/
---

# Free web tools

<p class="lead">Small checks that run entirely in your browser: no account, no upload, no server of ours in the middle. Each handles one domain or one page. When you have a list, the matching Actor does the same in bulk, paid per result.</p>

<ul class="tool-list tool-list-full">
{%- for t in site.data.freetools %}
  <li><a href="/free-tools/{{ t.slug }}/">{{ t.name | escape }}</a><span>{{ t.summary | escape }}</span><em>Free</em></li>
{%- endfor %}
</ul>

## Why they are limited to one

A browser can only read services that allow it, such as public DNS over HTTPS and registry RDAP servers. Reading other websites' pages, certificates or headers needs a server, so those checks (broken links, SSL, security headers, tech stack) are done by the Actors in the [tool catalog](/actors/).
