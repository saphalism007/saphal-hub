---
title: Word automation, Quick Parts, macros and Power Automate
section: automation
order: 1
summary: "Taking the repeat work out of Word: templates and Quick Parts, document properties, recording and editing macros, ready VBA for practice (update all fields, one PDF per merged letter, replace across many files, apply the firm styles), macro security, and Power Automate to fill Word templates from a list."
act: Microsoft Word
refs: ["Intermediate to advanced"]
last_updated: 2026-12-11
last_verified: 2026-12-11
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft Learn, Word VBA reference
    url: https://learn.microsoft.com/office/vba/api/overview/word
  - label: Microsoft Learn, Word Online (Business) connector for Power Automate
    url: https://learn.microsoft.com/connectors/wordonlinebusiness/
tags: [word, macro, vba, automation, quick parts, autotext, template, power automate, pdf, mail merge, find replace]
related: [word/merge/01-mail-merge-start-to-finish, word/fields/01-field-codes-explained]
---

## Key points

- Start with templates, Quick Parts and fields. They need no code and suit most needs.
- Record a macro for a sequence of clicks; read the recorded code to learn VBA.
- Store everyday macros in Normal.dotm so they work in every document. Save documents that carry macros as .docm.
- Macros cannot be undone with Ctrl+Z. Test on a copy.

## No code first

| Need | Tool |
|---|---|
| Same layout every time | Template (.dotx) |
| Same paragraph again and again | Quick Parts, insert with F3 |
| Same name or year in many places | Document properties with DOCPROPERTY fields |
| Many letters from a list | Mail merge |
| Same fixes on every document | Styles in the template, then a macro if still needed |

## Recording a macro

1. View, Macros, Record Macro. Name it, store in All Documents (Normal.dotm), assign a button or keyboard shortcut.
2. Do the steps with the keyboard where possible; mouse selections in text are not recorded.
3. View, Macros, Stop Recording.
4. Alt+F11 opens the editor to see the code.

## Ready macros

Paste each into a module in Normal (Alt+F11, select Normal, Insert, Module).

**Update every field, including headers, footers and text boxes**

```vb
Sub UpdateAllFields()
    Dim s As Range
    For Each s In ActiveDocument.StoryRanges
        s.Fields.Update
        Do While Not s.NextStoryRange Is Nothing
            Set s = s.NextStoryRange
            s.Fields.Update
        Loop
    Next s
    Dim t As TableOfContents
    For Each t In ActiveDocument.TablesOfContents
        t.Update
    Next t
End Sub
```

**Save one PDF per merged letter**

Run on the document produced by Finish & Merge, Edit Individual Documents, where each letter is its own section. Each PDF is named from the first line of the letter.

```vb
Sub SplitMergeToPDF()
    Dim doc As Document, i As Long, r As Range, nameLine As String, folder As String
    Set doc = ActiveDocument
    folder = doc.Path & Application.PathSeparator
    For i = 1 To doc.Sections.Count
        Set r = doc.Sections(i).Range
        nameLine = Trim(r.Paragraphs(1).Range.Text)
        nameLine = Replace(Replace(Replace(nameLine, vbCr, ""), "/", "-"), ":", "")
        If nameLine = "" Then nameLine = "Letter " & i
        r.ExportAsFixedFormat OutputFileName:=folder & nameLine & ".pdf", _
            ExportFormat:=wdExportFormatPDF
    Next i
    MsgBox doc.Sections.Count & " PDFs saved in " & folder
End Sub
```

Put the client name as the first line of the letter (for example in a small white line or the reference line) so the file names are useful.

**Replace text in every Word file in a folder**

```vb
Sub ReplaceInFolder()
    Dim folder As String, f As String, d As Document
    folder = "C:\Clients\Templates\"   ' change this
    f = Dir(folder & "*.docx")
    Do While f <> ""
        Set d = Documents.Open(folder & f)
        With d.Content.Find
            .Text = "2082/83"
            .Replacement.Text = "2083/84"
            .Execute Replace:=wdReplaceAll
        End With
        d.Close SaveChanges:=True
        f = Dir
    Loop
End Sub
```

**Apply the firm template's styles to the open document**

```vb
Sub ApplyFirmStyles()
    Dim t As String
    ' Windows path; change it if the template is saved elsewhere
    t = Environ("USERPROFILE") & "\Documents\Custom Office Templates\Firm report.dotx"
    With ActiveDocument
        .AttachedTemplate = t
        .UpdateStylesOnOpen = False
        .CopyStylesFromTemplate t
    End With
End Sub
```

## Macro security

File, Options, Trust Center, Trust Center Settings, Macro Settings. Keep Disable all macros with notification. Macros in Normal.dotm and in Trusted Locations run without a prompt. Files with macros from the internet are blocked by Windows; open only those you trust.

## Power Automate

With Microsoft 365 business plans, Power Automate's Word Online (Business) connector has Populate a Microsoft Word template and Convert Word Document to PDF. A flow can take each row of an Excel table on OneDrive, fill a template with content controls, save a PDF to the client's folder and email it. Premium connectors may need a paid licence; check your plan.

## Common mistakes

- Recording with mouse selections in text; replay then edits the wrong place.
- Saving macros in a .docx; Word strips them. Use .docm or Normal.dotm.
- Hard coded folder paths that differ on the next computer. Put paths in one line at the top.
