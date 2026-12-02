---
title: Portfolio management
section: core
order: 7
summary: Return and risk of a portfolio, diversification and correlation, the efficient frontier and capital market line, CAPM and the security market line, performance measures, and notes on investing through NEPSE and mutual funds.
act: Portfolio theory; Securities Act 2063
refs: ["Markowitz", "CML", "SML", "Sharpe", "Treynor", "Jensen's alpha"]
last_updated: 2026-12-02
last_verified: 2026-12-02
updated_fy: "2083/84"
verify: false
tags: [portfolio, diversification, correlation, efficient frontier, capm, sharpe, treynor, jensen, nepse, mutual fund]
related: [afm/core/02-cost-of-capital-and-capital-structure, law/corporate-laws/08-securities-act-and-sebon, afm/core/09-formula-sheet]
---

## Key points

- Diversification removes unsystematic risk; only systematic (market) risk, measured by beta, is rewarded.
- The lower the correlation between assets, the greater the risk reduction.
- Sharpe uses total risk and suits a whole portfolio; Treynor uses beta and suits a part of a diversified portfolio; Jensen's alpha measures return above CAPM.

## Two asset portfolio

$$R_p = w_a R_a + w_b R_b$$
$$\sigma_p = \sqrt{w_a^2\sigma_a^2 + w_b^2\sigma_b^2 + 2w_aw_b\rho_{ab}\sigma_a\sigma_b}$$

Minimum variance weight of A:

$$w_a = \frac{\sigma_b^2 - \rho\sigma_a\sigma_b}{\sigma_a^2 + \sigma_b^2 - 2\rho\sigma_a\sigma_b}$$

## Lines

Capital market line: $E(R_p) = R_f + \frac{E(R_m) - R_f}{\sigma_m}\sigma_p$ for efficient portfolios.

Security market line: $E(R_i) = R_f + \beta_i(E(R_m) - R_f)$ for any asset.

## Performance measures

| Measure | Formula |
|---|---|
| Sharpe | $\frac{R_p - R_f}{\sigma_p}$ |
| Treynor | $\frac{R_p - R_f}{\beta_p}$ |
| Jensen's alpha | $R_p - [R_f + \beta_p(R_m - R_f)]$ |

## Nepal notes

- NEPSE is concentrated in banks, hydropower and insurance; sector diversification inside NEPSE is limited, so correlations are high.
- Mutual funds report NAV weekly or monthly; compare returns after fees against the NEPSE index.
- Dividend and capital gains tax rates for individuals differ by listed and unlisted and by holding period; see the tax module.

## Common mistakes

- Judging a fund by return alone without risk adjustment.
- Using a beta estimated from a few months of thinly traded NEPSE data.
