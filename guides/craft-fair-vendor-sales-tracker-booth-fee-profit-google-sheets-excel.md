---
title: "Craft fair and market stall sales tracker: what each market day really leaves you"
description: "How to track sales, the stall fee, stock and restocking for craft fairs and farmers markets in Google Sheets or Excel, with a worked market day: sales, profit after costs, profit per hour and a cash check."
permalink: /guides/craft-fair-vendor-sales-tracker-booth-fee-profit-google-sheets-excel/
layout_type: article
date: 2026-12-16
updated: 2026-12-16
faq:
  - q: "What should I record on a market day?"
    a: "The date and the market, what you sold (item, quantity, money taken), the stall fee and other costs for the day, the cash you started and ended with, and the hours you spent. Stock made or lost on the day goes in the same log."
  - q: "How do I know if a market was worth it?"
    a: "Profit for the day = sales - stall fee - other costs - the cost of the items you sold. Then divide by all the hours: making the stock you sold, travel, set-up, selling and pack-down. Compare the hourly figure with the pay you want for your time."
  - q: "How do I check the cash at the end of the day?"
    a: "Expected cash in the box = starting float + cash sales - cash you took out. Count the box and compare. A difference of a few dollars is normal; a big one means a missing sale or a wrong change."
  - q: "How do I know when to restock?"
    a: "Give each product a warning level. Stock now = stock before + made - sold - lost or given away. When stock now is at or below the warning level, the row shows Restock, so you know what to make before the next market."
  - q: "What if I give a discount?"
    a: "Record the money you actually took, not the list price x quantity. Keep list prices in one table, and let the sheet use them only when you do not type an amount."
  - q: "Should the sheet use big numbers?"
    a: "It helps. At a stall you look at the sheet quickly and in poor light, so the result of the day should be a large figure, and the entry columns should be wide enough to type without zooming."
  - q: "Does this work in both Google Sheets and Excel?"
    a: "Yes. The formulas in this guide (SUMIFS, COUNTIF, IF) work in Google Sheets and in Excel 2019 and later, including Microsoft 365."
  - q: "Does this calculate taxes?"
    a: "No. All figures are before any tax. Ask an accountant how your own taxes apply."
---

<p class="lead">At a craft fair or a market stall, sales feel good and the numbers stay vague: you took money, but the stall fee, the stock you used and the hours you worked are not in your head. This guide shows how to log a market day in a few columns and answer the real question: what did today leave me, and what did it pay per hour?</p>

*Updated 16 December 2026. All figures below are made-up examples to show the arithmetic, not a forecast or a promise of income.*

## 1. The sheets to set up

| Sheet | One row per | Main columns |
|---|---|---|
| `Records` | event | date, what happened (sold, made, lost, stall fee...), market, item, how many, money |
| `Lists` | product, market | product, list price, warning level for restock; market names |
| `Summary` | (formulas) | the year, month by month, one market day, each market, each product with stock |

Keep list prices in `Lists`. On a sale, leave the money cell empty to use list price x quantity, and type an amount only when you gave a discount.

## 2. The profit of one market day

```
Sales             = SUMIFS(Money, Action, "Sold", Date, day)
After the stall   = Sales - Stall fee - Other costs
Profit            = After the stall - cost of the items sold
Profit per hour   = Profit / All hours
```

### Worked example: one Saturday

| Item sold | Quantity | Price | Money | Cost each | Cost |
|---|---|---|---|---|---|
| Soap | 14 | $8.00 | $112.00 | $3.00 | $42.00 |
| Candle | 9 | $15.00 | $135.00 | $6.00 | $54.00 |
| Card | 6 | $4.00 | $24.00 | $1.20 | $7.20 |
| **Total** | 29 | | **$271.00** | | **$103.20** |

- Stall fee: **$35.00**, so after the stall you keep 271 - 35 = **$236.00**.
- Profit after the cost of what you sold: 236 - 103.20 = **$132.80**.
- Hours: 8 (including making, travel, set-up and pack-down). Profit per hour: 132.80 / 8 = **$16.60**.

If your target is $20 an hour, this day falls short even though the sales total looks good. That comparison is the point of the sheet.

## 3. The cash check

```
Cash expected = Starting float + Cash sales
```

You start with $100.00 in the box and take $190.00 in cash; the rest, 271 - 190 = $81.00, is card payments. Expected cash in the box: 100 + 190 = **$290.00**. Count the box at the end of the day: if it holds $288.00, you have a $2.00 difference to look for.

## 4. Stock and restocking

```
Stock now = Stock before + Made - Sold - Lost or given away
Restock   = IF(Stock now <= Warning level, "Restock", "")
```

Example: you start with 30 soaps and 12 candles. After the sales above: soap 30 - 14 = **16** (warning level 10, fine); candles 12 - 9 = **3** (warning level 5, **Restock**). Before the next market you know exactly what to make.

## 5. Compare your markets

Keep one row per market day in a small table (market, date, sales, stall fee, profit, hours) and sort by profit per hour. After a season you see which markets pay and which only look busy. Note the weather, the footfall and the events around you; the same market can differ a lot from one weekend to the next.

## 6. Keep the numbers honest

- **Record on the day.** Tick marks on a paper sheet at the stall are fine; type them in the evening.
- **Count all the hours,** including making what you sold.
- **Do not guess the cost of an item;** work it out once from your receipts and update it when a supplier changes a price.
- **Never mix cash and card in one cell;** keep them apart so the cash check works.

## 7. Build it yourself or start from a finished file

Everything above is free to copy. If you would rather not build and test it, we made a ready-to-use workbook: three tabs (Start here, Records, Summary), large print, one day of market chosen on the Summary with the stall fee and what is left, each market and each product with stock and a "Restock" alert, plus a printable PDF with a tally sheet for the day, in Excel and Google Sheets. Fictional sample data is included and clears easily. No macros, no jargon. It was built with the help of AI tools, and its formulas were checked with automated tests against an independent calculation. It is a record-keeping tool, not tax, legal or financial advice.

[See the Market Stall & Craft Fair Tracker on Etsy](https://www.etsy.com/listing/4641816629)
