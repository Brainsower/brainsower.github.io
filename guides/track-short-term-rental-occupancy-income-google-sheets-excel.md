---
title: "How to track short-term rental occupancy and income in Google Sheets or Excel"
description: "The exact formulas for occupancy, ADR, RevPAR and net profit, a worked monthly example, a cleaning schedule that flags same-day turnovers, and the columns to set up. Works in Google Sheets and Excel."
permalink: /guides/track-short-term-rental-occupancy-income-google-sheets-excel/
layout_type: article
date: 2026-12-15
updated: 2026-12-15
faq:
  - q: "What is a good occupancy rate for a short-term rental?"
    a: "It depends on your market, season and price, so there is no single number to aim for. Track your own occupancy month by month and compare it with the same month last year. A higher rate is not always better: if you are always full, your nightly rate may be too low."
  - q: "What is the difference between ADR and RevPAR?"
    a: "ADR (average daily rate) is rent divided by nights actually booked. RevPAR (revenue per available night) is rent divided by all nights available, so it also reflects empty nights. RevPAR equals ADR multiplied by occupancy, which makes it the best single number for comparing months or properties."
  - q: "Should cleaning fees count as income?"
    a: "Track them separately from rent. The cleaning fee a guest pays is revenue; what you pay the cleaner is a cost. Keeping rent and cleaning fees in separate columns keeps ADR honest and lets you see whether the fee covers the real cost."
  - q: "How do I count nights for a stay that spans two months?"
    a: "Count only the nights that fall inside each month. A stay from 28 May to 3 June is 4 nights in May and 2 nights in June. The occupancy formula in this guide does this automatically by clipping each stay to the month start and end."
  - q: "How do I avoid double bookings across several calendars?"
    a: "Log every stay in one booking table, whatever the source, with a property column. A check that counts overlapping stays for the same property flags a conflict as soon as you enter the second one. Most calendars can also import another calendar through an iCal link."
  - q: "Does this work in both Google Sheets and Excel?"
    a: "Yes. Every formula in this guide (SUMPRODUCT, COUNTIFS, MINIFS, IF) works in Google Sheets and in Excel 2019 and later, including Microsoft 365. Older Excel versions lack MINIFS."
  - q: "Does the spreadsheet calculate taxes?"
    a: "No. Net profit here is revenue minus fees and costs before income tax and before local occupancy taxes. Ask an accountant how your own taxes apply."
---

<p class="lead">You do not need special software to know how your rental is doing. One booking table and about six formulas give you occupancy, average nightly rate, revenue per available night and net profit, per month and per property. This guide gives you the formulas, a worked example with numbers, a cleaning schedule that catches same-day turnovers, and the list of columns to set up.</p>

*Updated 15 December 2026. All figures below are made-up examples to show the arithmetic, not a forecast or a promise of income.*

## 1. The columns to set up

Make one sheet called `Bookings` with **one row per stay**. Do not mix months or properties in separate tabs: one table is what lets the formulas work.

| Column | Name | What goes in it |
|---|---|---|
| A | Stay ID | A running number |
| B | Property | A short name, spelled the same way every time |
| C | Check-in | A real date (not text) |
| D | Check-out | A real date, the day the guest leaves |
| E | Nights | `=D2-C2` |
| F | Channel | Where the booking came from (direct, a booking site, a friend) |
| G | Status | `Confirmed` or `Cancelled`. Never delete a cancellation |
| H | Rent | Total nightly rent for the stay, before fees |
| I | Cleaning fee charged | What the guest paid for cleaning |
| J | Channel fee | What the booking site kept (or `=(H2+I2)*fee%`) |
| K | Net payout | `=H2+I2-J2` |
| L | Cleaning cost | What you pay your cleaner for this stay |

Add a second sheet `Expenses` with date, property (or "All"), category (utilities, supplies, software, repairs, insurance) and amount. Add a small `Settings` sheet with your property names and one cell holding the **nights available** in each month.

Name the ranges (for example `Prop` for `Bookings!B2:B500`) or use fixed ranges such as `$B$2:$B$500`. The formulas below use fixed ranges.

## 2. The four numbers that matter

Put a month start date in cell `A1` of a `Dashboard` sheet (for example `2026-06-01`) and a property name in `B1`. Then define:

- `SOM` = `$A$1` (start of month)
- `EOM` = `EOMONTH($A$1,0)` (last day of the month)
- **Nights available** = `EOM - SOM + 1` (30 for June)

### Nights booked in the month

This counts only the nights that fall inside the month, even when a stay starts in the previous month or ends in the next:

```
=SUMPRODUCT(
  (Bookings!$B$2:$B$500=$B$1)
  *(Bookings!$G$2:$G$500="Confirmed")
  *(Bookings!$C$2:$C$500<=EOMONTH($A$1,0))
  *(Bookings!$D$2:$D$500>$A$1)
  *( (Bookings!$D$2:$D$500<EOMONTH($A$1,0)+1)*Bookings!$D$2:$D$500
    +(Bookings!$D$2:$D$500>=EOMONTH($A$1,0)+1)*(EOMONTH($A$1,0)+1)
    -(Bookings!$C$2:$C$500>$A$1)*Bookings!$C$2:$C$500
    -(Bookings!$C$2:$C$500<=$A$1)*$A$1 )
)
```

Call the result `NightsBooked`. The last bracket is "the earlier of check-out and the first of next month, minus the later of check-in and the first of this month". Blank rows count as zero.

### Occupancy

```
Occupancy = NightsBooked / NightsAvailable
```

