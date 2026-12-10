---
title: "Data tools: sort, filter, validate and clean"
section: features
order: 1
summary: "The Data tab in practice: multi level sort and custom order, AutoFilter and Advanced Filter, Remove Duplicates, Text to Columns, Flash Fill, Go To Special, Find and Replace with wildcards, data validation with drop down and dependent lists, Consolidate, Subtotal and Group, and Freeze Panes."
act: Microsoft Excel
refs: ["Beginner to intermediate"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft Excel help and learning
    url: https://support.microsoft.com/excel
tags: [excel, sort, custom sort, filter, advanced filter, remove duplicates, text to columns, flash fill, go to special, find and replace, wildcard, data validation, drop down list, dependent drop down, consolidate, subtotal, group, outline, freeze panes]
related: [excel/functions/04-text-functions, excel/features/04-auditing-protection-and-printing, excel/automation/01-power-query]
---

## Key points

- Sort and filter work on a block of data with headers. Click one cell in the data; Excel finds the edges. A blank row cuts the block short.
- Remove Duplicates and Text to Columns change the data in place. Work on a copy, or keep the original export on another sheet.
- Data validation stops bad entries before they happen. It is the cheapest control in a spreadsheet.

## Sort

- Data, Sort for several levels: Ledger A to Z, then Date oldest first, then Amount largest first.
- Order, Custom List to sort months in BS order (Shrawan, Bhadra, Ashwin and so on). Create the list once: File, Options, Advanced, Edit Custom Lists.
- Options, Sort left to right, to reorder columns.
- To return to the original order later, add a serial number column before sorting.

## Filter

Ctrl Shift L turns filters on and off (Cmd Shift F on a Mac).

| Filter | Example |
| --- | --- |
| Text contains | Narration contains "salary" |
| Number greater than | Amount greater than 100000 |
| Top 10 | Ten largest amounts |
| Date | This month, last quarter, between two dates |
| By colour | Rows highlighted by conditional formatting |
| Blanks | Rows with no PAN |

After filtering, `=SUBTOTAL(109, E2:E500)` shows the total of visible rows only. Alt ; selects visible cells only, so copying does not bring hidden rows.

### Advanced Filter

Data, Advanced. Put criteria in a small block with the same headings as the data. Criteria on the same row are AND; on separate rows are OR. Choose "Copy to another location" and "Unique records only" to extract a distinct list to another place.

## Remove Duplicates

Data, Remove Duplicates. Tick only the columns that define a duplicate (Party and Bill No), not every column. Excel keeps the first occurrence and tells you how many it removed. Flag first with `COUNTIFS` if you need to review before deleting.

## Text to Columns

Data, Text to Columns.

- Delimited: split "Ram Traders, Kathmandu" at the comma.
- Fixed width: split fixed position bank exports.
- Step 3 lets you set a column as Date (choose DMY or MDY) to turn text dates into real dates, or as Text to keep leading zeros.
- With no delimiter selected and Finish, it converts numbers stored as text into numbers.

## Flash Fill

Type the result you want for the first row (for example the first name from a full name) and press Ctrl E. Excel fills the rest by spotting the pattern. Check a few rows: Flash Fill guesses, and the result does not update if the source changes.

## Go To Special

F5, Special (or Home, Find and Select, Go To Special):

| Option | Use |
| --- | --- |
| Constants, Numbers | Find typed figures in a column of formulas |
| Formulas, Errors | Select every error cell |
| Blanks | Fill blanks: select blanks, type `=` and the up arrow, Ctrl Enter, fills each blank with the value above |
| Visible cells only | Copy filtered data |
| Row differences | Compare each row against the first column |
| Precedents and Dependents | See what feeds a formula |
| Last cell | Find where the used range really ends |

## Find and Replace

Ctrl H. Options to search in Formulas or Values, match the whole cell, or match case.

| Pattern | Finds |
| --- | --- |
| `*rent*` | Any text containing rent |
| `KTM?` | KTM followed by one character |
| `~*` | A real asterisk |
| Format | Cells with a fill colour or number format |

Replace `Inputs!` with `Assumptions!` to repoint formulas after renaming a sheet copy.

## Data validation

Data, Data Validation.

| Allow | Example |
| --- | --- |
| List | Source `=Ledgers` (a named range), or typed `Cash,Bank,Wallet` |
| Whole number | Between 1 and 12 for a month |
| Decimal | Greater than or equal to 0 for an amount |
| Date | Between FY start and FY end |
| Text length | Equal to 9 for a PAN |
| Custom | `=COUNTIF($B:$B,B2)=1` refuses a duplicate bill number |

Add an Input Message to explain the rule and an Error Alert (Stop) to block wrong entries.

### Drop down from a growing list

Point the source at a Table column through a name: create the name `PartyList` referring to `=PartyMaster[Party]`, then use `=PartyList` as the source. New parties appear in the drop down. In Microsoft 365 the source can be a spill: `=$H$2#`.

### Dependent drop down

Ledger group in column B, ledger in column C, with a Table `Ledgers` of Group and Ledger:

- Microsoft 365: put `=FILTER(Ledgers[Ledger], Ledgers[Group]=B2)` in a helper cell, and use `=$K$2#` as the source for C2.
- Older Excel: name each list after its group and use `=INDIRECT(B2)` as the source.

Data, Data Validation, Circle Invalid Data marks entries made before the rule existed.

## Consolidate

Data, Consolidate adds up blocks with the same layout from several sheets or files, by position or by labels. Good for a quick total of branch trial balances with the same ledger names. Tick "Create links to source data" for an outline you can expand.

## Subtotal and Group

- Data, Subtotal inserts subtotal rows at each change in a sorted column, with outline buttons 1, 2, 3 to collapse. Remove them with Subtotal, Remove All.
- Data, Group (Alt Shift Right) folds rows or columns under a plus button, cleaner than hiding.

## Freeze Panes and Split

View, Freeze Panes keeps headings and the first column in view. Click the cell below and to the right of what should stay frozen, then Freeze Panes. View, New Window and Arrange All show two sheets of one file side by side.

## Common mistakes

- Sorting one column alone. Excel asks to expand the selection; always say yes, or the rows lose their meaning.
- Remove Duplicates on all columns when a single field defines the duplicate.
- Data validation pasted over: Paste replaces validation. Use Paste Special, Values to keep the rule.
