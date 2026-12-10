---
title: Conditional formatting and charts
section: features
order: 2
summary: "Making figures speak: highlight rules, data bars, colour scales and icons, formula based rules for overdue items, differences and whole row highlighting, then charts that suit financial data: column, line, combo, waterfall, sparklines, and dynamic chart titles."
act: Microsoft Excel
refs: ["Intermediate"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft Excel help and learning
    url: https://support.microsoft.com/excel
tags: [excel, conditional formatting, highlight, data bars, colour scale, icon sets, formula rule, charts, column chart, line chart, combo chart, waterfall, sparklines, dynamic chart title, dashboard]
related: [excel/features/01-data-tools, excel/pivots/01-pivot-tables-start-to-finish, desk/reporting/01-the-monthly-report-pack]
---

## Key points

- Use conditional formatting to point at exceptions, not to decorate. One or two rules per sheet.
- Formula rules are the most useful: anything you can test with TRUE or FALSE can be highlighted.
- Choose the chart by the question: change over time is a line or column, comparison is a bar, composition of a change is a waterfall.

## Conditional formatting

Home, Conditional Formatting.

| Rule | Use |
| --- | --- |
| Highlight Cells, Greater Than | Amounts over 10 lakh |
| Highlight Cells, Duplicate Values | Repeated bill numbers |
| Top/Bottom, Top 10 | Largest items |
| Data Bars | Size at a glance in a list |
| Colour Scales | Heat map of a month by ledger table |
| Icon Sets | Up or down against budget |

### Formula rules

Select the range starting from row 2, New Rule, "Use a formula", and write the formula for the top left cell. Lock columns with `$` where the whole row should follow one column.

| Highlight | Formula (range A2:H500) |
| --- | --- |
| Whole row where status is Unpaid | `=$H2="Unpaid"` |
| Overdue by more than 90 days | `=AND($H2="Unpaid", TODAY()-$B2>90)` |
| Difference between books and bank | `=ABS($E2-$F2)>1` |
| Typed values in a formula column | `=NOT(ISFORMULA(E2))` |
| Weekend entries | `=WEEKDAY($A2)=7` |
| PAN not 9 digits | `=AND($C2<>"", LEN($C2)<>9)` |
| Every fifth row (for reading) | `=MOD(ROW(),5)=0` |
| Item missing from another list | `=COUNTIF(IRD!$C:$C,$C2)=0` |

Manage Rules shows all rules on the sheet, their order and the range each applies to. Copying and pasting rows often splits a rule into many fragments; clean them up there.

## Charts

Select the data with headings and press Alt F1 for a quick chart, or Insert, Recommended Charts.

| Question | Chart |
| --- | --- |
| Monthly sales over two years | Line or clustered column |
| Top 10 customers | Bar, sorted largest at the top |
| Budget against actual | Clustered column, or column with a line for budget (combo) |
| Profit bridge from last year to this year | Waterfall |
| Share of expenses | Bar is clearer than pie beyond four slices |
| Sales and margin percentage together | Combo: column for sales, line on secondary axis for margin |
| Trend in a single cell beside each row | Sparklines (Insert, Sparklines) |

### Clean chart habits

- Delete gridlines and the legend if there is only one series. Label the bars directly.
- Start the value axis at zero for columns and bars.
- Format numbers on the axis in thousands or lakh: axis format `#,##0,` and title "NPR thousand".
- Use the brand colours and one highlight colour for the point that matters.

### Dynamic title

Click the chart title, type `=` in the formula bar and click a cell holding `="Sales for "&H1&", NPR thousand"`. The title follows the cell.

### Charts that grow

Build the chart on an Excel Table or on a spill range (`=H2#` style). New months appear without editing the chart.

## Common mistakes

- 3D charts and exploded pies. They distort the comparison.
- Plotting hundreds of categories. Summarise first with a pivot.
- Formatting a whole column with a rule. It slows big files; apply to the data range only.
