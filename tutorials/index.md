---
title: "Tutorials: monitoring with Apify Actors, step by step"
description: "Step-by-step tutorials with real inputs, outputs, automation recipes (Slack, Google Sheets, Make, n8n) and the real pay-per-result cost."
permalink: /tutorials/
---

# Tutorials

Each tutorial starts from a concrete need, shows a real input and output, an automation recipe and the real cost.

{%- assign public = site.data.products | where_exp: "p", "p.public != false" %}
{%- for u in site.data.uses %}{% assign tools = public | where: "use", u.key %}
<h2 id="{{ u.key }}">{{ u.title }}</h2>
<ul class="link-list">
{%- for p in tools %}
  <li><a href="{{ p.tutorial | relative_url }}">{{ p.tutorial_title | escape }}</a> <span class="muted">with {{ p.name | escape }} · {{ p.price | split: " + " | first | escape }}</span></li>
{%- endfor %}
</ul>
{%- endfor %}

All tools are paid per result on your Apify account: see [how pricing works](/about/).
