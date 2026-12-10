---
title: Counting and statistics
section: functions
order: 6
summary: "Counting and describing data: COUNT, COUNTA, COUNTBLANK, COUNTIF and COUNTIFS for duplicates and checks, AVERAGEIFS, MAXIFS and MINIFS, MEDIAN, LARGE, SMALL and RANK for top lists, percentiles and quartiles, standard deviation, correlation and regression for cost behaviour, FREQUENCY bands, and forecasting."
act: Microsoft Excel
refs: ["Intermediate to advanced"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft Excel function reference
    url: https://support.microsoft.com/excel
tags: [excel, count, counta, countif, countifs, duplicates, averageifs, maxifs, minifs, median, large, small, rank, percentile, quartile, stdev, correl, slope, intercept, regression, frequency, forecast, statistics, analytical review]
related: [excel/functions/01-maths-and-rounding, excel/practice/01-practical-workbooks-for-practice-in-nepal, excel/features/03-what-if-analysis]
---

## Key points

- `COUNTIFS` is the checking tool: duplicates, missing items, rows that break a rule.
- `MAXIFS`, `MINIFS` and `AVERAGEIFS` work like `SUMIFS`.
- For analytical review, a few statistics go a long way: average, median, top ten, standard deviation and a trend line.

## Counting

| Function | Counts | Example |
| --- | --- | --- |
| `COUNT` | Numbers | `=COUNT(E2:E500)` |
| `COUNTA` | Anything not empty | `=COUNTA(A2:A500)` |
| `COUNTBLANK` | Empty cells | `=COUNTBLANK(C2:C500)` missing PANs |
| `COUNTIF` | One condition | `=COUNTIF(B:B,"Ram Traders")` |
| `COUNTIFS` | Several conditions | `=COUNTIFS(B:B,A2,F:F,"Unpaid")` |
| Distinct values (Microsoft 365) | | `=COUNTA(UNIQUE(B2:B500))` |
| Distinct values (any version) | | `=SUMPRODUCT(1/COUNTIF(B2:B500,B2:B500))` (no blanks in range) |

`=COUNT(E2:E500)` against `=COUNTA(E2:E500)` tells you at once whether some amounts are stored as text.

### Duplicate checks

| Check | Formula in a helper column |
| --- | --- |
| Duplicate bill numbers | `=COUNTIF(B:B,B2)>1` |
| Duplicate party plus bill number | `=COUNTIFS(B:B,B2,C:C,C2)>1` |
| Same amount to the same party on the same day | `=COUNTIFS(A:A,A2,B:B,B2,E:E,E2)>1` |
| Second and later occurrences only | `=COUNTIF(B$2:B2,B2)>1` |

Filter TRUE to review. Conditional Formatting, Highlight Cells, Duplicate Values gives a quick visual check.

### Missing items between two lists

`=COUNTIF(IRD[PAN],A2)=0` marks a party in your TDS ledger that is not on the IRD statement. Run it both ways.

## Averages, highs and lows

| Need | Formula |
| --- | --- |
| Average | `=AVERAGE(E2:E500)` |
| Average with conditions | `=AVERAGEIFS(E:E,B:B,"Sales",D:D,">="&H1)` |
| Middle value | `=MEDIAN(E2:E500)` |
| Largest with a condition | `=MAXIFS(E:E,B:B,A2)` |
| Earliest date for a party | `=MINIFS(A:A,B:B,A2)` |
| Third largest | `=LARGE(E2:E500,3)` |
| Average excluding the top and bottom 5% | `=TRIMMEAN(E2:E500,10%)` |

An average far above the median means a few large items. Look at them.

## Top lists and ranks

| Need | Formula |
| --- | --- |
| Rank, largest first | `=RANK.EQ(E2,E$2:E$100)` |
| Top 10 values | `=LARGE(E$2:E$500,SEQUENCE(10))` |
| Top 10 rows (Microsoft 365) | `=TAKE(SORT(Data,5,-1),10)` |
| Share of total | `=E2/SUM(E$2:E$100)` |
| Cumulative share (Pareto) | `=SUM(E$2:E2)/SUM(E$2:E$100)` on data sorted largest first |

## Spread and distribution

| Function | Use |
| --- | --- |
| `STDEV.S` | Standard deviation of a sample, how far values typically sit from the average |
| `STDEV.P` | When the data is the whole population |
| `PERCENTILE.INC(E:E,0.9)` | The value below which 90% of items fall |
| `QUARTILE.INC(E:E,1)` and 3 | Lower and upper quartiles |
| `STANDARDIZE` | z score; values beyond 3 are outliers worth a look |
| `FREQUENCY` | Counts in bands: `=FREQUENCY(E2:E500,{10000;50000;100000;500000})` |

## Cost behaviour and trend

Monthly units in B2:B13 and total cost in C2:C13:

| Need | Formula |
| --- | --- |
| Variable cost per unit | `=SLOPE(C2:C13,B2:B13)` |
| Fixed cost per month | `=INTERCEPT(C2:C13,B2:B13)` |
| How well units explain cost | `=RSQ(C2:C13,B2:B13)` (closer to 1 is better) |
| Correlation | `=CORREL(B2:B13,C2:C13)` |
| Full regression output | `=LINEST(C2:C13,B2:B13,TRUE,TRUE)` |
| Expected cost at 5,000 units | `=FORECAST.LINEAR(5000,C2:C13,B2:B13)` |
| Seasonal forecast of next month's sales | `=FORECAST.ETS(A14,B2:B37,A2:A37)` with 36 months of history |

Data, Forecast Sheet builds a forecast chart with confidence bands from a date column and a value column in two clicks.

## Sampling helpers

| Need | Formula |
| --- | --- |
| Random number per row | `=RAND()`, then sort by it and take the first n rows |
| Random sample of 25 rows (Microsoft 365) | `=TAKE(SORTBY(Data,RANDARRAY(ROWS(Data))),25)` |
| Every nth item | `=FILTER(Data,MOD(SEQUENCE(ROWS(Data)),10)=0)` |

Random functions change on every recalculation. Paste the sample as values and record the date, the seed method and the population count in the working paper.

## Common mistakes

- `AVERAGE` over a range with zeros for months not yet happened. Use `AVERAGEIF(range,"<>0")`.
- `COUNTIF` on long numbers such as 16 digit account numbers. Excel compares only 15 significant digits, so different accounts can count as duplicates. Compare as text with `SUMPRODUCT(--(A$2:A$500=A2))` on text values.
