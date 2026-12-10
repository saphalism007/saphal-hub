---
title: Pivot tables start to finish
section: pivots
order: 1
summary: "Pivot tables from the first click to advanced use: preparing data, the four field areas, Value Field Settings, Show Values As (percent of total, running total, difference from), grouping dates and numbers, sorting and filtering, slicers and timelines, calculated fields, GETPIVOTDATA, the Data Model with distinct count, refreshing and layout for printing."
act: Microsoft Excel
refs: ["Beginner to advanced"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft support, create a PivotTable to analyze worksheet data
    url: https://support.microsoft.com/excel
tags: [excel, pivot table, pivottable, value field settings, show values as, percent of total, running total, group dates, slicer, timeline, calculated field, getpivotdata, data model, distinct count, refresh, report layout, tabular form, pivot chart]
related: [excel/pivots/02-pivot-ideas-for-accountants, excel/start/03-excel-tables-and-structured-references, excel/automation/02-power-pivot-and-dax]
---

## Key points

- A pivot table summarises a list in seconds without a single formula. Drag fields, see totals.
- Start from a clean Excel Table. Then new rows are picked up on Refresh.
- A pivot does not update by itself. Right click, Refresh, or Data, Refresh All (Ctrl Alt F5).

## Step 1: prepare the data

- One header row, unique headings, no blank headings.
- No blank rows, no subtotals, no merged cells.
- Dates as real dates, amounts as real numbers.
- Convert to a Table (Ctrl T) and name it.

## Step 2: insert the pivot

1. Click inside the Table.
2. Insert, PivotTable, From Table/Range. Choose New Worksheet. Tick "Add this data to the Data Model" only if you need distinct count or relationships (see below).
3. The PivotTable Fields pane opens on the right.

## Step 3: the four areas

| Area | Put here | Effect |
| --- | --- | --- |
| Rows | Party, Ledger, Month | One row per item |
| Columns | Month, Branch | One column per item (keep it short) |
| Values | Amount, Quantity | Sum, count, average |
| Filters | Fiscal year, Branch | A drop down above the pivot |

Drag a number field to Values and it sums. Drag a text field to Values and it counts.

## Value Field Settings

Click the field in Values, Value Field Settings:

- Summarize Values By: Sum, Count, Average, Max, Min, Product, Count Numbers, StdDev, Var.
- Number Format: set it here, not on the cells, so it survives refreshes.
- Custom Name: rename "Sum of Amount" to "Amount " (a trailing space avoids the clash with the source field name).

### Show Values As

The same tab turns totals into analysis:

| Option | Answers |
| --- | --- |
| % of Grand Total | Share of each item in the whole |
| % of Column Total | Share within each month |
| % of Parent Row Total | Share of each ledger within its group |
| Difference From (previous) | Change from last month |
| % Difference From (previous) | Growth over last month |
| Running Total In (Month) | Year to date |
| Rank Largest to Smallest | Position of each party |
| Index | Relative importance in a cross tab |

Add the Amount field to Values twice: once as Sum, once as % of Grand Total.

## Grouping

- Dates: right click a date in Rows, Group, tick Months, Quarters, Years. Excel groups by calendar months; for BS months add a BS Month column to the data and use that instead.
- Numbers: right click an amount in Rows, Group, set Starting at 0, Ending at 1000000, By 100000. Instant bands.
- Items: select several items with Ctrl, right click, Group, and rename the group ("Head office", "Branches").

If Group is greyed out, a cell in the field is blank or text. Fix the data.

## Sorting and filtering

- Click the arrow on Row Labels, More Sort Options, Descending by Sum of Amount.
- Value Filters, Top 10, to keep only the biggest 10 parties.
- Label Filters, Contains, for text matches.

## Slicers and timelines

PivotTable Analyze, Insert Slicer adds buttons for a field. Insert Timeline adds a date slider. Right click a slicer, Report Connections, to make one slicer drive several pivots on a dashboard.

## Calculated fields and items

PivotTable Analyze, Fields, Items and Sets, Calculated Field. Example: `GP = Sales - COGS`. A calculated field works on the summed values, so ratios are correct: `GP_pct = (Sales-COGS)/Sales`.

Calculated fields cannot use cell references or count rows. For anything complex, use the Data Model and a DAX measure.

## Layout for reading and printing

PivotTable Design:

- Report Layout, Show in Tabular Form: each row field in its own column.
- Report Layout, Repeat All Item Labels: no blank cells, so the pivot can be copied as a flat table.
- Subtotals, Do Not Show, if you want a clean list.
- Blank Rows, insert after each item for print.
- Grand Totals on or off for rows and columns.

Right click, PivotTable Options:

- Layout and Format: untick "Autofit column widths on update" so your widths stay.
- For empty cells show: 0.
- Data: tick "Refresh data when opening the file".

## GETPIVOTDATA

Type `=` and click a pivot cell. Excel writes `=GETPIVOTDATA("Amount",$A$3,"Ledger","Rent")`. It finds the value by its labels, so it still works when the pivot changes shape. Replace the typed "Rent" with a cell reference to build a fixed format report fed by a pivot. To turn this off: File, Options, Formulas, untick "Use GetPivotData functions for PivotTable references".

## Data Model, distinct count and several tables

Tick "Add this data to the Data Model" when creating the pivot, and:

- Value Field Settings shows Distinct Count: number of different parties, bills or PANs.
- Several Tables can be related (Data, Relationships), for example Sales to PartyMaster on PartyID, and used in one pivot without `VLOOKUP`.
- DAX measures give calculations a calculated field cannot. See the Power Pivot article.

## Pivot charts

PivotTable Analyze, PivotChart. The chart follows the pivot's filters and slicers. Keep it simple: a column chart for months, a bar chart for top parties.

## Show Details

Double click any number in a pivot and Excel opens a new sheet with the rows behind it. Use it to answer "what makes up this figure" during a review. Delete the sheet after.

## Practical tips

- Change Data Source (PivotTable Analyze) when the pivot was built on a fixed range. Point it to the Table name.
- Several pivots built from the same source share one cache, which keeps the file small. Copy an existing pivot and change its fields rather than inserting a fresh one.
- Ctrl Alt F5 refreshes every pivot and query in the workbook.

## Common mistakes

- Count of Amount instead of Sum of Amount. Some amounts are text or blank. Fix the data and change the summary to Sum.
- Adding new data below a fixed range and forgetting to change the source. The pivot misses the new rows without any warning.
- Typing over pivot cells. A refresh wipes the typing. Do adjustments in the source data or in cells beside the pivot.
