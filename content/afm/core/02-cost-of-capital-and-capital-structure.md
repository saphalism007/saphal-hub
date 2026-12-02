---
title: Cost of capital and capital structure
section: core
order: 2
summary: Cost of equity by CAPM and dividend growth, cost of debt after tax, WACC with market weights, project and divisional discount rates, and capital structure theory from traditional view to Modigliani and Miller with taxes.
act: Corporate finance practice
refs: ["CAPM", "Gordon growth model", "WACC", "Modigliani and Miller", "Asset beta"]
last_updated: 2026-12-02
last_verified: 2026-12-02
updated_fy: "2083/84"
verify: false
tags: [cost of capital, wacc, capm, beta, cost of debt, capital structure, modigliani miller, gearing, asset beta]
related: [afm/core/01-capital-budgeting, afm/core/03-valuation, afm/core/09-formula-sheet]
---

## Key points

- WACC is the discount rate for projects of average risk and unchanged financing. Use market values of equity and debt as weights.
- Cost of debt is after tax because interest is deductible: $k_d(1-T)$. For Nepal companies the corporate rate is usually 25 percent; use the client's actual rate where a concession applies.
- For a project with different business risk, ungear a proxy company's equity beta to an asset beta, then regear at the project's gearing.
- With corporate tax, debt adds value through the tax shield (MM 1963), but financial distress and agency costs limit gearing in practice.

## Cost of equity

CAPM:

$$k_e = R_f + \beta_e (R_m - R_f)$$

Dividend growth model:

$$k_e = \frac{D_0(1+g)}{P_0} + g$$

Growth estimate: $g = b \times r$, the retention ratio times the return on reinvested funds.

Nepal practice: the 364 day Treasury bill or a government bond yield is often used as $R_f$; NEPSE based market returns are volatile, so test the equity risk premium for reasonableness and state the source.

## Cost of debt

Irredeemable: $k_d = \frac{I(1-T)}{P_0}$

Redeemable: the IRR of the after tax cash flows (market price now, after tax interest, redemption value).

Bank loans: the effective interest rate after tax, considering service charges.

## WACC

$$WACC = k_e \frac{E}{D+E} + k_d(1-T)\frac{D}{D+E}$$

## Asset beta and project rate

$$\beta_a = \beta_e \frac{E}{E + D(1-T)} + \beta_d \frac{D(1-T)}{E + D(1-T)}$$

Debt beta is often taken as zero. Regear with the same formula solved for $\beta_e$ at the project's gearing.

## Capital structure theories

| View | Conclusion |
|---|---|
| Traditional | An optimal gearing exists where WACC is lowest |
| MM without tax (1958) | Value and WACC independent of gearing; $k_e$ rises linearly with gearing |
| MM with tax (1963) | $V_g = V_u + DT$; WACC falls as gearing rises |
| Trade off theory | Balance tax shield against expected distress costs |
| Pecking order | Internal funds first, then debt, then equity, because of information asymmetry |

## Worked example

Equity market value Rs 60 crore, $k_e$ 16 percent; debt Rs 40 crore at 11 percent; tax 25 percent.

$$WACC = 16\% \times 0.6 + 11\% \times 0.75 \times 0.4 = 9.6\% + 3.3\% = 12.9\%$$

## Common mistakes

- Using book values when market values are available.
- Using WACC for a project whose risk differs from the company's.
