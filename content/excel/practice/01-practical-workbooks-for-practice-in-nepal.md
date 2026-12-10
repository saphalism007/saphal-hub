---
title: Practical workbooks for practice in Nepal
section: practice
order: 1
summary: "Ten workbooks a CA office builds again and again, with the layout and the key formulas: bank reconciliation, TDS ledger against the IRD statement, VAT purchase and sales register checks, receivable ageing, fixed asset register with depreciation, loan schedule, payroll with SSF, trial balance to statements mapping, audit sample selection, and journal entry testing."
act: Microsoft Excel
refs: ["Intermediate to advanced"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Practice guide
    url: https://support.microsoft.com/excel
tags: [excel, bank reconciliation, tds reconciliation, ird statement, vat register, purchase book, sales book, ageing, fixed asset register, depreciation, loan schedule, payroll, ssf, trial balance mapping, financial statements, audit sampling, journal entry testing, working paper]
related: [excel/pivots/02-pivot-ideas-for-accountants, excel/automation/01-power-query, desk/skills/01-excel-for-accountants-in-nepal]
---

## Key points

- Every working follows the same shape: a Data sheet (the export, untouched), a Working sheet (formulas), and a Summary sheet (what goes in the file or the return).
- Put rates and dates on an Inputs sheet. Take current rates from the Rates screen of this app; the figures below are layout examples, not current law.
- Each working ends with a check cell that should be zero, highlighted red when it is not.

## 1. Bank reconciliation

Sheets: Bank (statement export), Book (bank ledger export), Rec.

| Step | Formula |
| --- | --- |
| Key in both lists | `=TEXT([@Date],"yyyymmdd")&"-"&ROUND([@Amount],2)` or the cheque number |
| Count duplicates of a key | `=[@Key]&"#"&COUNTIF(B$2:B2,B2)` so the second 50,000 on the same day matches the second one |
| Matched in the other list | `=COUNTIF(Book[Key2],[@Key2])>0` |
| Unpresented cheques | `=FILTER(Book, NOT(Book[Matched]) * (Book[Amount]<0))` |
| Uncredited deposits | `=FILTER(Book, NOT(Book[Matched]) * (Book[Amount]>0))` |
| Bank items not in books | `=FILTER(Bank, NOT(Bank[Matched]))` |
| Check | Balance per bank + uncredited deposits - unpresented cheques +/- bank items not in books - balance per book = 0 |

For monthly use, build the same match in Power Query with Left Anti merges.

## 2. TDS ledger against the IRD statement

Export the TDS ledger from the books and the deduction details from the IRD taxpayer portal.

| Column | Formula |
| --- | --- |
| Key | `=[@PAN]&"-"&[@Month]` |
| Books total for key | `=SUMIFS(Books[TDS], Books[Key], [@Key])` |
| IRD total for key | `=SUMIFS(IRD[TDS], IRD[Key], [@Key])` |
| Difference | `=[@BooksTDS]-[@IRDTDS]` |
| Status | `=IF(ABS([@Difference])<1,"Agreed",IF([@IRDTDS]=0,"Not deposited or wrong PAN","Amount differs"))` |

Build the key list with `=UNIQUE(VSTACK(Books[Key], IRD[Key]))` so items on either side appear.

## 3. VAT registers

| Check | Formula |
| --- | --- |
| VAT is 13% of taxable | `=ABS([@VAT]-ROUND([@Taxable]*13%,2))>1` flags errors |
| PAN present and 9 digits | `=AND(LEN([@PAN])=9, ISNUMBER(--[@PAN]))` |
| Duplicate bill from a supplier | `=COUNTIFS([PAN],[@PAN],[BillNo],[@BillNo])>1` |
| Monthly totals for the return | `=GROUPBY([Month], HSTACK([Taxable],[VAT]), SUM)` or a pivot |
| Books against the annex or e billing record | `COUNTIFS` matching as in TDS above |

## 4. Receivable ageing

Inputs: ageing date in H1. Data: open bills with Party, BillNo, BillDate, Balance.

| Column | Formula |
| --- | --- |
| Days | `=$H$1-[@BillDate]` |
| Band | `=XLOOKUP([@Days],{0;31;61;91;181;366},{"0 to 30";"31 to 60";"61 to 90";"91 to 180";"181 to 365";"Over 1 year"},,-1)` |
| Summary | Pivot: Party in Rows, Band in Columns, Balance in Values; or `=PIVOTBY([Party],[Band],[Balance],SUM)` |
| Check | Ageing total = receivable control account balance |

## 5. Fixed asset register

Columns: Asset ID, Description, Group, Date, Cost, Life or Rate, Disposal date, Disposal value.

| Column | Formula (straight line, monthly) |
| --- | --- |
| Months used this year | `=MAX(0, DATEDIF(MAX([@Date],FYStart), MIN(IF([@Disposal]="",FYEnd,[@Disposal]),FYEnd)+1, "M"))` |
| Depreciation this year | `=ROUND([@Cost]/[@LifeYears]/12*[@Months],0)`, capped at the remaining value with `MIN` |
| Group summary | Pivot: Group in Rows, Cost, Additions, Depreciation, Closing WDV in Values |

Tax depreciation uses the pool method of Schedule 2 of the Income Tax Act; keep a separate pool working (or use the depreciation tool in this app).

## 6. Loan schedule

See the financial functions article: `PMT`, then Opening, Interest, Principal, Closing for each month. Add a Fiscal year column and use `SUMIFS` for the year's interest and for the current portion (principal due in the next twelve months).

## 7. Payroll with SSF

One row per employee per month. Basic, allowances, SSF contributions, CIT, taxable income, TDS. Keep every rate on the Inputs sheet. Use the Payroll and Salary TDS tools in this app to check one employee by hand each month, then compare with the sheet.

| Column | Example formula |
| --- | --- |
| Employer SSF | `=ROUND([@Basic]*Inputs!SSF_Employer,0)` |
| Employee SSF | `=ROUND([@Basic]*Inputs!SSF_Employee,0)` |
| Annual taxable | `=([@Gross]-[@AllowedDeductions])*12` |
| Annual tax | `=SLABTAX([@AnnualTaxable])` (named LAMBDA with the current slab table) |
| Monthly TDS | `=ROUND([@AnnualTax]/12,0)` |

## 8. Trial balance to financial statements

| Sheet | Content |
| --- | --- |
| TB | Ledger, Debit, Credit, Net (`=[@Debit]-[@Credit]`) |
| Map | Ledger, Statement line, Note number (one row per ledger) |
| TB working | `=XLOOKUP([@Ledger], Map[Ledger], Map[Line], "UNMAPPED")` |
| Statements | `=SUMIFS(TB[Net], TB[Line], A5)` for each line |
| Checks | Count of "UNMAPPED" = 0; total assets minus total equity and liabilities = 0 |

For a full NFRS set from a trial balance, the Saphal Financials app in the GitHub links does this with notes.

## 9. Audit sample selection

| Method | Formula |
| --- | --- |
| Random | Add `=RAND()`, copy and Paste Values, sort ascending, take the first n. Record the population count and total. |
| Microsoft 365 random | `=TAKE(SORTBY(Data,RANDARRAY(ROWS(Data))),25)` then paste values |
| All items above a threshold plus random from the rest | `=FILTER(Data,Data[Amount]>=Threshold)` and a random sample from `=FILTER(Data,Data[Amount]<Threshold)` |
| Systematic (every kth after a random start) | `=FILTER(Data, MOD(SEQUENCE(ROWS(Data))-Start, k)=0)` |
| Monetary unit (value weighted) | Running total column; pick items where a multiple of the interval falls: `=FLOOR.MATH([@CumAmount]/Interval)>FLOOR.MATH(([@CumAmount]-[@Amount])/Interval)` |

## 10. Journal entry testing

Export all journals with date, user, posting date, ledger, amount and narration. Add helper columns and pivot (see the pivot ideas article): weekend postings, entries after year end, round sums, unusual users, entries to rarely used ledgers (`COUNTIF` of ledger under 5), blank narrations, and first digit analysis.

## Practical tips

- Freeze the export: paste it as received on a Data sheet and do not edit it. All corrections go in formulas or Power Query, so the trail from the client's figure to yours is visible.
- Put the client name, period, preparer, reviewer and date in the header of every sheet.
- Save the template with empty data (`.xltx`) and start each client from it.
