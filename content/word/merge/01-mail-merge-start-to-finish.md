---
title: Mail merge start to finish
section: merge
order: 1
summary: "Preparing the Excel client list, connecting it, inserting merge fields, formatting amounts and dates, IF rules for different wording, filtering records, previewing, merging to letters, PDF, email and labels, and fixing the usual problems."
act: Microsoft Word
refs: ["Intermediate"]
last_updated: 2026-12-11
last_verified: 2026-12-11
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft Support, Use mail merge for bulk email, letters, labels, and envelopes
    url: https://support.microsoft.com/word
tags: [word, mail merge, mergefield, excel, engagement letter, reminder, email merge, labels, if field, number format, date format]
related: [word/fields/01-field-codes-explained, word/automation/01-word-automation-macros-quick-parts-power-automate]
---

## Key points

- Mail merge joins one Word template with a list (usually Excel) and makes one document or email per row.
- The list should be a clean table: one header row, one row per client, no merged cells, no blank rows, no total row.
- Merge fields bring raw values. Add \# and \@ switches to format amounts and dates.
- IF fields change the wording for each record, such as companies against individuals.

## Step 1: the list in Excel

| Column | Example | Note |
|---|---|---|
| ClientName | Sita Traders Pvt. Ltd. | |
| Type | Company | For IF rules |
| Contact, Title | Ram Sharma, Mr | For the salutation |
| PAN | 301234567 | Store as text |
| City | Kathmandu | |
| Fee | 75000 | A number |
| FeeText | 75,000 | Optional, Nepal style grouping made with TEXT |
| Due | 31/12/2026 | A real date |
| Email | accounts@example.com | For email merge |
| Status | Pending | For filtering |

Close the Excel file before connecting from Word, or Word may open it read only.

## Step 2: connect

Mailings, Start Mail Merge, Letters (or E mail Messages, Labels, Envelopes). Select Recipients, Use an Existing List, pick the file and the sheet. Edit Recipient List filters and sorts: for example, Status equal to Pending.

## Step 3: insert the fields

Place the cursor and Insert Merge Field. Fields show as «ClientName». Press Alt+F9 to see codes and add switches:

- Amount: { MERGEFIELD Fee \# "#,##0.00" }
- Date: { MERGEFIELD Due \@ "d MMMM yyyy" }
- Name in capitals: { MERGEFIELD ClientName \* Upper }
- Text only when present: { MERGEFIELD Advance \b "Advance received: NPR " }

## Step 4: rules

Mailings, Rules, If Then Else writes an IF field. Typed by hand it gives more control:

{ IF { MERGEFIELD Type } = "Company" "the Board of Directors" "you" }

{ IF { MERGEFIELD Fee } > 100000 "in two instalments" "in one payment" }

Text comparisons are case sensitive. * and ? work as wildcards with = and <>.

## Step 5: preview and finish

Preview Results and step through records. Check for Errors, Simulate. Then Finish & Merge:

- Edit Individual Documents: a new file with every letter, to read and save.
- Print Documents: straight to the printer.
- Send Email Messages: through Outlook desktop, one email each.

For one PDF per client, merge to a new document and split it with a macro, or use Power Automate's Word template action. See the automation guide.

## Labels and envelopes

Mailings, Labels, pick the sheet product number. Set up the first label, Update Labels copies it to all, then Finish & Merge.

## Fixing common problems

| Problem | Cause and fix |
|---|---|
| 75000 instead of 75,000.00 | Add \# "#,##0.00" |
| Date as 12/31/2026 0:00:00 | Add \@ "d MMMM yyyy" |
| Leading zero lost in a number | Store the column as text in Excel |
| Every letter shows the first client | You saved the preview; use Finish & Merge |
| Email option greyed out | Outlook desktop is not the default mail app |
| Wrong sheet connected | Select Recipients again and choose the right sheet |

## Common mistakes

- Totals or notes at the bottom of the Excel sheet. They become a record.
- Testing on the full list. Filter to two or three test rows, including one with blanks.
- Sending email merges without a test to yourself first.
