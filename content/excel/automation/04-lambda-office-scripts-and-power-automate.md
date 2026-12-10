---
title: LAMBDA library, Office Scripts, Power Automate, Python and Copilot
section: automation
order: 4
summary: "The newer ways to automate Excel: a library of named LAMBDA functions for Nepal workings, Office Scripts that record and replay steps in Excel for the web, Power Automate flows that run them on a schedule, Python in Excel for analysis, Copilot for formulas and summaries, and how to choose between these, Power Query and VBA."
act: Microsoft Excel
refs: ["Advanced"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft support, LAMBDA function and Office Scripts in Excel
    url: https://support.microsoft.com/excel
  - label: Microsoft Learn, Office Scripts documentation
    url: https://learn.microsoft.com/office/dev/scripts/
tags: [excel, lambda, named function, name manager, office scripts, typescript, power automate, python in excel, py function, copilot, automation choice, excel for the web]
related: [excel/functions/08-dynamic-arrays, excel/automation/03-macros-and-vba, excel/automation/01-power-query]
---

## Key points

- Named `LAMBDA` functions turn a formula you use often into your own function, with no macro and no security warning.
- Office Scripts are the Excel for the web answer to macros. They are written in TypeScript, stored in OneDrive, and can be run by Power Automate on a schedule.
- Python in Excel and Copilot are part of Microsoft 365 subscriptions and need an internet connection. Client data goes to Microsoft's cloud when you use them; follow your confidentiality policy.

## Which tool for which job

| Job | Best tool |
| --- | --- |
| Clean and combine exports every month | Power Query |
| Reusable calculation (VAT from gross, slab tax) | Named LAMBDA |
| Summaries that update instantly | Dynamic arrays, GROUPBY, pivots |
| Create files, PDFs, sheets; loop through workbooks on the desktop | VBA |
| Automate a workbook in OneDrive or SharePoint, on a schedule or a trigger | Office Scripts with Power Automate |
| Statistics, charts and machine learning on a dataset | Python in Excel |
| A first draft of a formula or a quick summary of a table | Copilot, then check the result |

## A LAMBDA library for practice

Formulas, Name Manager, New. Type the Name, and in Refers to paste the LAMBDA. Then use it in any cell of that workbook. Copy a sheet that uses them into another workbook and the names travel with it.

| Name | Refers to |
| --- | --- |
| `VATFROMGROSS` | `=LAMBDA(gross, ROUND(gross*13/113, 2))` |
| `ADDVAT` | `=LAMBDA(net, ROUND(net*1.13, 2))` |
| `NETOFTDS` | `=LAMBDA(amount, rate, amount - ROUND(amount*rate, 2))` |
| `GROSSUP` | `=LAMBDA(net, rate, ROUND(net/(1-rate), 2))` |
| `SLABTAX` | `=LAMBDA(income, LET(r, XMATCH(income, Slab[From], -1), INDEX(Slab[CumTax], r) + (income - INDEX(Slab[From], r)) * INDEX(Slab[Rate], r)))` (see the note below) |
| `DAYSLATE` | `=LAMBDA(due, paid, MAX(0, paid-due))` |
| `AGEBAND` | `=LAMBDA(days, XLOOKUP(days, {0;31;61;91;181}, {"0 to 30";"31 to 60";"61 to 90";"91 to 180";"Over 180"}, , -1))` |
| `PANOK` | `=LAMBDA(pan, AND(LEN(pan)=9, ISNUMBER(--pan)))` |
| `FYOF` | `=LAMBDA(d, XLOOKUP(d, FYStart, FYLabel, , -1))` |

:::note Slab tax as a LAMBDA
A slab function is clearer when it uses a cumulative tax column in the slab table, as shown in the logic article. The version above needs a Table named `Slab` with the columns From, Rate and CumTax (tax on income up to each From). Use it as `=SLABTAX(F2)`. Keep the slab rates in the Table so a Finance Act change is one edit.
:::

Test a LAMBDA in a cell before naming it by adding the arguments at the end: `=LAMBDA(g, ROUND(g*13/113,2))(11300)` returns 1300.

## Office Scripts

Available in Excel for the web and in Microsoft 365 desktop on Windows and Mac with a work or school account (Automate tab).

1. Automate, Record Actions. Do the steps. Stop.
2. The script opens in the Code Editor. Edit, rename and save it.
3. Run it from the Automate tab or add a button to the sheet.

A script that tidies any export sheet:

```typescript
function main(workbook: ExcelScript.Workbook) {
  const sheet = workbook.getActiveWorksheet();
  const used = sheet.getUsedRange();
  sheet.getRange("1:1").getFormat().getFont().setBold(true);
  sheet.getFreezePanes().freezeRows(1);
  used.getFormat().autofitColumns();
}
```

Scripts cannot open files on your computer or show dialogs. They work on the open workbook, and through Power Automate on files in OneDrive or SharePoint.

## Power Automate

Power Automate (included with many Microsoft 365 business plans) connects Excel with Outlook, Teams, SharePoint and forms.

| Flow | Trigger | Actions |
| --- | --- | --- |
| Monthly report refresh | Recurrence, 1st of each month | Run the Office Script that refreshes and formats; save a copy to a folder |
| Collect client documents list | A Microsoft Form is submitted | Add a row to an Excel Table |
| Overdue reminder draft | Daily | List rows where status is Unpaid and due date passed; create a draft email for review |

Keep a person in the loop for anything that sends messages to clients. Draft, review, then send.

## Python in Excel

Type `=PY(` in a cell (Microsoft 365, where available) and write Python. Excel ranges come in with `xl("A1:E500", headers=True)` as a pandas DataFrame. The code runs in Microsoft's cloud.

```python
df = xl("Sales[#All]", headers=True)
df.groupby("Party")["Amount"].sum().sort_values(ascending=False).head(10)
```

Useful for descriptive statistics, correlation, regression and charts beyond Excel's built in set. For routine reports, formulas and pivots stay easier to review.

## Copilot in Excel

With a Copilot licence, the Copilot button on Home can suggest formulas, add calculated columns, highlight and sort, and summarise a Table in words. Data should be in an Excel Table, saved to OneDrive or SharePoint.

- Ask specific questions: "Add a column with the ageing band from Bill Date as at 30 Asar" works better than "analyse this".
- Read every suggested formula before accepting it. Copilot can choose the wrong column or a wrong rate.
- Do not paste client confidential data into public AI tools. Copilot within your organisation's Microsoft 365 follows the organisation's data protection settings; check them before use.

## Common mistakes

- Naming a LAMBDA the same as a cell address (`VAT1`) or an existing function.
- Building a scheduled flow on a file people also edit by hand at the same time. Use a separate output file.
- Treating AI output as reviewed work. It is a draft.
