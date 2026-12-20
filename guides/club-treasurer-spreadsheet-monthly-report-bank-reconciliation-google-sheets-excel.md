---
title: "Club treasurer spreadsheet: monthly report, dues and bank reconciliation in Google Sheets or Excel"
description: "How a volunteer treasurer can keep one cash book for a club or association, track membership dues, produce a monthly report and reconcile the bank statement, with a worked example. Works in Google Sheets and Excel."
permalink: /guides/club-treasurer-spreadsheet-monthly-report-bank-reconciliation-google-sheets-excel/
layout_type: article
date: 2026-12-16
updated: 2026-12-16
faq:
  - q: "What does a volunteer treasurer need to keep?"
    a: "A cash book with one line for every movement of money (date, what it was for, who, money in or out, bank or cash), the list of members with what they owe in dues, and a report for the committee or the annual meeting. Keep the receipts and the bank statements."
  - q: "How do I produce a monthly report from the cash book?"
    a: "Opening balance + money in - money out = closing balance. Group the money in and out by category for the month with SUMIFS, and show the opening and closing balances. If the cash book is one table, the report fills itself."
  - q: "What is a bank reconciliation?"
    a: "It compares your cash book with the bank statement. Balance on the statement + deposits you made that are not yet on the statement - payments you issued that have not cleared = the balance in your cash book. If the two numbers match, the difference is zero."
  - q: "How do I track who has paid their dues?"
    a: "One row per member with the amount due, the date it is due and what has been paid. Paid = SUMIFS on the cash book rows marked as dues for that member. Still to pay = due - paid. A member is late when something is still to pay after the due date."
  - q: "How often should I reconcile?"
    a: "Every month, when the statement arrives. A small difference found in a month is easy to trace; one found after a year is not."
  - q: "How do I hand over to the next treasurer?"
    a: "Give them the file, the closing balances for bank and cash, the list of members and a short note on anything unusual. A single cash book with a Check column on each row makes a handover far easier than a pile of separate sheets."
  - q: "Does this work in both Google Sheets and Excel?"
    a: "Yes. The formulas in this guide (SUMIFS, COUNTIFS, IF) work in Google Sheets and in Excel 2019 and later, including Microsoft 365."
  - q: "Does this give accounting, tax or legal advice?"
    a: "No. It records and adds up money in and out. Rules on accounts differ by country and by type of organisation: ask your own accountant or governing document."
---

<p class="lead">Being the treasurer of a club, society or association is usually a volunteer job with one fear: at the annual meeting, someone asks where the money went and the numbers do not match. A single cash book, a list of members and a monthly check against the bank statement avoid that. This guide gives the layout, the formulas and a worked example.</p>

*Updated 16 December 2026. All figures below are made-up examples to show the arithmetic.*

## 1. The sheets to set up

| Sheet | One row per | Main columns |
|---|---|---|
| `Records` | movement of money | date, category, member, description, money in or money out, bank or cash, on the statement?, reference |
| `Dues` | member | name, amount due, due date, paid, still to pay, status |
| `Reports` | (formulas) | the year, month by month, the monthly report, the annual report, the bank check |

Put the opening balances of bank and cash in one place. Use a list of categories with a drop-down: "In" categories (dues, fundraiser, grants) and "Out" categories (hall hire, insurance, supplies), plus two transfer categories for cash paid into the bank and cash taken out of it.

## 2. The cash book and the monthly report

```
Closing balance = Opening balance + Money in - Money out
Money in (category) = SUMIFS(In, Category, name, Date, ">="&Start, Date, "<="&End)
```

### Worked example: one period

| Line | Amount | How |
|---|---|---|
| Opening balance | $2,500.00 | bank and cash at the start |
| Dues received | $1,188.00 | 36 members x $33.00 |
| Fundraiser | $792.00 | |
| **Total in** | **$1,980.00** | 1,188 + 792 |
| Total out | $1,455.50 | hall hire, insurance, supplies |
| **Closing balance** | **$3,024.50** | 2,500 + 1,980 - 1,455.50 |

Transfers between cash and bank are not income or spending: keep them in their own categories so they do not inflate either total.

## 3. Dues: who has paid, who has not

```
Paid         = SUMIFS(In, Category, "Membership dues", Member, name)
Still to pay = Due - Paid
Status       = IF(Still to pay = 0, "Paid", IF(TODAY() > Due date, "Late", "Not due yet"))
```

With 40 members at $33.00, the dues due are 40 x 33 = $1,320.00. Received: 36 x 33 = $1,188.00. Still to collect: 4 x 33 = **$132.00**, and the four names appear on the list for a reminder.

## 4. The bank reconciliation, in three steps

1. **Start from the statement balance.**
2. **Add** deposits you recorded that are not on the statement yet.
3. **Subtract** payments you recorded (cheques, for example) that have not cleared yet.

The result should equal the bank balance in your cash book.

| Line | Amount |
|---|---|
| Balance on the statement | $2,914.50 |
| + Deposits not yet on the statement | $230.00 |
| - Payments not yet cleared | $120.00 |
| **Balance expected in the cash book** | **$3,024.50** |
| Balance in the cash book | $3,024.50 |
| **Difference** | **$0.00** |

2,914.50 + 230.00 - 120.00 = 3,024.50, so it matches. If the difference is not zero, look for a missing line, a figure typed twice or two digits swapped. A "On the statement?" column on each row makes the unmatched lines easy to list.

## 5. The report for the annual meeting

Show: the balances at the start and the end of the year, the money in and out by category, the result (in minus out), the dues collected, and two lines for "Prepared by" and "Checked by". One printed page, in plain words, is more useful than a dashboard. Have someone other than the treasurer check the figures against the statements.

## 6. Keep the numbers honest

- **Enter every movement the day you see it,** with the reference of the receipt or the statement.
- **Reconcile every month.**
- **Never delete a line;** correct it with a new line so there is a trail.
- **Keep the paper:** receipts, statements and minutes, as your own rules require.

## 7. Build it yourself or start from a finished file

Everything above is free to copy. If you would rather not build and test it, we made a ready-to-use workbook: four tabs (Start here, Records, Dues, Reports), large print, a cash book with a Check column on each row, dues for up to 150 members with a Late status, a monthly report, a one-page report for the annual meeting and a bank check, plus printable PDF sheets. Fictional sample data is included and clears easily. It was built with the help of AI tools, and its formulas were checked with automated tests against an independent calculation. It is a record-keeping tool, not accounting, tax or legal advice.

[See the Club & Association Treasurer Sheet on Etsy](https://www.etsy.com/listing/4643968453/treasurer-spreadsheet-for-clubs-pta-and)
