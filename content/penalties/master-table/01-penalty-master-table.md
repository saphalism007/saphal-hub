---
title: Penalty and interest master table
section: master-table
order: 1
summary: "Every fee, fine, interest charge and penalty covered so far, grouped by Act, with the section, the basis of computation and a link to compute it."
act: Income Tax Act 2058; VAT Act 2052; Excise Duty Act 2058; Customs Act 2082; Companies Act 2063
refs: ["ITA 117 to 121", "VAT 19, 26, 29", "Excise 16", "Customs 103 to 109", "Companies Act 81"]
last_updated: 2026-12-02
last_verified: 2026-12-02
updated_fy: "2083/84"
verify: true
tags: [penalty, fine, interest, fee, late return, late payment, master table]
related: [tax/indirect-tax/04-vat-penalties, tax/direct-tax/14-advance-tax, tax/indirect-tax/08-finance-act-2083-amnesties]
sources:
  - label: Inland Revenue Department
    url: https://ird.gov.np/
  - label: Office of the Company Registrar, revenue and fines
    url: https://ocr.gov.np/pages/revenue
---

## Key points

- Interest compensates for late payment; fees and fines punish a missed obligation. Both can apply to the same default.
- Under the Income Tax Act and the VAT Act, a part of a month counts as a full month for interest and monthly fees.
- No interest is charged on interest, fees or fines under the VAT Act.
- Finance Act 2083 lets most arrears be settled with tax plus 1 percent by the end of Poush 2083, waiving these amounts. Check that first.
- Each row links to the Penalty tool with the provision preselected.

## Income Tax Act 2058

