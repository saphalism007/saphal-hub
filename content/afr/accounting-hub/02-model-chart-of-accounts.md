---
title: Model chart of accounts for a Nepali business
section: accounting-hub
order: 2
summary: "A ready chart of accounts with codes, grouped to match NFRS for SMEs statements and the Nepal tax returns, with the ledgers that VAT, TDS, SSF and the OCR returns need. Adapt it in any accounting software."
act: NFRS for SMEs; NAS 1; Income Tax Act 2058; VAT Act 2052
refs: ["NAS 1 presentation", "NFRS for SMEs section 4 and 5", "VAT Rules 2053, Rule 23"]
last_updated: 2026-12-03
last_verified: 2026-12-03
updated_fy: "2083/84"
verify: false
sources:
  - label: Accounting Standards Board Nepal
    url: https://www.asb.org.np/
tags: [chart of accounts, ledger, account codes, coa, tally, accounting software setup, book keeping, ledger list]
related: [afr/accounting-hub/01-journal-entries-in-nepal-practice, afr/statements/01-preparing-financial-statements, firm/books/02-rebuilding-messy-books]
---

## Key points

- A good chart of accounts lets you print the financial statements, the VAT books and the tax annexes without reworking anything.
- Use four digit codes: the first digit is the class, the second the group. Leave gaps so new ledgers fit in order.
- Separate every tax ledger. Separate related party balances. Separate staff advances from trade receivables.
- Keep the chart short. Use sub ledgers (parties, staff, projects, branches) instead of one ledger per customer.

## Classes

| Code | Class | Statement |
| --- | --- | --- |
| 1000 | Assets | Statement of financial position |
| 2000 | Liabilities | Statement of financial position |
| 3000 | Equity | Statement of financial position |
| 4000 | Income | Profit or loss |
| 5000 | Cost of sales | Profit or loss |
| 6000 | Operating expenses | Profit or loss |
| 7000 | Finance cost, tax and other | Profit or loss |

## Model ledgers

| Code | Ledger | Note |
| --- | --- | --- |
| 1100 | Land and buildings | Pool A for tax |
| 1110 | Furniture, computers and office equipment | Pool B |
| 1120 | Vehicles | Pool C |
| 1130 | Plant and machinery | Pool D |
| 1190 | Accumulated depreciation, by class | One per asset class |
| 1200 | Capital work in progress | |
| 1300 | Investments | Split by FVTPL, FVOCI, amortised cost |
| 1400 | Inventory: raw material, work in progress, finished goods, trading goods | |
| 1500 | Trade receivables | Sub ledger by customer, with PAN |
| 1510 | Loss allowance on receivables | |
| 1520 | Advances to suppliers | |
| 1530 | Staff advances | |
| 1540 | Related party receivables | Needed for NAS 24 disclosure |
| 1550 | Deposits and prepayments | |
| 1600 | VAT receivable (input tax) | |
| 1610 | Advance income tax (installments and TDS receivable) | |
| 1620 | VAT deposited by government customers | |
| 1700 | Cash in hand | |
| 1710 | Bank accounts | One per account |
| 1720 | LC margin | |
| 2100 | Long term borrowings | Split current portion at year end |
| 2200 | Short term borrowings and overdraft | |
| 2300 | Trade payables | Sub ledger by supplier, with PAN |
| 2310 | Related party payables | |
| 2400 | VAT payable (output tax) | |
| 2410 | VAT payable to IRD (after set off) | |
| 2420 | TDS payable | Sub ledger by TDS type helps the e-TDS return |
| 2430 | Salary TDS payable | |
| 2440 | SSF or provident fund payable | |
| 2450 | Income tax payable | |
| 2500 | Accrued expenses, audit fee payable | |
| 2510 | Advances from customers (contract liabilities) | |
| 2600 | Provisions: gratuity, leave, bonus, claims | |
| 2700 | Deferred tax liability | Or 1800 for an asset |
| 2800 | Lease liabilities | NFRS 16 |
| 3100 | Share capital | Capital account for a proprietor |
| 3200 | Share premium | |
| 3300 | Reserves | |
| 3400 | Retained earnings | |
| 3500 | Drawings | Proprietorship and partnership only |
| 4100 | Sales of goods | Taxable, exempt and export as sub ledgers |
| 4200 | Service income | |
| 4300 | Other income: interest, dividend, rent, gain on disposal | |
| 5100 | Purchases | |
| 5200 | Direct expenses: freight inward, customs, clearing | |
| 5900 | Change in inventory | |
| 6100 | Salaries, allowances and festival allowance | |
| 6110 | Employer SSF or PF and gratuity | |
| 6200 | Rent, electricity, communication | |
| 6300 | Repairs and maintenance | Watch the 7% limit by pool |
| 6400 | Professional fees, audit fee | |
| 6500 | Travel, vehicle running | |
| 6600 | Advertisement and promotion | |
| 6700 | Bank charges | |
| 6800 | Depreciation and amortisation | |
| 6900 | Impairment, bad debts, write offs | |
| 7100 | Interest expense | |
| 7200 | Exchange gain or loss | |
| 7300 | Fines and penalties | Not deductible for tax |
| 7400 | Donations | Deductible only within the limit |
| 7900 | Income tax expense: current and deferred | |

## Practical tips

- Mark ledgers that are not deductible for tax (fines, penalties, personal expenses, donations above the limit). The tax computation then takes minutes.
- Add a cost centre for each branch, project or donor. NGOs need it for donor reports.
- Map each ledger to a line in the financial statements once, so the statements print from the trial balance.

## Common mistakes

- One "Duties and taxes" ledger for VAT, TDS and income tax together.
- Customer advances netted against receivables.
- Fixed assets bought on one ledger with no pool or class, so tax depreciation has to be rebuilt.
