---
title: Journal entries in Nepal practice
section: accounting-hub
order: 1
summary: "How VAT, TDS, SSF, advance tax and year end adjustments flow through the books of a Nepali business, with the timing rules that decide which month an entry belongs to. Every entry here is in the Journal entries screen, ready to fill with your own amounts."
act: VAT Act 2052; Income Tax Act 2058; Contribution Based Social Security Act 2074; NFRS
refs: ["VAT Act sections 17 to 19", "Income Tax Act sections 87 to 90, 93, 94", "NAS 1", "NAS 12", "NFRS 16"]
last_updated: 2026-12-03
last_verified: 2026-12-03
updated_fy: "2083/84"
verify: false
sources:
  - label: Inland Revenue Department
    url: https://ird.gov.np/
  - label: Social Security Fund
    url: https://ssf.gov.np/
tags: [journal entry, journal entries, double entry, vat entry, tds entry, ssf entry, payroll entry, accounting entries, voucher, debit credit, book keeping]
related: [afr/accounting-hub/02-model-chart-of-accounts, afr/accounting-hub/03-monthly-reconciliations, firm/books/01-book-closing, tax/direct-tax/13-tds, tax/indirect-tax/03-credit-returns-refunds]
---

## Key points

- Keep tax balances in their own ledgers: VAT receivable, VAT payable, TDS payable, advance income tax (TDS receivable), SSF payable. Never net them inside an expense account.
- TDS is always on the amount before VAT. VAT is never reduced by TDS.
- Book the entry in the month of the invoice or the payment, whichever the law ties the obligation to. That month decides the VAT return and the TDS deposit.
- Every month end, the balances on these tax ledgers must agree with the returns filed. If they do not, the books or the returns are wrong.
- The Journal entries screen holds more than 80 entries. Open one, put in your figures, and it balances itself.

## The tax ledgers and what they mean

| Ledger | Nature | Cleared by |
| --- | --- | --- |
| VAT receivable (input tax) | Asset | Set off against output tax each month |
| VAT payable (output tax) | Liability | Set off, then the balance paid by the 25th |
| TDS payable | Liability | Deposit by the 25th of next month and e-TDS return |
| Advance income tax (TDS receivable, installments) | Asset | Set off against the year's income tax |
| Salary TDS payable | Liability | Deposit with the remuneration tax or social security tax code |
| SSF payable | Liability | Deposit by the 15th of next month |
| Income tax payable | Liability | Set off with advance tax, balance paid with the return |

## Purchases and sales

A credit purchase from a VAT registered supplier splits the invoice three ways: the cost, the input VAT, and the full amount owed. A sale mirrors it.

$$\text{VAT} = \text{value} \times 13\%, \qquad \text{VAT in an inclusive price} = \text{price} \times \tfrac{13}{113}$$

Input tax is claimed only on a tax invoice in the buyer's name and PAN. Where the Act denies credit, or the purchase is for an exempt supply, the VAT is part of the cost and goes into the expense or asset.

## Paying suppliers with TDS

When you pay a fee, rent or contract, the TDS you withhold is your liability until deposited. The supplier is paid the invoice total less the TDS.

| Payment | TDS rate | Base |
| --- | --- | --- |
| Service fee to a VAT registered person | 1.5% | Fee before VAT |
| Service fee to a person not VAT registered | 15% | Fee |
| House rent paid by a business | 10% | Rent |
| Contract above 50,000 | 1.5% | Contract amount before VAT |
| Dividend | 5% | Dividend |

Rates are those in the All rates tool for FY 2083/84.

## Receiving fees net of TDS

On your own side, the TDS a client deducts is an asset: tax paid in advance on your behalf. Debit advance income tax, not an expense. Claim it only once the deposit appears against your PAN on the IRD portal.

## Payroll

Salary entries carry three liabilities: SSF (or provident fund), salary TDS and the net salary. For an SSF employer, contributions are 31% of basic: 20% from the employer, charged to expense, and 11% deducted from the employee. Gratuity is part of the employer's 20% under SSF; outside SSF it is a separate monthly provision of 8.33% of basic.

## Year end

| Adjustment | Entry in short |
| --- | --- |
| Accrued expense | Expense to accrued expenses |
| Prepaid expense | Prepaid to expense |
| Depreciation | Depreciation to accumulated depreciation |
| Loss allowance on receivables | Impairment loss to loss allowance |
| Closing stock (periodic system) | Inventory to cost of sales |
| Current tax | Income tax expense to income tax payable |
| Set off of advance tax | Income tax payable to advance income tax |
| Deferred tax | Deferred tax expense to deferred tax liability, or the reverse |

## Worked example

A trading company buys goods for NPR 2,00,000 plus VAT, sells them for NPR 3,00,000 plus VAT, and pays its VAT registered auditor a fee of NPR 50,000 plus VAT in the same month.

| Entry | Debit | Credit |
| --- | --- | --- |
| Purchases | 2,00,000 | |
| VAT receivable | 26,000 | |
| To Supplier | | 2,26,000 |
| Customer | 3,39,000 | |
| To Sales | | 3,00,000 |
| To VAT payable | | 39,000 |
| Audit fee | 50,000 | |
| VAT receivable | 6,500 | |
| To TDS payable (1.5% of 50,000) | | 750 |
| To Bank | | 55,750 |

Month end: output tax 39,000 less input tax 32,500 leaves VAT payable to IRD of 6,500, due with the return by the 25th. TDS of 750 is deposited by the 25th and reported in the e-TDS return.

## Practical tips

- Set up the tax ledgers once in the chart of accounts and never post to them by hand except through these entries.
- Put the supplier's PAN on every purchase voucher. It is needed for the VAT purchase book and for TDS annexes.
- Reconcile the tax ledgers with the returns every month, not at year end.

## Common mistakes

- Booking TDS on the VAT inclusive amount.
- Debiting TDS deducted by a client to an expense instead of advance tax.
- Netting input and output VAT in one ledger, which hides errors.
- Booking salary net of SSF, so the employer's share never reaches expense.
