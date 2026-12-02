---
title: AFM formula sheet
section: core
order: 9
summary: Every formula used in the AFM articles on one printable page, grouped by topic.
act: Corporate finance practice
refs: ["Time value", "Cost of capital", "Valuation", "Risk", "Working capital"]
last_updated: 2026-12-02
last_verified: 2026-12-02
updated_fy: "2083/84"
verify: false
tags: [formula sheet, afm, npv, wacc, capm, black scholes, eoq, parity]
related: [afm/core/01-capital-budgeting, cost/core/09-formula-sheet]
---

## Time value

| Item | Formula |
|---|---|
| Present value | $PV = \frac{FV}{(1+r)^n}$ |
| Annuity factor | $\frac{1 - (1+r)^{-n}}{r}$ |
| Perpetuity | $\frac{C}{r}$; growing $\frac{C_1}{r - g}$ |
| Effective annual rate | $(1 + \frac{i}{m})^m - 1$ |
| Real and nominal | $(1+n) = (1+r)(1+h)$ |

## Cost of capital

| Item | Formula |
|---|---|
| CAPM | $k_e = R_f + \beta(R_m - R_f)$ |
| Dividend growth | $k_e = \frac{D_1}{P_0} + g$; $g = br$ |
| Irredeemable debt | $k_d = \frac{I(1-T)}{P_0}$ |
| WACC | $k_e\frac{E}{V} + k_d(1-T)\frac{D}{V}$ |
| Asset beta | $\beta_a = \beta_e\frac{E}{E + D(1-T)}$ (debt beta zero) |
| MM with tax | $V_g = V_u + DT$ |

## Valuation

| Item | Formula |
|---|---|
| FCFF | $EBIT(1-T) + Dep - Capex - \Delta WC$ |
| FCFE | $FCFF - Int(1-T) + \text{Net borrowing}$ |
| Terminal value | $\frac{FCF_{n+1}}{k - g}$ |
| Gordon price | $P_0 = \frac{E_1(1-b)}{k_e - br}$ |
| Walter price | $\frac{D + \frac{r}{k_e}(E - D)}{k_e}$ |

## Risk

| Item | Formula |
|---|---|
| Portfolio SD | $\sqrt{w_a^2\sigma_a^2 + w_b^2\sigma_b^2 + 2w_aw_b\rho\sigma_a\sigma_b}$ |
| Sharpe | $\frac{R_p - R_f}{\sigma_p}$ |
| Treynor | $\frac{R_p - R_f}{\beta_p}$ |
| Jensen | $R_p - [R_f + \beta_p(R_m - R_f)]$ |
| Interest rate parity | $F = S\frac{1 + i_q}{1 + i_b}$ |
| PPP | $S_1 = S_0\frac{1 + h_q}{1 + h_b}$ |
| Put call parity | $C + PV(X) = P + S$ |
| Black Scholes | $C = SN(d_1) - Xe^{-rT}N(d_2)$ |

## Working capital and projects

| Item | Formula |
|---|---|
| Cash conversion cycle | Inventory days + receivable days minus payable days |
| EOQ | $\sqrt{\frac{2DC_o}{C_h}}$ |
| Baumol | $\sqrt{\frac{2TF}{i}}$ |
| Miller Orr spread | $3\left(\frac{3}{4}\frac{F\sigma^2}{i}\right)^{1/3}$ |
| DSCR | $\frac{CFADS}{\text{Principal} + \text{Interest}}$ |
| Profitability index | $\frac{PV \text{ of inflows}}{\text{Investment}}$ |

The AFM and Cost calculators in Tools compute NPV, IRR, WACC, EOQ and break even with working shown.
