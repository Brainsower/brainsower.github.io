---
title: "Excel and Google Sheets formula help: fix #N/A, #REF!, wrong totals and write VLOOKUP, SUMIFS and nested IF"
description: "Why a formula returns #N/A, #REF!, #VALUE! or the wrong total, how to fix each one, and how to write a lookup, a SUMIFS and a status column, with worked examples that work in Excel and Google Sheets."
permalink: /guides/excel-google-sheets-formula-help-fix-errors-vlookup-sumifs/
layout_type: article
date: 2026-12-16
updated: 2026-12-16
faq:
  - q: "Why does my VLOOKUP return #N/A?"
    a: "Most often the value you look up is not an exact match for what is in the first column of the table: a trailing space, a number stored as text, or a different spelling. Wrap the lookup value in TRIM, check that both sides are the same type, and use FALSE (or 0) as the last argument for an exact match."
  - q: "What does #REF! mean?"
    a: "The formula points to a cell, row, column or sheet that no longer exists, usually because it was deleted. Open the formula, find the part that shows #REF! and replace it with a valid range."
  - q: "Why does my SUMIFS give the wrong total?"
    a: "The usual causes are numbers stored as text (they are skipped), criteria ranges of different sizes, extra spaces in names, and ranges that stop one row too early. Check that every range has the same number of rows and that amounts are real numbers."
  - q: "What is the difference between VLOOKUP, XLOOKUP and INDEX/MATCH?"
    a: "All three find a value in a table. VLOOKUP searches the first column and returns a column to its right. INDEX/MATCH can look in any direction and works in every version. XLOOKUP is the simplest but needs Excel 2021 or Microsoft 365; Google Sheets also has XLOOKUP."
  - q: "How do I build a Paid, Open or Overdue status column?"
    a: "Use nested IF on two dates: =IF(H2<>\"\",\"Paid\",IF(TODAY()>G2,\"Overdue\",\"Open\")) where G is the due date and H the paid date. Add conditional formatting to colour each status."
  - q: "Do the same formulas work in Excel and Google Sheets?"
    a: "Mostly yes. SUMIFS, COUNTIFS, IF, VLOOKUP, INDEX and MATCH behave the same way. A few functions exist in only one of them, such as QUERY and IMPORTRANGE in Google Sheets, so check before you rely on one."
  - q: "Can a formula problem be fixed without VBA or Apps Script?"
    a: "In most cases, yes. Wrong totals, broken lookups, date and text formulas, drop-down lists, conditional formatting and pivot tables are all done with formulas and built-in features. Macros are only needed for repeated manual steps."
  - q: "Should I share my whole workbook to get formula help?"
    a: "No. Remove or replace personal data first and share only the sheets that matter. A small copy with a few sample rows and the result you expect is usually enough to find the problem."
---

<p class="lead">A formula returns #N/A, #REF! or a total that is simply wrong, and the cell gives no hint about why. Most formula problems come from a handful of causes. This guide lists them, shows the fix with a small worked example, and then shows how to write the three formulas people ask about most: a lookup, a SUMIFS and a status column. Everything works in Excel and Google Sheets.</p>

*Updated 16 December 2026. All figures below are made-up examples to show the arithmetic.*

## 1. Read the error before you change anything

| Error | What it usually means | First thing to check |
|---|---|---|
| `#N/A` | A lookup found no match | Spaces, text vs number, spelling |
| `#REF!` | The formula points to something deleted | The part of the formula that shows `#REF!` |
| `#VALUE!` | Wrong type: text where a number is expected | A cell with text in a calculation |
| `#DIV/0!` | Division by zero or an empty cell | The denominator |
| `#NAME?` | Misspelled function or name | The spelling, and whether your version has the function |
| A number, but wrong | The formula runs but the range or criteria is off | Range sizes, hidden text, rows left out |

## 2. #N/A in a lookup: the invisible space

Prices sit in a table `Prices` (A2:B4): `A-101` is 12.50, `A-102` is 8.00, `A-103` is 20.00. An order row has the code `A-102 ` typed with a trailing space and a quantity of 3.

