---
title: "How to order a custom spreadsheet: what to prepare so it fits your business (Excel or Google Sheets)"
description: "A plain checklist for getting a spreadsheet built around your own numbers: what to write in your brief, how the tabs fit together, a worked sales-and-margin example and what a made-to-order file usually does not include."
permalink: /guides/custom-spreadsheet-made-to-order-excel-google-sheets/
layout_type: article
date: 2026-12-16
updated: 2026-12-16
faq:
  - q: "What should I put in the brief for a custom spreadsheet?"
    a: "Four things: what your business does, the questions you want the sheet to answer (for example profit by month or stock left), the lists you use (products, clients, channels) and whether you work in Excel or Google Sheets. A screenshot of your current file helps, with private data removed."
  - q: "How many tabs does a made-to-order spreadsheet need?"
    a: "Fewer than you think. A typical file has a Start here tab, one or two tabs where you type records, and one summary tab with a couple of charts. Keeping records in one place and calculating everything else from them avoids most errors."
  - q: "Excel or Google Sheets: which one should I choose?"
    a: "Pick the one you open every day. Both handle SUMIFS, drop-down lists and charts. Excel works offline and suits desktop use; Google Sheets is free, needs a Google account and is easier to share. The formulas in this guide work in both."
  - q: "Can a custom spreadsheet include macros or scripts?"
    a: "Not in the made-to-order file this guide refers to. It is built with formulas, drop-down lists and charts only, with no VBA, no Apps Script and no buttons. Most tracking needs do not require them."
  - q: "Will you type in my past records?"
    a: "No. The file comes with made-up sample rows so you can see how it works, and you clear them and type or paste your own records."
  - q: "Can the spreadsheet connect to my bank, shop or other software?"
    a: "No. Connections to other software, banks, apps or websites are not included. You enter or paste your records into the file."
  - q: "Does a custom spreadsheet calculate my taxes?"
    a: "No. It helps you track your own numbers, such as sales, costs and margin. It does not calculate taxes and it is not accounting or legal advice. Ask an accountant how your own taxes apply."
  - q: "How long does it take and can I ask for changes?"
    a: "For the made-to-order file linked below: we message you within 1 business day to confirm what the file will track, your file is ready to download within 5 days after that confirmation, and 2 rounds of changes are included within the agreed scope."
---

<p class="lead">A ready-made template never matches your business exactly: you sell different things, through different channels, and you want to see different numbers. A spreadsheet built around your own lists and questions fixes that. This guide shows how to write a brief, how the tabs fit together and what a worked example looks like, so you can build it yourself or order it with fewer back-and-forth messages.</p>

*Updated 16 December 2026. All figures below are made-up examples to show the arithmetic, not a forecast or a promise of income.*

## 1. Start from the questions, not the columns

Before you open a blank sheet, write down the 3 to 5 questions the file must answer. For example:

- How much did I sell this month, and through which channel?
- What is my profit per product after costs?
- Which product should I make more of?

Each question tells you which columns you need. If a column answers no question, leave it out.

## 2. The brief: four short answers

| Question | Example answer |
|---|---|
| What do you do and sell? | I sell candles and soap at markets and online. |
| What do you want to track? | Sales by product and channel, cost per item, profit and margin by month. |
| Excel or Google Sheets? | Google Sheets |
| What do you use today? | A screenshot of my current notebook page or file, private data removed. |

Add your own lists: products, clients, categories, channels. They become drop-down lists, so every entry is spelled the same way and the formulas can group them.

## 3. How the tabs fit together

| Tab | What it holds | Who types in it |
|---|---|---|
| `Start here` | A short legend: which cells you edit, which are calculated | nobody |
| `Sales` | One row per sale: date, product, channel, quantity, unit price, unit cost | you |
| `Lists` | Your products, channels and categories | you |
| `Summary` | Totals, margin by channel, one or two charts | nobody (calculated) |

A good rule: **one place to type, everything else calculated.** Mark the cells you type in with a colour (for example blue) and leave the rest alone.

## 4. Worked example: sales and margin by channel

Five rows in the `Sales` tab for one month:

| Product | Channel | Qty | Unit price | Unit cost |
|---|---|---|---|---|
| Candle small | Market | 20 | $12.00 | $4.50 |
| Candle large | Etsy | 10 | $24.00 | $9.00 |
| Soap | Market | 30 | $6.00 | $2.00 |
| Soap | Online | 15 | $6.50 | $2.00 |
| Candle small | Etsy | 8 | $12.00 | $4.50 |

Add two calculated columns: `Revenue = Qty x Unit price` and `Cost = Qty x Unit cost`. Then in the `Summary` tab:

```
Revenue for a channel = SUMIFS(Sales!$F:$F, Sales!$B:$B, A2)
Cost for a channel    = SUMIFS(Sales!$G:$G, Sales!$B:$B, A2)
Profit                = Revenue - Cost
Margin                = Profit / Revenue
```

| Channel | Revenue | Cost | Profit | Margin |
|---|---|---|---|---|
| Market | $420.00 | $150.00 | $270.00 | 64.3% |
| Etsy | $336.00 | $126.00 | $210.00 | 62.5% |
| Online | $97.50 | $30.00 | $67.50 | 69.2% |
| **Total** | **$853.50** | **$306.00** | **$547.50** | **64.1%** |

Revenue is amounts before any fee or tax, so the margin here is a margin on product cost only. If you want fees in the picture, add a column for them and subtract it in the same way.

## 5. Checks that keep a spreadsheet honest

- **Totals must agree.** The channel totals ($420.00 + $336.00 + $97.50) must equal the grand total ($853.50). A formula that checks this is worth one cell.
- **Test with a few rows by hand** before you trust the formulas on a full year.
- **No currency symbol inside the number.** Let the cell format show it, so any currency works.
- **Keep sample rows clearly marked** and clear them in one step before you start.

## 6. What a made-to-order spreadsheet usually does not include

To keep the price and the delivery time predictable, the scope is limited. For the file linked below, these are **not** included:

- macros, VBA, Apps Script or buttons;
- connections to other software, banks, apps or websites;
- typing in your past records for you;
- tax, accounting or legal advice.

If your project needs one of these, message first: we will tell you before you order whether it fits.

## 7. Build it yourself or have it made

Everything above is free to copy: the questions, the brief, the tab layout and the formulas. If you would rather not build and test it yourself, we make one file around your own answers: Excel (.xlsx) or Google Sheets, up to 4 tabs (a Start here tab, up to 2 tabs where you type your records and 1 summary or dashboard tab with up to 2 charts), drop-down lists with your own names, formulas checked before delivery, and made-up sample rows you can clear. We confirm the scope with you within 1 business day, the file is ready within 5 days after that, and 2 rounds of changes are included. It is a tracking tool, not accounting, tax or legal advice.

[See the made-to-order spreadsheet on Etsy](https://www.etsy.com/listing/4641518395)
