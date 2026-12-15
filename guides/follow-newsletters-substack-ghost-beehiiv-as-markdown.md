---
title: "How to follow many newsletters (Substack, Ghost, Beehiiv) and get only the new articles as Markdown"
description: "Turn the newsletters you follow into a daily list of new articles with clean Markdown text, for a notes app, a search index or a summary. Free methods, a scheduled one, a worked monthly cost example and the limits of public feeds."
permalink: /guides/follow-newsletters-substack-ghost-beehiiv-as-markdown/
layout_type: article
date: 2026-12-15
updated: 2026-12-15
faq:
  - q: "Do Substack, Ghost and Beehiiv newsletters have an RSS feed?"
    a: "Yes, almost always. Substack publishes it at /feed, Ghost at /rss/, and Beehiiv on rss.beehiiv.com (the address is declared in the page head). The feed only holds the most recent articles: about 20 on Substack and 15 on Ghost."
  - q: "Can I get the full text of paid posts?"
    a: "No. A public feed contains what the publisher chose to put in it. Substack paid posts give the opening paragraphs only, and Ghost members-only posts a short excerpt. Nothing in this guide logs in or gets around a paywall."
  - q: "Why convert the articles to Markdown?"
    a: "Feeds give the text as HTML, full of share buttons, tracking images and inline styles. Markdown keeps headings, lists, links and images and drops the rest, so the text can go straight into a notes app, a search index or a summariser."
  - q: "How do I avoid getting the same article twice?"
    a: "Keep a list of the article ids and links you have already seen, per newsletter, and only output the ones that are not in it. Check both the id and the link, because some feeds change one of them."
  - q: "How often should I check?"
    a: "Once a day is enough for almost every newsletter. Checking every hour costs more and brings nothing new, unless a source publishes more than 15 to 20 articles a day."
  - q: "What does the scheduled method cost?"
    a: "$0.0005 per newsletter checked and $0.001 per new article, with no start fee. Twelve newsletters checked daily, with about two new articles each per week, come to roughly $0.28 a month. Newsletters that cannot be read are not charged."
  - q: "Does it collect author names or subscriber data?"
    a: "No. The method in this guide reads titles, links, dates and article text only. Author names, comments and subscriber data are not read at all."
  - q: "Can I republish the articles I collect?"
    a: "Not without permission. The text belongs to its publisher. Use it for your own reading, notes, search or summaries, and follow each publisher's terms and copyright rules."
---

<p class="lead">You follow a dozen newsletters for work: product, industry news, a few writers you trust. They pile up in your inbox, and when you need "that article about pricing from last month" you cannot find it. What you want is simple: every morning, a list of what is new, with the text already clean, in a place you can search. This guide shows how to get it from the newsletters' own public feeds, first for free, then on a schedule.</p>

*Updated 15 December 2026. The figures below come from a real test run and from the listed prices; they are cost examples, not a forecast.*

## 1. Every newsletter platform has a public feed

You do not need to forward emails or scrape web pages. Substack, Ghost and Beehiiv publish an RSS feed of each newsletter:

| Platform | Where the feed is | Recent articles in the feed |
|---|---|---|
| Substack (including custom domains) | `https://name.substack.com/feed` | about 20 |
| Ghost | `https://example.com/rss/` | about 15 |
| Beehiiv | an address on `rss.beehiiv.com`, declared in the page head | varies |
| Medium, Buttondown, WordPress | `/feed` | varies |

Two things follow from this. First, a feed only keeps the latest articles, so you have to check it regularly to miss nothing. Second, the feed contains **what the publisher chose to put in it**: the full text of free posts, but only a preview of paid ones.

## 2. The free way: a feed reader, or a short script

**A feed reader** (any RSS app) shows new articles from all your newsletters in one list. It is the right answer if you only want to read.

**A short script** is the free answer if you want the text somewhere else, for example as Markdown files in a notes folder. This Python example (packages `feedparser` and `markdownify`) keeps a list of what it has already seen and writes only new articles:

