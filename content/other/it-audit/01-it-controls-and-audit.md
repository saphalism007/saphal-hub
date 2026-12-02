---
title: IT general controls, application controls and IT audit
section: it-audit
order: 1
summary: How auditors understand the IT environment under NSA 315 (Revised), test IT general controls (access, change, operations) and application controls, and what to look for in Nepal systems such as core banking, CBMS linked billing and Tally style accounting packages.
act: NSA 315 (Revised); NSA 330; NSAE 3402
refs: ["NSA 315 (Revised)", "NSA 330", "NSAE 3402", "Electronic Transactions Act 2063"]
last_updated: 2026-12-02
last_verified: 2026-12-02
updated_fy: "2083/84"
verify: false
tags: [it audit, itgc, application controls, access control, change management, segregation of duties, service organisation, electronic transactions act]
related: [other/it-audit/02-data-analytics-in-audit, audit/standards/02-acceptance-planning-risk-materiality, tax/indirect-tax/02-invoice-ebilling-cbms]
---

## Key points

- NSA 315 (Revised) requires the auditor to understand the IT environment and identify risks arising from the use of IT, and the general controls that address them, for the applications relevant to the audit.
- IT general controls (ITGCs) support the continued working of application controls. If ITGCs fail, automated controls and system reports cannot be relied on without extra work.
- Application controls are input, processing and output controls within a specific system: validation, matching, sequence checks, approvals.
- Where a service organisation processes data (payroll bureau, cloud ERP), use a type 2 report under NSAE 3402 or ISAE 3402 where available.

## ITGC areas

| Area | What to test |
|---|---|
| Access to programs and data | User creation and removal, privileged access, password rules, periodic access review |
| Program change | Change requests approved, tested, migrated by someone other than the developer |
| Program development | New systems tested and data migration reconciled |
| Computer operations | Backups, job scheduling, incident handling, disaster recovery |

## Application controls

| Control | Example |
|---|---|
| Input validation | PAN format check, VAT rate defaulted from item master |
| Completeness | Invoice sequence with no gaps; cancelled invoices retained (CBMS requirement) |
| Three way match | Purchase order, goods received note and invoice before payment |
| Authorisation | System workflow approval limits |
| Output | Reports reconciled to the ledger |

## Nepal specific points

- Billing software must be IRD approved; software that allows deleting or altering invoices exposes the client to a Rs 5 lakh fine.
- Core banking systems: test interest calculation, loan classification and overdue days logic, which drive NRB provisioning.
- Small companies often use one administrator login for all users; record the segregation of duties risk and rely on substantive testing.
- The Electronic Transactions Act 2063 gives legal recognition to electronic records and digital signatures.

## Common mistakes

- Relying on system generated ageing reports without testing the report logic.
- Treating a cloud provider's marketing page as evidence of controls.
