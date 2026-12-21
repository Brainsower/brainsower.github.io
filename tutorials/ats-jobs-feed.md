---
title: "Greenhouse, Lever & Ashby jobs API: new postings daily"
description: "Get only new job postings from Greenhouse, Lever, Ashby, Recruitee, Workable and Personio as JSON or CSV. Daily schedule, closed jobs flagged. Pay per job."
permalink: /tutorials/ats-jobs-feed/
layout_type: article
product: "ats-jobs-feed"
---

# How to get the new job postings of 50 companies, every morning

Most tech companies publish their jobs on an applicant tracking system (ATS) such as Greenhouse, Lever or Ashby. If you follow 50 companies (competitors, prospects, employers you like, hiring signals for your market), opening 50 career pages every day is not realistic, and a simple list of all open jobs hides the one thing you want: **what is new since yesterday**.

This tutorial uses **[ATS Job Postings Feed](https://apify.com/brainsower/ats-jobs-feed?fpr=2vk49s)**, an Apify Actor that reads the **official public job-board APIs** of six ATS, remembers what it has already seen **for each company**, and returns only the new jobs, plus the jobs that were closed.

## What you need

- An Apify account (the run is billed to it, see [cost](#what-it-costs)).
- A list of companies. You do not need their exact URLs, see Step 1.

## Which ATS are covered

Greenhouse, Lever, Ashby, Recruitee, Workable and Personio, all through their public job-board endpoints. **Not covered, on purpose:** Workday (no official public API) and SmartRecruiters (its API's robots.txt disallows crawlers). A company that uses one of those will be reported as an error, never scraped around.

## Step 1: tell it which companies

Put one company per line in **Companies**. Four forms work:

| You write | What happens |
|---|---|
| `greenhouse:stripe`, `lever:palantir`, `ashby:ramp`, `recruitee:bunq`, `workable:blueground`, `personio:personio` | ATS and board are explicit (`lever-eu:x` for the EU Lever host) |
| `https://boards.greenhouse.io/stripe`, `https://jobs.lever.co/palantir`, `https://jobs.ashbyhq.com/ramp`… | The board is recognised from the URL |
| `https://acme.com/careers` | The Actor reads the page (robots.txt respected) and looks for links to a supported ATS |
| `gitlab` | A bare slug is tried on Greenhouse, then Lever, then Ashby. The detected board is shown in the run summary |

If a careers page blocks automated visitors, the company is reported as an error and **never bypassed**: give the board URL instead (usually visible in the "Apply" link of one job).

## Step 2: first run and result

Start with three companies:

```json
{ "companies": ["greenhouse:stripe", "lever:palantir", "ashby:ramp"] }
```

The first run returns every current job (this is your baseline). One row per job, shortened:

```json
{
  "changeType": "new",
  "ats": "ashby",
  "board": "ramp",
  "jobId": "34413f8d-…",
  "title": "Software Engineer, Security, Cloud",
  "location": "New York, NY (HQ)",
  "workplaceType": "hybrid",
  "isRemote": false,
  "department": "Engineering",
  "employmentType": "full-time",
  "postedAt": "2026-04-07T17:12:35.753Z",
  "url": "https://jobs.ashbyhq.com/ramp/34413f8d-…",
  "salary": { "min": 211400, "max": 290600, "currency": "USD", "period": "year", "text": "$211.4K - $290.6K" }
}
```

| Field | Meaning |
|---|---|
| `changeType` | `new` (first seen in this run), `listed` (mode `all`, already known), `removed` (closed since the previous run) |
| `ats`, `board`, `company` | where the job comes from |
| `title`, `department`, `team`, `employmentType` | as published by the company |
| `location`, `locations`, `country`, `workplaceType`, `isRemote` | where, and remote or not, when the ATS says so |
| `salary` | only when the company publishes it (often on Ashby and Greenhouse). Never estimated |
| `url`, `applyUrl` | the public job page and application page |
| `firstSeenAt`, `checkedAt` | when the Actor first saw the job, and this check |

Add `"includeDescription": true` for the plain-text description. E-mail addresses, phone numbers and "Recruiter:" / "Contact:" lines are removed, and there is **no recruiter or hiring-manager name** anywhere in the output.

## Step 3: "new jobs only" and how the memory works

The Actor stores, **for each company board**, the list of jobs seen at the last complete read, in a named key-value store (`stateStoreName`). From the second run on you get only the jobs that were not there before, plus `removed` rows.

- A company that **fails** (network error, 404, rate limit) returns nothing and its memory is left untouched: no false "new" or "removed" next time.
- A board that suddenly shows **0 jobs** must be empty on 2 runs in a row before its jobs are reported as removed.
- **Leaving a company out** of one run does not mark its jobs as closed.
- Use a different `stateStoreName` for each separate watchlist (for example one for competitors, one for prospects).
- Want everything every time instead? Set `"mode": "all"`.

## Step 4: schedule it every day

1. Save your input as a **task** (Actor page, *Save as a new task*).
2. Open **Schedules** in Apify, create a schedule such as `0 6 * * *` (every day at 06:00 UTC), and add the task.
3. Optional: on the task, open *Integrations* and send the run to Slack, e-mail, Google Sheets or a webhook. A run that returns rows means there is something new; a quiet day costs nothing.

## Example: 50 companies, new jobs of the day

```json
{
  "companies": [
    "greenhouse:stripe", "greenhouse:figma", "lever:palantir",
    "ashby:ramp", "ashby:notion", "recruitee:bunq",
    "workable:blueground", "personio:personio", "gitlab",
    "https://jobs.lever.co/your-other-company"
  ],
  "mode": "new",
  "reportRemoved": true,
  "stateStoreName": "my-watchlist"
}
```

Extend the list to 50 lines the same way. Day 1 returns the baseline (all open jobs); from day 2, you get only what was published since the previous run. In a real test on 8 companies, the first run read 1,128 open jobs in about 6 seconds, and a second run right after returned **0 new and 0 removed jobs**: no false alarms.

If you only want a fresh start without the initial flood, add `"postedWithinDays": 7` to the first run: older jobs are skipped for good. `"maxJobsPerCompany": 20` only spreads the backlog: jobs over the cap stay "new" and come (and are charged) in the next runs.

## Step 5: filters

Filtered-out jobs are **not charged**.

| Input | What it does |
|---|---|
| `keywords` | keep jobs whose title or department contains one of the words, e.g. `["data engineer", "analytics"]` |
| `excludeKeywords` | drop jobs whose title contains one of the words, e.g. `["intern"]` |
| `locations` | keep jobs whose location or country contains one of the strings, e.g. `["London", "Germany", "remote"]` |
| `departments` | keep jobs whose department or team contains one of the strings |
| `remoteOnly` | only jobs marked remote by the ATS or by their location text |
| `postedWithinDays` | only jobs posted in the last N days (jobs without a date are kept) |
| `maxJobsPerCompany` | cap per company and per run; jobs over the cap stay "new" for the next run |

Example: new remote data jobs only.

```json
{
  "companies": ["greenhouse:stripe", "ashby:ramp", "lever:palantir"],
  "keywords": ["data", "analytics"],
  "remoteOnly": true
}
```

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in `APIFY_TOKEN` (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~ats-jobs-feed/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"companies": ["greenhouse:stripe", "lever:palantir", "ashby:ramp"], "maxJobsPerCompany": 5}'
```

A synchronous call times out after 300 seconds; for a long list, start the Actor with `/runs` and read the dataset when it ends. See also the [example clients](/actors/#example-code). The output is compact JSON with plain-text descriptions, convenient to feed to your own scripts or LLM pipelines.

## Use it from Claude or ChatGPT (MCP)

Apify runs a hosted MCP server at `https://mcp.apify.com`. Add this Actor to it with the `tools` parameter, `https://mcp.apify.com/?tools=brainsower/ats-jobs-feed`, and an MCP-capable assistant can call it with the same input as above (for example "which new jobs did Stripe and Ramp post since yesterday?"). You sign in with your own Apify account, so the run is billed to it like any other. Same coverage as the rest of this page: Greenhouse, Lever, Ashby, Recruitee, Workable and Personio; **not Workday**. Setup steps differ per client, see Apify's MCP documentation.

## What it costs

Pay per event, no start fee, no fee per company:

- **$0.001 per job returned** (`job-result`): a new job, or any job in mode `all`.
- Closed jobs (`removed`), failed companies and companies not found are **free**.
- Filtered-out jobs are not charged.

Prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }} (the Actor page is the reference).

| Run | Rows returned | Price |
|---|---|---|
| Day 1, baseline of a company with 150 open jobs | 150 | $0.15 |
| Day 2, 12 new jobs among your 50 companies, 3 closed | 12 new + 3 removed | $0.012 |
| A quiet day | 0 | $0 (platform usage only) |

Use `postedWithinDays` to skip older jobs, and Apify's **Maximum cost per run** to cap what one run can cost (`maxJobsPerCompany` caps a run too, but the jobs over the cap come in the next runs).

## Good to know

- **Official APIs only.** One request per board, at most one per second per host by default, `Crawl-delay` and `Retry-After` honored. No proxy, no anti-bot bypass, no login.
- **Public jobs only**, as the companies publish them. The Actor does not rank, score or contact anyone.
- **Why is a company missing?** Open the run's key-value store, record `OUTPUT`, field `companies[].error`: wrong slug (404), unsupported ATS (Workday, SmartRecruiters), or a careers page that blocks automated visitors.
- **Salary and remote fields** depend on what each company publishes; they are empty rather than guessed.

## Related tutorials

- The public endpoints of Greenhouse, Lever and Ashby, side by side: [Greenhouse, Lever and Ashby jobs API](/tutorials/greenhouse-lever-ashby-jobs-api/).
- Watch a competitor's website itself: [Get an alert when a competitor publishes a new page](/tutorials/competitor-new-pages-alert/).
- Follow product announcements: [Get alerts for new releases](/tutorials/release-notes-changelog-alerts/).
- Follow any blog or news feed: [RSS and Atom: new items only](/tutorials/rss-to-json-new-items/).

**Actor page:** [ATS Job Postings Feed on the Apify Store](https://apify.com/brainsower/ats-jobs-feed?fpr=2vk49s)

> **Try it on Apify:** [ATS Job Postings Feed](https://apify.com/brainsower/ats-jobs-feed?fpr=2vk49s) runs on the sample input without any setup. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).

## Ready-made n8n template

If you use n8n, import the free template [New job postings from Greenhouse, Lever and Ashby to Slack](/templates/ats-jobs-feed/): the workflow is already wired to this tool, with the settings in one node and the real cost of a test run.
