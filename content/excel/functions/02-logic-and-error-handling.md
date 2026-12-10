---
title: Logic and error handling
section: functions
order: 2
summary: "Decisions inside formulas: IF and nested IF, IFS, AND, OR, NOT, XOR, SWITCH, the LET function for clear long formulas, and IFERROR and IFNA used properly so real errors are not hidden. With slab based tax and ageing examples."
act: Microsoft Excel
refs: ["Beginner to intermediate"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft Excel function reference
    url: https://support.microsoft.com/excel
tags: [excel, if, nested if, ifs, and, or, not, xor, switch, let, iferror, ifna, error handling, slab, tax slab formula, ageing]
related: [excel/functions/01-maths-and-rounding, excel/functions/03-lookup-and-reference, excel/practice/02-errors-and-how-to-fix-them]
---

## Key points

- `IF(test, if_true, if_false)`. The test is anything that gives TRUE or FALSE: `D2>30`, `B2="Cash"`, `ISBLANK(E2)`.
- For more than two outcomes, use `IFS` or a lookup table rather than five nested IFs. A lookup table can be checked and changed without touching formulas.
- Wrap lookups in `IFNA`, not `IFERROR`. `IFERROR` also hides typing mistakes and broken references.

## IF

| Need | Formula |
| --- | --- |
| Label | `=IF(D2>30,"Overdue","Current")` |
| Calculate only when there is data | `=IF(B2="","",B2*13%)` |
| Choose a rate | `=IF(C2="Resident",0.01,0.05)*B2` |
| Avoid divide by zero | `=IF(C2=0,0,B2/C2)` |

## AND, OR, NOT, XOR

| Test | Formula |
| --- | --- |
| Both true | `=IF(AND(B2>=500000, C2="Unpaid"),"Follow up","")` |
| Either true | `=IF(OR(D2="Rent", D2="Commission"),"TDS applies","Check")` |
| Not empty | `=NOT(ISBLANK(A2))` |
| Exactly one true | `=XOR(B2>0, C2>0)` flags a row with both debit and credit filled, or neither |

In array formulas, `*` acts as AND and `+` as OR: `=SUM((B2:B99="Cash")*(C2:C99>10000))`.

## Nested IF and IFS

A three band ageing label:

```
=IF(D2<=30,"0 to 30",IF(D2<=60,"31 to 60",IF(D2<=90,"61 to 90","Over 90")))
```

The same with `IFS` (Excel 2019 and later):

```
=IFS(D2<=30,"0 to 30", D2<=60,"31 to 60", D2<=90,"61 to 90", TRUE,"Over 90")
```

The last pair `TRUE, ...` is the catch all. Without it, a value that meets no test returns `#N/A`.

## SWITCH

`SWITCH` compares one value with a list:

```
=SWITCH(B2, 1,"Shrawan", 2,"Bhadra", 3,"Ashwin", "Check month")
```

## Slab calculations: the lookup table way

Progressive tax slabs, commission slabs and late fee bands are best kept in a small table, not inside an IF. A cumulative table makes the formula one line.

Example layout (illustrative slabs, not current law; use the rates in this app's Rates screen for real work):

| From (A) | Rate (B) | Tax on income up to From (C) |
| --- | --- | --- |
| 0 | 1% | 0 |
| 500,000 | 10% | 5,000 |
| 700,000 | 20% | 25,000 |
| 1,000,000 | 30% | 85,000 |

Column C is cumulative: `C3 = C2 + (A3-A2)*B2`. Then for income in F2:

```
=LET(r, XMATCH(F2, A2:A5, -1),
     INDEX(C2:C5, r) + (F2 - INDEX(A2:A5, r)) * INDEX(B2:B5, r))
```

`XMATCH` with match mode -1 finds the slab whose start is the largest value not above the income. Change a rate in the table and every computation updates.

## LET: name the parts

`LET` gives names to pieces of a formula. Each piece is worked out once.

```
=LET(gross, B2,
     vat, ROUND(gross*13/113, 2),
     net, gross - vat,
     IF(net<0, 0, net))
```

Long formulas become readable, and repeated pieces (a big `XLOOKUP` used three times) are calculated once, which speeds up large files. Press Alt Enter inside the formula bar to put each name on its own line.

## Error handling

| Function | Catches | Use when |
| --- | --- | --- |
| `IFNA(x, alt)` | Only `#N/A` | Lookups where "not found" is expected |
| `IFERROR(x, alt)` | Every error | A final presentation cell, never in a working column without thought |
| `ISERROR`, `ISNA`, `ISERR` | Test only | Flag rows for review |
| `ERROR.TYPE` | Tells which error | Debugging |

```
=IFNA(XLOOKUP(A2, Master[PAN], Master[Name]), "PAN not in master")
```

`XLOOKUP` has its own "if not found" argument, so the wrapper is not needed there: `=XLOOKUP(A2, Master[PAN], Master[Name], "PAN not in master")`.

## Practical tips

- Return `""` (empty text) for "nothing to show", not 0, when the column feeds a chart. Return `NA()` if you want a chart to skip the point.
- Test a long condition in a helper column first, then fold it into the final formula.
- Boolean results can be summed directly: `=SUM(--(D2:D500>90))` counts overdue items.

## Common mistakes

- `=IF(B2="Yes", ...)` when the cell holds "Yes " with a trailing space. Clean with `TRIM`, or test with `=TRIM(B2)="Yes"`.
- Writing `=IF(A2>=100000<=500000, ...)`. Excel cannot chain comparisons. Use `AND(A2>=100000, A2<=500000)`.
- Covering a whole working in `IFERROR(..., 0)`. A broken link then shows as zero and the total looks fine.
