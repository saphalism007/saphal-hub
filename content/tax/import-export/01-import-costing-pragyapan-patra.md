---
title: Import costing from the pragyapan patra
section: import-export
order: 1
summary: "How to read the customs declaration (pragyapan patra), the order in which customs charges duty, excise and VAT, and how to turn the declaration into a landed cost per unit for inventory, with a full worked example."
act: Customs Act 2082; VAT Act 2052; Excise Act 2058
refs: ["Customs Act 2082, Section 9", "Customs Act 2082, Section 12", "NAS 2 / NFRS for SMEs Section 13"]
last_updated: 2026-12-03
last_verified: 2026-12-03
updated_fy: "2083/84"
verify: false
sources:
  - label: Department of Customs
    url: https://www.customs.gov.np/
  - label: Nepal National Single Window
    url: https://nnsw.gov.np/
tags: [pragyapan patra, customs declaration, import cost, landed cost, customs duty, customs value, excise, vat on import, hs code, inventory cost]
related: [tax/indirect-tax/06-customs, tax/import-export/02-import-export-compliance, firm/books/01-book-closing]
---

## Key points

- The customs declaration (pragyapan patra) is the single best document for costing an import. It shows the HS code, the customs value, every duty charged and the VAT paid.
- Customs charges in a fixed order (Customs Act 2082, Section 12): customs duty on the customs value; excise on customs value plus customs duty; other duties and fees on that total; VAT on the customs value plus every duty and fee.
- For inventory, VAT paid at customs is not cost when the importer is VAT registered and uses the goods for taxable supplies. It is a credit in the VAT return.
- Use the Import landed cost calculator in Tools to run the numbers for any declaration.

## Reading the declaration

| Part of the declaration | What to take from it |
|---|---|
| Importer, PAN, declaration number and date | Match to the purchase in the books; the date fixes the period and the exchange rate |
| HS code and description | Decides the duty rate; check that the description matches the supplier's invoice |
| Quantity and unit | Needed for cost per unit and for specific (per unit) duties |
| Invoice value and currency | The transaction value, the starting point of the customs value |
| Exchange rate | The customs rate used; differences from the bank's payment rate are exchange gains or losses, not inventory cost |
| Freight and insurance | Added to reach the value at the Nepal border |
| Customs value | The value on which duty is charged |
| Duty lines: customs duty, excise, VAT, other fees | Amounts actually paid; agree each to the bank or deposit voucher |
| Advance income tax, if collected | Adjusted against the year's income tax; record as a tax asset, not as cost |

## The order of charge

$$\text{CD} = \text{CV} \times r_{cd}$$
$$\text{Excise} = (\text{CV} + \text{CD}) \times r_{ex}$$
$$\text{VAT} = (\text{CV} + \text{CD} + \text{Excise} + \text{other fees}) \times 13\%$$

Where a duty is specific (so much per unit or per kilogram), it is charged on the quantity, and the next duty is still charged on the total so far. Demurrage and fines under the customs law are not part of the VAT base.

## Worked example

A VAT registered trader imports 1,000 units at USD 10 each. Customs exchange rate 136.50. Freight to the border Rs 45,000 and insurance Rs 5,000. Customs duty 15 percent, no excise. After clearance: clearing agent Rs 8,000, transport to the store Rs 20,000, LC and bank charges Rs 6,000.

| Step | Working | Amount (NPR) |
|---|---|---|
| Invoice in NPR | 10,000 x 136.50 | 13,65,000 |
| Customs value | 13,65,000 + 45,000 + 5,000 | 14,15,000 |
| Customs duty | 14,15,000 x 15% | 2,12,250 |
| VAT base | 14,15,000 + 2,12,250 | 16,27,250 |
| VAT | 16,27,250 x 13% | 2,11,542.50 |
| Paid at customs | 2,12,250 + 2,11,542.50 | 4,23,792.50 |
| Landed cost | 14,15,000 + 2,12,250 + 34,000 (after clearance costs) | 16,61,250 |
| Cost per unit | 16,61,250 / 1,000 | 1,661.25 |

If the trader were not VAT registered, the VAT of 2,11,542.50 becomes part of cost: landed cost 18,72,792.50, or 1,872.79 a unit.

Journal on clearance (VAT registered):

| Account | Debit | Credit |
|---|---|---|
| Inventory (goods in transit until received) | 16,27,250 | |
| VAT receivable (input) | 2,11,542.50 | |
| Supplier or LC margin account | | 13,65,000 |
| Freight and insurance payable | | 50,000 |
| Bank, duties and VAT paid at customs | | 4,23,792.50 |

Then add the clearing, transport and bank charges of 34,000 to inventory when they are incurred.

## Practical tips

- Agree the quantity on the declaration to the goods received note before costing. Short receipts are a claim, not a cost.
- Keep one costing sheet per declaration and file it with the declaration, invoice, bill of lading and payment advice. The auditor asks for exactly this set.
- When several items are on one declaration, spread freight and charges by value, unless weight or volume clearly drives them.
- The exchange difference between the customs rate and the rate at which the bank paid the supplier goes to exchange gain or loss under NAS 21, not to inventory.
- Check the HS code. A wrong code is the most common cause of a customs demand after clearance.

## Common mistakes

- Treating import VAT as cost when it is creditable, or claiming it when the goods go to exempt sales.
- Adding demurrage that arose from the importer's own delay to inventory. It is usually an expense.
- Recording advance income tax collected at customs as part of the purchase cost.
