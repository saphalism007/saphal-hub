---
title: Excel Tables and structured references
section: start
order: 3
summary: "Why every data list should be an Excel Table: it grows by itself, formulas fill down, pivots and charts pick up new rows, and formulas read as words. How to create, name and use Tables, total rows, slicers and structured references."
act: Microsoft Excel
refs: ["Beginner to intermediate"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft support, overview of Excel tables
    url: https://support.microsoft.com/excel
tags: [excel, table, ctrl t, structured reference, total row, slicer, calculated column, data list, flat file]
related: [excel/start/01-cells-references-and-formulas, excel/pivots/01-pivot-tables-start-to-finish, excel/automation/01-power-query]
---

## Key points

- Click anywhere in a list and press Ctrl T (Cmd T on a Mac). Tick "My table has headers".
- Name the Table at once (Table Design, Table Name), for example `Sales`, `Ledger`, `PartyMaster`.
- A formula typed in one row of a Table column fills the whole column. New rows pick it up.
- Pivots, charts, data validation lists and formulas that point at a Table extend themselves when rows are added.

## What a good data list looks like

Before making a Table, shape the data:

1. One header row, each heading unique and short.
2. One row per transaction, one column per field (Date, Bill No, Party, PAN, Ledger, Amount, VAT).
3. No blank rows or columns inside, no subtotals inside, no merged cells.
4. One kind of data per column: dates only in the date column, numbers only in the amount column.

## Structured references

Instead of `=SUM(D2:D500)` you write:

| Formula | Meaning |
| --- | --- |
| `=SUM(Sales[Amount])` | The whole Amount column, however long it grows |
| `=[@Amount]*13%` | Amount in the same row (inside the Table) |
| `=SUMIFS(Sales[Amount], Sales[Party], A2)` | Party wise total in a report |
| `=Sales[[#Totals],[Amount]]` | The value in the Total Row |
| `=ROWS(Sales)` | Number of data rows |
| `=Sales[#Headers]` | The header row |

Type `=SUM(Sales[` and Excel lists the columns. Press Tab to accept.

### Worked example: a purchase register

Table `Purchases` with columns Date, BillNo, Supplier, PAN, Taxable, VAT, Total.

| Column | Formula typed once |
| --- | --- |
| VAT | `=ROUND([@Taxable]*13%,2)` |
| Total | `=[@Taxable]+[@VAT]` |
| Month | `=TEXT([@Date],"yyyy-mm")` |
| Duplicate check | `=IF(COUNTIFS([Supplier],[@Supplier],[BillNo],[@BillNo])>1,"Duplicate","")` |

Paste next month's bills under the last row and every column calculates.

## Total Row

Table Design, tick Total Row. Each cell in the total row has a drop down for Sum, Average, Count, Max, Min and others. It uses `SUBTOTAL`, so when you filter the Table the total shows only the visible rows.

## Slicers

Table Design, Insert Slicer adds clickable filter buttons, for example by Supplier or Month. Good for a client who does not like filter arrows.

## When a Table is not suitable

- Dynamic array formulas such as `FILTER` and `SORT` cannot spill inside a Table. Put them outside.
- Shared workbooks in very old Excel versions do not allow Tables.
- To turn a Table back into a normal range: Table Design, Convert to Range. Formulas change back to cell addresses.

## Practical tips

- Freeze is not needed: Table headers replace the column letters when you scroll down.
- Ctrl Space inside a Table selects the column data only; press twice to include the header.
- Use one Table per kind of data and join them with `XLOOKUP` or Power Query, rather than one huge sheet with everything.

## Common mistakes

- Leaving the default names Table1, Table2. Formulas become hard to read.
- Typing a different formula in one cell of a calculated column. Excel flags it with a green triangle; fix it, do not ignore it.
