---
title: "n8n templates for web monitoring and PDF extraction, ready to import"
description: "Free n8n workflows you import in a minute: PDF to Markdown, job postings, RSS, Hacker News, broken links, competitor pages, tech stack and screenshots to Slack, Google Sheets, Google Drive or e-mail. Tested on real runs."
permalink: /templates/
---

# n8n templates

<p class="lead">These workflows import into n8n in a minute. Each one calls a Brainsower Actor on your own Apify account with a plain HTTP Request node: no community node to install, and it works on n8n Cloud.</p>

Every template was run end to end before publication, and the page shows the cost of that real run. The files contain no credential: you add your Apify token and your Slack, Google Sheets, Google Drive or SMTP account after the import.

<ul class="tool-list tool-list-full">
{%- for t in site.data.templates %}{% if t.public == false %}{% continue %}{% endif %}
  <li><a href="/templates/{{ t.slug }}/">{{ t.title | replace: " (n8n template)", "" | escape }}</a><span>{{ t.summary | escape }}</span><em>{{ t.cost | split: " + " | first | escape }}</em></li>
{%- endfor %}
</ul>

## How to use one

1. Open a template page and download the JSON file.
2. In n8n, choose **Import from File**.
3. Add your Apify token as a *Header Auth* credential, then your destination account.
4. Edit the **Settings** node, run once, then activate.

The files are also on GitHub, under the MIT license: [github.com/Brainsower/n8n-make-templates](https://github.com/Brainsower/n8n-make-templates). Prices are pay per result on your Apify account and are checked on each [Actor page](/actors/). Apify links are [affiliate links](/about/#affiliate-links).
