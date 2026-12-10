---
title: Errors and how to fix them
section: practice
order: 2
summary: "What each Excel error means and the usual cause: #N/A, #VALUE!, #REF!, #DIV/0!, #NAME?, #NUM!, #NULL!, #SPILL!, #CALC!, ##### and circular references, plus the silent problems that give wrong answers with no error at all: numbers as text, manual calculation, hidden rows, and ranges that stop short."
act: Microsoft Excel
refs: ["All levels"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft Excel help and learning
    url: https://support.microsoft.com/excel
tags: [excel, errors, n/a, value error, ref error, div/0, name error, num error, spill error, calc error, circular reference, numbers stored as text, manual calculation, troubleshooting]
related: [excel/features/04-auditing-protection-and-printing, excel/functions/02-logic-and-error-handling, excel/functions/04-text-functions]
---

## Key points

- An error is information. Find the cause before you hide it with `IFERROR`.
- The worse problems show no error: a total that misses rows, a typed figure, a file left on manual calculation.
- Select an error cell and click the warning icon beside it for Excel's own explanation and Trace Error.

## The errors

| Error | Meaning | Usual causes | Fix |
| --- | --- | --- | --- |
| `#N/A` | Not found | Lookup value missing from the list, extra spaces, number versus text | `TRIM` both sides, check types, use the if_not_found argument of `XLOOKUP` |
| `#VALUE!` | Wrong type of value | Adding text, a date stored as text, ranges of different sizes | `VALUE`, Text to Columns, equal ranges |
| `#REF!` | Reference no longer exists | Deleted row, column or sheet that a formula used; `VLOOKUP` column number beyond the table | Undo, or rebuild the reference; use `XLOOKUP` and Tables to avoid it |
| `#DIV/0!` | Division by zero or blank | Ratio for a month with no sales | `=IF(C2=0,"",B2/C2)` or `DIVIDE`-style logic |
| `#NAME?` | Unknown name | Misspelt function, a name that was deleted, text without quotes, a new function on an older Excel | Correct the spelling; check the Excel version |
| `#NUM!` | Impossible number | `IRR` cannot converge, square root of a negative, a date before 1900 | Give `IRR` a guess, check the inputs |
| `#NULL!` | Ranges do not meet | A space typed instead of a comma between ranges | Use a comma |
| `#SPILL!` | Result cannot spill | Something in the way, merged cells, formula inside a Table | Clear the cells; move the formula out of the Table |
| `#CALC!` | Array calculation problem | `FILTER` found nothing and there is no if_empty value | Add the third argument: `FILTER(..., "None")` |
| `#GETTING_DATA` | Waiting for data | Data Model or linked data still loading | Wait, or refresh |
| `#####` | Column too narrow, or a negative date | Wide number in a narrow column | Widen the column; check the date arithmetic |

## Circular references

A formula that depends on its own result, directly or through other cells. Excel warns and the status bar shows "Circular References" with a cell address. Formulas, Error Checking, Circular References lists them.

Most circles are accidents: a total that includes itself (`=SUM(D2:D20)` written in D20). Fix the range. Intentional ones (interest on an average balance, bonus on profit after bonus) need iterative calculation or an algebraic solution; see the what if article.

## Silent problems

| Symptom | Cause | Check and fix |
| --- | --- | --- |
| Total looks low | Some amounts are text | `=COUNT(range)` against `=COUNTA(range)`; convert with Text to Columns |
| Formulas do not update | Calculation set to Manual (often inherited from another workbook opened first) | Formulas, Calculation Options, Automatic; F9 to recalculate now |
| Total includes filtered rows | `SUM` used under a filtered list | `SUBTOTAL(109, ...)` |
| New rows not included | Range stops at the old last row | Use a Table or whole column references |
| A row differs from the rest | Typed value over a formula | F5, Special, Constants; or highlight with `=NOT(ISFORMULA(E2))` |
| Lookup returns the wrong item | `VLOOKUP` without FALSE on unsorted data | Add FALSE |
| Sum of rounded figures differs from rounded sum | Rounding by format | `ROUND` in the formulas |
| Dates sort wrongly | Some dates are text | `=ISNUMBER(A2)`; convert with `DATEVALUE` or Text to Columns |
| A link shows an old figure | Link to another workbook not updated | Data, Edit Links, Update Values |
| Floating point difference like 0.0000001 | Binary arithmetic | `ROUND(x,2)` before comparing; test `ABS(a-b)<0.005` instead of `a=b` |

## A five minute review routine for any workbook

1. Ctrl ` to show formulas. Look down each column for one that differs.
2. F5, Special, Formulas, Errors.
3. Formulas, Error Checking.
4. Data, Edit Links and Formulas, Name Manager for broken links and names.
5. Check that every total ties to the source and every check cell is zero.
