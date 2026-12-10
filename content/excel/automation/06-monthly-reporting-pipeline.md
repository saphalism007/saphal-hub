---
title: The monthly reporting pipeline
section: automation
order: 6
summary: "Turning a monthly MIS or client reporting job into a repeatable pipeline: a fixed folder layout, an input checklist, Power Query to clean, a mapping table from ledgers to report lines, a trial balance to statements flow, checks that must be zero, a variance sheet with comments, and a close checklist. What to automate and what to keep for review."
act: Microsoft Excel
refs: ["Intermediate to advanced"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft support, Excel help and learning
    url: https://support.microsoft.com/excel
tags: [excel, mis, monthly reporting, trial balance, mapping, power query, sumifs, checks, variance, close checklist, automation, template]
related: [excel/automation/05-dashboard-that-updates-itself, excel/automation/01-power-query, excel/practice/03-tips-tricks-and-good-modelling]
---

## Key points

- A pipeline is the same steps in the same order each month: collect, clean, map, report, check, explain, send.
- The trial balance export is the single source. Statements, schedules and the dashboard all read from it through one mapping table.
- Checks are formulas that must show zero. If any check is not zero, the pack is not sent.
- Automate the moving of figures. Keep judgement (provisions, cut off, commentary) as a reviewed manual step.

## The folder layout

```
Client name/
  2083-84/
    01 Inputs/      exports exactly as received: TB, sales, purchases, bank
    02 Workbook/    Monthly pack.xlsx (one workbook, all months)
    03 Outputs/     PDFs sent, named with the month
    04 Notes/       queries to the client, answers
```

The workbook stays the same all year. Only `01 Inputs` grows.

## Sheets in the workbook

| Sheet | Purpose | Typed into? |
| --- | --- | --- |
| Control | Month selector, fiscal year, refresh stamp, check summary | Month only |
| TB | Trial balance loaded by Power Query from the inputs folder, all months stacked | No |
| Map | Ledger code to report line, statement, schedule | Only when a new ledger appears |
| PL, BS | Statements built with SUMIFS on TB and Map | No |
| Schedules | Notes and schedules | No |
| Variance | Month and year to date against budget and last year, with comment column | Comments only |
| Checks | Every control total | No |

## Step 1: load the trial balances

Point Power Query at `01 Inputs` with From Folder, filter to files whose names contain `TB`, combine. Add a column for the month from the file name or from a date in the export. Load to a Table called `TB` with columns: Month, Code, Ledger, Debit, Credit. Add `Net = Debit - Credit` in the query.

## Step 2: the mapping table

`Map` has one row per ledger: Code, Ledger, Line (for example "Administrative expenses"), Statement (PL or BS), Sign (1 or -1 for presentation).

Bring the line into the TB with a lookup, so every row knows where it belongs:

```
=XLOOKUP([@Code],Map[Code],Map[Line],"UNMAPPED")
```

A new ledger in the software appears as `UNMAPPED`. The check sheet counts them:

```
=COUNTIFS(TB[Line],"UNMAPPED",TB[Month],Control!$C$3)
```

## Step 3: statements from SUMIFS

Each statement line is one formula, copied down:

```
=SUMIFS(TB[Net],TB[Line],$A5,TB[Month],Control!$C$3)*-1
```

Change the month on `Control` and every statement moves to that month. For year to date, add the fiscal year and a month number condition:

```
=SUMIFS(TB[Net],TB[Line],$A5,TB[FY],Control!$C$2,TB[MonthNo],"<="&Control!$C$4)*-1
```

## Step 4: the checks

| Check | Formula idea | Must be |
| --- | --- | --- |
| TB balances | `=SUMIFS(TB[Net],TB[Month],m)` | 0 |
| Unmapped ledgers | COUNTIFS on "UNMAPPED" | 0 |
| Balance sheet balances | Assets less liabilities and equity | 0 |
| Profit agrees | PL profit less the movement in retained earnings on BS | 0 |
| Bank agrees | Bank ledger less the bank statement closing balance | 0 |

On `Control`, one cell sums the absolute values of all checks: `=SUM(ABS(Checks!C2:C6))`, with conditional formatting green at zero and red otherwise. Wrap it in ROUND to two decimals so paisa differences do not show as failures.

## Step 5: the variance sheet

Columns: Line, This month, Budget, Variance, Variance %, Last year, Comment. Flag lines for comment with a rule so effort goes where it matters:

```
=IF(AND(ABS(D5)>=100000,ABS(E5)>=10%),"Explain","")
```

The comments are the human part of the pack and stay typed.

## Step 6: send

Print areas set once for PL, BS and Variance. A short macro or Office Script exports them to one PDF named `Client MIS 2083-84 Mangsir.pdf` into `03 Outputs`. The same routine as in the dashboard guide drafts the email.

## Close checklist (keep it on the Control sheet)

1. Inputs received and saved: TB, bank statement, sales and purchase registers.
2. Refresh All, refresh stamp shows today.
3. Unmapped count is zero; new ledgers mapped.
4. All checks zero.
5. Accruals and provisions reviewed with the client.
6. Variance comments written for every flagged line.
7. Review by a second person; initials and date.
8. PDF saved and sent; date entered.

## Practical tips

- Store all months in one TB table. Comparisons and year to date then need no extra work.
- Never hard code a figure in a statement. If an adjustment is needed, add it as a journal in an `Adjustments` table that is appended to the TB with its own Month and a description.
- Lock the formula sheets (Review, Protect Sheet) and leave only the month cell and comment column editable.

## Common mistakes

- Copying the TB into the workbook by hand each month and missing a row.
- Mapping by ledger name instead of code; a renamed ledger silently drops out.
- Checks placed on a sheet nobody looks at. Show the total on the front page.