### ADR (average daily rate)

```
ADR = Rent for the month / NightsBooked
```

Use rent only, without the cleaning fee, so ADR reflects your nightly price. For a simple version, sum column H for stays that start in the month: `=SUMIFS(Bookings!$H$2:$H$500, Bookings!$B$2:$B$500,$B$1, Bookings!$G$2:$G$500,"Confirmed", Bookings!$C$2:$C$500,">="&$A$1, Bookings!$C$2:$C$500,"<="&EOMONTH($A$1,0))`. If your stays often straddle two months, split the rent per night instead (rent divided by nights, times nights inside the month).

### RevPAR (revenue per available night)

```
RevPAR = Rent for the month / NightsAvailable
       = ADR x Occupancy
```

RevPAR is the one number that goes up when you raise your rate or fill more nights, and goes down if either slips. It is the fairest way to compare two properties of different size or two months of different length.

### Net profit

```
Net payout     = Rent + Cleaning fees charged - Channel fees
Net profit     = Net payout - Cleaning costs - Other expenses
Profit margin  = Net profit / (Rent + Cleaning fees charged)
```

Sum each column with `SUMIFS` on property and month, as above, and sum `Expenses` for the same property and month. Mortgage, rent and income tax are up to you: add them as an expense category if you want a true bottom line, or leave them out and call the result "operating profit".

## 3. A worked example: one property, June (30 nights)

| Item | Value | How |
|---|---|---|
| Stays | 6 | count of confirmed stays |
| Nights booked | 21 | from the formula above |
| Nights available | 30 | 1 to 30 June |
| **Occupancy** | **70%** | 21 / 30 |
| Rent | $2,940 | 21 nights at $140 |
| **ADR** | **$140** | 2,940 / 21 |
| **RevPAR** | **$98** | 2,940 / 30, which is also 140 x 70% |
| Cleaning fees charged | $360 | 6 stays at $60 |
| Channel fees | $99 | 3% of (2,940 + 360) |
| Net payout | $3,201 | 2,940 + 360 - 99 |
| Cleaning costs paid | $300 | 6 cleanings at $50 |
| Other expenses | $450 | utilities, supplies, software |
| **Net profit** | **$2,451** | 3,201 - 300 - 450 |
| Profit margin | 74% | 2,451 / 3,300 |

Two things this example shows. First, **70% occupancy at $140 beats 83% at $110**: 21 x 140 = $2,940, while 25 x 110 = $2,750, with four more nights of cleaning and wear. Second, RevPAR ($98) is lower than ADR ($140) because nine nights were empty. Watching only the nightly rate would hide that.

## 4. The cleaning schedule

Cleaning is a schedule problem: every check-out creates a job, and the deadline is the **next check-in at the same property**. Add these columns to the right of the bookings table (or in a `Turnovers` sheet that repeats check-out and property):

| Column | Name | Formula (row 2) |
|---|---|---|
| M | Next check-in | `=IF(G2<>"Confirmed","",IF(COUNTIFS($B$2:$B$500,B2,$G$2:$G$500,"Confirmed",$C$2:$C$500,">="&D2)=0,"none",MINIFS($C$2:$C$500,$B$2:$B$500,B2,$G$2:$G$500,"Confirmed",$C$2:$C$500,">="&D2)))` |
| N | Days to clean | `=IF(OR(M2="",M2="none"),"",M2-D2)` |
| O | Flag | `=IF(N2="","",IF(N2=0,"SAME-DAY",IF(N2=1,"Next day","OK")))` |

How it works: for each confirmed stay it looks for the earliest confirmed check-in at the same property on or after this check-out date. A gap of 0 days means the guest leaves and the next one arrives the same day, so the cleaner has a few hours. A gap of 1 is tight. Anything else is comfortable.

To get the week's work for your cleaner, filter or sort by check-out date and send them the property, the check-out date, the next check-in date and the flag. Add a `Cleaner` column and a `Done` checkbox if you work with more than one person.

Two practical rules: always give a same-day turnover to your most reliable cleaner, and log the real cleaning cost per stay in column L so your net profit is true, not estimated.

## 5. Keep the numbers honest

- **Real dates only.** If a date is left-aligned in the cell, it is text and the formulas will silently ignore it. Re-enter it or use `DATEVALUE`.
- **Never delete a cancelled stay.** Set `Status` to `Cancelled` so occupancy ignores it but you still see how often it happens.
- **One spelling per property.** "Beach House" and "Beach house " are two different properties to a formula. Use a drop-down list (Data validation) fed from the `Settings` sheet.
- **Check for overlaps.** In a spare column: `=IF(G2="Confirmed",IF(COUNTIFS($B$2:$B$500,B2,$G$2:$G$500,"Confirmed",$C$2:$C$500,"<"&D2,$D$2:$D$500,">"&C2)>1,"OVERLAP","ok"),"")`. Any "OVERLAP" row is two stays that share a night at the same property.
- **Update weekly.** Five minutes every Monday is enough to keep the dashboard useful.

## 6. Build it yourself or start from a finished file

Everything above is free to copy. If you would rather not build and test the layout yourself, we made a ready-to-use workbook that does all of this: bookings log, monthly dashboard, cleaning schedule, expenses and a seasonal pricing sheet, for 1 to 10 properties, in Excel and Google Sheets. Sample data is included and clears in one step. It was built with the help of AI tools, and every formula was checked against an independent calculation. It is a tracking tool, not tax or legal advice.

[See the Short-Term Rental Host Workbook on Etsy](https://www.etsy.com/listing/4640654427)
