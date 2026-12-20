---
title: "Web monitoring, document extraction and website audit tools, paid per result"
description: "Small tested tools on Apify: release notes from PyPI and GitLab, competitor new pages, newsletters as Markdown, bulk domain reports and EU tenders. Prices from $0.0005 per result, shown on every page."
permalink: /
---
{%- assign public = site.data.products | where_exp: "p", "p.public != false" %}

<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <h1>Web monitoring, PDF extraction and site audits, paid per result</h1>
      <p class="lead">{{ public.size }} tools on the Apify Store, each tested on real sites. Prices start at $0.0005 per result, are listed on every page and were last checked against the Store on {{ site.data.prices.checked_on | date: "%-d %b %Y" }}.</p>
      <p class="ctas"><a class="btn btn-light" href="{{ '/actors/' | relative_url }}">Browse the {{ public.size }} tools</a> <a class="btn btn-outline" href="{{ '/services/' | relative_url }}">Conversions, formulas and subtitles, from $10</a></p>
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

<section class="uses wrap" aria-labelledby="start-title">
  <h2 id="start-title" class="section-title">Start here</h2>
  <p class="muted">Five tools that do something you will not easily find elsewhere.</p>
{% include cards.html featured=true %}
</section>

<section class="uses wrap" aria-labelledby="uses-title">
  <h2 id="uses-title" class="section-title">What the tools do</h2>
  {%- for u in site.data.uses %}
  {%- assign tools = public | where: "use", u.key %}
  <div class="use" id="{{ u.key }}">
    <div class="use-head">
      <h3>{{ u.title }}</h3>
      <p>{{ u.summary }}</p>
      <a href="{{ '/actors/' | relative_url }}#{{ u.key }}">See these {{ tools.size }} tools in the catalogue</a>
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
      <h2 class="section-title">Cost examples</h2>
      <p class="muted">Calculated from the listed prices, before the free credit of your Apify plan. Every tool has a maximum cost per run, so a run never costs more than you decide.</p>
    </div>
    <table class="cost-table">
      <thead><tr><th scope="col">Job</th><th scope="col">Calculation</th><th scope="col">Cost</th></tr></thead>
      <tbody>
        <tr><td>Watch 10 competitor sites every day for 30 days</td><td>300 domain checks × $0.002, plus $0.001 per new page</td><td>$0.60 + alerts</td></tr>
        <tr><td>Daily EU tender search, 22 working days</td><td>22 searches × $0.002, plus $0.002 per new notice</td><td>$0.04 + notices</td></tr>
        <tr><td>Follow the releases of 30 dependencies every day for 30 days</td><td>900 source checks × $0.0005, plus $0.001 per new release</td><td>$0.45 + releases</td></tr>
        <tr><td>Follow 10 newsletters every day for 30 days</td><td>300 checks × $0.0005, plus $0.001 per new article</td><td>$0.15 + articles</td></tr>
        <tr><td>Audit 200 domains (DNS, SSL, RDAP, headers, llms.txt)</td><td>200 × $0.002</td><td>$0.40</td></tr>
        <tr><td>Validate the structured data of 500 pages</td><td>500 × $0.003</td><td>$1.50</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap guides-teaser" aria-labelledby="guides-title">
  <h2 id="guides-title" class="section-title">Guides</h2>
  <p class="muted">Each guide compares free methods and paid ones, and says when our tool is not the right fit.</p>
  {%- assign guides = site.pages | where_exp: "p", "p.url contains '/guides/'" | where_exp: "p", "p.url != '/guides/'" | sort: "title" %}
  <ul class="link-list">
  {%- for g in guides limit: 6 %}
    <li><a href="{{ g.url | relative_url }}">{{ g.title | escape }}</a></li>
  {%- endfor %}
  </ul>
  <p><a class="more" href="{{ '/guides/' | relative_url }}">All {{ guides.size }} guides</a></p>
</section>

<section class="wrap paths" aria-labelledby="paths-title">
  <h2 id="paths-title" class="section-title">Run the tools yourself or have us set them up</h2>
  <div class="paths-grid">
    <div>
      <h3>Run it yourself</h3>
      <p>Open a tool on Apify, paste your sources, set a maximum cost per run. The free Apify plan covers a first test.</p>
      <a href="https://apify.com/brainsower?fpr=2vk49s">Our tools on the Apify Store</a>
    </div>
    <div>
      <h3>Have it set up</h3>
      <p>A PDF to Excel conversion, an Excel and CSV cleanup, spreadsheet formulas or video subtitles, done for you. From $10 on Fiverr.</p>
      <a href="{{ '/services/' | relative_url }}">See the services</a>
    </div>
    <div>
      <h3>Ask for something specific</h3>
      <p>A source we don't cover yet, a one-off audit, a custom export. Tell us what you need and we reply with a fixed quote.</p>
      <a href="https://brainsower.com/en/contact/">Contact Brainsower Solutions</a>
    </div>
  </div>
</section>
