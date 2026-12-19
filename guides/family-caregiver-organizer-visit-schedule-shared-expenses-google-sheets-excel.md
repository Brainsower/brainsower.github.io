---
title: "Family caregiver organizer: a visit schedule and shared expenses in Google Sheets or Excel"
description: "How siblings and relatives can share the care of a parent with a spreadsheet: who visits when, appointments, who paid what and who owes whom, with a worked example. Works in Google Sheets and Excel."
permalink: /guides/family-caregiver-organizer-visit-schedule-shared-expenses-google-sheets-excel/
layout_type: article
date: 2026-12-16
updated: 2026-12-16
faq:
  - q: "How do we stop the group text from becoming the organizer?"
    a: "Put the plan in one shared sheet and keep the chat for conversation. One row per visit, errand, appointment or payment, with a date, the person in charge and a Done? column. Anyone can see at a glance what is still to do."
  - q: "How do we split the costs between siblings fairly?"
    a: "Add up what everyone paid. Fair share = total / number of people who share the costs. Balance = what a person paid - fair share. A positive balance means they are owed money; a negative one means they owe it. The balances always add up to zero."
  - q: "What if one relative does not share the costs?"
    a: "Mark each person as sharing or not sharing, and divide the total only among those who share. Someone who does not share still shows what they paid, but no share is charged to them."
  - q: "How do I see how long since the last visit?"
    a: "Days since the last visit = today - the date of the latest visit. With a lookup on the visit dates (MAXIFS in recent versions, or a sorted table), the sheet shows who has not been for a while."
  - q: "Where do I keep useful phone numbers?"
    a: "On their own small table: name, what they are for (for example the neighbour with a spare key, the taxi firm, the building manager) and the phone number. Keep it on a page you can print and leave at the person's home."
  - q: "Can it be printed?"
    a: "Yes. A weekly schedule showing who comes in the morning, afternoon or evening, and a table of appointments with a Ride booked? column, print well and are useful at the person's home."
  - q: "Does this work in both Google Sheets and Excel?"
    a: "Yes. The formulas in this guide (SUMIFS, COUNTIFS, IF) work in Google Sheets and in Excel 2019 and later, including Microsoft 365."
  - q: "Is this professional advice?"
    a: "No. It is an organizing tool for logistics: who does what and who paid what. For any professional matter, ask a qualified person."
---

<p class="lead">When several people help look after a parent or relative, most of the stress is not the tasks but the coordination: who is coming on Thursday, who paid for the taxi, who still has to call about the paperwork. A shared sheet replaces the group text with one plan that everyone sees. This guide gives you the layout, the formulas and a worked example for sharing costs fairly.</p>

*Updated 16 December 2026. All figures below are made-up examples to show the arithmetic.*

## 1. The sheets to set up

| Sheet | One row per | Main columns |
|---|---|---|
| `Records` | visit, errand, appointment, call or payment | date, time, type, who, details, amount, Done? |
| `People` | helper | name, shares the costs? (Yes/No); and a small table of useful contacts |
| `Summary` | (formulas) | the year, month by month, each person: visits, errands, appointments, paid, fair share, balance |

Type values in the same way every time (a drop-down for the type and the name). The type list can be: Appointment, Visit / shift, Errand / shopping, Paperwork / call, Cost paid.

## 2. Who does what

Add a **Done?** column. A row shows "To do" until someone types "Yes". Filter on "To do" and sort by date: that is the list of what is still open.

For each helper, count what they handled in the month:

```
Visits = COUNTIFS(Type, "Visit / shift", Who, name, Date, ">="&Start, Date, "<="&End)
```

## 3. Days since the last visit

```
Days since last visit = TODAY() - latest visit date
```

If the last visit was on 9 December and today is 15 December, it is **6 days**. Showing this number next to each person's name makes a long gap obvious without anyone having to ask.

## 4. Sharing the costs

One row for each cost paid, with the name of the person who paid and the amount.

```
Total        = SUMIFS(Amount, Type, "Cost paid", Date in the period)
Fair share   = Total / Number of people who share the costs
Balance      = Paid by the person - Fair share
```

### Worked example: one month, three siblings

| Person | Paid | Fair share | Balance | Meaning |
|---|---|---|---|---|
| Ana | $120.00 | $55.00 | **+$65.00** | is owed $65.00 |
| Ben | $45.00 | $55.00 | **-$10.00** | owes $10.00 |
| Cleo | $0.00 | $55.00 | **-$55.00** | owes $55.00 |
| **Total** | **$165.00** | | **$0.00** | |

Total = 120 + 45 + 0 = $165.00; fair share = 165 / 3 = $55.00. Cleo pays $55.00 to Ana, and Ben pays $10.00 to Ana: Ana is repaid in full (65 = 55 + 10). Check that the balances add up to zero; if they do not, a row is missing or typed twice.

If Cleo does not share the costs, the fair share becomes 165 / 2 = $82.50: Ana +$37.50, Ben -$37.50, Cleo $0.00.

## 5. Keep the numbers honest

- **Write down a cost the day you pay it,** and keep the receipt.
- **Agree on what is shared** (for example taxis and groceries) before you start, so there is no argument about a single row.
- **Review the balances once a month** and settle them: a small balance repeated every month is easier to pay than a large one at year end.
- **Keep it simple.** Three or four columns that everyone fills in are better than a perfect sheet nobody opens.

## 6. Build it yourself or start from a finished file

Everything above is free to copy. If you would rather not build and test it, we made a ready-to-use workbook: three tabs (Start here, Records, Summary), large print, the visits and errands of each helper, the shared costs with "owed" or "to pay" for each person, and printable PDF sheets for the weekly schedule, appointments with a Ride booked? column, shared expenses and contacts. Fictional sample data is included and clears easily. It was built with the help of AI tools, and its formulas were checked with automated tests against an independent calculation. It is an organizing tool only, not professional advice.

[See the Family Caregiver Organizer on Etsy](https://www.etsy.com/listing/4643968381)
