---
title: "How to track clients, invoices and billable hours as a freelancer in Google Sheets or Excel"
description: "The formulas for your effective hourly rate, overdue invoices, a project quote and a lead pipeline, with a worked monthly example and the columns to set up. Works in Google Sheets and Excel."
permalink: /guides/freelancer-client-invoice-time-tracker-google-sheets-excel/
layout_type: article
date: 2026-12-15
updated: 2026-12-15
faq:
  - q: "What is an effective hourly rate?"
    a: "It is what you earn per hour once you count every hour you worked, billable or not. Effective rate = amount invoiced / all hours worked. It is usually lower than your billed rate, because admin, emails and unpaid revisions take time too."
  - q: "How do I flag overdue invoices automatically?"
    a: "Store the due date and a paid date for each invoice. An invoice is overdue when the paid date is empty and today is after the due date. A formula such as =IF(AND(H2=\"\",TODAY()>G2),TODAY()-G2,0) gives the number of days overdue, and conditional formatting can colour the row."
  - q: "How do I price a fixed-fee project?"
    a: "Estimate the hours, add a buffer for revisions (10 to 30 percent is common), multiply by your rate, then add any extras. Afterwards, compare the price with the hours you really spent to see the effective rate you got."
  - q: "What is a good utilisation rate?"
    a: "There is no universal number. Utilisation is billable hours divided by all hours worked. Track your own month by month: if it falls while your workload feels the same, you are spending more time on unbilled work."
  - q: "Can a spreadsheet replace invoicing software?"
    a: "A spreadsheet can log your invoices and show who has paid, but it does not create legally compliant invoices. Use it to track invoices you issue elsewhere, and check your local invoicing rules."
  - q: "How do I keep a pipeline of leads in a spreadsheet?"
    a: "One row per lead with a stage (for example Contacted, Proposal sent, Won, Lost), an estimated value and a next follow-up date. Sort by follow-up date every morning and you will not forget anyone."
  - q: "Does this work in both Google Sheets and Excel?"
    a: "Yes. The formulas in this guide (SUMIFS, COUNTIFS, IF, TODAY) work in Google Sheets and in Excel 2019 and later, including Microsoft 365."
  - q: "Does the spreadsheet calculate taxes?"
    a: "No. The figures here are amounts invoiced and paid, before any tax. Ask an accountant how your own taxes apply."
---

<p class="lead">As a freelancer you juggle clients, hours and invoices, and the questions that matter are simple: who owes me money, how many hours did that project really take, and what do I actually earn per hour? Four sheets and a handful of formulas answer them. This guide gives you the columns, the formulas, a worked monthly example, a quote calculator and a lead pipeline.</p>

*Updated 15 December 2026. All figures below are made-up examples to show the arithmetic, not a forecast or a promise of income.*

## 1. The sheets to set up

| Sheet | One row per | Main columns |
|---|---|---|
| `Clients` | client | name, contact, status, billed, paid, balance |
| `Projects` | project | client, name, status, deadline, budget, hours, margin |
| `TimeLog` | work session | date, client, project, hours, billable (Yes/No), note |
| `Invoices` | invoice | number, client, project, issue date, due date, amount, paid date |
| `Pipeline` | lead | name, stage, estimated value, next follow-up |
| `Settings` | (single cells) | billed rate, target hourly rate, payment terms, currency |

Use fictional names while you test. Spell each client the same way everywhere (a drop-down fed from `Clients` avoids typos that formulas treat as different clients).

## 2. Hours and utilisation

For a month starting in `A1` of a `Dashboard` sheet:

```
All hours      = SUMIFS(TimeLog!$D:$D, TimeLog!$A:$A, ">="&$A$1, TimeLog!$A:$A, "<="&EOMONTH($A$1,0))
Billable hours = same, plus TimeLog!$E:$E, "Yes"
Utilisation    = Billable hours / All hours
```

## 3. Your effective hourly rate

This is the number most freelancers never calculate.

```
Effective rate = Amount invoiced in the month / ALL hours worked
```

