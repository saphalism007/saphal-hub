---
title: Cells, references and formulas
section: start
order: 1
summary: "The ground floor of Excel: how a workbook is laid out, how to write a formula, relative, absolute and mixed references with F4, operators and their order, named ranges, and the habits that keep a working clean from the first day."
act: Microsoft Excel
refs: ["Beginner"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft Excel help and learning
    url: https://support.microsoft.com/excel
tags: [excel, beginner, formula, cell reference, absolute reference, relative reference, mixed reference, F4, dollar sign, operators, named range, name manager, workbook, worksheet]
related: [excel/start/02-number-formats-and-custom-formats, excel/start/03-excel-tables-and-structured-references, excel/practice/04-learning-path-beginner-to-advanced]
---

## Key points

- A workbook is the file. Each tab is a worksheet. Each box is a cell, named by column letter and row number (D7).
- Every formula starts with `=`. Type the formula once, then copy it. Excel adjusts the references as it copies.
- The dollar sign fixes a reference. Press F4 (Cmd T on a Mac) while the cursor is on a reference to cycle through the four forms.
- Inputs in one place, calculations in another, output in a third. Never type a number inside a formula if it may change.

## The screen in one minute

| Part | What it is for |
| --- | --- |
| Name Box (left of the formula bar) | Shows the active cell. Type a cell address or a name there and press Enter to jump to it. |
| Formula bar | Shows what is really in the cell, the formula rather than its result. |
| Ribbon | Commands grouped in tabs: Home, Insert, Page Layout, Formulas, Data, Review, View. |
| Status bar (bottom) | Select any cells and it shows Sum, Average and Count. Right click it to add Min, Max and Numerical Count. A quick check without writing a formula. |
| Sheet tabs | Right click for insert, rename, move, copy, colour and hide. |

## Writing a formula

1. Click the cell where the answer goes.
2. Type `=` and then either type a cell address or click the cell.
3. Add an operator and the next cell, then press Enter.

`=B2*C2` multiplies quantity by rate. `=SUM(D2:D50)` adds a range. A range is written first cell, colon, last cell.

### Operators and their order

Excel works out a formula in this order, left to right within the same level:

| Order | Operator | Meaning |
| --- | --- | --- |
| 1 | `:` `,` space | Range, union and intersection |
| 2 | `-` (in front of a number) | Negation |
| 3 | `%` | Percent |
| 4 | `^` | Power |
| 5 | `*` `/` | Multiply and divide |
| 6 | `+` `-` | Add and subtract |
| 7 | `&` | Join text |
| 8 | `=` `<>` `<` `>` `<=` `>=` | Compare |

So `=100+50*13%` gives 106.5, not 19.5. Brackets settle any doubt: `=(100+50)*13%`.

A trap: `=-2^2` gives 4, because negation comes before power. Write `=-(2^2)` if you mean minus 4.

## Relative, absolute and mixed references

When you copy `=B2*C2` one row down it becomes `=B3*C3`. That is a relative reference, and it is what you want most of the time.

When every row must point at the same cell, such as a VAT rate in F1, fix it with dollar signs.

| Form | Example | When copied | Typical use |
| --- | --- | --- | --- |
| Relative | `F1` | Row and column both move | Row by row calculations |
| Absolute | `$F$1` | Neither moves | A single rate or assumption cell |
| Mixed, column fixed | `$F1` | Row moves, column stays | A rate column used across a grid |
| Mixed, row fixed | `F$1` | Column moves, row stays | Month headers across the top |

Press F4 once, twice, three times, four times to cycle `$F$1`, `F$1`, `$F1`, `F1`. On a Mac use Cmd T, or F4 with Fn on a laptop.

### Worked example: a rate grid with one formula

Loan amounts run down A3:A8 (5 lakh to 30 lakh). Interest rates run across B2:G2 (10% to 15%). For simple annual interest, type in B3:

```
=$A3*B$2
```

Copy B3 to the whole block B3:G8. The amount column is fixed with `$A`, the rate row is fixed with `$2`, and one formula fills 36 cells correctly.

## Referring to other sheets and files

| What | How it looks |
| --- | --- |
| Another sheet | `=Inputs!B4` |
| A sheet name with spaces | `='Trial Balance'!D12` |
| A 3D sum of the same cell across sheets | `=SUM(Shrawan:Asar!D20)` adds D20 on every sheet from Shrawan to Asar |
| Another workbook | `='[Fixed Assets.xlsx]Register'!H50` |

Links to other workbooks break when files move or are emailed. Data, Edit Links shows them. Prefer copying the figures in with Power Query, or keep the linked files in one folder.

## Named ranges

Select a cell, click the Name Box, type `VAT_Rate` and press Enter. Now `=B2*VAT_Rate` reads like a sentence and cannot point at the wrong cell when rows are inserted.

- Formulas, Name Manager (Ctrl F3) lists, edits and deletes names.
- Formulas, Create from Selection names a block of cells from its labels.
- Names can hold constants and formulas too: a name `TDS_Rent` with the value `=0.1`.

## Copying formulas fast

| Method | How |
| --- | --- |
| Double click the fill handle | The small square at the bottom right of the cell. Excel fills down as far as the column to the left has data. |
| Fill down | Select the cell and the cells below, press Ctrl D. |
| Fill a selection at once | Select the range, type the formula, press Ctrl Enter. |
| Copy without changing references | Copy the text from the formula bar instead of the cell. |

## Practical tips

- Colour code: inputs in blue font, formulas in black, links to other sheets in green. Anyone reviewing the file sees at once what may be typed over.
- Put every assumption (VAT 13%, TDS rates, exchange rate) on one Inputs sheet and refer to it.
- Ctrl ` (the key left of 1) shows all formulas in the sheet. Press again to go back.
- Select a formula cell and press F2 to see its references outlined in colour.

## Common mistakes

- Typing a figure over a formula in one row of a column. The total looks right this month and goes wrong next month. Find them with Go To Special (F5, Special, Constants).
- Forgetting the dollar sign on a rate cell, so copied formulas drift to empty cells and return zero.
- Numbers stored as text (left aligned, green triangle). They are skipped by SUM. Convert with the warning menu, or `=VALUE()`.
- Merged cells in a data area. They break sorting, filtering and copying. Use Centre Across Selection instead (Format Cells, Alignment).
