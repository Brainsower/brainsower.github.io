---
title: "Rental income and expense tracker for small landlords: rent paid, late rent and costs per unit"
description: "How a landlord with 1 to 3 units can track rent expected, received and late, plus expenses per unit, in Google Sheets or Excel, with a worked month and the formulas for days late and what is left."
permalink: /guides/rental-income-expense-tracker-small-landlord-late-rent-google-sheets-excel/
layout_type: article
date: 2026-12-16
updated: 2026-12-16
faq:
  - q: "What should a small landlord track?"
    a: "For each unit and month: the rent expected, the rent received and the date, and what is still owed. Then every expense, with the unit it belongs to (or a shared line for the whole property). Keep any security deposits apart: they are not income."
  - q: "How do I know a rent payment is late?"
    a: "Late date = due date + grace days. A month is late when something is still owed and today is after the late date. Days late = today - late date."
  - q: "What if a tenant pays in two parts?"
    a: "Record each payment as its own row, with the month it covers. Received for the month = the sum of those rows. Still owed = expected - received. The status is Partial until the whole rent is in."
  - q: "How do I handle a vacant month or a rent change?"
    a: "Type the new expected rent over the month's figure (0 for a vacant month). The year's total then shows what you really expected, not what the lease would have given."
  - q: "How should security deposits be shown?"
    a: "On their own lines: deposit received and deposit returned. Leave them out of the income and expense totals, because the money is not yours to keep."
  - q: "How do I split an expense across units?"
    a: "Assign it to one unit when you can (a repair in a flat) and to a shared line when you cannot (insurance for the building). Show the totals per unit, per shared line and for the whole property."
  - q: "Does this work in both Google Sheets and Excel?"
    a: "Yes. The formulas in this guide (SUMIFS, IF, TODAY) work in Google Sheets and in Excel 2019 and later, including Microsoft 365."
  - q: "Does this give tax or legal advice?"
    a: "No. It records money in and out. Rules on rental income and tenancy differ by place: ask an accountant or a lawyer."
---

<p class="lead">If you own one, two or three rental units, you do not need property management software. You need to know who has paid this month, who is late and by how many days, what the repairs cost and what is left. One log of money movements, one rent table and a summary answer those questions. This guide gives the layout, the formulas and a worked month.</p>

*Updated 16 December 2026. All figures below are made-up examples to show the arithmetic.*

## 1. The sheets to set up

| Sheet | One row per | Main columns |
|---|---|---|
| `Records` | movement of money | date, unit, category, rent month, money in or money out, payment method, reference, notes |
| `Rent` | unit and month | late date, rent expected, received, still owed, status |
| `Summary` | (formulas) | totals for the year, one table per unit and for the whole property, month by month |
| `Setup` | (single cells) | year, grace days, the units with monthly rent and due day, expense categories |

Add a fixed line named "Shared" for costs of the whole property. Use the "rent month" column when a payment covers a different month from the date of the payment.

## 2. Rent expected, received, owed

```
Received  = SUMIFS(In, Unit, unit, Category, "Rent", RentMonth, month)
Still owed = Expected - Received
Late date = Due date + Grace days
Days late = IF(AND(Still owed > 0, TODAY() > Late date), TODAY() - Late date, 0)
```

### Worked example: November, three units

| Unit | Rent expected | Received | Still owed | Status |
|---|---|---|---|---|
| Unit 1 | $900.00 | $900.00 | $0.00 | Paid |
| Unit 2 | $1,050.00 | $600.00 | $450.00 | Partial, late |
| Unit 3 | $1,200.00 | $1,200.00 | $0.00 | Paid |
| **Total** | **$3,150.00** | **$2,700.00** | **$450.00** | |

Rent is due on 1 November with 5 grace days, so the late date is 6 November. Unit 2 still owes $450.00 on 15 December: that is **39 days** after the late date (24 days to the end of November plus 15 in December). To test the sheet with the same results every time, keep a "demo date" cell and use it in place of `TODAY()` when it is filled.

## 3. Expenses by unit

```
Spent on a unit = SUMIFS(Out, Unit, unit, Date in the period)
Total spent     = Spent on each unit + Shared
```

Example for the month: repair in Unit 2 **$185.00**, insurance on the whole property (Shared) **$210.00**, paint and supplies for Unit 1 **$64.00**. Total spent = 185 + 210 + 64 = **$459.00**.

## 4. What is left

```
Money in  = Rent received + other money in (late fees, for example)
Left      = Money in - Money out
```

For the month: money in $2,700.00, money out $459.00, left **$2,241.00**. Keep this separate from deposits: a deposit you hold for a tenant is not part of it.

Late fees go on their own line, not mixed into the rent, so that the rent still equals the lease.

## 5. Keep the numbers honest

- **Record each payment the day it arrives,** with the month it covers.
- **Use names for units, not tenants,** and keep personal details out of the sheet.
- **Do not edit past rows;** add a correcting line.
- **Review the late list once a week.** A short message sent early is easier than a long conversation later.

## 6. Build it yourself or start from a finished file

Everything above is free to copy. If you would rather not build and test it, we made a ready-to-use workbook for one to three units: four tabs (Start here, Records, Rent, Summary), large print, a Rent tab with Paid, Partial, Late and "Partial, late" statuses in big coloured cells and days late, a Check column on every row, totals per unit and for the whole property, deposits kept apart, and printable PDF sheets. Fictional sample data is included and clears easily. It was built with the help of AI tools, and its formulas were checked with automated tests against an independent calculation. It is a record-keeping tool, not tax, legal or financial advice.

[See the Rental Income & Expense Tracker on Etsy](https://www.etsy.com/listing/4643962534/landlord-spreadsheet-rental-property)
