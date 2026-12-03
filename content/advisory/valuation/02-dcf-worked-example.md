---
title: DCF valuation, worked example
section: valuation
order: 2
summary: "A complete discounted cash flow valuation of an unlisted Nepali company, from free cash flow to equity value per share, with the net asset and earnings methods as cross checks."
act: International Valuation Standards
refs: ["IVS 105"]
last_updated: 2026-12-03
last_verified: 2026-12-03
updated_fy: "2083/84"
verify: false
sources:
  - label: International Valuation Standards Council
    url: https://www.ivsc.org/
tags: [dcf example, discounted cash flow, terminal value, enterprise value, equity value, per share, valuation example]
related: [advisory/valuation/01-valuation-in-nepal-practice, afm/core/03-valuation]
---

## Key points

- Free cash flow to the firm = EBIT x (1 less tax rate) + depreciation, less capital expenditure, less increase in working capital.
- Discount at WACC; add the present value of the terminal value; deduct net debt to reach equity.
- The same figures are preloaded in the Business valuation calculator, so you can change any input and see the effect.

## Facts

A manufacturing company, 10,00,000 shares. Forecast free cash flow (NPR): year 1, 1,20,00,000; year 2, 1,35,00,000; year 3, 1,50,00,000; year 4, 1,62,00,000; year 5, 1,75,00,000. WACC 14 percent; growth after year 5, 5 percent. Debt 3,00,00,000; cash 50,00,000. Net assets at fair value 7,50,00,000. Maintainable profit after tax 1,10,00,000; peer price to earnings 9.

## Working

| Year | Cash flow | Discount factor at 14% | Present value |
|---|---|---|---|
| 1 | 1,20,00,000 | 0.8772 | 1,05,26,316 |
| 2 | 1,35,00,000 | 0.7695 | 1,03,87,812 |
| 3 | 1,50,00,000 | 0.6750 | 1,01,24,573 |
| 4 | 1,62,00,000 | 0.5921 | 95,91,700 |
| 5 | 1,75,00,000 | 0.5194 | 90,88,952 |
| Total | | | 4,97,19,352 |

Terminal value at the end of year 5:

$$TV = \frac{1,75,00,000 \times 1.05}{0.14 - 0.05} = 20,41,66,667$$

Present value of the terminal value: 20,41,66,667 x 0.5194 = 10,60,37,769.

| | NPR |
|---|---|
| Present value of forecast cash flows | 4,97,19,352 |
| Present value of terminal value | 10,60,37,769 |
| Enterprise value | 15,57,57,121 |
| Less net debt (3,00,00,000 less 50,00,000) | (2,50,00,000) |
| Equity value | 13,07,57,121 |
| Per share | 130.76 |

The terminal value is 68 percent of enterprise value, which is acceptable for a mature business but should be tested.

## Cross checks

| Method | Equity value | Per share |
|---|---|---|
| DCF | 13,07,57,121 | 130.76 |
| Net assets | 7,50,00,000 | 75.00 |
| Earnings multiple (1,10,00,000 x 9) | 9,90,00,000 | 99.00 |

A reasonable conclusion here weights DCF most, since the business is profitable and growing, and reports a range, for example 110 to 130 a share, with the reasons.

## Sensitivity

Change WACC to 15 percent or growth to 4 percent in the calculator to show the client how the value moves; include that table in the report.
