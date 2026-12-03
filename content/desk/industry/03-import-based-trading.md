---
title: Accounting for import based trading
section: industry
order: 3
summary: "The accounting side of importing into Nepal: goods in transit, letters of credit and margin, landed cost per item, VAT paid at customs, exchange differences, demurrage and clearing costs, and pricing from landed cost. The tax and customs side is in the Import costing article."
act: NAS 2; NAS 21; Customs Act 2082; VAT Act 2052; Foreign Exchange (Regulation) Act 2019
refs: ["NAS 2 cost of purchase", "NAS 21", "VAT Act section 12", "Customs Act 2082"]
last_updated: 2026-12-03
last_verified: 2026-12-03
updated_fy: "2083/84"
verify: false
sources:
  - label: Department of Customs
    url: https://www.customs.gov.np/
  - label: Nepal Rastra Bank, foreign exchange
    url: https://www.nrb.org.np/
tags: [import, trading, landed cost, goods in transit, letter of credit, lc margin, customs, pragyapan patra, exchange difference, demurrage, clearing agent, pricing]
related: [tax/import-export/01-import-costing-pragyapan-patra, tax/import-export/02-import-export-compliance, desk/industry/02-manufacturing]
---

## Key points

- Inventory cost includes everything to bring goods to the shop: invoice value at the exchange rate, freight, insurance, customs duty, excise, clearing and transport. Recoverable VAT is not cost.
- Keep one shipment file (and one goods in transit ledger) for each consignment, from the LC to the warehouse.
- Record the supplier at the rate of the transaction date; settle at the payment rate; the difference is exchange gain or loss.
- Demurrage and penalties caused by delay are expenses, not inventory cost.

## A shipment from start to warehouse

| Stage | Entry in short |
| --- | --- |
| LC opened, margin kept | LC margin (asset) to bank |
| Documents received, goods shipped | Goods in transit to foreign supplier, at that day's rate |
| Customs clearance | Goods in transit (duty, excise) and VAT receivable to bank |
| Clearing agent, transport | Goods in transit (costs) and input VAT to agent |
| Goods received in warehouse | Inventory to goods in transit, item by item |
| Supplier paid | Supplier to bank and LC margin, with exchange difference |

The Journal entries screen holds each of these with amounts.

## Landed cost per item

Spread freight, insurance and clearing over items by value or by weight, whichever fits. Duty is usually item specific: take it from the customs declaration line by line. The Import landed cost tool computes the per unit figure.

## Worked example

A consignment of 1,000 phone covers at USD 2 each, rate NPR 134, gives NPR 2,68,000. Freight and insurance NPR 22,000, customs duty NPR 43,500, clearing and transport NPR 9,500. VAT paid at customs is recovered as input tax. Landed cost is NPR 3,43,000, or NPR 343 a cover. At a target margin of 30% on selling price, the price before VAT is NPR 490.

## Practical tips

- Use the NRB rate of the customs or transaction date as your policy and keep it.
- Close the goods in transit ledger for each shipment; a balance left there is usually a missed entry.
- Reconcile VAT paid at customs with the customs receipts and the VAT return each month.

## Common mistakes

- Adding recoverable import VAT to inventory cost.
- Valuing stock at invoice price without freight and duty.
- One goods in transit balance for all shipments.
