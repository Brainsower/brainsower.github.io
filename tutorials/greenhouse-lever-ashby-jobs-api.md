---
title: "Greenhouse, Lever and Ashby jobs API: get the new job postings of any company"
description: "How the public Greenhouse, Lever and Ashby job-board APIs work, with the real endpoints, and how to track only the new postings of a list of companies every day with no code to maintain."
permalink: /tutorials/greenhouse-lever-ashby-jobs-api/
layout_type: article
product: "ats-jobs-feed"
---

# Greenhouse, Lever and Ashby jobs API: the endpoints, and a feed of new postings only

Greenhouse, Lever and Ashby, three of the most used applicant tracking systems (ATS) among tech companies, each publish the open jobs of a company through a **public, documented, read-only job-board API**. No key is needed. This page shows the three endpoints, what they return, why a plain call is not a "new jobs" feed, and how to get one.

All figures below were measured on 13 December 2026.

## The three public endpoints

| ATS | Endpoint (replace the board name) | Example, 13 Dec 2026 |
|---|---|---|
| Greenhouse | `https://boards-api.greenhouse.io/v1/boards/{board}/jobs` | `stripe`: 732 open jobs |
| Lever | `https://api.lever.co/v0/postings/{company}?mode=json` | `palantir`: 309 open jobs |
| Ashby | `https://api.ashbyhq.com/posting-api/job-board/{board}` | `ramp`: 185 open jobs |

```bash
curl -s "https://boards-api.greenhouse.io/v1/boards/stripe/jobs" | head -c 300
curl -s "https://api.lever.co/v0/postings/palantir?mode=json" | head -c 300
curl -s "https://api.ashbyhq.com/posting-api/job-board/ramp" | head -c 300
```

The board name is the last part of the company's job page: `boards.greenhouse.io/stripe`, `jobs.lever.co/palantir`, `jobs.ashbyhq.com/ramp`. The three answers have **three different shapes** (Greenhouse and Ashby wrap the list in a `jobs` field, Lever returns a bare list; the location, department and date fields are named differently).

## Why a plain call is not a "new jobs" feed

The endpoints return **all open jobs**, not what changed. To know what is new since yesterday you have to keep, for each company, the list of jobs already seen, compare, handle closed jobs, and avoid false alarms when a call fails or a board is briefly empty. Across 50 companies on three ATS, that is a small system to write and maintain.

## The short way: ATS Job Postings Feed

**[ATS Job Postings Feed](https://apify.com/brainsower/ats-jobs-feed?fpr=2vk49s)** is an Apify Actor that does this for a list of companies and returns **one flat row per job**, the same fields for every ATS. It uses these official public endpoints (plus Recruitee, Workable and Personio), remembers what it has seen **for each company** and, from the second run, returns only the **new** jobs, plus the closed ones.

```json
{ "companies": ["greenhouse:stripe", "lever:palantir", "ashby:ramp"], "mode": "new" }
```

Day 1 is the baseline (all open jobs). From day 2 you get only what was published since the previous run. Schedule it every morning and send the result to Slack, e-mail, Google Sheets or a webhook. A quiet day returns nothing and costs nothing. The full walk-through (inputs, filters, schedule, API call) is in the [step-by-step tutorial](/tutorials/ats-jobs-feed/).

You do not need the exact board name: a bare company name such as `gitlab` is tried on Greenhouse, then Lever, then Ashby, and the detected board is shown in the run summary.

## Track new job postings of companies you follow

Typical uses: watching the hiring of competitors or prospects, a job alert limited to a list of employers you like, a hiring signal for your market. Filters (`keywords`, `locations`, `remoteOnly`, `postedWithinDays`) are applied before billing, so filtered-out jobs are free.

```json
{
  "companies": ["greenhouse:stripe", "greenhouse:figma", "lever:palantir", "ashby:ramp", "ashby:notion"],
  "keywords": ["data", "analytics"],
  "remoteOnly": true
}
```

## What it costs, compared

Pay per event. Public prices on the Apify Store, 13 December 2026, in the free-plan tier (paid Apify plans get discounts on several of them):

| Actor | Price per job | Start or run fee |
|---|---|---|
| ATS Job Postings Feed (this one) | $0.001 | none |
| Greenhouse Jobs Scraper (lergassy) | $0.0016 | none |
| Greenhouse Jobs API (fantastic-jobs) | $0.002 | none |
| Greenhouse Jobs Scraper (automation-lab) | $0.002 | $0.01 per run |

The difference that matters more than a few thousandths of a dollar is what you are billed for: here you pay for each **new** job returned from the second run on, not for the whole board every day. A board of 700 jobs read daily in "all jobs" mode would return 700 rows a day; in "new jobs only" mode it returns the handful published since yesterday. Always check the current price on each Actor page.

## Good to know

- **Official public APIs only**, one request per board, no proxy, no anti-bot bypass, no login. Workday and SmartRecruiters are not covered, on purpose.
- **Public job data only.** E-mail addresses, phone numbers and recruiter names are removed from descriptions and no person is ever listed.
- Salary and remote fields are filled only when the company publishes them.

## Related

- [Step-by-step: new job postings of 50 companies, every day](/tutorials/ats-jobs-feed/)
- [n8n template: new jobs to Slack](/templates/ats-jobs-feed/)

**Actor page:** [ATS Job Postings Feed on the Apify Store](https://apify.com/brainsower/ats-jobs-feed?fpr=2vk49s)

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
