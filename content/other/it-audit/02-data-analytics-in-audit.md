---
title: Data analytics in audit
section: it-audit
order: 2
summary: Practical analytics a small firm can run in Excel or similar tools on full populations, covering journal entry testing, duplicates, gaps, Benford's law, VAT and TDS reconciliations and payroll checks, with how to document them as audit evidence.
act: NSA 240; NSA 330; NSA 500; NSA 520
refs: ["NSA 240", "NSA 500", "NSA 520", "NSA 530"]
last_updated: 2026-12-02
last_verified: 2026-12-02
updated_fy: "2083/84"
verify: false
tags: [data analytics, journal entry testing, benford, duplicates, gaps, caats, excel, power query, full population]
related: [other/it-audit/01-it-controls-and-audit, audit/standards/03-evidence-and-key-areas]
---

## Key points

- Testing 100 percent of a population with simple rules often gives better evidence than a sample.
- Always reconcile the extracted data to the trial balance before analysing it; that proves completeness.
- Document the source, extraction date, parameters, results and follow up, so the analytics count as audit evidence.

## Tests worth running on every audit

| Test | What it finds |
|---|---|
| Journal entries posted on holidays or late at night | Unusual entries for fraud risk (NSA 240) |
| Entries by unusual users or with round amounts | Override of controls |
| Duplicate invoice numbers or amounts by supplier | Duplicate payments |
| Gaps in sales invoice sequence | Unrecorded or deleted sales |
| Benford's first digit test on expenses | Fabricated amounts |
| Vendors sharing bank accounts or PAN with employees | Fictitious suppliers |
| Sales by month against VAT returns | Under reporting |
| Payroll employees without SSF ID or with same bank account | Ghost employees |
| TDS deducted versus payments by type | TDS shortfall exposure |

## Benford's law

Expected share of first digit $d$:

$$P(d) = \log_{10}\left(1 + \frac{1}{d}\right)$$

So about 30.1 percent of amounts should start with 1 and 4.6 percent with 9. Large deviations call for follow up, not conclusions.

## Tools

Excel with Power Query and pivot tables covers most needs; IDEA, ACL or Python suit larger data. Keep scripts or query steps in the file so the work can be re-performed.

## Common mistakes

- Running analytics on an export that does not reconcile to the ledger.
- Producing exception lists with no documented follow up.