| Section | Default | Penalty, fine or interest | Calculator |
|---|---|---|---|
| 117(1)(Ka) | Failure to keep accounts and records | Higher of 0.1% of turnover (gross receipts) or 1,000 a year | [Compute](#/tools/penalty?id=it-117-records) |
| 117(1)(Kha) | Estimated tax return not filed | Higher of 0.01% of assessable income or 5,000 per return | [Compute](#/tools/penalty?id=it-117-estimate) |
| 117(1)(Ga) | Late or missing annual income tax return | Higher of 0.1% of turnover a year or 100 a month (1,200 a year). Presumptive taxpayers: 100 a month. Part month counts as a month. | [Compute](#/tools/penalty?id=it-117-late-return) |
| 117(3) | Late TDS return (withholding agent) | 2.5% a year of the tax to be withheld, per month of delay | [Compute](#/tools/penalty?id=it-117-tds-return) |
| 117(1)(Kha), 95Ka | Late advance tax collection return | 1.5% a year of the tax to be collected, per month of delay | [Compute](#/tools/penalty?id=it-117-collection-return) |
| 118 | Interest on short payment of advance tax installments | 15% a year on the shortfall against 90% of each cumulative installment, up to 3 months each. Use the Advance tax tool for the full working. | [Compute](#/tools/penalty?id=it-118-interest) |
| 119 | Interest on tax paid late | 15% a year (normal interest rate) from the due date to payment; part month counts as a month | [Compute](#/tools/penalty?id=it-119-late-payment) |
| 119 | Interest where the estimate was below 90% of final tax | 15% a year on the shortfall from the installment dates {{verify}} | [Compute](#/tools/penalty?id=it-119-estimate) |
| 119Ka | E-billing software able to alter data | 5,00,000; other breaches of Section 81(4) 1,00,000 | [Compute](#/tools/penalty?id=it-119ka-ebilling) |
| 120 | False or misleading statement | 50% of the tax shortfall; 100% where knowingly or recklessly made | [Compute](#/tools/penalty?id=it-120-false-statement) |
| 121 | Aiding or abetting an offence | 100% of the tax shortfall of the taxpayer | [Compute](#/tools/penalty?id=it-121-aiding) |

## Value Added Tax Act 2052

| Section | Default | Penalty, fine or interest | Calculator |
|---|---|---|---|
| 29(1) | Late VAT return | Higher of 1,000 per return or 0.05% of the tax per day | [Compute](#/tools/penalty?id=vat-29-late-return) |
| 19(2) | Additional fee on late VAT payment | 10% a year on the amount due | [Compute](#/tools/penalty?id=vat-19-additional-fee) |
| 26 | Interest on unpaid VAT | 15% a year on the amount due | [Compute](#/tools/penalty?id=vat-26-interest) |
| 29(1) | Not registering when required | 20,000 each time | [Compute](#/tools/penalty?id=vat-29-registration) |
| 29(1Gha) | Trading without registration | 50% of tax assessed per consolidated text; ICAN update states 100% {{verify}} | [Compute](#/tools/penalty?id=vat-29-unregistered-trading) |
| 29(1) | Not issuing a tax invoice | 10,000 each time; buyer not taking an invoice 1,000 | [Compute](#/tools/penalty?id=vat-29-no-invoice) |
| 29(1) | Records not up to date | 10,000; refusing inspection 20,000 each time | [Compute](#/tools/penalty?id=vat-29-records) |
| 29(1)(Chha2) | E-billing software able to alter data | 5,00,000; other e-invoice breaches 1,00,000 (Finance Act 2083) | [Compute](#/tools/penalty?id=vat-29-ebilling-software) |
| 29(1)(Dda) | Breach of goods transport directive | 50,000 per instance (Finance Act 2083) | [Compute](#/tools/penalty?id=vat-29-transport) |
| 29(1)(Tta) | Any other breach of the Act or Rules | 10,000 each time (raised from 1,000 by Finance Act 2083) | [Compute](#/tools/penalty?id=vat-29-general) |
| 29(2) | False invoice, fraud or evasion | Up to twice the tax, or up to 6 months imprisonment, or both | [Compute](#/tools/penalty?id=vat-29-evasion) |

## Excise Duty Act 2058

| Section | Default | Penalty, fine or interest | Calculator |
|---|---|---|---|
| 16(4)(Ga) | Late excise return | Higher of 0.05% of duty per day or 1,000 per return | [Compute](#/tools/penalty?id=excise-16-late-return) |
| 16(4)(Kha) | Selling or storing excisable goods without licence | 5,000 to 15,000 | [Compute](#/tools/penalty?id=excise-16-no-licence) |
| 16(4)(Gha) | Excise accounts not up to date | 10,000; refusing inspection 5,000 each time | [Compute](#/tools/penalty?id=excise-16-records) |

## Customs Act 2082

| Section | Default | Penalty, fine or interest | Calculator |
|---|---|---|---|
| 103(2) | Under declaration of value found in post clearance audit | Short duty plus 100% of the duty on the goods | [Compute](#/tools/penalty?id=customs-103-under-value) |
| 103(3) | Misclassification found in post clearance audit | Short duty plus an equal penalty | [Compute](#/tools/penalty?id=customs-103-misclass) |
| 103(5) | Exempt imports misused or sold | Duty plus 200% of the duty | [Compute](#/tools/penalty?id=customs-103-exemption) |
| 106 | Interest on duty or penalty not paid within 35 days | 0.042% a day from the date of the order | [Compute](#/tools/penalty?id=customs-106-interest) |
| 109 | False bills found on re-audit | Up to 300% of the revenue shortfall | [Compute](#/tools/penalty?id=customs-109-false-bills) |

## Companies Act 2063

| Section | Default | Penalty, fine or interest | Calculator |
|---|---|---|---|
| 81(2) | Late filing of returns with OCR | By paid up capital: up to 25 lakh 1,000, 1,500, 2,500, then 5,000 a year; up to 1 crore 2,000, 3,000, 5,000, then 10,000; above 1 crore 5,000, 7,000, 10,000, then 20,000 | [Compute](#/tools/penalty?id=ca-81-late-filing) |

## Labour, SSF, securities and other laws

Penalties under the Labour Act 2074, the Contribution Based Social Security Act 2074, the Securities Act 2063, the Foreign Investment and Technology Transfer Act 2075, the Asset (Money) Laundering Prevention Act 2064 and the Cooperatives Act 2074 are added with the Law module in Phase 5.

## Practical tips

- Compute interest and fees separately in the working paper; IRD assessments show them on separate lines.
- When a client pays late, pay the tax first. Interest stops on the principal paid.
