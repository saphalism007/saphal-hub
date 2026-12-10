---
title: Automation recipes for everyday office work
section: automation
order: 7
summary: "Short, ready recipes that remove repeat work: refresh and stamp, export every sheet to PDF, split a list into one file per party, consolidate many workbooks, send personalised reminder drafts, highlight changes since last month, protect and hide formulas in one go, and a scheduled cloud refresh. Each says when to use it and what to check."
act: Microsoft Excel
refs: ["Intermediate to advanced"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft Learn, Excel VBA reference
    url: https://learn.microsoft.com/office/vba/api/overview/excel
  - label: Microsoft Learn, Office Scripts in Excel
    url: https://learn.microsoft.com/office/dev/scripts/
tags: [excel, vba, macro, automation, pdf, split file, consolidate, email, reminders, office scripts, power automate, protect]
related: [excel/automation/03-macros-and-vba, excel/automation/05-dashboard-that-updates-itself, excel/automation/04-lambda-office-scripts-and-power-automate]
---

## Key points

- Try formulas and Power Query first. Use a macro when the task is about files, sheets, printing or email, which formulas cannot do.
- Store macros you use in many files in the Personal Macro Workbook, so they are available in every workbook.
- Test each recipe on a copy. Macros cannot be undone with Ctrl Z.
- Save files that hold macros as `.xlsm`.

## How to add a recipe

1. Alt F11 (on a Mac, Tools, Macro, Visual Basic Editor).
2. Insert, Module. Paste the code.
3. Back in Excel, View, Macros, pick the macro, Run. Or put it on a button: Insert a shape, right click, Assign Macro.

## 1. Export every sheet to its own PDF

When: client schedules, one sheet per party or per branch.

```vba
Sub ExportSheetsToPdf()
    Dim ws As Worksheet
    For Each ws In ThisWorkbook.Worksheets
        If ws.Visible = xlSheetVisible Then
            ws.ExportAsFixedFormat Type:=xlTypePDF, _
                Filename:=ThisWorkbook.Path & "\" & ws.Name & ".pdf"
        End If
    Next ws
End Sub
```

Check: set the print area and fit to one page wide on each sheet first.

## 2. Split a list into one workbook per party

When: sending each customer only their own statement lines.

```vba
Sub SplitByParty()
    Dim src As Worksheet, parties As Object, r As Long, key As Variant, wb As Workbook
    Set src = ActiveSheet
    Set parties = CreateObject("Scripting.Dictionary")
    For r = 2 To src.Cells(src.Rows.Count, 2).End(xlUp).Row
        parties(src.Cells(r, 2).Value) = True
    Next r
    Application.ScreenUpdating = False
    For Each key In parties.Keys
        src.Range("A1").CurrentRegion.AutoFilter Field:=2, Criteria1:=key
        Set wb = Workbooks.Add
        src.Range("A1").CurrentRegion.SpecialCells(xlCellTypeVisible).Copy wb.Sheets(1).Range("A1")
        wb.SaveAs ThisWorkbook.Path & "\" & key & ".xlsx"
        wb.Close False
    Next key
    src.AutoFilterMode = False
    Application.ScreenUpdating = True
End Sub
```

Check: the party name must be valid as a file name (no slash or colon).

## 3. Consolidate many workbooks

When: branch returns, monthly files from staff.

Use Power Query, From Folder, Combine. No code is needed, and it refreshes. Use a macro only when the files have different layouts that Power Query cannot read.

## 4. Draft personalised reminder emails

When: receivable reminders, document requests, TDS certificate follow ups.

Sheet layout: A Party, B Email, C Amount, D Due date.

```vba
Sub DraftReminders()
    Dim r As Long, ol As Object
    Set ol = CreateObject("Outlook.Application")
    For r = 2 To Cells(Rows.Count, 1).End(xlUp).Row
        With ol.CreateItem(0)
            .To = Cells(r, 2).Value
            .Subject = "Payment reminder: " & Cells(r, 1).Value
            .Body = "Dear " & Cells(r, 1).Value & "," & vbCrLf & vbCrLf & _
                "Our records show NPR " & Format(Cells(r, 3).Value, "#,##0") & _
                " outstanding, due on " & Format(Cells(r, 4).Value, "d mmm yyyy") & "." & vbCrLf & _
                "Please arrange payment or let us know if it has been made." & vbCrLf & vbCrLf & "Regards"
            .Display
        End With
    Next r
End Sub
```

`.Display` opens each draft for you to read before sending. Keep it that way.

## 5. Highlight what changed since last month

When: reviewing a revised schedule or a client's updated list. No macro needed. Select the current range, Conditional Formatting, New Rule, Use a formula:

```
=A2<>'Last month'!A2
```

Pick a fill. Every changed cell shows at once.

## 6. Protect every formula in one go

When: sending a template to a client or junior.

```vba
Sub LockFormulas()
    Dim ws As Worksheet
    For Each ws In ThisWorkbook.Worksheets
        ws.Unprotect
        ws.Cells.Locked = False
        On Error Resume Next
        ws.Cells.SpecialCells(xlCellTypeFormulas).Locked = True
        ws.Cells.SpecialCells(xlCellTypeFormulas).FormulaHidden = True
        On Error GoTo 0
        ws.Protect AllowFiltering:=True
    Next ws
End Sub
```

Input cells stay editable; formulas cannot be changed or seen. Add a password in `Protect` if needed and keep it in the firm's password manager.

## 7. Refresh, stamp and save on a schedule in the cloud

When: a file on OneDrive or SharePoint that must be current every morning.

Office Script (Automate tab, New Script):

```ts
function main(workbook: ExcelScript.Workbook) {
  workbook.refreshAllDataConnections();
  const s = workbook.getWorksheet("Control");
  s.getRange("C1").setValue("Refreshed " + new Date().toLocaleString());
}
```

Power Automate: Scheduled cloud flow, daily at 7:30, Run script on the file. Add a Send an email step if people should be told.

## 8. Timestamp an entry automatically

When: a register where the date of entry must be recorded. In the sheet's code window (right click the sheet tab, View Code):

```vba
Private Sub Worksheet_Change(ByVal Target As Range)
    If Target.Column = 2 And Target.Row > 1 And Target.Count = 1 Then
        Application.EnableEvents = False
        If Target.Value <> "" And Cells(Target.Row, 1).Value = "" Then Cells(Target.Row, 1).Value = Now
        Application.EnableEvents = True
    End If
End Sub
```

Typing in column B fills the date and time in column A once, and it does not change later.

## Practical tips

- Add `Application.ScreenUpdating = False` at the start of long macros and set it back at the end; they run much faster.
- Keep a `Log` sheet: each macro writes a row with the date, user and what it did.
- Sign macros with a certificate if the firm sends macro files to clients, or send the results (PDF, xlsx) instead.

## Common mistakes

- Running a macro on the original file and losing data that Ctrl Z cannot bring back.
- Hard coding a sheet name that a user later renames. Refer to the sheet's code name or check that it exists.
- Sending emails straight away with `.Send` before the output has been checked.
