---
title: Maths, sums and rounding
section: functions
order: 1
summary: "SUM and its relatives for everyday totals: SUMIF, SUMIFS with dates and wildcards, SUMPRODUCT for weighted and conditional sums, SUBTOTAL and AGGREGATE for filtered data, and the rounding family (ROUND, ROUNDUP, ROUNDDOWN, MROUND, CEILING, FLOOR, INT, TRUNC) with the rounding rules a tax working needs."
act: Microsoft Excel
refs: ["Beginner to intermediate"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft Excel function reference
    url: https://support.microsoft.com/excel
tags: [excel, sum, sumif, sumifs, sumproduct, subtotal, aggregate, round, roundup, rounddown, mround, ceiling, floor, int, trunc, mod, abs, wildcard, criteria]
related: [excel/functions/02-logic-and-error-handling, excel/functions/06-counting-and-statistics, excel/practice/01-practical-workbooks-for-practice-in-nepal]
---

## Key points

- `SUMIFS` is the function you will write most often. Learn its argument order: what to add first, then pairs of where to look and what to look for.
- Criteria are text: `">=100000"`, `"<>"&""`, `"*rent*"`. Join a cell to an operator with `&`: `">="&F1`.
- Round in the formula, not only in the format, whenever a figure goes into a return, an invoice or a payment.

## SUM and quick totals

| Need | Formula |
| --- | --- |
| Total of a column | `=SUM(D2:D500)` |
| Several ranges | `=SUM(D2:D50, F2:F50)` |
| Same cell on many sheets | `=SUM(Shrawan:Asar!D20)` |
| Running balance | In E2: `=SUM(D$2:D2)` and copy down |
| AutoSum | Select the cell under a column and press Alt = (Cmd Shift T on a Mac) |

Select a block including an empty row below and an empty column at the right, then press Alt = to total every row and column at once.

## SUMIF and SUMIFS

```
=SUMIF(range, criteria, [sum_range])
=SUMIFS(sum_range, criteria_range1, criteria1, [criteria_range2, criteria2], ...)
```

`SUMIFS` handles one condition as well as several, so use it everywhere for consistency.

### Criteria patterns

| Condition | Criteria |
| --- | --- |
| Equals text | `"Rent"` or a cell `H2` |
| Not equal | `"<>Cash"` |
| Greater than a cell | `">"&H1` |
| Between two dates | two pairs: `Date, ">="&H1, Date, "<="&H2` |
| Contains a word | `"*rent*"` |
| Starts with | `"KTM*"` |
| Exactly 9 characters | `"?????????"` |
| Not blank | `"<>"` |
| Blank | `""` |
| A real asterisk | `"~*"` |

### Worked example: TDS ledger summary

Columns: Date (A), Party (B), PAN (C), Nature (D), Gross (E), TDS (F). Fiscal year start in J1 (16 Jul 2026), end in J2.

| Report | Formula |
| --- | --- |
| TDS on rent for the year | `=SUMIFS(F:F, D:D, "Rent", A:A, ">="&J1, A:A, "<="&J2)` |
| TDS for one month, month start in H5 | `=SUMIFS(F:F, A:A, ">="&H5, A:A, "<="&EOMONTH(H5,0))` |
| Gross paid to a party by PAN | `=SUMIFS(E:E, C:C, L5)` |
| Payments over 1 lakh only | `=SUMIFS(E:E, E:E, ">100000")` |

### OR conditions

`SUMIFS` joins conditions with AND. For OR, add two `SUMIFS`, or use an array constant:

```
=SUM(SUMIFS(E:E, D:D, {"Rent","Commission"}))
```

## SUMPRODUCT

`SUMPRODUCT` multiplies matching items and adds the results.

| Use | Formula |
| --- | --- |
| Quantity times rate, total | `=SUMPRODUCT(B2:B50, C2:C50)` |
| Weighted average rate | `=SUMPRODUCT(B2:B50, C2:C50)/SUM(B2:B50)` |
| Conditional sum with a calculation in the condition | `=SUMPRODUCT((MONTH(A2:A500)=7)*E2:E500)` |
| Count rows meeting a test | `=SUMPRODUCT(--(E2:E500>100000))` |

The double minus `--` turns TRUE and FALSE into 1 and 0. `SUMPRODUCT` handles arrays in every Excel version without Ctrl Shift Enter, so it is handy in files that go to clients on older Excel.

## SUBTOTAL and AGGREGATE: totals that respect filters

`SUM` adds hidden rows. `SUBTOTAL` does not count rows hidden by a filter.

| Code | Function | Code that also skips manually hidden rows |
| --- | --- | --- |
| 1 | AVERAGE | 101 |
| 2 | COUNT | 102 |
| 3 | COUNTA | 103 |
| 4 | MAX | 104 |
| 5 | MIN | 105 |
| 9 | SUM | 109 |

`=SUBTOTAL(109, E2:E500)` above a filtered list shows the total of what you see. `SUBTOTAL` also ignores other `SUBTOTAL` results in the range, so section subtotals do not double count.

`AGGREGATE` does the same and can ignore errors: `=AGGREGATE(9, 6, E2:E500)` sums E while skipping `#N/A` and `#DIV/0!` (option 6 means ignore errors).

## Rounding

| Function | 1234.5678 becomes | Notes |
| --- | --- | --- |
| `ROUND(x,2)` | 1234.57 | Normal rounding, half away from zero |
| `ROUND(x,0)` | 1235 | To whole rupees |
| `ROUND(x,-2)` | 1200 | To hundreds |
| `ROUNDUP(x,0)` | 1235 | Always away from zero |
| `ROUNDDOWN(x,0)` | 1234 | Always towards zero |
| `MROUND(x,10)` | 1230 | To the nearest multiple |
| `CEILING.MATH(x,10)` | 1240 | Up to a multiple |
| `FLOOR.MATH(x,10)` | 1230 | Down to a multiple |
| `INT(x)` | 1234 | Down to the whole number (for negatives, further from zero) |
| `TRUNC(x)` | 1234 | Cuts the decimals off |

:::tip Rounding taxable income and tax
Where a rule says to ignore fractions of a rupee, use `ROUNDDOWN(x,0)`. Where a figure is to be rounded to the nearest rupee, use `ROUND(x,0)`. Check the specific rule in the Act or the IRD form before choosing; do not leave rounding to the cell format.
:::

## Other maths functions in daily use

| Function | Example | Use |
| --- | --- | --- |
| `ABS` | `=ABS(D2-E2)` | Size of a difference regardless of sign, for reconciliation tolerance |
| `MOD` | `=MOD(ROW(),2)=0` | Every second row, for banding or sampling |
| `MAX` with zero | `=MAX(0, B2-C2)` | Never below zero, for tax payable after credits |
| `MIN` as a cap | `=MIN(B2, 300000)` | Limit a deduction to a ceiling |
| `PRODUCT` | `=PRODUCT(1+B2:B6)-1` | Compound growth over several years |
| `SIGN` | `=SIGN(D2)` | Debit or credit side |
| `RANDBETWEEN` | `=RANDBETWEEN(1,ROWS(Data))` | Random sample row number |

## Common mistakes

- `SUMIFS` ranges of different sizes. `E2:E500` with `D2:D400` returns `#VALUE!`. Whole columns or Table columns avoid this.
- Dates in criteria typed as `">=16/07/2026"`. Regional settings may read it as a different date. Keep the date in a cell and write `">="&J1`.
- Numbers stored as text in the sum range. `SUMIFS` skips them silently. Check with `=COUNT(E2:E500)` against `=COUNTA(E2:E500)`.