Compare it with a **target hourly rate** that is separate from your billed rate: the billed rate is what you charge, the target is what you need to earn per hour of your whole working time.

### Worked example: one month

| Item | Value | How |
|---|---|---|
| All hours worked | 112 | from `TimeLog` |
| Billable hours | 92 | |
| **Utilisation** | **82%** | 92 / 112 |
| Billed rate | $60 | |
| Amount invoiced | $5,520 | 92 x $60 |
| **Effective rate** | **$49.29** | 5,520 / 112 |
| Target rate | $50 | your own setting |
| Gap | -$0.71 | 49.29 - 50 |

The billed rate is $60, but the effective rate is $49.29, because 20 of the 112 hours were not billed. At a $50 target the month falls just short. The levers are clear: raise the rate, cut unbilled time or bill more of it.

## 4. Invoices: who owes you what

One row per invoice. Add a paid date when the money arrives.

```
Days overdue = IF(AND(H2="", TODAY()>G2), TODAY()-G2, 0)
Status       = IF(H2<>"","Paid",IF(TODAY()>G2,"Overdue","Open"))
Unpaid total = SUMIFS(F:F, H:H, "")
Overdue total = SUMIFS(F:F, H:H, "", G:G, "<"&TODAY())
```

Example, on 15 December: invoice 014 for $1,800 was issued on 2 November and is due on 2 December, with no payment. It is **13 days overdue**. Invoice 015 for $950 is due on 31 December, so it is Open. Unpaid total: $2,750; overdue: $1,800.

For testing, keep a `Demo date` cell in `Settings`: if it is filled, use it instead of `TODAY()` (`=IF(Settings!$B$5="",TODAY(),Settings!$B$5)`), so your example always shows the same results.

Billed and paid per client:

```
Billed  = SUMIFS(Invoices!$F:$F, Invoices!$B:$B, A2)
Paid    = SUMIFS(Invoices!$F:$F, Invoices!$B:$B, A2, Invoices!$H:$H, "<>")
Balance = Billed - Paid
```

This logs your invoices; it does not create legally compliant invoices. Keep using your usual invoicing tool for that.

## 5. Quote a fixed-fee project

```
Hours with buffer = Estimated hours x (1 + buffer %)
Quote             = Hours with buffer x rate + Extras
Rate you will get = Quote / Hours you expect to work
```

Example: 24 estimated hours, a 20% buffer, $60 an hour, $72 of extras (stock assets).

- Hours with buffer = 24 x 1.20 = 28.8
- Quote = 28.8 x 60 + 72 = **$1,800**

If the project really takes 32 hours (4 of them unbilled admin), the rate you got is 1,800 / 32 = **$56.25**, still above a $50 target. If it took 40 hours, it would be $45: below target. Comparing the quote with the real hours after each project is how your next estimates get better.

## 6. A simple lead pipeline

One row per lead: stage, estimated value, next follow-up date.

```
Open value      = SUMIFS(C:C, B:B, "<>Won", B:B, "<>Lost")
Follow-ups due  = COUNTIFS(D:D, "<="&TODAY(), B:B, "<>Won", B:B, "<>Lost")
```

Sort by the follow-up date every morning. A lead with no date is a lead you will forget.

## 7. Keep the numbers honest

- **Log hours the same day.** Memory at the end of the week is optimistic.
- **Count the unbilled hours.** They are why your effective rate is lower than your rate.
- **Never delete an unpaid invoice;** mark it paid when the money arrives.
- **Review once a week.** Ten minutes on Friday is enough.

## 8. Build it yourself or start from a finished file

Everything above is free to copy. If you would rather not build and test it, we made a ready-to-use workbook: a dashboard with income by month, unpaid and overdue amounts, hours and effective rate, plus clients, projects, a time log, an invoice log, a quote calculator and a pipeline, in Excel and Google Sheets. Fictional sample data is included and clears in one step. It was built with the help of AI tools, and its formulas were checked with automated tests against an independent calculation. It is a tracking tool, not accounting, tax or legal advice.

[See the Freelance Invoice Tracker Spreadsheet on Etsy](https://www.etsy.com/listing/4640698319)
