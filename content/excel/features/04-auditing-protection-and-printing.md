---
title: Formula auditing, protection, sharing and printing
section: features
order: 4
summary: "Reviewing and finishing a workbook: Trace Precedents and Dependents, Evaluate Formula, Watch Window, Inquire and Workbook Statistics, error checking, sheet and workbook protection with editable input cells, passwords to open, hiding, version history and co authoring, comments and notes, and printing with titles, scaling, headers and footers."
act: Microsoft Excel
refs: ["Intermediate"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft Excel help and learning
    url: https://support.microsoft.com/excel
tags: [excel, trace precedents, trace dependents, evaluate formula, watch window, error checking, inquire, protect sheet, protect workbook, password, locked cells, co authoring, version history, comments, notes, print titles, page setup, header footer, pdf]
related: [excel/practice/02-errors-and-how-to-fix-them, excel/practice/03-tips-tricks-and-good-modelling, audit/practice/03-working-papers-referencing-and-review]
---

## Key points

- Before relying on a client's spreadsheet, trace its key totals back to the data. Most spreadsheet errors are a range that stops short, a typed figure or a broken link.
- Protection controls accidents, not fraud. A sheet password is easily removed. A password to open the file (encryption) is strong.
- Set up printing once with Page Layout and Print Titles; then every print and PDF looks right.

## Auditing a formula

Formulas tab, Formula Auditing:

| Tool | What it does |
| --- | --- |
| Trace Precedents | Blue arrows from the cells that feed the active cell. Click again for the next level. A dashed arrow and sheet icon means another sheet. |
| Trace Dependents | Arrows to cells that use the active cell. Use before deleting anything. |
| Remove Arrows | Clears them. |
| Show Formulas (Ctrl `) | Shows every formula. Inconsistent formulas in a column stand out. |
| Error Checking | Steps through cells with errors or inconsistent formulas. |
| Evaluate Formula | Works a formula out one step at a time. Best for long nested formulas. |
| Watch Window | Keeps chosen cells in view while you work elsewhere, even in other sheets. Watch the balance sheet difference while posting adjustments. |

Inside the formula bar, select part of a formula and press F9 to see its value. Press Esc afterwards, or the part is replaced by the value.

Ctrl [ jumps to the cells a formula refers to. F5 then Enter returns to where you were.

### Workbook level checks

- Review, Workbook Statistics (Ctrl Shift G): sheets, formulas, tables, pivots and charts in the file.
- Data, Edit Links: lists links to other files. Break links in a copy sent to others.
- Formulas, Name Manager: filter Names with Errors and delete them.
- Inquire tab (Microsoft 365 Apps for enterprise, Windows): Workbook Analysis lists hidden sheets, formulas with errors, constants inside formulas and links; Compare Files shows what changed between two versions of a workbook.
- File, Info, Check for Issues, Inspect Document finds hidden sheets, hidden rows, comments and personal information before sending a file outside.

## Protection

### Let users type only in input cells

1. Select the input cells, Ctrl 1, Protection, clear the Locked tick. Every cell is locked by default; this marks the ones users may change.
2. Review, Protect Sheet. Choose what users may do (select cells, use filters, format). Add a password if you want.
3. Tab now jumps between the input cells.

Review, Allow Edit Ranges gives different people different editable areas.

### Other levels

| Protection | Stops | Strength |
| --- | --- | --- |
| Protect Sheet | Editing locked cells | Weak, for accidents |
| Protect Workbook (structure) | Adding, deleting, renaming or unhiding sheets | Weak |
| Very hidden sheet (set in the VBA editor, Visible property) | The sheet does not show in Unhide | Weak |
| File, Info, Protect Workbook, Encrypt with Password | Opening the file without the password | Strong; a lost password cannot be recovered |
| Mark as Final | Accidental edits | A reminder only |

Keep passwords in a password manager. For client data sent by email, encrypt the file and share the password through another channel.

## Sharing and co authoring

- Save to OneDrive or SharePoint and click Share. Several people can edit at once; their cursors show in colour.
- File, Info, Version History shows earlier versions and restores them.
- Review, Show Changes lists recent edits by who and when.
- Threaded comments (Ctrl Shift F2) are for discussion and can @mention a colleague. Notes (Shift F2) are the older yellow sticky notes, good for a fixed explanation on a cell.
- Sheet View (View tab) lets each person sort and filter without disturbing others.

## Printing and PDF

Page Layout tab:

| Setting | Use |
| --- | --- |
| Print Area | Only the report block prints |
| Print Titles, Rows to repeat at top | Headings on every page |
| Orientation and Size | Landscape A4 for wide schedules |
| Scale to Fit, Width 1 page, Height Automatic | Never cut off a column |
| Margins, Centre horizontally | Neater page |
| Header and Footer | Client name, period, "Page 1 of 5", file path, print date |
| Gridlines and Headings | Off for reports, on for working papers |

View, Page Break Preview: drag the blue lines to set breaks. File, Export, Create PDF, or Print to PDF; choose "Entire workbook" in settings to export all sheets in one file.

Header codes in Custom Header: `&[Page]`, `&[Pages]`, `&[File]`, `&[Tab]`, `&[Date]`, `&[Path]`.

## Common mistakes

- Protecting a sheet before clearing the Locked tick on input cells, so nobody can enter anything.
- Forgetting a sheet password. Keep a register of passwords for client templates.
- Printing a schedule that splits across pages without repeated headings.
