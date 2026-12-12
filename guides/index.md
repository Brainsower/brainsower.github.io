---
title: "Guides: website monitoring, data extraction and SEO audits"
description: "Practical how-to guides that compare free methods and automated ones: broken links, sitemap changes, RSS to JSON, Schema.org validation, EU tenders, PDF to Markdown, release notes."
permalink: /guides/
---

# Guides

Each guide starts from a concrete question, compares free methods and automated ones, and says when our tool is not the right fit.

{%- assign guides = site.pages | where_exp: "p", "p.url contains '/guides/'" | where_exp: "p", "p.url != '/guides/'" | sort: "title" %}
<ul class="guide-list">
{%- for g in guides %}
  <li><a href="{{ g.url | relative_url }}">{{ g.title | escape }}</a><span>{{ g.description | escape }}</span></li>
{%- endfor %}
</ul>
