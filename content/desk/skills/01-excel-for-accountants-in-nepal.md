---
title: Excel for accountants in Nepal
section: skills
order: 1
summary: "The spreadsheet skills an accountant uses every week: a lakh and crore number format, SUMIFS and XLOOKUP for ledgers, pivot tables for ageing and sales, matching a bank statement or the IRD portal against the books, data validation, and keeping a workbook an auditor can follow."
act: Practice guide
refs: ["Practice guide"]
last_updated: 2026-12-03
last_verified: 2026-12-03
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft Excel function reference
    url: https://support.microsoft.com/excel
tags: [excel, spreadsheet, sumifs, xlookup, vlookup, pivot table, lakh format, number format, reconciliation, data validation, conditional formatting, power query]
related: [excel/practice/01-practical-workbooks-for-practice-in-nepal, desk/controls/01-cash-bank-and-petty-cash, desk/reporting/01-the-monthly-report-pack, desk/reporting/02-budget-and-cash-forecast]
---

## Key points

- Keep raw data in one flat table (one row per transaction, one column per field, no blank rows, no merged cells). Every report then comes from formulas or a pivot.
- Turn the data into an Excel Table (Ctrl T). Formulas and pivots grow with it.
- Never type a figure that can be calculated, and never paste values over formulas without saying so in the sheet.

## Lakh and crore format

Excel's default groups in thousands. For Nepali grouping (12,34,567) use this custom format (Format Cells, Custom):

```
[>=10000000]##\,##\,##\,##0;[>=100000]##\,##\,##0;##,##0
```

It covers positive figures up to 99 crore. For negatives, show them in a separate column or use conditional formatting for red.

## Formulas used every week

| Task | Formula pattern |
| --- | --- |
| Total of a ledger for a month | `=SUMIFS(Amount, Ledger, "Rent", Month, "Mangsir")` |
| Find a PAN or rate from a master list | `=XLOOKUP(A2, Master[Name], Master[PAN], "Not found")` |
| Older Excel without XLOOKUP | `=IFERROR(INDEX(Master[PAN], MATCH(A2, Master[Name], 0)), "Not found")` |
| Count unpaid bills of a party | `=COUNTIFS(Party, A2, Status, "Unpaid")` |
| Days outstanding | `=TODAY() - BillDate` |
| Ageing bucket | `=IFS(D2<=30,"0 to 30",D2<=60,"31 to 60",D2<=90,"61 to 90",TRUE,"Over 90")` |
| VAT from a VAT inclusive figure | `=ROUND(A2*13/113, 2)` |
| Clean imported text | `=TRIM(CLEAN(A2))`, then `=VALUE()` for numbers stored as text |

## Pivot tables

Use a pivot for sales by month and party, expenses by ledger, and receivables ageing (rows: party, columns: ageing bucket, values: amount). Refresh after each data paste. Group dates by month only if the dates are real dates, not text.

## Matching two lists

To reconcile the bank statement with the bank book, or the IRD TDS portal with the TDS ledger:

1. Put both lists in one sheet, each with a key column (cheque number, or date plus amount, or PAN plus amount).
2. In each list, use `=COUNTIFS(OtherList[Key], A2)` to flag items with no match.
3. Filter the zeros. Those are the reconciling items.
4. For duplicate amounts, add a running count to the key: `=A2 & "-" & COUNTIF(A$2:A2, A2)`.

## Data validation and checks

- Drop down lists for ledger names, parties and months (Data, Data Validation, List), so spellings do not split one ledger into three.
- A check cell at the top of each sheet: trial balance total difference, bank reconciliation difference, should be zero, coloured red when not.
- Lock formula cells and protect the sheet before sharing with the owner.

## Worked example

A client sends 1,800 sales invoices for Kartik as a CSV from the billing software. Convert to a Table, add a Month column with `=TEXT(Date,"mmm")` (or the BS month from a lookup table of BS month dates), and pivot by party. Then `SUMIFS` on the VAT column gives output VAT for the return, and a `COUNTIFS` on invoice number flags two numbers that appear twice. Both turn out to be cancelled bills recorded again.

## Practical tips

- Keep a BS to AD month table in the workbook (the Date converter in this app gives the start dates) and use XLOOKUP to tag each AD date with its BS month.
- Save one master workbook per client per year, with a sheet list on the first sheet.
- Learn Power Query once: it repeats the same clean up on every month's export with one Refresh.

## Common mistakes

- Numbers stored as text, so SUMIFS returns zero.
- VLOOKUP with the last argument left out, which finds the wrong match.
- Hard coded figures inside formulas, like `=A2*0.13`, with no note.
