---
title: Macros and VBA with ready code
section: automation
order: 3
summary: "Automating repeated work with macros: recording, the Personal Macro Workbook, the VBA editor, the language basics (objects, ranges, loops, conditions, variables), buttons and shortcuts, macro security, and twelve tested macros for practice: rupees in words with lakh and crore, split a list into sheets, combine files, index sheet, PDFs of every sheet, text to numbers and more."
act: Microsoft Excel
refs: ["Advanced"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft Learn, Excel VBA reference
    url: https://learn.microsoft.com/office/vba/api/overview/excel
tags: [excel, macro, vba, visual basic, record macro, personal macro workbook, xlsm, loop, range, cells, user defined function, udf, rupees in words, amount in words, lakh crore words, split sheets, combine workbooks, pdf, macro security, trust center]
related: [excel/automation/04-lambda-office-scripts-and-power-automate, excel/automation/01-power-query, excel/shortcuts/01-shortcuts-for-windows]
---

## Key points

- A macro is a recorded or written set of steps in VBA (Visual Basic for Applications). It repeats in a second what takes you ten minutes by hand.
- Save a workbook with macros as `.xlsm`. A `.xlsx` file throws the code away.
- Macros in files from the internet or email are blocked by Windows until you tick Unblock in the file's Properties. Only do that for files you trust. Macros can do anything your user account can do.
- For cleaning and combining data, Power Query is usually the better tool. Use VBA for actions: creating sheets, saving files, printing, formatting, custom functions.

## Getting set up

1. Show the Developer tab: File, Options, Customize Ribbon, tick Developer (Mac: Excel, Settings, Ribbon and Toolbar).
2. Open the editor with Alt F11 (Option F11 on a Mac).
3. Insert, Module, and paste code into the module window.
4. Run with F5 inside the code, or Alt F8 from the sheet and pick the macro.

### Personal Macro Workbook

Macros saved in the Personal Macro Workbook (PERSONAL.XLSB) are available in every file you open. The easy way to create it: Developer, Record Macro, Store macro in: Personal Macro Workbook, click OK, then Stop Recording. It now appears in the VBA editor's project list; paste your general macros into its module. Excel asks to save it when you close.

### Recording

Developer, Record Macro, do the steps, Stop Recording. Look at the code in the editor to learn how Excel names things. Turn on Use Relative References before recording if the macro should work from whichever cell is active.

### Running from a button or shortcut

- Developer, Insert, Button, draw it, choose the macro.
- Alt F8, select a macro, Options, set a Ctrl letter shortcut.
- File, Options, Quick Access Toolbar, Choose commands from Macros, Add.

## The language in one page

```vba
Sub Example()
    Dim ws As Worksheet, lastRow As Long, i As Long, total As Double
    Set ws = ActiveSheet                                  ' an object needs Set
    lastRow = ws.Cells(ws.Rows.Count, "A").End(xlUp).Row  ' last filled row in column A
    For i = 2 To lastRow                                  ' loop down the rows
        If ws.Cells(i, "E").Value > 100000 Then           ' a condition
            ws.Cells(i, "E").Interior.Color = RGB(253, 236, 200)
            total = total + ws.Cells(i, "E").Value
        End If
    Next i
    MsgBox "Items over 1 lakh total NPR " & Format(total, "#,##0")
End Sub
```

| Concept | Example |
| --- | --- |
| A cell | `Range("B2")` or `Cells(2, 2)` |
| A block | `Range("A1").CurrentRegion` |
| Value and formula | `.Value = 5`, `.Formula = "=SUM(A1:A9)"` |
| Loop over cells | `For Each c In Selection.Cells ... Next c` |
| Speed up | `Application.ScreenUpdating = False` at the start, `True` at the end |
| Ask the user | `InputBox("Folder path")`, `MsgBox "Done"` |
| Comments | A line starting with `'` |

Put `Option Explicit` at the top of each module so a misspelt variable name stops the code instead of failing quietly.

## Ready macros

Paste these into a module in your Personal Macro Workbook. Each works on the active workbook or the current selection. Try them on a copy first.

### 1. Amount in words with lakh and crore (a worksheet function)

```vba
Function NPRWords(ByVal n As Double) As String
    Dim r As Double, p As Long, s As String
    n = Round(n, 2)
    r = Int(n)
    p = Round((n - r) * 100, 0)
    If r = 0 Then s = "Zero" Else s = LakhWords(r)
    s = "Rupees " & s
    If p > 0 Then s = s & " and " & Below100(p) & " Paisa"
    NPRWords = s & " Only"
End Function

Private Function LakhWords(ByVal r As Double) As String
    Dim crore As Double, lakh As Long, thousand As Long, hundred As Long, rest As Long, s As String
    crore = Int(r / 10000000): r = r - crore * 10000000
    lakh = Int(r / 100000): r = r - lakh * 100000
    thousand = Int(r / 1000): r = r - thousand * 1000
    hundred = Int(r / 100): rest = r - hundred * 100
    If crore > 0 Then s = s & LakhWords(crore) & " Crore "
    If lakh > 0 Then s = s & Below100(lakh) & " Lakh "
    If thousand > 0 Then s = s & Below100(thousand) & " Thousand "
    If hundred > 0 Then s = s & Below100(hundred) & " Hundred "
    If rest > 0 Then s = s & Below100(rest)
    LakhWords = Trim(s)
End Function

Private Function Below100(ByVal n As Long) As String
    Dim ones As Variant, tens As Variant
    ones = Array("", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", _
        "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen")
    tens = Array("", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety")
    If n < 20 Then
        Below100 = ones(n)
    Else
        Below100 = Trim(tens(n \ 10) & " " & ones(n Mod 10))
    End If
End Function
```

In a cell: `=NPRWords(D20)`. For 12,34,567.50 it returns "Rupees Twelve Lakh Thirty Four Thousand Five Hundred Sixty Seven and Fifty Paisa Only". Functions in the Personal workbook are called as `=PERSONAL.XLSB!NPRWords(D20)`; to avoid that prefix, keep the function in the workbook itself or save it as an add in (`.xlam`) and tick it in Add ins.

### 2. Split a list into one sheet per party

```vba
Sub SplitByColumn()
    Dim ws As Worksheet, col As Long, lastRow As Long, i As Long
    Dim uniq As New Collection, key As Variant, v As String, rng As Range, outWs As Worksheet
    Set ws = ActiveSheet
    col = Application.InputBox("Column number to split by (2 for column B)", Type:=1)
    If col = 0 Then Exit Sub
    lastRow = ws.Cells(ws.Rows.Count, col).End(xlUp).Row
    On Error Resume Next
    For i = 2 To lastRow
        v = CStr(ws.Cells(i, col).Value)
        If v <> "" Then uniq.Add v, v
    Next i
    On Error GoTo 0
    Application.ScreenUpdating = False
    Set rng = ws.Range("A1").CurrentRegion
    For Each key In uniq
        Set outWs = ActiveWorkbook.Worksheets.Add(After:=ActiveWorkbook.Worksheets(ActiveWorkbook.Worksheets.Count))
        outWs.Name = Left(SafeName(CStr(key)), 31)
        rng.AutoFilter Field:=col, Criteria1:=key
        rng.SpecialCells(xlCellTypeVisible).Copy outWs.Range("A1")
        outWs.Columns.AutoFit
    Next key
    ws.AutoFilterMode = False
    Application.ScreenUpdating = True
End Sub

Private Function SafeName(ByVal s As String) As String
    Dim c As Variant
    For Each c In Array("\", "/", "*", "?", ":", "[", "]")
        s = Replace(s, c, " ")
    Next c
    SafeName = s
End Function
```

Data must start in A1 with headings in row 1. Sheet names are limited to 31 characters; two parties whose names match in the first 31 characters will stop the macro.

### 3. Combine the first sheet of every workbook in a folder

```vba
Sub CombineFolder()
    Dim folder As String, f As String, wb As Workbook, src As Worksheet, dest As Worksheet
    Dim nextRow As Long, lastRow As Long, lastCol As Long
    folder = InputBox("Folder path, ending with " & Application.PathSeparator)
    If folder = "" Then Exit Sub
    Application.ScreenUpdating = False
    Set dest = ActiveWorkbook.Worksheets.Add
    dest.Cells(1, 1).Value = "File"
    nextRow = 2
    f = Dir(folder & "*.xls*")
    Do While f <> ""
        Set wb = Workbooks.Open(folder & f, ReadOnly:=True)
        Set src = wb.Worksheets(1)
        lastRow = src.Cells(src.Rows.Count, 1).End(xlUp).Row
        lastCol = src.Cells(1, src.Columns.Count).End(xlToLeft).Column
        If dest.Cells(1, 2).Value = "" Then src.Range(src.Cells(1, 1), src.Cells(1, lastCol)).Copy dest.Cells(1, 2)
        If lastRow >= 2 Then
            src.Range(src.Cells(2, 1), src.Cells(lastRow, lastCol)).Copy dest.Cells(nextRow, 2)
            dest.Range(dest.Cells(nextRow, 1), dest.Cells(nextRow + lastRow - 2, 1)).Value = f
            nextRow = nextRow + lastRow - 1
        End If
        wb.Close SaveChanges:=False
        f = Dir()
    Loop
    Application.ScreenUpdating = True
    MsgBox "Combined into sheet " & dest.Name
End Sub
```

On a Mac, Excel may ask for permission to open each file. Power Query's From Folder does this job without code and refreshes; prefer it for monthly work.

### 4. Index sheet with a link to every sheet

```vba
Sub MakeIndex()
    Dim ws As Worksheet, idx As Worksheet, r As Long
    Application.DisplayAlerts = False
    On Error Resume Next
    ActiveWorkbook.Worksheets("Index").Delete
    On Error GoTo 0
    Application.DisplayAlerts = True
    Set idx = ActiveWorkbook.Worksheets.Add(Before:=ActiveWorkbook.Worksheets(1))
    idx.Name = "Index"
    idx.Range("A1").Value = "Sheet"
    r = 2
    For Each ws In ActiveWorkbook.Worksheets
        If ws.Name <> "Index" Then
            idx.Hyperlinks.Add Anchor:=idx.Cells(r, 1), Address:="", _
                SubAddress:="'" & ws.Name & "'!A1", TextToDisplay:=ws.Name
            r = r + 1
        End If
    Next ws
    idx.Columns(1).AutoFit
End Sub
```

### 5. Save every visible sheet as its own PDF

```vba
Sub SheetsToPDF()
    Dim ws As Worksheet, p As String
    p = ActiveWorkbook.Path & Application.PathSeparator
    For Each ws In ActiveWorkbook.Worksheets
        If ws.Visible = xlSheetVisible Then
            ws.ExportAsFixedFormat Type:=xlTypePDF, Filename:=p & ws.Name & ".pdf", Quality:=xlQualityStandard
        End If
    Next ws
    MsgBox "PDFs saved in " & p
End Sub
```

Save the workbook first so it has a folder. Set the print area and page setup of each sheet before running.

### 6. Convert numbers stored as text in the selection

```vba
Sub TextToNumbers()
    Dim c As Range, t As String
    For Each c In Selection.Cells
        If Not c.HasFormula And VarType(c.Value) = vbString Then
            t = Trim(Replace(Replace(c.Value, ",", ""), Chr(160), ""))
            If t <> "" And IsNumeric(t) Then c.Value = CDbl(t)
        End If
    Next c
End Sub
```

### 7. Replace formulas with values in the selection

```vba
Sub ValuesOnly()
    If Selection.Areas.Count > 1 Then MsgBox "Select one block": Exit Sub
    Selection.Value = Selection.Value
End Sub
```

### 8. Delete completely blank rows in the selection

```vba
Sub DeleteBlankRows()
    Dim i As Long, rng As Range
    Set rng = Selection
    For i = rng.Rows.Count To 1 Step -1
        If Application.WorksheetFunction.CountA(rng.Rows(i).EntireRow) = 0 Then rng.Rows(i).EntireRow.Delete
    Next i
End Sub
```

### 9. Apply the lakh and crore number format

```vba
Sub LakhFormat()
    Selection.NumberFormat = "[>=10000000]##\,##\,##\,##0;[>=100000]##\,##\,##0;##,##0"
End Sub
```

### 10. Unhide every sheet

```vba
Sub UnhideAllSheets()
    Dim ws As Worksheet
    For Each ws In ActiveWorkbook.Worksheets
        ws.Visible = xlSheetVisible
    Next ws
End Sub
```

### 11 and 12. Protect or unprotect every sheet

```vba
Sub ProtectAllSheets()
    Dim ws As Worksheet, pw As String
    pw = InputBox("Password (leave blank for none)")
    For Each ws In ActiveWorkbook.Worksheets
        ws.Protect Password:=pw, AllowFiltering:=True, AllowSorting:=True
    Next ws
End Sub

Sub UnprotectAllSheets()
    Dim ws As Worksheet, pw As String
    pw = InputBox("Password")
    On Error Resume Next
    For Each ws In ActiveWorkbook.Worksheets
        ws.Unprotect Password:=pw
    Next ws
End Sub
```

## Events

Code in a sheet module or ThisWorkbook runs by itself on events:

```vba
Private Sub Workbook_Open()
    Worksheets("Index").Activate
End Sub
```

```vba
Private Sub Worksheet_Change(ByVal Target As Range)
    If Not Intersect(Target, Me.Range("B:B")) Is Nothing Then
        Application.EnableEvents = False
        Target.Offset(0, 4).Value = Now          ' time stamp in column F when B changes
        Application.EnableEvents = True
    End If
End Sub
```

## Debugging

| Key (Windows editor) | Action |
| --- | --- |
| F8 | Run one line at a time |
| F9 | Set a breakpoint on a line |
| Ctrl G | Immediate window: type `?Range("A1").Value` and Enter |
| Esc or Ctrl Break | Stop a running macro |

## Common mistakes

- Undo does not work after a macro. Save before running anything that deletes or overwrites.
- `Select` and `Activate` everywhere because the recorder writes them. Refer to objects directly: `ws.Range("A1").Value = 5`.
- Hard coded row numbers (`Range("A2:A500")`). Find the last row with `End(xlUp)` instead.
- Leaving `Application.ScreenUpdating = False` or `EnableEvents = False` on after an error. Add an error handler that turns them back on.
