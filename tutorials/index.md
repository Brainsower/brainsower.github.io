---
title: "Tutorials: monitoring with Apify Actors, step by step"
description: "Step-by-step tutorials with real inputs, outputs, automation recipes (Slack, Google Sheets, Make, n8n) and the real pay-per-result cost."
permalink: /tutorials/
---

# Tutorials

Each tutorial starts from a concrete need, shows a real input and output, an automation recipe and the real cost.

<div class="cards">
{%- for p in site.data.products %}{%- if p.public == false %}{% continue %}{%- endif %}
  <article class="card">
    <h3><a href="{{ p.tutorial | relative_url }}">{{ p.tutorial_title | escape }}</a></h3>
    <p>With <strong>{{ p.name | escape }}</strong> · <span class="price">{{ p.price | escape }}</span></p>
  </article>
{%- endfor %}
</div>

All tools are paid per result on your Apify account: see [how pricing works](/about/).
