---
title: "Power Query: clean and combine data once, refresh forever"
section: automation
order: 1
summary: "Power Query in practice: importing from Excel, CSV, PDF and folders, the steps that clean an export (headers, types, split, trim, fill down, unpivot), merging tables like a lookup, appending months, combining every file in a folder, parameters, and refreshing a monthly report with one click. With M code you can paste."
act: Microsoft Excel
refs: ["Intermediate to advanced"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft support, Power Query for Excel help
    url: https://support.microsoft.com/excel
tags: [excel, power query, get and transform, m code, import csv, import pdf, folder, combine files, append, merge, unpivot, fill down, data cleaning, refresh, automation, bank statement]
related: [excel/automation/02-power-pivot-and-dax, excel/functions/04-text-functions, excel/practice/01-practical-workbooks-for-practice-in-nepal]
---

## Key points

- Power Query records each cleaning step. Next month, drop in the new file and click Refresh; the same steps run again.
- It lives on the Data tab, Get and Transform Data. Available in Excel 2016 and later on Windows, and in Microsoft 365 on the Mac (with some connectors missing).
- The source file is never changed. Power Query loads a clean copy into a Table, a pivot or the Data Model.

## The four step habit

1. Get Data: From Table/Range, From Text/CSV, From Workbook, From Folder, From PDF (Windows).
2. Transform in the Power Query Editor. Each action adds a line in Applied Steps on the right.
3. Close and Load To: Table, PivotTable report, Only Create Connection, or Add to Data Model.
4. Refresh: Data, Refresh All (Ctrl Alt F5), or right click the result, Refresh.

## Cleaning steps you will use most

| Problem in the export | Step in the editor |
| --- | --- |
| Title rows above the headers | Home, Remove Rows, Remove Top Rows; then Use First Row as Headers |
| Blank rows | Home, Remove Rows, Remove Blank Rows |
| Amounts as text | Click the column type icon, choose Decimal Number |
| Dates as text | Type, Using Locale, Date, English (India) or English (United Kingdom) for day first dates |
| Extra spaces and hidden characters | Transform, Format, Trim and Clean |
| Several values in one column | Split Column, By Delimiter or By Number of Characters |
| Party name only on the first row of each group | Transform, Fill, Down |
| Debit and credit in two columns | Add Column, Custom Column: `[Debit] - [Credit]` |
| Months across the columns | Select the label columns, Transform, Unpivot Other Columns |
| Totals and subtotal rows mixed in | Filter the column to exclude "Total" |
| Need a classification | Add Column, Conditional Column, or merge with a mapping table |

Right click a step to rename it ("Removed bank header rows"), so the next person understands the query.

## Merge: a lookup without VLOOKUP

Home, Merge Queries. Choose the two queries and click the matching column in each.

| Join kind | Keeps | Use |
| --- | --- | --- |
| Left Outer | All rows of the first, matches from the second | Add PAN and ledger to transactions |
| Inner | Only rows in both | Matched items |
| Left Anti | Rows in the first with no match in the second | Items in books not in the bank statement |
| Right Anti | Rows in the second with no match in the first | Items in the bank statement not in books |
| Full Outer | Everything from both | A full reconciliation list |

After merging, click the expand icon on the new column and choose the fields to bring in.

### Reconciliation in two merges

1. Load the bank statement and the bank book as queries, each with a key column (cheque number, or date and amount joined).
2. Merge bank book to bank statement with Left Anti: entries in books not yet in the bank.
3. Merge bank statement to bank book with Left Anti: entries in the bank not yet in books.
4. Load both results. Each month, replace the two source files and Refresh.

## Append: stack months or branches

Home, Append Queries. Choose Shrawan, Bhadra, Ashwin and so on. The columns are matched by name, so keep the same headings.

## Combine every file in a folder

The biggest time saver. Put each month's export (same layout) in one folder.

1. Get Data, From File, From Folder. Choose the folder.
2. Combine and Transform. Pick the sample file and the sheet.
3. Clean the sample once; the steps apply to every file.
4. The Source.Name column tells you which file each row came from. Keep it as "Month".

Next month, save the new export in the folder and Refresh. Nothing else changes.

## Parameters

Home, Manage Parameters, New. A parameter `FolderPath` lets you move the folder or hand the workbook to a colleague: change the parameter, not the query. Or read the path from a cell: name a cell `Path`, load it as a query, and refer to it.

## M code you can paste

Home, Advanced Editor shows the M code behind the steps. A typical clean up of a bank CSV:

```
let
    Source = Csv.Document(File.Contents(FolderPath & "statement.csv"), [Delimiter=",", Encoding=65001]),
    Skipped = Table.Skip(Source, 5),
    Headers = Table.PromoteHeaders(Skipped, [PromoteAllScalars=true]),
    NoBlank = Table.SelectRows(Headers, each [Date] <> null and [Date] <> ""),
    Typed = Table.TransformColumnTypes(NoBlank, {{"Date", type date}, {"Debit", type number}, {"Credit", type number}}, "en-IN"),
    Clean = Table.TransformColumns(Typed, {{"Description", each Text.Clean(Text.Trim(_)), type text}}),
    Net = Table.AddColumn(Clean, "Amount", each (if [Credit] = null then 0 else [Credit]) - (if [Debit] = null then 0 else [Debit]), type number)
in
    Net
```

Useful M functions: `Text.Contains`, `Text.BeforeDelimiter`, `Date.EndOfMonth`, `List.Sum`, `Table.Group` (group by), `Table.UnpivotOtherColumns`.

## Practical tips

- Load intermediate queries as "Only Create Connection" to keep the workbook light.
- Turn off "Enable background refresh" in Query Properties when a pivot depends on the query, so the pivot refreshes after the data.
- For files from clients, always set data types explicitly; automatic type detection can turn PANs into numbers and drop leading zeros.

## Common mistakes

- Renaming a column in the source file. The step that refers to the old name fails. Check the error and edit the step.
- Changing the result Table by hand. Refresh overwrites it. Add your own columns beside the Table or inside the query.
- Using a sample file with a different layout from the rest. Every file in a folder combine must share the layout.
