---
title: Build a dashboard that updates itself
section: automation
order: 5
summary: "A step by step build of a management dashboard that refreshes from the month's exports with one click or on a schedule: folder query, Data Model, measures, pivots and charts on one sheet, slicers and a timeline, KPI cards pulled with GETPIVOTDATA or CUBEVALUE, refresh on open, a refresh button, a scheduled cloud refresh, and a PDF that is emailed on its own."
act: Microsoft Excel
refs: ["Advanced"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft support, Excel help and learning
    url: https://support.microsoft.com/excel
  - label: Microsoft Learn, Office Scripts in Excel
    url: https://learn.microsoft.com/office/dev/scripts/
tags: [excel, dashboard, automation, power query, data model, pivot, slicer, timeline, getpivotdata, cubevalue, kpi, refresh, office scripts, power automate, vba, mis]
related: [excel/automation/01-power-query, excel/automation/02-power-pivot-and-dax, excel/automation/03-macros-and-vba, excel/automation/06-monthly-reporting-pipeline, excel/pivots/02-pivot-ideas-for-accountants]
---

## Key points

- A dashboard that updates itself has three layers kept apart: data (Power Query), model (Data Model and measures) and view (one sheet of pivots, charts and KPI cards). Nobody types into the view.
- New data arrives as files in a folder. Refresh All pulls them in, recalculates every measure and redraws every chart. Nothing is copied and pasted.
- Refresh can be one click, automatic when the file opens, every few minutes, or scheduled in the cloud with an Office Script and Power Automate.
- Keep the build in this order: folder, query, model, measures, pivots, KPI cards, slicers, refresh, distribution. Skipping ahead is what makes dashboards fragile.

## What we will build

A monthly sales and collections dashboard for a trading client. It shows:

| Area | What it shows | Built with |
| --- | --- | --- |
| KPI cards | Sales this month, sales year to date, growth against last year, collections, debtors days | Measures, GETPIVOTDATA or CUBEVALUE |
| Trend | Monthly sales for this fiscal year against last year | Pivot chart, line |
| Mix | Sales by product group | Pivot chart, bar |
| Top parties | Ten largest customers this year | Pivot with Top 10 filter |
| Ageing | Receivables by band | Pivot from the debtors query |
| Filters | Branch, salesperson, month | Slicers and a timeline joined to every pivot |

## Step 1: one folder for the data

Create a folder with three subfolders: `Sales`, `Receipts`, `Masters`. Each month, save the software export into `Sales` and `Receipts` with any name. Masters holds the party list, the item list and a calendar sheet with the fiscal year and BS month for each date.

The rule: the dashboard reads the folder, never a single file. Adding a month means adding a file.

## Step 2: query the folder

1. Data, Get Data, From File, From Folder. Pick `Sales`. Choose Combine and Transform.
2. In the sample file query, do the cleaning once: remove the title rows, use the first row as headers, set types (Date, Text, Decimal), trim text, remove blank rows.
3. Back in the combined query, remove the `Source.Name` column unless you want the file name for an audit trail.
4. Close and Load To, Only Create Connection, and tick Add this data to the Data Model.
5. Repeat for `Receipts`. Load the masters the same way.

Now each future month only needs the file dropped into the folder. The steps run on it at refresh.

:::tip Name the queries
Rename them `Sales`, `Receipts`, `Party`, `Item`, `Calendar`. The names show in every pivot field list, so short plain names save time for months.
:::

## Step 3: the model

Open Data, Manage Data Model (Power Pivot), Diagram View. Drag to join:

- `Sales[PartyCode]` to `Party[PartyCode]`
- `Sales[ItemCode]` to `Item[ItemCode]`
- `Sales[Date]` and `Receipts[Date]` to `Calendar[Date]`

Mark `Calendar` as the date table (Design, Mark as Date Table). The calendar is what allows a Nepali fiscal year: add columns `FY` (for example 2083/84), `BS Month` and `BS Month No`, starting from 1 Shrawan. Take the start dates from the Nepali calendar in this app.

## Step 4: measures

In the Power Pivot window, in the area under the `Sales` table, write measures. Plain sums first, then the rest build on them.

```
Sales := SUM ( Sales[Amount] )
Collections := SUM ( Receipts[Amount] )
Sales LY := CALCULATE ( [Sales], SAMEPERIODLASTYEAR ( Calendar[Date] ) )
Growth % := DIVIDE ( [Sales] - [Sales LY], [Sales LY] )
Sales FYTD := CALCULATE ( [Sales], DATESYTD ( Calendar[Date], "7/16" ) )
```

The `"7/16"` year end tells DAX that the year ends on 16 July, so the year to date restarts each Shrawan. Check the date for each fiscal year: 1 Shrawan falls on 16 or 17 July. Where it moves, use a fiscal year column from the calendar instead:

```
Sales FYTD := CALCULATE ( [Sales], FILTER ( ALL ( Calendar ), Calendar[FY] = MAX ( Calendar[FY] ) && Calendar[Date] <= MAX ( Calendar[Date] ) ) )
```

## Step 5: the view sheet

1. Insert a new sheet called `Dashboard`. Turn off gridlines (View, untick Gridlines) and set a light fill.
2. Insert, PivotTable, From Data Model, on a hidden helper sheet called `Calc`. Build one pivot for each chart: months by `[Sales]` and `[Sales LY]`, product group by `[Sales]`, party by `[Sales]` with a Top 10 filter.
3. Select each pivot, PivotTable Analyze, PivotChart. Cut the chart and paste it on `Dashboard`. Remove field buttons (right click, Hide All Field Buttons on Chart).
4. Line up the charts with Alt held while dragging, which snaps them to cell edges.

Keeping the pivots on `Calc` and only charts and cards on `Dashboard` stops anyone from breaking the layout.

## Step 6: KPI cards

A KPI card is a shape or a cell with a large number. Two ways to fill it:

**From a pivot:** type `=` in the card cell and click the value in a pivot. Excel writes a GETPIVOTDATA formula:

```
=GETPIVOTDATA("[Measures].[Sales]",Calc!$A$3)
```

**Straight from the model,** with no pivot at all:

```
=CUBEVALUE("ThisWorkbookDataModel","[Measures].[Sales FYTD]",Slicer_Branch)
```

The last argument passes the slicer selection, so the card follows the filters. For a text label on a shape, select the shape, click in the formula bar, type `=` and click the cell.

Formatting a card: Format Cells, Custom, `#,##,##0` for lakh grouping, or `0.0,,"M"` style formats for compact figures. A small arrow made from conditional formatting icon sets shows growth up or down; avoid typed arrow characters.

## Step 7: slicers and a timeline

1. Click any pivot, PivotTable Analyze, Insert Slicer: Branch, Salesperson.
2. Insert Timeline: Calendar Date. Set it to Months.
3. Right click each slicer, Report Connections, tick every pivot. Now one click filters the whole page.

## Step 8: make it refresh by itself

Pick what suits the client:

| Way | How | Good for |
| --- | --- | --- |
| One click | Data, Refresh All (Ctrl Alt F5 on Windows) | Anyone, any version |
| On open | Data, Queries and Connections, right click each query, Properties, tick Refresh data when opening the file | Monthly packs opened by managers |
| Every few minutes | Same Properties box, Refresh every n minutes | A file kept open on a screen |
| Button | A shape with a macro (below) | Users who should not see the ribbon |
| Scheduled in the cloud | Office Script plus Power Automate (below) | Files on OneDrive or SharePoint, no one at the desk |

The button macro, in a standard module:

```vba
Sub RefreshDashboard()
    Application.ScreenUpdating = False
    ThisWorkbook.RefreshAll
    Application.CalculateUntilAsyncQueriesDone
    ThisWorkbook.Worksheets("Dashboard").Range("B2").Value = "Refreshed " & Format(Now, "d mmm yyyy h:mm")
    Application.ScreenUpdating = True
End Sub
```

Turn off Enable background refresh in each query's properties, or the macro carries on before the data arrives.

## Step 9: send it without touching it

**Desktop, by macro:** export the dashboard to PDF and draft the email in Outlook.

```vba
Sub SendDashboard()
    Dim f As String
    RefreshDashboard
    f = ThisWorkbook.Path & "\Dashboard " & Format(Date, "yyyy-mm-dd") & ".pdf"
    ThisWorkbook.Worksheets("Dashboard").ExportAsFixedFormat Type:=xlTypePDF, Filename:=f
    With CreateObject("Outlook.Application").CreateItem(0)
        .To = "manager@example.com"
        .Subject = "Sales dashboard " & Format(Date, "d mmm yyyy")
        .Body = "Please find the dashboard attached."
        .Attachments.Add f
        .Display   ' review, then press Send
    End With
End Sub
```

`.Display` opens the draft for review. Change it to `.Send` only once the output has been right for a few months.

**Cloud, on a schedule:** save the workbook on OneDrive or SharePoint. Automate tab, New Script:

```ts
function main(workbook: ExcelScript.Workbook) {
  workbook.refreshAllDataConnections();
  workbook.getWorksheet("Dashboard").getRange("B2").setValue("Refreshed " + new Date().toLocaleString());
}
```

Then in Power Automate: Scheduled cloud flow, every Monday at 8:00, action Run script (Excel Online Business) on this file, then Send an email with a link to the file. Data Model queries that read local folders cannot refresh in the cloud; for a cloud schedule, point the queries at a SharePoint folder instead.

:::note Version check
Power Query and the Data Model need Excel 2016 or later on Windows. On a Mac, Microsoft 365 has Power Query but not Power Pivot, so build the model on Windows. Office Scripts need a Microsoft 365 business licence and a file in OneDrive or SharePoint.
:::

## Worked example: monthly routine after the build

1. Save the Mangsir sales and receipts exports into the two folders.
2. Open the dashboard. It refreshes on open.
3. Click the Mangsir block on the timeline.
4. Click Send dashboard. Review the draft email and send.

Total time: a few minutes, the same every month, with the same formulas every time.

## Practical tips

- Put a Refreshed stamp and the last date in the data on the dashboard. Readers should always know how current the figures are.
- Keep a `Checks` sheet: total sales in the model against the total in the software report. A dashboard nobody can tie back is not used for long.
- Use one accent colour and grey for everything else. Highlight only what needs a decision.
- Save as `.xlsm` only if you used macros; otherwise `.xlsx`.

## Common mistakes

- Building charts straight from typed data, so next month is a rebuild.
- Pivots on separate caches, so a slicer only filters some of them. Build them all from the Data Model.
- Background refresh left on, so a macro exports a PDF of last month's numbers.
- No date table, so year to date and last year measures give wrong or blank results.
