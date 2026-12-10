---
title: Tips, tricks and good modelling practice
section: practice
order: 3
summary: "Fifty practical tips that save time every week, from Paste Special operations and the fill handle to custom lists, camera tool, quick sums in the status bar and Ctrl Enter, followed by the rules of a workbook another person can review: structure, colour code, one formula per row, checks, documentation and version control."
act: Microsoft Excel
refs: ["All levels"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Practice guide
    url: https://support.microsoft.com/excel
tags: [excel, tips, tricks, paste special, multiply, fill handle, custom list, quick access toolbar, centre across selection, camera, modelling, best practice, model review, check cells, version control, file size, performance]
related: [excel/practice/02-errors-and-how-to-fix-them, excel/shortcuts/01-shortcuts-for-windows, excel/practice/04-learning-path-beginner-to-advanced]
---

## Key points

- Most time is lost on small repeated actions. Learn the shortcut or the trick once.
- A model is good when someone else can follow it without you in the room.

## Entering and editing

1. Ctrl Enter fills every selected cell with what you typed.
2. Double click the fill handle to fill a formula down to the end of the data.
3. Right drag the fill handle and let go for options: Fill Months, Fill Weekdays, Series.
4. Type Shrawan and drag: with a custom list (File, Options, Advanced, Edit Custom Lists) Excel fills the BS months in order.
5. Alt Enter starts a new line inside a cell.
6. Ctrl ; enters today's date as a fixed value.
7. Ctrl D copies the cell above; Ctrl R copies the cell to the left.
8. Ctrl ' copies the formula above without changing references.
9. Start a number with an apostrophe to keep it as text (`'0012345678`).
10. AutoCorrect (File, Options, Proofing): set `sa&a` to expand into the firm's full name.

## Paste Special

11. Paste values: Ctrl Alt V, V, Enter.
12. Multiply a block by 1,000 or by minus 1: type the number in a cell, copy it, select the block, Paste Special, Multiply.
13. Paste Special, Divide by 100000 to show a schedule in lakh.
14. Paste Special, Transpose turns rows into columns.
15. Paste Special, Skip blanks pastes without wiping existing values under the blank cells.
16. Paste Special, Column widths copies widths only.
17. Paste link (Paste Special, Paste Link) creates formulas pointing at the copied cells.

## Looking and moving

18. Ctrl Arrow jumps to the edge of the data; with Shift it selects.
19. Ctrl Page Down and Ctrl Page Up move between sheets; right click the sheet arrows at the bottom left for a list of all sheets.
20. Select cells and read Sum, Average and Count on the status bar.
21. View, New Window, then Arrange All, to see two sheets of one file side by side.
22. Name Box: type `A1:A5000` and Enter to select that range instantly.
23. Ctrl [ jumps to the cells a formula uses.
24. Freeze Panes on the cell below the headings and right of the labels.

## Formatting

25. Centre Across Selection instead of Merge and Centre: the look without the problems.
26. Cell Styles for Input, Calculation, Check and Total, set once.
27. Format Painter: double click to paint many places.
28. Ctrl 1 opens Format Cells from anywhere.
29. Custom format `0;-0;;@` hides zeros.
30. Group rows (Alt Shift Right) instead of hiding them, so a reviewer sees that something is folded.

## Formulas

31. F4 cycles $ references while editing.
32. F9 on a selected part of a formula shows its value; Esc to undo.
33. `=FORMULATEXT(D5)` documents a formula beside it.
34. Use `LET` for long formulas, with Alt Enter line breaks in the formula bar.
35. `SUMIFS` over `SUMIF`, `XLOOKUP` over `VLOOKUP`, `IFNA` over `IFERROR` around lookups.
36. Avoid volatile functions (`INDIRECT`, `OFFSET`, `TODAY` in thousands of cells) in big files.
37. Whole column references are fine in `SUMIFS` and `XLOOKUP`, slow in array formulas.

## Data

38. Ctrl T for every list.
39. Ctrl Shift L for filters.
40. Alt ; to select visible cells before copying filtered data.
41. Data, Remove Duplicates on chosen columns only.
42. Ctrl E (Flash Fill) for one off splits and joins.
43. Quick Analysis (Ctrl Q) for instant totals, charts and conditional formats.

## Files

44. File, Info, Check for Issues, Inspect Document before sending a file outside.
45. Save a template as `.xltx` and start each client from it.
46. `.xlsb` (binary) saves large files smaller and faster to open.
47. File size grows from unused formatted ranges. Ctrl End shows the true last cell; delete unused rows and columns beyond it and save.
48. Turn off "Autofit column widths on update" in pivots you have formatted.
49. Add Paste Values, Freeze Panes and Refresh All to the Quick Access Toolbar.
50. AutoRecover (File, Options, Save) every 5 minutes, and keep working files on OneDrive for Version History.

## Rules for a workbook another person can review

| Rule | Why |
| --- | --- |
| Separate Inputs, Calculations and Outputs, ideally on separate sheets | The reader knows where to change things and where to look |
| One cover sheet: purpose, client, period, preparer, reviewer, version, list of sheets | Context without asking |
| Colour code: blue inputs, black formulas, green links to other sheets | Typed figures are visible |
| The same formula across a row or down a column | One formula to review, not hundreds |
| No hard coded numbers inside formulas | Change the rate in one place |
| Flow from left to right and top to bottom | Easier to follow |
| Short formulas, helper columns allowed | Easier to check than one giant formula |
| Check cells with conditional formatting, summarised on the cover | Errors cannot hide |
| Units in every heading (NPR, NPR thousand, %) | No unit confusion |
| Dates and versions in the file name: `ClientX_Tax_2083-84_v03.xlsx` | Clear which is latest |
| A change log sheet for models that evolve | Who changed what and when |

## Common mistakes

- Several tables on one sheet side by side. Inserting rows in one breaks the other.
- Using colour as data (yellow means paid). Add a Status column instead; colour cannot be summed.
- Emailing versions back and forth. Use a shared file with version history, or a clear version number.
