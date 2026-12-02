---
title: Anatomy of an article
module: reference
section: about
order: 3
summary: The standard layout every library article follows, shown with a worked example of a present value calculation.
last_updated: 2026-12-02
last_verified: 2026-12-02
tags: [format, template, katex, formula, npv]
related: [reference/about/accuracy-policy]
---

## Key points

- Every article opens with a summary and key points.
- The substance follows, with section or paragraph references and tables.
- Formulas are typeset, worked examples use real numbers, and each article closes with practical tips, common mistakes, related penalties, related articles and official sources.

## Formulas

Formulas are typeset so they read the way they would on paper. For example, the net present value of a series of cash flows $C_t$ at a discount rate $r$ is

$$
\text{NPV} = \sum_{t=0}^{n} \frac{C_t}{(1+r)^t}
$$

## Worked example

:::example Present value of three receipts
A project costs NPR 10,00,000 today and returns NPR 4,00,000 at the end of each of the next three years. At a discount rate of 10 percent:

| Year | Cash flow (NPR) | Discount factor | Present value (NPR) |
|---|---:|---:|---:|
| 0 | (10,00,000) | 1.0000 | (10,00,000) |
| 1 | 4,00,000 | 0.9091 | 3,63,636 |
| 2 | 4,00,000 | 0.8264 | 3,30,579 |
| 3 | 4,00,000 | 0.7513 | 3,00,526 |
| | | NPV | (5,259) |

The NPV is slightly negative, so at 10 percent the project does not quite recover its cost of capital.
:::

## Practical tips

:::tip
Round only the final figure. Rounding each discount factor to four places is fine for a working paper, but say so in the note.
:::

## Common mistakes

:::mistake
Discounting the year 0 cash flow. The initial outlay is already in present value terms.
:::
