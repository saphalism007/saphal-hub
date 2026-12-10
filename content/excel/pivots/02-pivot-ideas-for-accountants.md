---
title: Pivot ideas for accountants and auditors
section: pivots
order: 2
summary: "Thirty ready pivot layouts for practice work: sales and purchase analysis, receivable and payable ageing, VAT and TDS checks, expense review, payroll, inventory, bank analysis, audit analytics such as weekend and round sum entries, and the exact fields to drag for each."
act: Microsoft Excel
refs: ["Intermediate"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Practice guide
    url: https://support.microsoft.com/excel
tags: [excel, pivot ideas, sales analysis, ageing, receivables, payables, vat reconciliation, tds reconciliation, expense analysis, payroll, inventory, journal entry testing, audit analytics, weekend entries, round sum, benford]
related: [excel/pivots/01-pivot-tables-start-to-finish, excel/practice/01-practical-workbooks-for-practice-in-nepal, audit/practice/03-working-papers-referencing-and-review]
---

## Key points

- Most pivots need two or three helper columns in the source data: Month (BS), Fiscal year, Ageing band, Weekday, Round flag. Add them to the Table once and every pivot can use them.
- Use Tabular Form with Repeat All Item Labels when the pivot result goes into a working paper.
- Double click any figure to see the rows behind it.

## Helper columns worth adding to any ledger export

| Column | Formula in the Table |
| --- | --- |
| BS month | `=XLOOKUP([@Date], BSMonth[Start], BSMonth[Label], , -1)` |
| Fiscal year | `=XLOOKUP([@Date], FY[Start], FY[Label], , -1)` |
| Weekday | `=TEXT([@Date],"ddd")` |
| Days outstanding | `=AsAt-[@Date]` |
| Ageing band | `=XLOOKUP([@Days], {0;31;61;91;181;366}, {"0 to 30";"31 to 60";"61 to 90";"91 to 180";"181 to 365";"Over 1 year"}, , -1)` |
| Round sum flag | `=IF(MOD([@Amount],10000)=0,"Round","")` |
| First digit | `=VALUE(LEFT(ABS([@Amount])))` |
| Size band | Group the Amount field in the pivot instead |

## Sales and revenue

| # | Question | Rows | Columns | Values | Filter or setting |
| --- | --- | --- | --- | --- | --- |
| 1 | Monthly sales trend | BS month | | Amount | |
| 2 | Top customers | Customer | | Amount, and Amount as % of Grand Total | Top 10 value filter, sort descending |
| 3 | Product by month | Product | BS month | Quantity | |
| 4 | Branch comparison | Branch | Fiscal year | Amount | % Difference From previous year |
| 5 | Average bill size | Customer | | Amount (Average), Bill No (Count) | |
| 6 | Year to date | BS month | | Amount as Running Total In month | |
| 7 | Credit notes by customer | Customer | | Amount | Filter Voucher type = Credit note |

## Receivables and payables

| # | Question | Rows | Columns | Values |
| --- | --- | --- | --- | --- |
| 8 | Receivable ageing | Customer | Ageing band | Balance |
| 9 | Payable ageing | Supplier | Ageing band | Balance |
| 10 | Customers with credit balances | Customer | | Balance, value filter less than 0 |
| 11 | Collection by month | BS month | Mode (cash, bank, wallet) | Receipt amount |

## VAT and TDS

| # | Question | Rows | Columns | Values |
| --- | --- | --- | --- | --- |
| 12 | VAT by month for the return | BS month | | Taxable, VAT |
| 13 | Purchases by supplier PAN (for annex checks) | PAN, Supplier | | Taxable, VAT, Bill count |
| 14 | TDS by nature and month | Nature (rent, service, interest) | BS month | TDS |
| 15 | TDS by deductee | PAN, Name | Nature | Gross, TDS |
| 16 | Bills without PAN | Supplier | | Amount, filter PAN = blank |

Compare 14 and 15 with the IRD TDS statement using `COUNTIFS` matching (see the practical workbooks article).

## Expenses

| # | Question | Rows | Columns | Values |
| --- | --- | --- | --- | --- |
| 17 | Expense by ledger and month | Ledger | BS month | Amount |
| 18 | Month on month change | Ledger | BS month | Amount as Difference From previous |
| 19 | Expense share of total | Ledger group, Ledger | | Amount as % of Parent Row Total |
| 20 | Spend per vendor in a ledger | Ledger, Vendor | | Amount, sort descending |

## Payroll and inventory

| # | Question | Rows | Columns | Values |
| --- | --- | --- | --- | --- |
| 21 | Salary cost by department | Department | BS month | Gross, SSF, TDS |
| 22 | Headcount trend | BS month | Department | Employee ID (Distinct Count, needs Data Model) |
| 23 | Slow moving stock | Item | | Last movement date (Max), Closing quantity |
| 24 | Stock movement summary | Item | Movement type (in, out) | Quantity |

## Audit analytics

| # | Test | Rows | Columns | Values | What to look for |
| --- | --- | --- | --- | --- | --- |
| 25 | Entries by user | Posted by | | Count, Amount | Unusual users posting large amounts |
| 26 | Weekend and holiday entries | Weekday | | Count, Amount | Saturday postings in a business closed on Saturday |
| 27 | Round sum entries | Round sum flag, Ledger | | Count, Amount | Many round amounts in expense ledgers |
| 28 | Entries after year end | Posting date grouped by month | | Amount | Back dated entries near closing |
| 29 | First digit test (Benford) | First digit | | Count, and Count as % of Column Total | Compare with the expected share (digit 1 about 30.1%, 9 about 4.6%) |
| 30 | Duplicate payments | Supplier, Amount | | Bill No (Count) | Value filter count greater than 1 |

For test 29, the expected share of first digit d is `=LOG10(1+1/d)`. Put it beside the pivot and compare. A large gap is a reason to look, not proof of anything.

## Practical tips

- Keep one data sheet and one sheet per pivot. Name the sheets by question ("Ageing", "TDS by nature").
- For a monthly pack, connect a BS month slicer to every pivot and copy the dashboard each month.
- When a client sends a new export, paste it over the Table data and Refresh All. Every pivot updates.
