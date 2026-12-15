---
title: "How to price handmade products and track craft fair profit in Google Sheets or Excel"
description: "The formulas for the full cost of a handmade item, wholesale and retail price, what you keep per sales channel after fees, and profit per hour at a craft fair, with a worked candle example. Works in Google Sheets and Excel."
permalink: /guides/price-handmade-products-craft-fair-profit-google-sheets-excel/
layout_type: article
date: 2026-12-15
updated: 2026-12-15
faq:
  - q: "What costs should go into the price of a handmade item?"
    a: "Three things: the materials in one item (including jar, label and packaging), your own labour at an hourly rate you set, and a share of your overhead (tools, software, studio, supplies you cannot assign to one item). Leaving out labour is the most common mistake: the item looks profitable but you are working for free."
  - q: "How do I set a wholesale price and a retail price?"
    a: "Pick the margin you want on wholesale. Wholesale price = full cost / (1 - wholesale margin). Many makers then set retail at about twice the wholesale price, so a shop that buys from you can still keep half. Both numbers are choices you should check against your market, not rules."
  - q: "What is the difference between margin and markup?"
    a: "Markup is profit divided by cost; margin is profit divided by price. A $8 item sold at $16 has a 100% markup but a 50% margin. Use margin: it tells you how much of each sale you keep."
  - q: "How do I know whether a craft fair was worth it?"
    a: "Work out profit after the booth fee, travel, card fees and the materials you sold, then divide by all the hours you spent: making the stock you sold, setting up, selling and packing down. Compare that hourly figure with the pay you want for your time."
  - q: "How do I compare sales channels that charge different fees?"
    a: "Enter each channel's own fees: a percentage of the sale, a payment percentage and a fixed amount per sale. Subtract them and your full cost from the price. Always use the fees from your own statements, because platforms change them."
  - q: "How often should I update my prices?"
    a: "Whenever a main material changes price, and at least twice a year. If your materials sheet holds a cost per unit, the full cost of every recipe updates by itself."
  - q: "Does this work in both Google Sheets and Excel?"
    a: "Yes. The formulas in this guide (SUMPRODUCT, SUMIFS, IF, ROUND) work in Google Sheets and in Excel 2019 and later, including Microsoft 365."
  - q: "Does this calculate taxes?"
    a: "No. Profit here is before income tax and before sales tax or VAT. Ask an accountant how your own taxes apply."
---

<p class="lead">If you sell candles, soap, jewelry, crochet or prints, the question is not "what do other people charge?" but "what does this item really cost me, and what do I keep after fees?" A few formulas answer both. This guide gives you the full-cost formula, wholesale and retail prices, what you keep on each sales channel, and a profit-per-hour check for craft fairs, with a worked example you can copy.</p>

*Updated 15 December 2026. All figures below are made-up examples to show the arithmetic, not a forecast or a promise of income.*

## 1. The sheets to set up

| Sheet | One row per | Main columns |
|---|---|---|
| `Materials` | material | name, unit, cost per unit, stock in, stock out |
| `Recipes` | material used in one product | product, material, quantity per item |
| `Products` | product | name, minutes to make, materials cost, labour, overhead, full cost |
| `Settings` | (single cells) | hourly rate, wholesale margin, retail multiplier, overhead per item |
| `Sales` | product sold | date, product, channel, price, fees, shipping paid |
| `Events` | craft fair or market | date, booth fee, other costs, hours, revenue |

Keep every material's cost **per unit** (per gram, per jar, per label) in `Materials`. Then a recipe only needs quantities, and when a supplier raises a price you change one cell.

## 2. The full cost of one item

```
Materials cost = SUMPRODUCT( recipe quantities x cost per unit )
Labour         = minutes to make / 60 x your hourly rate
Overhead       = overhead per month / items made per month
Full cost      = Materials cost + Labour + Overhead
```

In the sheet, the materials cost of a product is a lookup for each recipe line: `=SUMPRODUCT((Recipes!$A$2:$A$600=A2)*Recipes!$C$2:$C$600*SUMIF(Materials!$A$2:$A$200,Recipes!$B$2:$B$600,Materials!$C$2:$C$200))`.

### Worked example: an 8 oz candle

| Line | Value | How |
|---|---|---|
| Wax, wick, fragrance, jar, label, box | $4.50 | sum of the recipe lines |
| Labour | $3.00 | 15 minutes at $12 an hour |
| Overhead | $0.50 | $100 a month over 200 items |
| **Full cost** | **$8.00** | 4.50 + 3.00 + 0.50 |

