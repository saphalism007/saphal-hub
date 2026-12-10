---
title: Field codes explained, the formulas of Word
section: fields
order: 1
summary: "What fields are and why they matter: inserting and updating them, showing codes, the format switches for text, numbers and dates, nesting fields, calculations with bookmarks, merge fields, locking and unlinking, and the fields a practice uses most."
act: Microsoft Word
refs: ["Intermediate to advanced"]
last_updated: 2026-12-11
last_verified: 2026-12-11
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft Support, List of field codes in Word
    url: https://support.microsoft.com/office/list-of-field-codes-in-word-1ad6d91a-55a7-4a8d-b535-cf7888659a51
  - label: Microsoft Support, Format field results
    url: https://support.microsoft.com/word
tags: [word, field, field code, switch, date format, number format, mergefield, if field, formula, bookmark, F9, Alt F9]
related: [word/merge/01-mail-merge-start-to-finish, word/long/01-long-reports-sections-headers-numbering]
---

## Key points

- A field is a code that Word works out and shows as a result: a page number, a date, a total, a merge value, a cross reference.
- Ctrl+F9 makes the braces. Typing { and } on the keyboard does not make a field.
- F9 updates the selected fields. Alt+F9 shows codes or results for the whole document. Shift+F9 toggles one field.
- Switches format the result: \* for text and number styles, \# for number pictures, \@ for date pictures.
- Every field in the Word reference opens with a live box: type a code and see the result.

## Inserting a field

Two ways:

1. Insert, Quick Parts, Field. Pick the field and options; Word writes the code. Tick Field Codes, then Options, to see the switches.
2. Ctrl+F9 (Cmd+F9 on a Mac) to make braces, type the code inside, then F9.

Fields show with grey shading when selected. To see all fields shaded, File, Options, Advanced, Field shading: Always.

## Updating and controlling fields

| Action | Windows | Mac |
|---|---|---|
| Update selected fields | F9 | F9 |
| Show codes for all fields | Alt+F9 | Option+F9 |
| Show code of one field | Shift+F9 | Shift+F9 |
| Lock a field (stops updates) | Ctrl+F11 | Cmd+F11 |
| Release the lock | Ctrl+Shift+F11 | Cmd+Shift+F11 |
| Turn into plain text | Ctrl+Shift+F9 | Cmd+Shift+F9 |
| Next field | F11 | F11 |

Ctrl+A then F9 updates the body but not headers, footers or text boxes. Print Preview updates those, or open each header and press F9.

## Format switches

### Text and number styles: the star switch

| Switch | Result for 21 or sita traders |
|---|---|
| \* Upper | SITA TRADERS |
| \* Caps | Sita Traders |
| \* roman | xxi |
| \* Ordinal | 21st |
| \* OrdText | twenty-first |
| \* CardText | twenty-one |
| \* DollarText | twenty-one and 00/100 |
| \* MERGEFORMAT | keeps formatting you applied when the field updates |

CardText and DollarText write numbers the international way: thousand, million. They do not write lakh and crore. For lakh and crore in words, prepare the words in Excel or type them.

### Number pictures: the hash switch

| Picture | 1234567.5 shows as |
|---|---|
| \# "0" | 1234568 |
| \# "#,##0" | 1,234,568 |
| \# "#,##0.00" | 1,234,567.50 |
| \# "#,##0.00;(#,##0.00)" | negatives in brackets |
| \# "NPR #,##0" | NPR 1,234,568 |

Word groups digits in threes only. For Nepal style grouping (12,34,567.50), format the figure in Excel with TEXT and merge that text.

### Date pictures: the at switch

| Picture | 31 December 2026 shows as |
|---|---|
| \@ "d MMMM yyyy" | 31 December 2026 |
| \@ "dd/MM/yyyy" | 31/12/2026 |
| \@ "d MMM yyyy" | 31 Dec 2026 |
| \@ "dddd, d MMMM yyyy" | Thursday, 31 December 2026 |
| \@ "h:mm am/pm" | 5:05 pm |

Capital M is month, small m is minutes. Fields give AD dates only; write BS dates by hand or from the app's date converter.

## Nesting fields

Fields can sit inside other fields. Make each inner pair of braces with Ctrl+F9 too:

{ IF { MERGEFIELD Type } = "Company" "the Board of Directors" "you" }

Word works out the inner field first, then the outer one.

## Calculations

The = field calculates with numbers, bookmarks and table cells:

- Bookmark a figure (Insert, Bookmark, name Fee). Then { = Fee*13% \# "#,##0.00" } gives the VAT.
- In a table, { = SUM(ABOVE) } adds the cells above. Cells can be named like Excel: { = B2*C2 }.
- Functions: SUM, AVERAGE, ROUND, INT, ABS, MAX, MIN, IF, AND, OR, NOT, MOD, PRODUCT, COUNT.

Fields do not recalculate by themselves. Select all and F9 after changing a figure.

## The fields worth knowing first

| Field | Use |
|---|---|
| PAGE, NUMPAGES, SECTIONPAGES | Page X of Y |
| DATE, CREATEDATE, SAVEDATE | Dates; CREATEDATE for letters so the date does not change |
| DOCPROPERTY | Client name or year typed once in the properties |
| FILENAME | Draft stamp in the footer |
| STYLEREF | Current chapter name in the header |
| TOC | Table of contents |
| REF, PAGEREF | Cross references |
| SEQ | Numbering annexures, tables, figures |
| MERGEFIELD, IF | Mail merge |
| = | Totals and VAT |

## Common mistakes

- Typing braces from the keyboard. They look right but are plain text.
- A DATE field in a dated letter. It changes every time the file opens. Use CREATEDATE or unlink the field before sending.
- Forgetting to update fields before printing or making a PDF.
- A field that shows Error! Bookmark not defined: the bookmark it points to was deleted. Insert the cross reference again.
