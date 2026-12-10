---
title: Text functions and data cleaning
section: functions
order: 4
summary: "Cleaning and reshaping text from bank statements, the IRD portal and accounting exports: TRIM, CLEAN, LEFT, RIGHT, MID, LEN, FIND, SEARCH, SUBSTITUTE, TEXT, TEXTJOIN, TEXTSPLIT, TEXTBEFORE, TEXTAFTER, VALUE and the new REGEX functions, with recipes for names, PANs, narrations and amounts stored as text."
act: Microsoft Excel
refs: ["Intermediate"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft Excel function reference
    url: https://support.microsoft.com/excel
tags: [excel, text, trim, clean, left, right, mid, len, find, search, substitute, text function, textjoin, textsplit, textbefore, textafter, value, regex, data cleaning, proper, upper, concat]
related: [excel/features/01-data-tools, excel/automation/01-power-query, excel/practice/02-errors-and-how-to-fix-them]
---

## Key points

- Data from software and portals arrives dirty: extra spaces, non printing characters, numbers stored as text, several fields in one cell. Clean it before you analyse it.
- `TRIM(CLEAN(x))` is the first step for any imported text column.
- For repeated monthly cleaning, record the steps once in Power Query instead of rebuilding formulas each month.

## The core functions

| Function | Example | Result |
| --- | --- | --- |
| `LEFT` | `=LEFT("NPR 45,000",3)` | NPR |
| `RIGHT` | `=RIGHT("A/c 0012345678",4)` | 5678 |
| `MID` | `=MID("2083-08-24",6,2)` | 08 |
| `LEN` | `=LEN(A2)` | Number of characters |
| `FIND` | `=FIND("-",A2)` | Position, case sensitive |
| `SEARCH` | `=SEARCH("rent",A2)` | Position, ignores case, allows wildcards |
| `SUBSTITUTE` | `=SUBSTITUTE(A2,",","")` | Removes every comma |
| `REPLACE` | `=REPLACE(A2,1,4,"")` | Removes the first 4 characters |
| `TRIM` | `=TRIM("  Ram   Traders ")` | Ram Traders |
| `CLEAN` | `=CLEAN(A2)` | Removes line breaks and control characters |
| `PROPER` | `=PROPER("SITA SHRESTHA")` | Sita Shrestha |
| `UPPER`, `LOWER` | `=UPPER(A2)` | Case change |
| `TEXT` | `=TEXT(A2,"dd-mmm-yyyy")` | A date as formatted text |
| `VALUE` | `=VALUE("45000")` | 45000 as a number |
| `&` and `CONCAT` | `=A2&" "&B2` | Joins text |
| `TEXTJOIN` | `=TEXTJOIN(", ",TRUE,A2:A20)` | List with separators, skipping blanks |
| `REPT` | `=REPT("0",9-LEN(A2))&A2` | Pads with leading zeros to 9 digits |

## The newer split functions (Excel 2024 and Microsoft 365)

| Function | Example | Result for "Ram Bahadur Thapa" |
| --- | --- | --- |
| `TEXTBEFORE` | `=TEXTBEFORE(A2," ")` | Ram |
| `TEXTAFTER` | `=TEXTAFTER(A2," ",-1)` | Thapa (after the last space) |
| `TEXTSPLIT` | `=TEXTSPLIT(A2," ")` | Ram, Bahadur, Thapa in three cells |

## REGEX functions (Microsoft 365)

Patterns find text by shape rather than by fixed position.

| Need | Formula |
| --- | --- |
| Pull a 9 digit PAN out of a narration | `=REGEXEXTRACT(A2,"\d{9}")` |
| Keep digits only | `=REGEXREPLACE(A2,"\D","")` |
| Check a PAN is exactly 9 digits | `=REGEXTEST(A2,"^\d{9}$")` |
| Pull a cheque number after "Chq" | `=REGEXEXTRACT(A2,"(?i)chq\s*(\d+)",2)` |

`\d` is a digit, `\D` anything else, `{9}` exactly nine times, `^` start and `$` end.

## Recipes

### Amounts stored as text

Signs: left aligned, a green triangle, `SUM` returns 0.

1. Select the column, Data, Text to Columns, Finish. Converts in place.
2. Or `=VALUE(SUBSTITUTE(TRIM(A2),",",""))`.
3. Amounts with "Dr" and "Cr": `=VALUE(SUBSTITUTE(SUBSTITUTE(A2," Dr","")," Cr",""))*IF(RIGHT(A2,2)="Cr",-1,1)`.
4. A trailing minus from older systems, such as `4500-`: `=IF(RIGHT(A2)="-",-VALUE(LEFT(A2,LEN(A2)-1)),VALUE(A2))`.

### Non breaking spaces from web and PDF copies

`TRIM` does not remove the non breaking space (character 160). Use:

```
=TRIM(SUBSTITUTE(A2,CHAR(160)," "))
```

### Split "Name (PAN)" into two columns

```
Name: =TRIM(TEXTBEFORE(A2,"("))
PAN:  =TEXTBEFORE(TEXTAFTER(A2,"("),")")
```

Older Excel: `=TRIM(LEFT(A2,FIND("(",A2)-1))` and `=MID(A2,FIND("(",A2)+1,FIND(")",A2)-FIND("(",A2)-1)`.

### Classify bank narrations

Keyword table with Keyword in column A and Ledger in column B:

```
=XLOOKUP(TRUE, ISNUMBER(SEARCH(Keys[Keyword], C2)), Keys[Ledger], "Unclassified")
```

Each narration containing "SALARY", "NEA", "NTC" or "ESEWA" is mapped to a ledger. Add keywords to the table as you meet them.

### Build a narration or message

```
="Being TDS of NPR "&TEXT(F2,"#,##0")&" deducted on "&D2&" paid to "&B2&" on "&TEXT(A2,"d mmm yyyy")
```

### Initials and short codes

`=LEFT(A2)&MID(A2,FIND(" ",A2)+1,1)` gives RT for Ram Thapa.

## Practical tips

- Flash Fill (Ctrl E) does many of these splits from one typed example, without formulas. Good for one off jobs.
- After cleaning with formulas, copy and Paste Values over the result before deleting the source column.
- `EXACT` compares case sensitively; `=` does not.

## Common mistakes

- Using `FIND` when case varies. "Rent" and "RENT" differ for `FIND`. Use `SEARCH`.
- Forgetting that `LEFT`, `MID` and `TEXT` return text. Wrap in `VALUE` before adding, or the totals ignore them.
- `TEXT` format codes depend on the language of Excel. A file built with English codes may show wrong dates on a computer set to another language.
