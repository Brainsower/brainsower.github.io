---
title: "ATS Job Postings Feed: new jobs from Greenhouse, Lever, Ashby and more, official APIs only"
description: "Get only the new jobs of a list of companies from Greenhouse, Lever, Ashby, Recruitee, Workable and Personio. Official public APIs, memory per company, closed jobs flagged, no personal data. $0.001 per job."
permalink: /actors/ats-jobs-feed/
---

# ATS Job Postings Feed

Give it a list of companies (a slug, a job-board URL or a careers page) and get one compact row per open job, read from the **official public job-board APIs** of Greenhouse, Lever, Ashby, Recruitee, Workable and Personio. The Actor remembers what it has seen **for each company**, so a daily run returns only the **new jobs**, and flags the jobs that were closed. No recruiter or hiring-manager names, no contact fields. Workday and SmartRecruiters are not supported.

- **Apify Store page:** [apify.com/brainsower/ats-jobs-feed](https://apify.com/brainsower/ats-jobs-feed?fpr=2vk49s)
- **API id:** `brainsower~ats-jobs-feed`
- **Tutorial:** [step-by-step guide](/tutorials/ats-jobs-feed/)
- **Greenhouse, Lever, Ashby endpoints:** [the jobs APIs and a new-postings feed](/tutorials/greenhouse-lever-ashby-jobs-api/)
- **n8n template:** [New job postings from Greenhouse, Lever and Ashby to Slack](/templates/ats-jobs-feed/)

## Pricing (pay per event)

| Price | Charged | Event |
|---|---|---|
| $0.001 | per job returned (a new job, or any job in mode `all`) | `job-result` |

No start fee and no fee per company. Closed jobs, failed companies and companies not found are free, and so are jobs removed by your filters. Set **Maximum cost per run** in Apify to cap spending. The Actor page is the reference if prices change.

## Main inputs

`companies`, `mode`, `reportRemoved`, `includeDescription`, `keywords`, `excludeKeywords`, `locations`, `departments`, `remoteOnly`, `postedWithinDays`, `maxJobsPerCompany`, `stateStoreName`

## Good to know

Official APIs only, one request per board, robots.txt and `Retry-After` respected, no proxy, no anti-bot bypass. Salary and remote fields are filled only when the company publishes them.
