---
title: Financial functions
section: functions
order: 7
summary: "Loans, investments and depreciation: PMT, IPMT, PPMT, CUMIPMT and a full EMI schedule, RATE to find the true cost of a hire purchase offer, NPER, PV and FV, NPV and IRR versus XNPV and XIRR for real dated cash flows, EFFECT for comparing bank rates, RRI for growth, and SLN, DB, DDB and VDB for depreciation."
act: Microsoft Excel
refs: ["Intermediate to advanced"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft Excel function reference
    url: https://support.microsoft.com/excel
tags: [excel, pmt, emi, ipmt, ppmt, cumipmt, loan schedule, amortisation, rate, nper, pv, fv, npv, irr, xnpv, xirr, mirr, effect, nominal, rri, cagr, sln, db, ddb, vdb, depreciation, recurring deposit]
related: [excel/features/03-what-if-analysis, excel/practice/01-practical-workbooks-for-practice-in-nepal, advisory/valuation/02-dcf-worked-example]
---

## Key points

- Keep the period consistent. A monthly loan uses rate/12 and months. A quarterly one uses rate/4 and quarters.
- Excel uses a sign convention: money you receive is positive, money you pay is negative. That is why `PMT` on a positive loan returns a negative instalment. Put a minus in front of the loan amount to get a positive answer.
- For cash flows on real dates, use `XNPV` and `XIRR`, not `NPV` and `IRR`.

## Loans

Loan 25,00,000 at 11% a year, 5 years, monthly instalments.

| Need | Formula | Result |
| --- | --- | --- |
| EMI | `=PMT(11%/12, 60, -2500000)` | 54,356 approx |
| Interest in month 1 | `=IPMT(11%/12, 1, 60, -2500000)` | 22,917 approx |
| Principal in month 1 | `=PPMT(11%/12, 1, 60, -2500000)` | 31,439 approx |
| Interest in months 1 to 12 | `=-CUMIPMT(11%/12, 60, 2500000, 1, 12, 0)` | Interest for the first year |
| Principal in months 1 to 12 | `=-CUMPRINC(11%/12, 60, 2500000, 1, 12, 0)` | Principal repaid in the first year |
| Months to repay at 60,000 a month | `=NPER(11%/12, -60000, 2500000)` | 53 months approx |
| Loan you can take for an EMI of 40,000 | `=PV(11%/12, 60, -40000)` | Loan amount |

### EMI schedule in four columns

| Column | Row 2 formula | Then |
| --- | --- | --- |
| Month (A) | `=SEQUENCE(60)` or 1 and fill down | |
| Opening (B) | `=Loan` | B3: `=E2` |
| Interest (C) | `=ROUND(B2*Rate/12,2)` | copy down |
| Principal (D) | `=EMI-C2` | copy down |
| Closing (E) | `=B2-D2` | copy down |

The closing balance in month 60 should be zero, give or take rounding. Split interest by fiscal year with `SUMIFS` on a date column for the interest expense and the current and non current split of the loan.

## True cost of an offer

A vehicle dealer offers 5,00,000 financed at 36 instalments of 17,000. What is the annual rate?

```
=RATE(36, -17000, 500000)*12
```

The answer, about 13.6%, is the rate to compare with a bank loan. Flat rate offers always hide a higher effective rate.

## Deposits and investments

| Need | Formula |
| --- | --- |
| Value of 10,000 a month for 5 years at 8% | `=FV(8%/12, 60, -10000)` |
| Lump sum needed today for 20 lakh in 10 years at 9% | `=PV(9%, 10, 0, -2000000)` |
| Effective annual rate of 10% compounded quarterly | `=EFFECT(10%, 4)` |
| Nominal rate from an effective rate | `=NOMINAL(10.38%, 4)` |
| Growth rate from 50 lakh to 1.2 crore in 6 years (CAGR) | `=RRI(6, 5000000, 12000000)` |
| Years to double at 8% | `=PDURATION(8%, 1, 2)` |

## Project appraisal

| Function | When |
| --- | --- |
| `NPV(rate, flows)` | Flows at the end of equal periods. The first flow is discounted one period, so add the time 0 outlay separately: `=NPV(12%, C3:C12)+C2` |
| `IRR(flows)` | Equal periods, including the time 0 outlay as a negative |
| `XNPV(rate, flows, dates)` | Flows on actual dates. Discounts to the first date. |
| `XIRR(flows, dates)` | Return on real dated flows: share purchases, dividends, a property, a SIP |
| `MIRR(flows, finance_rate, reinvest_rate)` | When reinvesting at the IRR is not realistic |

### Return on a share portfolio with XIRR

| Date | Flow |
| --- | --- |
| 1 Aug 2024 | -2,00,000 (purchase) |
| 15 Jan 2025 | 8,000 (cash dividend) |
| 10 Mar 2026 | -50,000 (rights) |
| 10 Dec 2026 | 3,10,000 (value today) |

`=XIRR(B2:B5, A2:A5)` gives the annual return. Money out is negative, money in and the closing value are positive.

## Depreciation

Cost 10,00,000, residual 1,00,000, life 5 years.

| Method | Formula for year 1 |
| --- | --- |
| Straight line | `=SLN(1000000, 100000, 5)` |
| Fixed rate declining balance | `=DB(1000000, 100000, 5, 1)` |
| Double declining | `=DDB(1000000, 100000, 5, 1)` |
| Declining with switch to straight line, any period | `=VDB(1000000, 100000, 5, 0, 1)` |
| Sum of years digits | `=SYD(1000000, 100000, 5, 1)` |

:::note Tax depreciation in Nepal
Depreciation for income tax follows the pool method and rates in Schedule 2 of the Income Tax Act, which Excel's functions do not model. Build the pool working yourself (opening pool plus additions with the one third and two thirds rule, less disposals, times the pool rate), or use the depreciation tool in this app.
:::

## Common mistakes

- Annual rate with monthly periods: `=PMT(11%, 60, ...)` gives an absurd EMI. Divide the rate by 12.
- `NPV` including the time 0 flow in the range. It discounts the outlay one year and overstates the NPV.
- `IRR` with flows that change sign several times. There can be more than one IRR; use `MIRR` or NPV at a required rate.
