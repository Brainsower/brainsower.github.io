---
title: "How to keep farm and homestead records in a spreadsheet: eggs, feed, expenses and sales"
description: "A simple way to log eggs, animals, feed, expenses and sales in Google Sheets or Excel, with the formulas for cost per dozen, laying rate and feed left, and a worked month for a small flock."
permalink: /guides/farm-record-keeping-spreadsheet-eggs-feed-expenses-google-sheets-excel/
layout_type: article
date: 2026-12-16
updated: 2026-12-16
faq:
  - q: "What should a small farm or homestead record?"
    a: "Five things are enough to start: what you produce (eggs, milk, produce), the animals you keep (births, purchases, sales, losses), what you spend (feed, bedding, vet and repair costs), what you sell, and the stock of feed and supplies. One row per event, with a date, is the easiest layout."
  - q: "How do I work out the cost per dozen eggs?"
    a: "Add up the feed and other costs for the period and divide by the number of dozens collected. Dozens = eggs collected / 12. Cost per dozen = costs / dozens. Use the same period for both numbers."
  - q: "What is a laying rate and how do I calculate it?"
    a: "Laying rate = eggs collected / (number of hens x number of days). 310 eggs from 12 hens over 30 days is 86%. Track it month by month: a steady fall is worth investigating, but the causes are yours to judge."
  - q: "How do I know when to buy feed?"
    a: "Weigh what a bird really eats over a week to get your own figure per bird per day, then days left = feed in stock / (birds x amount per bird per day). Set a reorder level of a few days and flag the row when stock falls below it."
  - q: "Why use one log instead of one sheet per topic?"
    a: "A single log with a date, what happened, which animal or item, how many and how much money means every total comes from the same rows. A feed purchase can feed both the spending total and the stock level without typing it twice."
  - q: "Can I keep it on paper as well?"
    a: "Yes. A printed egg sheet for the month near the coop works well for people who prefer a pencil; type the totals into the spreadsheet once a week."
  - q: "Does this work in both Google Sheets and Excel?"
    a: "Yes. The formulas in this guide (SUMIFS, COUNTIF, IF) work in Google Sheets and in Excel 2019 and later, including Microsoft 365."
  - q: "Does this calculate taxes?"
    a: "No. It adds up what you spent and sold, before any tax. Ask an accountant how your own taxes apply."
---

<p class="lead">A small flock or a few animals do not need a farm management system. They need one place where eggs, feed, money and animals are written down the day they happen, so that at the end of the month you can answer three questions: what did the eggs cost me, am I running out of feed, and did I make or lose money? This guide shows the layout, the formulas and a worked month.</p>

*Updated 16 December 2026. All figures below are made-up examples to show the arithmetic, not a forecast or a promise of income.*

## 1. The sheets to set up

| Sheet | One row per | Main columns |
|---|---|---|
| `Records` | event | date, what happened (collected, bought, sold, lost...), which item or animal, how many, amount of money, notes |
| `Lists` | item | products and expense types, animals, stock items with a reorder level |
| `Summary` | (formulas) | totals for a year you choose, month by month, money by name, stock |

Keep the choices in `Lists` and use drop-downs in `Records`, so "eggs", "Eggs" and "egg" are never counted as three different things.

## 2. Eggs: dozens, laying rate, cost per dozen

```
Dozens        = Eggs collected / 12
Laying rate   = Eggs collected / (Hens x Days)
Cost per dozen = (Feed + other costs) / Dozens
```

In the sheet, the eggs collected in a month are a `SUMIFS` over `Records`: the "how many" column, filtered on the item "Eggs", the action "Collected" and the dates of the month.

### Worked example: 12 hens, one month of 30 days

| Line | Value | How |
|---|---|---|
| Eggs collected | 310 | sum of the daily entries |
| Dozens | 25.83 | 310 / 12 |
| **Laying rate** | **86.1%** | 310 / (12 x 30) |
| Feed bought | $43.00 | 2 bags at $21.50 |
| Bedding | $12.00 | |
| **Cost per dozen** | **$2.13** | (43 + 12) / 25.83 |
| Feed only, per dozen | $1.66 | 43 / 25.83 |

Count eggs, not dozens, when you record a sale: 14 dozen is 168 eggs. That keeps stock and sales in the same unit.

## 3. Money: spent, sold, left

```
Sales   = SUMIFS(Money, Action, "Sold", Date, ">="&Start, Date, "<="&End)
Spent   = SUMIFS(Money, Action, "Bought / paid", Date, ">="&Start, Date, "<="&End)
Left    = Sales - Spent
```

Same month: 14 dozen eggs sold at $5.00 a dozen = **$70.00**. Spent: $43.00 feed + $12.00 bedding = **$55.00**. Left: 70 - 55 = **$15.00**. The other 142 eggs (310 - 168) were eaten or given away, so the $15 is the result of selling 168 eggs against the cost of all 310.

Break the money down by name (feed, bedding, vet, repairs) with one `SUMIFS` per name. A short list of names you can read at a glance is more useful than 30 categories.

## 4. Feed: how many days are left?

```
Days left = Feed in stock / (Birds x Amount per bird per day)
```

Example: 40 lb of feed left, 12 hens, and you measured 0.25 lb per hen per day (your own figure, not a rule). Days left = 40 / (12 x 0.25) = **13.3 days**. If your reorder level is 14 days, the stock line shows "Buy more". A bought bag adds to the stock and to the spending with one entry.

## 5. Animals: births, sales, losses

One row per event: "Born", "Bought", "Sold", "Lost". The number of animals now = born + bought - sold - lost for that species. Check it against a quick head count once a month; a gap means a missing entry.

## 6. Keep the numbers honest

- **One entry per event, the same day.** Eggs written down on Sunday for the whole week are guesses.
- **One unit per item.** Eggs in eggs, feed in pounds or kilograms, never both.
- **Show the "cost per dozen" next to the market price** of eggs near you before you change your own price.
- **Check the stock once a month** by weighing or counting, then correct the sheet.

## 7. Build it yourself or start from a finished file

Everything above is free to copy. If you would rather not build and test it, we made a ready-to-use workbook: three tabs only (Start here, Records, Summary), large print (14 pt for data entry), drop-down lists, a Check column that says what is missing on a row, a yearly summary with month-by-month totals, animals and stock with a "Buy more" alert, plus printable PDF sheets. Fictional sample data is included and clears easily. No macros and no account needed for the file. It was built with the help of AI tools, and its formulas were checked with automated tests against an independent calculation. It is a record-keeping tool, not tax, legal or veterinary advice.

[See the Small Farm & Homestead Record Keeper on Etsy](https://www.etsy.com/listing/4641805708)
