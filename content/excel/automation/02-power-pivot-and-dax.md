---
title: Power Pivot, the Data Model and DAX
section: automation
order: 2
summary: "When one sheet is not enough: loading several tables into the Data Model, creating relationships, a date table with BS months and fiscal years, DAX measures for totals, ratios, year to date, prior year and distinct counts, and building pivots and CUBE formula reports on millions of rows."
act: Microsoft Excel
refs: ["Advanced"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft support, Power Pivot and DAX overview
    url: https://support.microsoft.com/excel
tags: [excel, power pivot, data model, dax, relationships, measures, calculated column, date table, calculate, sumx, distinctcount, totalytd, sameperiodlastyear, divide, star schema, cubevalue]
related: [excel/automation/01-power-query, excel/pivots/01-pivot-tables-start-to-finish, excel/functions/08-dynamic-arrays]
---

## Key points

- The Data Model stores tables inside the workbook in a compressed form. It handles millions of rows that would not fit on a sheet (a sheet holds 1,048,576 rows).
- Tables are joined by relationships instead of `VLOOKUP` columns. A fact table (transactions) links to lookup tables (parties, ledgers, dates).
- Calculations are measures written in DAX. A measure is defined once and works in any pivot layout.

## Turning it on

- Power Pivot is in Microsoft 365 and Excel 2016 and later on Windows. Enable it: File, Options, Add ins, Manage COM Add ins, tick Microsoft Power Pivot for Excel.
- On a Mac, the Data Model can be used through Power Query and pivots, but the Power Pivot window and DAX editing are not available.
- Add data: tick "Add this data to the Data Model" when creating a pivot, or in Power Query, Close and Load To, Add this data to the Data Model.

## A small star model for a trading business

| Table | Key | Columns |
| --- | --- | --- |
| Sales (fact) | | Date, BillNo, PartyID, ItemID, Qty, Amount, VAT |
| Party | PartyID | Name, PAN, Area, Type |
| Item | ItemID | Item, Group, Unit |
| Dates | Date | AD date, BS month, BS month number, Fiscal year, Quarter |

Power Pivot, Manage, Diagram View: drag Sales[PartyID] onto Party[PartyID], and so on. Each relationship runs one to many, from the lookup table to the fact table.

### The date table

Make a Table with one row per day covering the whole period, with the BS month and fiscal year for each AD date (from this app's calendar). Load it to the Data Model and mark it: Design, Mark as Date Table. Time functions such as year to date then work on fiscal years.

## Measures

In the Power Pivot window, click in the calculation area under a table, or in Excel: Power Pivot, Measures, New Measure.

```
Total Sales := SUM ( Sales[Amount] )
Total VAT := SUM ( Sales[VAT] )
Bills := DISTINCTCOUNT ( Sales[BillNo] )
Customers := DISTINCTCOUNT ( Sales[PartyID] )
Average Bill := DIVIDE ( [Total Sales], [Bills] )
Credit Sales := CALCULATE ( [Total Sales], Party[Type] = "Credit" )
Share of Total := DIVIDE ( [Total Sales], CALCULATE ( [Total Sales], ALL ( Party ) ) )
Sales YTD := TOTALYTD ( [Total Sales], Dates[Date], "7/15" )
Sales Prior Year := CALCULATE ( [Total Sales], SAMEPERIODLASTYEAR ( Dates[Date] ) )
Growth % := DIVIDE ( [Total Sales] - [Sales Prior Year], [Sales Prior Year] )
Gross Margin := SUMX ( Sales, Sales[Qty] * ( RELATED ( Item[Price] ) - RELATED ( Item[Cost] ) ) )
```

The year end argument `"7/15"` in `TOTALYTD` tells DAX the year ends on 15 July. The Nepali fiscal year end moves between about 15 and 16 July, so where exact BS years matter, use a measure on the fiscal year column instead:

```
Sales FYTD :=
CALCULATE ( [Total Sales],
    FILTER ( ALL ( Dates ),
        Dates[FiscalYear] = MAX ( Dates[FiscalYear] ) && Dates[Date] <= MAX ( Dates[Date] ) ) )
```

## Calculated columns versus measures

| Calculated column | Measure |
| --- | --- |
| Computed per row and stored | Computed when the pivot asks |
| Use for things you put on Rows, Columns or slicers (Ageing band, Size band) | Use for numbers in Values |
| `=Sales[Amount] - Sales[VAT]` | `=SUM(Sales[Amount])` |

Prefer measures. Calculated columns enlarge the file.

## Reports on the model

- Insert, PivotTable, From Data Model. Fields from every related table appear in one list.
- Convert a finished pivot to formulas: PivotTable Analyze, OLAP Tools, Convert to Formulas. Each cell becomes a `CUBEVALUE` formula you can move freely, which suits fixed format management reports.

```
=CUBEVALUE("ThisWorkbookDataModel", "[Measures].[Total Sales]", "[Dates].[Fiscal Year].&[2083/84]")
```

## Practical tips

- Load wide exports through Power Query and remove columns you do not need before they reach the model. Fewer columns, smaller file.
- Hide key columns (PartyID) from client tools so users pick names, not codes.
- Name measures in plain words: "Total Sales", "Bills", "Growth %".

## Common mistakes

- Relationships the wrong way or many to many by accident because a lookup table has duplicate keys. Remove duplicates in the lookup table first.
- Using `SUM` on a column from a lookup table without a relationship to the fact table. The pivot shows the same total in every row.
