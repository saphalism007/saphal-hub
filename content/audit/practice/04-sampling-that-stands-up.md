---
title: Sampling that stands up to review
section: practice
order: 4
summary: "Choosing sample sizes and items in a practical, defensible way for audits in Nepal: when to test everything above a threshold, how to size a non statistical sample from risk and materiality, how to select items, and what to do with errors found."
act: NSA 530
refs: ["NSA 530", "NSA 330", "NSA 500"]
last_updated: 2026-12-03
last_verified: 2026-12-03
updated_fy: "2083/84"
verify: false
sources:
  - label: ICAN, Nepal Standards on Auditing
    url: https://www.ican.org.np/
tags: [audit sampling, sample size, selection, key items, haphazard, random sampling, monetary unit sampling, projected misstatement, nsa 530]
related: [audit/practice/03-working-papers-referencing-and-review, other/it-audit/02-data-analytics-in-audit, audit/standards/02-acceptance-planning-risk-materiality]
---

## Key points

- First take out key items: every item above performance materiality and every unusual item. Test all of them. Sample only from what is left.
- Sample size rises with risk and with the population value, and falls as the tolerable misstatement rises.
- Record the population, how it was checked as complete, the sample size and why, how items were picked, and how errors were evaluated.

## A simple sizing method

This is a common practical approach for non statistical samples, not a figure from the standard. The firm should set its own table in its methodology.

$$\text{Sample size} = \frac{\text{Population value after key items}}{\text{Tolerable misstatement}} \times \text{Confidence factor}$$

| Assessed risk of material misstatement | Confidence factor |
|---|---|
| Low, controls tested and effective | 1 |
| Moderate | 2 |
| High or significant risk | 3 |

Round up, and do not go below about 10 items for any population worth testing.

## Selecting items

| Method | When |
|---|---|
| Random (spreadsheet RAND or a random start with a fixed interval) | Default; easy to defend |
| Systematic by value (monetary unit) | When overstatement is the risk; larger items more likely to be picked |
| Haphazard | Only when no listing exists; describe how you avoided bias |
| Block (one month) | Not a sample of the year; use only for cut off or a specific test |

## Evaluating errors

1. Ask why the error happened. A one off error and a system error are different.
2. Project the error to the population: error rate in the sample times the untested population value.
3. Add the projection to the summary of misstatements.
4. If projected plus known errors approach tolerable misstatement, extend the test or ask the client to correct the whole population.

## Worked example

Expenses of NPR 2.4 crore. Performance materiality NPR 6 lakh. Twelve bills above NPR 6 lakh total NPR 1.1 crore and are all tested. The rest, NPR 1.3 crore, has moderate risk: 1.3 crore divided by 6 lakh is about 21.7, times 2, so 44 items. Two items lack a bill in the entity's name, totalling NPR 18,000 in a sample worth NPR 9.5 lakh. The error rate is about 1.9%, projected over NPR 1.3 crore gives about NPR 2.5 lakh, below performance materiality. The items are noted for the management letter and the tax disallowance.

## Practical tips

- Pull the population straight from the software export, and check its total with the ledger before sampling.
- Keep the sample selection sheet in the file with the random numbers or interval used.
- Use data analytics for full population tests where possible: duplicate bills, missing PAN, weekend entries.

## Common mistakes

- Sampling 25 items in every area regardless of risk.
- Treating an error as an isolated case without asking why.
- Sampling from a listing that does not agree to the ledger.
