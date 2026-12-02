---
title: Capital budgeting
section: core
order: 1
summary: NPV, IRR, MIRR, payback, discounted payback and profitability index, how to build relevant cash flows with Nepal tax, inflation, capital rationing, and ways to bring risk into the appraisal.
act: Corporate finance practice
refs: ["NPV", "IRR", "MIRR", "Profitability index", "Capital rationing"]
last_updated: 2026-12-02
last_verified: 2026-12-02
updated_fy: "2083/84"
verify: false
tags: [capital budgeting, npv, irr, mirr, payback, profitability index, capital rationing, inflation, sensitivity, scenario]
related: [afm/core/02-cost-of-capital-and-capital-structure, afm/core/08-project-finance-hydropower, afm/core/09-formula-sheet]
---

## Key points

- Use incremental, after tax cash flows; ignore sunk costs and allocated overheads that do not change; include opportunity costs and working capital.
- NPV is the primary rule: accept projects with positive NPV at the cost of capital that reflects the project's risk.
- IRR can mislead with non conventional cash flows (more than one sign change) and when ranking mutually exclusive projects of different size or timing. MIRR fixes the reinvestment assumption.
- Treat inflation consistently: nominal cash flows with a nominal rate, or real cash flows with a real rate.

## The methods

$$NPV = \sum_{t=0}^{n} \frac{CF_t}{(1+k)^t}$$

IRR is the rate $r$ at which $NPV = 0$.

$$MIRR = \left(\frac{FV \text{ of inflows compounded at } k}{PV \text{ of outflows discounted at } k}\right)^{1/n} - 1$$

More simply, compound every inflow to the end of the project at the cost of capital, then find the rate that grows the present value of outflows to that terminal value.

$$PI = \frac{PV \text{ of future cash flows}}{\text{Initial investment}}$$

| Method | Strength | Weakness |
|---|---|---|
| NPV | Measures value added; additive | Needs a reliable discount rate |
| IRR | Intuitive percentage | Multiple IRRs; scale and timing ranking errors |
| MIRR | Single answer, realistic reinvestment | Still a rate, not a value |
| Payback | Simple liquidity screen | Ignores time value and later flows |
| Discounted payback | Time value considered | Ignores flows after payback |
| PI | Ranks under single period capital rationing | Misleads with multi period constraints |

## Relevant cash flows for a Nepal company

| Item | Treatment |
|---|---|
| Capital cost | Purchase price, installation, customs duty; exclude recoverable VAT |
| Tax depreciation | Pool method under Schedule 2 of the Income Tax Act; tax saving = depreciation x tax rate, usually lagged one year if tax is paid at the year after |
| Tax holidays | Hydropower and special industries may have exempt periods; tax cash flows are nil or reduced in those years |
| Working capital | Outflow at start or as sales grow; released at the end |
| Terminal value | Salvage net of tax on any balancing gain or the tax relief on a loss |
| Financing costs | Excluded from cash flows; reflected in the discount rate |

## Inflation

$$(1 + i_{nominal}) = (1 + i_{real})(1 + \text{inflation})$$

If different items inflate at different rates, forecast each in nominal terms and discount at the nominal rate.

## Capital rationing

- Single period, divisible projects: rank by PI and accept in order until funds run out.
- Indivisible projects: test combinations and pick the highest total NPV.
- Multi period: linear programming.

## Risk in appraisal

| Technique | Use |
|---|---|
| Sensitivity analysis | Percentage change in each variable that makes NPV zero |
| Scenario analysis | Best, base, worst combinations |
| Probability and expected NPV | Weighted outcomes, standard deviation of NPV |
| Simulation | Many runs on distributions of key variables |
| Risk adjusted discount rate | Higher rate for higher risk projects, or project beta through CAPM |
| Certainty equivalents | Convert risky cash flows to certain ones, discount at the risk free rate |

## Worked example

A machine costs Rs 50 lakh, lasts 5 years with no salvage, and adds pre tax cash flows of Rs 15 lakh a year. Ignore tax for simplicity. At 12 percent, the annuity factor for 5 years is 3.6048.

$$NPV = 15{,}00{,}000 \times 3.6048 - 50{,}00{,}000 = 4{,}07{,}200$$

Positive NPV, so accept. IRR is the rate where the annuity factor is $50/15 = 3.3333$, about 15.2 percent.

## Common mistakes

- Discounting interest payments and also using WACC, which counts financing twice.
- Mixing real cash flows with a nominal discount rate.