```python
import feedparser, json, pathlib
from markdownify import markdownify

FEEDS = ["https://www.platformer.news/rss/", "https://newsletter.pragmaticengineer.com/feed"]
seen_file = pathlib.Path("seen.json")
seen = set(json.loads(seen_file.read_text())) if seen_file.exists() else set()

for url in FEEDS:
    for e in feedparser.parse(url).entries:
        key = e.get("id") or e.link
        if key in seen:
            continue
        html = e.content[0].value if "content" in e else e.get("summary", "")
        name = "".join(c if c.isalnum() else "-" for c in e.title)[:80] + ".md"
        pathlib.Path("notes", name).write_text(f"# {e.title}\n\n{e.link}\n\n{markdownify(html)}")
        seen.add(key)

seen_file.write_text(json.dumps(sorted(seen)))
```

Create the `notes` folder, then run the script every morning with cron. Limits you will meet quickly: you have to find each feed address yourself (Beehiiv's is not obvious), the Markdown still contains share buttons and tracking images, the script does not tell you which articles are only paid previews, and a feed that fails one day can bring back old articles the next if you change how you track them. Nothing breaks badly, but you end up maintaining it.

## 3. The scheduled way: one list of newsletters, only new articles

If you would rather not maintain a script, [Newsletter Monitor](https://apify.com/brainsower/newsletter-monitor) does the same job on the Apify platform. You paste the newsletter addresses (not the feed URLs: it finds them), and each run returns **only the articles published since the previous run**, with the text as clean Markdown and a `contentStatus` field that says whether you got the full text (`full`), a paid preview (`paywalledPreview`), a short excerpt (`summary`) or nothing (`none`).

What happened in a real test with 5 newsletters (Lenny's Newsletter, Platformer, The Pragmatic Engineer, Astral Codex Ten, Neat Prompts), limited to 5 articles each on the first run:

| Run | Time | Articles returned | Cost |
|---|---|---|---|
| First run | 18 seconds | 25 (20 full text, 4 paid previews, 1 summary) | $0.0275 |
| Second run, just after | a few seconds | 0 (feeds answered "not modified") | $0.0025 |

The second run is the important one: no duplicates, and the cost of a day with no news is only the checks. Schedule it once a day and send the results to Slack, Google Sheets, Notion or a webhook with Apify's integrations. The [step-by-step tutorial](/tutorials/newsletter-monitor/) has every input and an API example.

## 4. Worked example: 12 newsletters for a month

A product marketer follows 12 newsletters. On average each publishes **2 articles a week**. The monitor runs **once a day**.

| Item | Calculation | Cost |
|---|---|---|
| Checks | 12 newsletters × 30 days × $0.0005 | $0.18 |
| New articles | 12 × 2 a week × 4.3 weeks ≈ 103 articles × $0.001 | $0.10 |
| **Total for the month** | | **about $0.28** |

Two settings change the result:

- **Skip paid previews** (`skipPaywalledPreviews`): if 3 of the 12 newsletters are mostly paid, their previews are not output and not charged. In the test above, 4 of 25 articles were previews.
- **Keyword filters** (`includeKeywords`, `excludeKeywords`): keep only articles about, say, "pricing" or "onboarding". Filtered articles are free; only the check is charged.

Checking every hour instead of every day would multiply the checks by 24 (about $4.32 a month for 12 newsletters) and bring nothing extra for newsletters that publish once or twice a week.

## 5. What to do with the Markdown

- **Notes app:** one file per article in Obsidian or a similar folder-based app, searchable forever.
- **Weekly digest:** a spreadsheet with title, link, date and reading time, sorted by newsletter.
- **Search or summaries:** the Markdown is clean enough to be indexed or summarised without stripping HTML first.

Whatever you choose, the article text belongs to its publisher: keep it for your own use, and do not republish it without permission.

## 6. Which method to choose

| Your need | Best fit |
|---|---|
| Read new articles in one place | A feed reader, free |
| Fewer than 5 newsletters, and you like scripts | The Python script above, free |
| Many newsletters, clean Markdown, no maintenance, Slack or Sheets delivery | A scheduled monitor, about $0.28 a month for 12 |
| Full text of paid posts | None of these: subscribe and read them where you pay |
