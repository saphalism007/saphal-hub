---
title: Date and time functions
section: functions
order: 5
summary: "Dates that drive compliance work: TODAY, DATE, EDATE, EOMONTH, DATEDIF, YEARFRAC, WEEKDAY, NETWORKDAYS.INTL and WORKDAY.INTL with a Saturday only weekend for Nepal, fiscal year and quarter from a date, days late, ageing, and working with Bikram Sambat dates alongside AD."
act: Microsoft Excel
refs: ["Intermediate"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft Excel function reference
    url: https://support.microsoft.com/excel
tags: [excel, date, today, edate, eomonth, datedif, yearfrac, weekday, networkdays.intl, workday.intl, saturday weekend, fiscal year, quarter, days late, ageing, bikram sambat, bs date, time, hours]
related: [excel/start/02-number-formats-and-custom-formats, excel/functions/01-maths-and-rounding, excel/practice/01-practical-workbooks-for-practice-in-nepal]
---

## Key points

- A date is a whole number of days, so `=C2-B2` is the number of days between them. Format the result as Number, not Date.
- Nepal's weekly holiday is Saturday. Excel's `NETWORKDAYS` and `WORKDAY` assume Saturday and Sunday. Use the `.INTL` versions with weekend code 17 (Saturday only), or 1 for a business that closes on Saturday and Sunday.
- Excel does not know Bikram Sambat. Keep AD dates for calculation and BS dates as text for display, or use a month start table.

## Daily functions

| Need | Formula |
| --- | --- |
| Today | `=TODAY()` |
| Build a date | `=DATE(2026,7,16)` |
| Pull parts | `=YEAR(A2)`, `=MONTH(A2)`, `=DAY(A2)` |
| Days between | `=C2-B2` or `=DAYS(C2,B2)` |
| Same day next month | `=EDATE(A2,1)` |
| Month end | `=EOMONTH(A2,0)` |
| Previous month end | `=EOMONTH(A2,-1)` |
| First day of the month | `=EOMONTH(A2,-1)+1` |
| Day name | `=TEXT(A2,"dddd")` |
| Is it Saturday | `=WEEKDAY(A2)=7` |

## Working days for Nepal

| Need | Formula |
| --- | --- |
| Working days between, Saturday off | `=NETWORKDAYS.INTL(B2,C2,17,Holidays)` |
| Working days, Saturday and Sunday off | `=NETWORKDAYS.INTL(B2,C2,1,Holidays)` |
| Date 15 working days later | `=WORKDAY.INTL(B2,15,17,Holidays)` |
| Custom weekend string | `"0000010"` means only Saturday is off (Monday first, 1 = day off) |

`Holidays` is a named range of public holiday dates. Keep a Holidays sheet with the dates for the year from the government calendar.

## Age, service and periods

| Need | Formula |
| --- | --- |
| Completed years | `=DATEDIF(B2,C2,"Y")` |
| Months after the years | `=DATEDIF(B2,C2,"YM")` |
| Days after the months | `=DATEDIF(B2,C2,"MD")` |
| As a sentence | `=DATEDIF(B2,C2,"Y")&" years "&DATEDIF(B2,C2,"YM")&" months"` |
| Fraction of a year, actual/365 | `=YEARFRAC(B2,C2,3)` |
| Total months | `=DATEDIF(B2,C2,"M")` |

`DATEDIF` does not show in the formula autocomplete, but it works. The "MD" unit can give odd results at month ends; check service period workings for gratuity by hand on a sample.

## Fiscal year, quarter and month from an AD date

The Nepali fiscal year runs from 1 Shrawan to the end of Asar, which falls around mid July in AD. An exact BS conversion needs a calendar table, but where the start date for each year is known, put the AD start dates in a table and look them up.

| Need | Approach |
| --- | --- |
| Fiscal year of a date | Table FYStart (AD start date) and FY (label "2083/84"); `=XLOOKUP(A2, FYStart, FY, , -1)` |
| BS month of a date | Table of BS month start dates in AD with the BS month name and year; `=XLOOKUP(A2, MonthStart, MonthLabel, , -1)` |
| Quarter in the fiscal year | Number the BS months 1 (Shrawan) to 12 (Asar) in the table; quarter `=ROUNDUP(month_no/3,0)` |

The month start dates for each BS year can be taken from this app's Nepali calendar. Keep the table on its own sheet and extend it each year.

:::note Never add a fixed number of days
BS month lengths change from year to year. Never compute a BS date by adding a fixed number of days to an AD date. Always use a table built from the official calendar.
:::

## Days late and interest

| Need | Formula |
| --- | --- |
| Days late, never negative | `=MAX(0, Paid - Due)` |
| Months late, part month counted as a full month | `=IF(Paid<=Due,0,DATEDIF(Due,Paid,"M")+(DAY(Paid)>DAY(Due)))` |
| Simple interest for days late | `=Amount*Rate*MAX(0,Paid-Due)/365` |

For statutory interest and penalties, use the Penalty and interest tool in this app, which follows the rule for each provision.

## Ageing

```
Days: =$H$1 - [@BillDate]       H1 holds the ageing date
Band: =XLOOKUP([@Days], {0;31;61;91;181}, {"0 to 30";"31 to 60";"61 to 90";"91 to 180";"Over 180"}, , -1)
```

Then pivot party against band. See the pivot ideas article.

## Time

| Need | Formula |
| --- | --- |
| Hours between two times | `=(C2-B2)*24` |
| Over midnight | `=MOD(C2-B2,1)*24` |
| Total hours above 24 | Format `[h]:mm` |
| Round to the nearest 15 minutes | `=MROUND(B2,"0:15")` |
| Now | `=NOW()` |

## Practical tips

- Ctrl ; enters today's date as a fixed value (Control ; on a Mac). `TODAY()` changes every day. Use the fixed date for a document date and `TODAY()` for a live ageing report.
- Before relying on imported dates, test with `=ISNUMBER(A2)`. TRUE means a real date.
- A date that shows as 46219 is a real date formatted as a number. Change the format.

## Common mistakes

- Typing 07/08/2026 and assuming 7 August. The computer's regional setting decides. Use `DATE()` or the `d mmm yyyy` format to remove doubt.
- `NETWORKDAYS` with the default weekend for a Nepali office: every Sunday is wrongly treated as a holiday.
- Using 30 days per month for interest where the rule is by actual days.
