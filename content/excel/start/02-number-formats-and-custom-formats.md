---
title: Number formats and custom formats
section: start
order: 2
summary: "How Excel stores numbers, dates and times, the built in formats, and custom format codes for lakh and crore grouping, brackets for negatives, figures in lakh, hiding zeros, and dates written the way Nepali reports need them."
act: Microsoft Excel
refs: ["Beginner"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft support, number format codes
    url: https://support.microsoft.com/excel
tags: [excel, number format, custom format, lakh, crore, indian format, negative brackets, accounting format, date format, hide zero, format cells]
related: [excel/start/01-cells-references-and-formulas, excel/functions/05-date-and-time-functions]
---

## Key points

- A format changes how a number looks, never its value. `1234.567` shown as `1,235` is still `1234.567` in every calculation. Round with `ROUND` if the value itself must change.
- Dates are whole numbers (days counted from 1 January 1900) and times are fractions of a day. That is why you can subtract one date from another.
- Ctrl 1 (Cmd 1 on a Mac) opens Format Cells. Custom formats live under Number, Custom.

## The built in formats

| Format | Shows 1234567.891 as | Use for |
| --- | --- | --- |
| General | 1234567.891 | Default, no fixed decimals |
| Number, 2 decimals, separator | 1,234,567.89 | Most working papers |
| Accounting | Aligned symbol and decimals, zero as a dash | Statements |
| Percentage | 123456789.10% | Rates (type 13% or 0.13) |
| Text | Stored as typed | PAN, cheque and account numbers you do not want rounded |

A PAN or a 16 digit bank account number typed as a number loses leading zeros or turns into scientific notation. Format the column as Text first, or type an apostrophe before the number.

## How a custom format is built

A custom format has up to four parts separated by semicolons:

```
positive ; negative ; zero ; text
```

| Code | Meaning |
| --- | --- |
| `0` | A digit, shown even if zero |
| `#` | A digit, hidden if not needed |
| `,` | Thousands separator, or (at the end) divide by 1,000 |
| `.` | Decimal point |
| `"text"` | Literal text |
| `[Red]`, `[Blue]` | Colour |
| `[>=100000]` | A condition (up to two per format) |
| `@` | The text that was typed |
| `_)` | A space the width of a bracket, to line up positive and negative figures |

## Formats used in Nepali practice

### Lakh and crore grouping (12,34,567)

Windows users can switch the whole computer to Indian grouping in regional settings, which changes every workbook. To do it inside one file:

```
[>=10000000]##\,##\,##\,##0;[>=100000]##\,##\,##0;##,##0
```

This handles positive values up to 99 crore. Negative values fall into the third branch and show with ordinary grouping, so keep negatives in a separate column or use the next format on a column of absolute values.

### Brackets for negatives

```
#,##0_);(#,##0);"-"_)
```

Positive 1,25,000 shows as `125,000 `, negative as `(125,000)`, zero as a dash.

### Show in lakh or in thousands

| Want | Code | 12,34,567 shows as |
| --- | --- | --- |
| Thousands | `#,##0,` | 1,235 |
| Millions | `#,##0.0,,` | 1.2 |
| Lakh (no built in code) | Divide in a helper column: `=A2/100000` with format `0.00 "lakh"` | 12.35 lakh |

### Labels inside the format

| Code | Shows 45 as |
| --- | --- |
| `0 "days"` | 45 days |
| `"NPR "#,##0` | NPR 45 |
| `0%;[Red]-0%` | Negative percentages in red |

### Hide zeros

`#,##0;-#,##0;;@` leaves zero cells blank. File, Options, Advanced, "Show a zero in cells that have zero value" does it for a whole sheet.

## Date formats

| Code | 16 July 2026 shows as |
| --- | --- |
| `dd-mm-yyyy` | 16-07-2026 |
| `d mmm yyyy` | 16 Jul 2026 |
| `dddd` | Thursday |
| `mmm-yy` | Jul-26 |
| `yyyy-mm-dd` | 2026-07-16 (sorts correctly even as text) |

:::note Bikram Sambat dates
Excel has no Bikram Sambat calendar. Keep the AD date in one column as a real date for calculations, and the BS date in the next column as text in the form 2083-03-32 so it sorts. Convert with the date converter in this app, or build a lookup table of BS month start dates and use `XLOOKUP` with approximate match.
:::

## Time and hours

Hours worked beyond 24 need square brackets: `[h]:mm`. Without them 26 hours shows as 2:00. Multiply a time by 24 to get decimal hours for billing: `=B2*24`.

## Practical tips

- Format Painter (the brush on Home) copies a format. Double click it to paint several places, Esc to stop.
- Cell Styles (Home, Styles) let you define Input, Calculation and Total styles once and reuse them.
- `TEXT` applies a format inside a formula: `="Total payable NPR "&TEXT(D20,"#,##0")`.

## Common mistakes

- Rounding by format and then adding. The shown total differs by a rupee from the sum of shown figures. Use `ROUND` in the calculation for anything that goes into a return.
- Dates typed as text such as 16.07.2026. They cannot be sorted or subtracted. Convert with Text to Columns (choose Date, DMY) or `DATEVALUE`.
