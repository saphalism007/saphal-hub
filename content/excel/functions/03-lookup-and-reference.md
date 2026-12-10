---
title: Lookup and reference
section: functions
order: 3
summary: "Finding and pulling data: VLOOKUP and its limits, XLOOKUP in full, INDEX with MATCH for older Excel, two way lookups, approximate match for slabs and rates, last entry, lookups with several conditions, and INDIRECT, OFFSET, CHOOSE and HYPERLINK."
act: Microsoft Excel
refs: ["Intermediate"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft Excel function reference
    url: https://support.microsoft.com/excel
tags: [excel, vlookup, xlookup, hlookup, index match, xmatch, match, two way lookup, approximate match, multiple criteria lookup, indirect, offset, choose, hyperlink, lookup]
related: [excel/functions/08-dynamic-arrays, excel/functions/02-logic-and-error-handling, excel/practice/01-practical-workbooks-for-practice-in-nepal]
---

## Key points

- Use `XLOOKUP` if everyone who opens the file has Excel 2021, Excel 2024 or Microsoft 365. Otherwise use `INDEX` with `MATCH`, which works everywhere.
- In `VLOOKUP`, always type `FALSE` (or 0) as the last argument. Leaving it out means approximate match on unsorted data, which returns wrong answers without any error.
- Lookup keys must match exactly: same type (number or text), no extra spaces. Most lookup failures are data problems, not formula problems.

## VLOOKUP

```
=VLOOKUP(lookup_value, table, column_number, FALSE)
```

`=VLOOKUP(A2, PartyMaster!A:D, 3, FALSE)` finds A2 in column A of the master and returns column 3 (C).

Limits:
- Looks only in the first column and returns only to the right.
- The column number is a fixed count. Insert a column in the master and the formula returns the wrong field.
- Returns only the first match.

## XLOOKUP

```
=XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])
```

| Need | Formula |
| --- | --- |
| Basic | `=XLOOKUP(A2, Master[PAN], Master[Name])` |
| With a message | `=XLOOKUP(A2, Master[PAN], Master[Name], "Not found")` |
| Look left | Return array can be any column, left or right |
| Several columns at once | `=XLOOKUP(A2, Master[PAN], Master[[Name]:[Address]])` spills Name to Address |
| Last match (latest rate) | `=XLOOKUP(A2, Rates[Item], Rates[Rate], , 0, -1)` searches from the bottom |
| Approximate, next smaller | match_mode -1, for slabs |
| Approximate, next larger | match_mode 1 |
| Wildcard | match_mode 2: `=XLOOKUP("*"&B2&"*", Master[Name], Master[PAN], , 2)` |

### Two way lookup

Rates by item down the side and by year across the top:

```
=XLOOKUP(B2, Items, XLOOKUP(C2, Years, RateGrid))
```

The inner `XLOOKUP` returns the whole column for the year; the outer one picks the item.

## INDEX and MATCH

```
=INDEX(return_range, MATCH(lookup_value, lookup_range, 0))
```

`=INDEX(Master!C:C, MATCH(A2, Master!A:A, 0))` does what the `VLOOKUP` above does, but looks in any column, returns from any column, and does not break when columns are inserted.

Two way:

```
=INDEX(RateGrid, MATCH(B2, Items, 0), MATCH(C2, Years, 0))
```

## Approximate match for bands

A late fee table with "days from" in column A and fee in column B, sorted ascending:

```
=XLOOKUP(D2, A2:A6, B2:B6, , -1)
=VLOOKUP(D2, A2:B6, 2, TRUE)         older Excel, table must be sorted
=INDEX(B2:B6, MATCH(D2, A2:A6, 1))   older Excel, table must be sorted
```

## Lookups with several conditions

Find the amount for a party and a bill number:

```
=XLOOKUP(1, (Bills[Party]=A2)*(Bills[BillNo]=B2), Bills[Amount], "Not found")
```

Older Excel: add a helper column in the data that joins the keys, `=[@Party]&"|"&[@BillNo]`, and look up `A2&"|"&B2`.

Where several rows can match, `FILTER` returns all of them: see the dynamic arrays article.

## The last value in a column

| Need | Formula |
| --- | --- |
| Last number | `=LOOKUP(9.99E+307, D:D)` |
| Last text or number | `=LOOKUP(2, 1/(D:D<>""), D:D)` |
| Microsoft 365 | `=TAKE(TOCOL(D:D,1),-1)` |

## INDIRECT, OFFSET, CHOOSE

| Function | Example | Note |
| --- | --- | --- |
| `INDIRECT` | `=SUM(INDIRECT("'"&A2&"'!D2:D100"))` with month names in A | Pulls from the sheet named in a cell. Volatile: recalculates on every change, so big files slow down. Breaks if a sheet is renamed. |
| `OFFSET` | `=SUM(OFFSET(D1,1,0,B1,1))` sums the first B1 rows | Volatile. Prefer `INDEX`: `=SUM(D2:INDEX(D:D,B1+1))` |
| `CHOOSE` | `=CHOOSE(B1, Low, Base, High)` | Scenario switch on an assumptions sheet |
| `HYPERLINK` | `=HYPERLINK("#'"&A2&"'!A1", A2)` | Index sheet with a clickable link to each sheet |

## Practical tips

- Lookup returns 0 for a blank source cell. To show blank: `=XLOOKUP(...)&""` returns text, or wrap in `IF(x="","",x)`.
- Numbers stored as text versus real numbers: `=XLOOKUP(A2&"", Master[PAN]&"", Master[Name])` compares both as text.
- Speed on big data: sort the lookup column and use binary search (search_mode 2 in `XLOOKUP`), or bring the tables together in Power Query.

## Common mistakes

- `#N/A` because of a trailing space. Test with `=LEN(A2)` against what you expect.
- Lookup range and return range of different lengths in `XLOOKUP`. Excel returns `#VALUE!`.
- Copying a `VLOOKUP` across columns without making the table reference absolute.