## 3. Wholesale and retail price

```
Wholesale price = Full cost / (1 - wholesale margin)
Retail price    = Wholesale price x retail multiplier
```

With a 30% wholesale margin and a retail multiplier of 2:

- Wholesale = 8.00 / (1 - 0.30) = **$11.43**
- Retail = 11.43 x 2 = $22.86, which you round to **$23**

Add a guard such as `=MAX(cost, price)` so a typo in the margin cell can never push the wholesale price below cost. Then test the price against your market: if similar items sell for $15, the answer may be a cheaper recipe, not a lower margin.

### Margin versus markup

At $23 retail with a full cost of $8.00, profit is $15.00 and the **margin is 65%** (15 / 23). The markup is 188% (15 / 8). Always quote margin: it is the share of each sale you keep.

### A price ladder

Put the price in a column from -30% to +30% in 10% steps and show the margin and your pay per hour at each step:

```
Price at step    = Retail x (1 + step)
Margin           = (Price - Full cost) / Price
Pay per hour     = (Price - Materials cost - Overhead) / (minutes / 60)
```

At $23 the pay per hour is (23.00 - 4.50 - 0.50) / 0.25 = **$72**; at -30% ($16.10) it is $44.40. The ladder shows how much a discount really costs you in pay, not just in percent.

## 4. What you keep on each sales channel

Each channel takes some mix of: a percentage of the sale, a payment percentage and a fixed amount per sale. Type those from **your own statements**; do not hard-code them, because they change.

```
Fees  = Price x (channel % + payment %) + fixed fee
Kept  = Price - Fees - Shipping you paid - Full cost
```

Example: a marketplace charging 6.5% + 3% + $0.20 on a $23 sale.

| Line | Value |
|---|---|
| Price | $23.00 |
| Fees | $2.39 (1.50 + 0.69 + 0.20) |
| Full cost | $8.00 |
| **Kept per sale** | **$12.61** |

To find the price that still gives you a target margin on that channel, solve for price: `=(Full cost + Fixed fee) / (1 - target margin - channel % - payment %)`. For a 50% margin: (8.00 + 0.20) / (1 - 0.50 - 0.095) = **$20.25**, which is lower than $23, so that channel is fine at your normal price. If it came out higher, you would either raise the price there or drop the channel.

## 5. Was the craft fair worth it?

One row per event in `Events`. Include **all** the hours.

| Line | Value | How |
|---|---|---|
| Items sold | 40 | |
| Revenue | $920.00 | 40 x $23 |
| Card fees | $27.60 | 3% of revenue |
| Materials used | $180.00 | 40 x $4.50 |
| Booth fee | $60.00 | |
| Travel and other | $40.00 | |
| **Profit before your time** | **$612.40** | 920 - 27.60 - 180 - 60 - 40 |
| Hours | 18 | 10 making (40 x 15 min), 8 selling and set-up |
| **Profit per hour** | **$34.02** | 612.40 / 18 |

Then a verdict, against the pay you want for your time (say $20 an hour):

```
=IF(profit_per_hour >= target_pay, "Worth it", "Rethink")
```

Here the fair is "Worth it". The same fair with 20 items sold would give (460 - 13.80 - 90 - 60 - 40) / 13 = $19.71 an hour: "Rethink". The number that decides it is the hourly figure, not the revenue.

## 6. Keep the numbers honest

- **One cost per unit, in one place.** Do not type material prices into recipes.
- **Count your labour.** Even if you pay yourself nothing today, the number shows whether the business could ever pay you.
- **Stock moves both ways.** Each batch you make takes materials out of stock; each supplier order adds them back. A "reorder" flag when stock falls below a minimum saves you a missed batch.
- **Check fees every quarter** against a real statement.

## 7. Build it yourself or start from a finished file

Everything above is free to copy. If you would rather not build and test it, we made a ready-to-use workbook that does all of this: a price builder with a price ladder and what you keep per channel, sales and craft fair tracking with a "Worth it / Rethink" verdict, products, recipes, materials stock and expenses, in Excel and Google Sheets. Fictional sample data is included and clears in a few clicks. It was built with the help of AI tools, and its formulas were checked with automated tests against an independent calculation. It is a pricing and tracking tool, not tax or financial advice.

[See the Craft Pricing Calculator Spreadsheet on Etsy](https://www.etsy.com/listing/4640689662)