```
=VLOOKUP(D2, Prices!$A$2:$B$4, 2, FALSE)      -> #N/A
=VLOOKUP(TRIM(D2), Prices!$A$2:$B$4, 2, FALSE) -> 8.00
```

The line total is then `3 x 8.00 = 24.00`. `TRIM` removes the stray spaces; `FALSE` forces an exact match. If `A-102` was stored as a number in one table and text in the other, convert one side so both match.

## 3. A wrong total: numbers stored as text

A column holds amounts 120, 80, 100 and "50" (typed as text, shown left-aligned). 

```
=SUM(C2:C5)   -> 300   (the text "50" is skipped)
```

The real total is 350. Fix the cell by retyping it or converting the column to numbers (Excel: Data > Text to Columns > Finish; Google Sheets: Format > Number). Watch for the small green triangle in Excel and for left-aligned numbers in both.

## 4. SUMIFS: same-sized ranges, clean names

Sum the amount for one client in a given month:

```
=SUMIFS(Amount, Client, "Acme", Date, ">="&DATE(2026,11,1), Date, "<"&DATE(2026,12,1))
```

Three rules prevent most wrong results: every range has the same number of rows; the criteria text matches the names exactly (no trailing spaces); the ranges cover all your rows, so use whole columns or a table that grows.

## 5. Which lookup to use

| Need | Formula |
|---|---|
| Look right from the first column | `VLOOKUP(key, table, col, FALSE)` |
| Look in any direction, any version | `INDEX(result_range, MATCH(key, key_range, 0))` |
| Simplest, newer versions | `XLOOKUP(key, key_range, result_range, "not found")` |

Hide the `#N/A` on purpose, but only where a missing match is normal: `=IFERROR(VLOOKUP(...), "not found")`. Do not wrap everything in `IFERROR`: it can hide a real mistake.

## 6. A status column with nested IF

Due date in column G, paid date in column H:

```
=IF(H2<>"","Paid",IF(TODAY()>G2,"Overdue","Open"))
```

On 15 December: an invoice due on 2 December with no paid date is **Overdue**; one due on 31 December is **Open**; one with a paid date is **Paid**. Add conditional formatting on the status column to colour each one. Order matters: test the most specific case first.

## 7. Pivot tables and drop-down lists

- **Pivot table:** use it when you want totals by category without writing a formula for each one. Select the table, insert a pivot table, drag the category to rows and the amount to values.
- **Drop-down list:** Data validation > List from a range. It stops typos, which is what makes lookups and SUMIFS reliable.

## 8. What to send when you want a second pair of eyes

1. The file, with personal data removed or replaced (Google Sheets: File > Download > Microsoft Excel).
2. Which sheet and which cells, and the result you expect with one example ("row 12 should show 450").
3. Excel or Google Sheets, and the version if you know it.
4. Anything that must not change: layout, colours, other formulas.

## 9. Fix or write them yourself, or send the file

Everything above is free to copy. If you would rather send the file, we fix broken formulas or write new ones in it: lookups, SUMIFS, COUNTIFS, nested IF, date and text formulas, plus conditional formatting, drop-down lists and pivot tables. You get your own file back as .xlsx (it opens in Excel and imports into Google Sheets) with your data and layout kept, every formula tested on your data, and a short note in plain words saying what was wrong and what each formula does.

Three packages: 3 formulas for $10 in 2 days (1 revision); up to 10 formulas or 1 pivot table for $25 in 2 days (2 revisions); up to 25 formulas or a small summary sheet built from your data for $60 in 3 days (2 revisions). Not included: VBA macros, Apps Script, tax or accounting advice, connections to outside systems. Message first if you need one of these and we will read your file and tell you if we can help. Your file is used only for your order and deleted after delivery.

[See the formula service](https://www.fiverr.com/s/7jXDVgx) · [All our services]({{ '/services/#formulas' | relative_url }})
