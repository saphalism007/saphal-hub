---
title: Dynamic arrays and modern formulas
section: functions
order: 8
summary: "One formula that returns a whole table: FILTER, SORT, SORTBY, UNIQUE, SEQUENCE, VSTACK, HSTACK, TAKE, DROP, CHOOSECOLS, TOCOL, GROUPBY and PIVOTBY, plus LAMBDA, MAP, BYROW, SCAN and REDUCE. How spilling works, the # reference, and live reports that update themselves."
act: Microsoft Excel
refs: ["Advanced"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft support, dynamic array formulas and spilled array behaviour
    url: https://support.microsoft.com/excel
tags: [excel, dynamic array, spill, filter, sort, sortby, unique, sequence, vstack, hstack, take, drop, choosecols, tocol, groupby, pivotby, lambda, map, byrow, bycol, scan, reduce, spill error, microsoft 365, excel 2021, excel 2024]
related: [excel/functions/03-lookup-and-reference, excel/automation/04-lambda-office-scripts-and-power-automate, excel/pivots/01-pivot-tables-start-to-finish]
---

## Key points

- In Excel 2021, Excel 2024 and Microsoft 365, a formula can return many values. They spill into the cells below and to the right.
- Refer to a whole spill with `#`: if `=UNIQUE(B2:B500)` is in H2, then `H2#` means its whole result, however long.
- Leave room. If something sits in the way, the formula shows `#SPILL!` until you clear it.
- Files with these formulas show errors on Excel 2019 and older. Check what version the client uses before sending.

## The core six

| Function | Example | Returns |
| --- | --- | --- |
| `UNIQUE` | `=UNIQUE(Sales[Party])` | Each party once |
| `SORT` | `=SORT(UNIQUE(Sales[Party]))` | Sorted A to Z |
| `SORTBY` | `=SORTBY(Sales, Sales[Amount], -1)` | Whole table, largest amount first |
| `FILTER` | `=FILTER(Sales, Sales[Status]="Unpaid", "None")` | Only unpaid rows |
| `SEQUENCE` | `=SEQUENCE(12)` | 1 to 12 |
| `RANDARRAY` | `=RANDARRAY(10,1)` | Ten random numbers |

### FILTER conditions

| Need | include argument |
| --- | --- |
| One condition | `Sales[Party]=H1` |
| AND | `(Sales[Party]=H1)*(Sales[Amount]>100000)` |
| OR | `(Sales[Ledger]="Rent")+(Sales[Ledger]="Commission")` |
| Between dates | `(Sales[Date]>=H1)*(Sales[Date]<=H2)` |
| Contains text | `ISNUMBER(SEARCH(H1, Sales[Narration]))` |
| Not in another list | `ISNA(XMATCH(Sales[PAN], IRD[PAN]))` |

## A live party ledger in three formulas

The Ledger Table has the columns Date, Voucher, Narration, Debit, Credit and Party, in that order. On a Statement sheet with the party name in B1:

```
A4: =FILTER(Ledger[[Date]:[Credit]], Ledger[Party]=B1, "No entries")
F4: =SCAN(0, CHOOSECOLS(A4#,4)-CHOOSECOLS(A4#,5), LAMBDA(bal,x,bal+x))
B2: =SUM(CHOOSECOLS(A4#,4))-SUM(CHOOSECOLS(A4#,5))
```

Change the name in B1 (make it a drop down from `=SORT(UNIQUE(Ledger[Party]))`) and the statement, running balance and closing balance all change. Print it, or send it as a PDF.

## Shape changers

| Function | Example | Use |
| --- | --- | --- |
| `VSTACK` | `=VSTACK(Shrawan!A2:F200, Bhadra!A2:F200)` | Combine monthly sheets into one list |
| `HSTACK` | `=HSTACK(UNIQUE(B2:B500), SUMIFS(E2:E500,B2:B500,UNIQUE(B2:B500)))` | Party and total side by side |
| `TAKE` | `=TAKE(SORTBY(Sales,Sales[Amount],-1),10)` | Top 10 |
| `DROP` | `=DROP(A1:F500,1)` | Remove the header row |
| `CHOOSECOLS` | `=CHOOSECOLS(Sales,1,3,5)` | Pick and reorder columns |
| `CHOOSEROWS` | `=CHOOSEROWS(Sales,-1)` | Last row |
| `TOCOL` | `=TOCOL(A2:L50,1)` | Grid to a single column, skipping blanks |
| `WRAPROWS` | `=WRAPROWS(A2:A61,3)` | A single column into rows of 3 |
| `EXPAND` | `=EXPAND(A2:B5,6,3,"")` | Pad to a fixed size |

Stacking sheets with blanks at the bottom brings in empty rows. Wrap in `FILTER`: `=LET(d, VSTACK(Shrawan!A2:F200, Bhadra!A2:F200), FILTER(d, CHOOSECOLS(d,1)<>""))`.

## GROUPBY and PIVOTBY (Microsoft 365)

These give pivot table results as formulas that recalculate instantly, with no Refresh.

| Need | Formula |
| --- | --- |
| Total by ledger | `=GROUPBY(Sales[Ledger], Sales[Amount], SUM)` |
| Count and sum together | `=GROUPBY(Sales[Party], Sales[Amount], HSTACK(COUNT,SUM))` |
| Ledger by month cross tab | `=PIVOTBY(Sales[Ledger], Sales[Month], Sales[Amount], SUM)` |
| Largest first | `=GROUPBY(Sales[Party], Sales[Amount], SUM, , , -2)` sorts by the second column, descending |
| Only this year | add filter_array `Sales[FY]="2083/84"` as the last argument |
| Share of total | `=GROUPBY(Sales[Party], Sales[Amount], PERCENTOF)` |

## LAMBDA and its helpers

`LAMBDA` lets you write your own function. Define it in Name Manager and use it like any built in function.

| Name | Refers to | Use |
| --- | --- | --- |
| `VATFROMGROSS` | `=LAMBDA(g, ROUND(g*13/113, 2))` | `=VATFROMGROSS(B2)` |
| `NETOFTDS` | `=LAMBDA(amt, rate, amt - ROUND(amt*rate, 2))` | `=NETOFTDS(B2, 1.5%)` |
| `FYOF` | `=LAMBDA(d, XLOOKUP(d, FYStart, FY, , -1))` | `=FYOF(A2)` |

Helpers that run a LAMBDA over an array:

| Function | What it does | Example |
| --- | --- | --- |
| `MAP` | Each item, same shape back | `=MAP(B2:B50, LAMBDA(x, MAX(0,x)))` |
| `BYROW` | One result per row | `=BYROW(B2:M50, LAMBDA(r, SUM(r)))` row totals |
| `BYCOL` | One result per column | `=BYCOL(B2:M50, LAMBDA(c, MAX(c)))` |
| `SCAN` | Running result | `=SCAN(0, D2:D100, LAMBDA(a,x,a+x))` running balance |
| `REDUCE` | One final result | `=REDUCE(0, D2:D100, LAMBDA(a,x,a+x))` |
| `MAKEARRAY` | Build a grid | `=MAKEARRAY(12, 12, LAMBDA(r,c, r*c))` |

## Spill rules

- The top left cell holds the formula. Other cells show the values in grey text in the formula bar; you cannot edit them one by one.
- `#SPILL!` means something is blocking: data, merged cells, or the formula is inside an Excel Table. Click the warning to select the blocking cell.
- Point charts, data validation lists and other formulas at `H2#` so they grow with the result.
- `@` in front of a reference, as in `=@A2:A10`, forces the old single value behaviour. Excel adds it when it opens older files.

## Practical tips

- Build reports on a separate sheet from the data. A spill formula there never collides with data entry.
- Combine with `LET` to keep long formulas readable.
- `=SORT(UNIQUE(FILTER(...)))` is the modern way to make a clean drop down list source.

## Common mistakes

- Sending a file full of `FILTER` and `XLOOKUP` to a client on Excel 2016. They see `#NAME?`. Paste values in the copy you send, or use older functions.
- Using a whole column with `FILTER`, such as `A:A`, without `TRIMRANGE` or a Table. It works but is slower. Use Table references.
