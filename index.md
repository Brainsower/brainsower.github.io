---
title: "Web monitoring, document extraction and website audit tools, paid per result"
description: "Small tested tools on Apify: competitor new pages, EU tenders, RSS and release alerts, PDF to Markdown, screenshots, Schema.org validation and broken links. Prices from $0.0005 per result, shown on every page."
permalink: /
---
{%- assign public = site.data.products | where_exp: "p", "p.public != false" %}

<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <p class="eyebrow">Brainsower Solutions · France</p>
      <h1>Watch the web, turn documents into data, audit websites. Pay only per result.</h1>
      <p class="lead">{{ public.size }} small tools that each do one job, tested on real sites, on the Apify platform. Prices start at $0.0005 per result and are printed on every page.</p>
      <p class="ctas"><a class="btn btn-light" href="{{ '/actors/' | relative_url }}">Browse the {{ public.size }} tools</a> <a class="btn btn-outline" href="{{ '/services/' | relative_url }}">Have us set it up, from $55</a></p>
    </div>
    <figure class="sample">
      <figcaption><span>EU Tenders (TED) Monitor</span><span class="muted">real notice, 4 Dec 2026</span></figcaption>
<pre><code>{
  "noticeId": "846739-2026",
  "buyerName": "IT-Dienstleistungszentrum Berlin (AöR)",
  "buyerCountry": "DEU",
  "mainCpv": "48000000",
  "estimatedValue": <b>723800</b>,
  "currency": "EUR",
  "procedureType": "open",
  "publicationDate": "2026-12-04",
  "deadline": "<b>2026-12-21T10:00:00+01:00</b>"
}</code></pre>
      <p class="sample-cost">Cost of this result: <strong>$0.002</strong></p>
    </figure>
  </div>
</section>

<section class="facts" aria-label="Key facts">
  <div class="wrap facts-grid">
    <p><strong>{{ public.size }}</strong><span>public tools on the Apify Store</span></p>
    <p><strong>$0.0005</strong><span>lowest price per result</span></p>
    <p><strong>robots.txt</strong><span>always respected, no personal data collected</span></p>
    <p><strong>{{ site.data.prices.checked_on | date: "%-d %b %Y" }}</strong><span>prices last checked</span></p>
  </div>
</section>

<section class="uses wrap" aria-labelledby="uses-title">
  <h2 id="uses-title" class="section-title">Three jobs, done well</h2>
  {%- for u in site.data.uses %}
  {%- assign tools = public | where: "use", u.key %}
  <div class="use" id="{{ u.key }}">
    <div class="use-head">
      <p class="num">0{{ forloop.index }}</p>
      <h3>{{ u.title }}</h3>
      <p>{{ u.summary }}</p>
      <a href="{{ '/actors/' | relative_url }}#{{ u.key }}">All {{ tools.size }} tools for this →</a>
    </div>
    <ul class="tool-list">
    {%- for p in tools %}
      <li><a href="{{ p.actor | relative_url }}">{{ p.name | escape }}</a><span>{{ p.promise | escape }}</span><em>{{ p.price | split: " + " | first | escape }}</em></li>
    {%- endfor %}
    </ul>
  </div>
  {%- endfor %}
</section>

<section class="band">
  <div class="wrap split">
    <div>
      <h2 class="section-title">What it costs, in real terms</h2>
      <p class="muted">Calculated from the listed prices, before the free credit of your Apify plan. Every tool has a maximum cost per run, so a run never costs more than you decide.</p>
    </div>
    <table class="cost-table">
      <thead><tr><th scope="col">Job</th><th scope="col">Calculation</th><th scope="col">Cost</th></tr></thead>
      <tbody>
        <tr><td>Watch 10 competitor sites every day for 30 days</td><td>300 domain checks × $0.002, plus $0.001 per new page</td><td>$0.60 + alerts</td></tr>
        <tr><td>Daily EU tender search, 22 working days</td><td>22 searches × $0.002, plus $0.002 per new notice</td><td>$0.04 + notices</td></tr>
        <tr><td>Convert 100 PDFs of 10 pages to Markdown</td><td>100 × $0.003 + 1,000 pages × $0.0005</td><td>$0.80</td></tr>
        <tr><td>Validate the structured data of 500 pages</td><td>500 × $0.003</td><td>$1.50</td></tr>
        <tr><td>Check 200 pages and their 5,000 links</td><td>200 × $0.001 + 5,000 × $0.0005</td><td>$2.70</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap guides-teaser" aria-labelledby="guides-title">
  <h2 id="guides-title" class="section-title">Practical guides</h2>
  <p class="muted">Each guide compares free methods and paid ones, and says when our tool is not the right fit.</p>
  {%- assign guides = site.pages | where_exp: "p", "p.url contains '/guides/'" | where_exp: "p", "p.url != '/guides/'" | sort: "title" %}
  <ul class="link-list">
  {%- for g in guides limit: 6 %}
    <li><a href="{{ g.url | relative_url }}">{{ g.title | escape }}</a></li>
  {%- endfor %}
  </ul>
  <p><a class="more" href="{{ '/guides/' | relative_url }}">All {{ guides.size }} guides →</a></p>
</section>

<section class="wrap paths" aria-labelledby="paths-title">
  <h2 id="paths-title" class="section-title">Three ways to work with us</h2>
  <div class="paths-grid">
    <div>
      <h3>Run it yourself</h3>
      <p>Open a tool on Apify, paste your sources, set a maximum cost per run. The free Apify plan covers a first test.</p>
      <a href="https://apify.com/brainsower?fpr=2vk49s">Our tools on Apify →</a>
    </div>
    <div>
      <h3>Have it set up</h3>
      <p>We configure the monitor or the audit, test it on your data and hand it over with a short guide. From $55 on Fiverr.</p>
      <a href="{{ '/services/' | relative_url }}">See the packages →</a>
    </div>
    <div>
      <h3>Ask for something specific</h3>
      <p>A source we don't cover yet, a one-off audit, a custom export. Tell us what you need and we reply with a fixed quote.</p>
      <a href="https://brainsower.com/contact/">Contact Brainsower Solutions →</a>
    </div>
  </div>
</section>
