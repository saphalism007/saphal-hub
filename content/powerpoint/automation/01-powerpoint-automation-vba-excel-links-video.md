---
title: PowerPoint automation, Excel links, VBA and video
section: automation
order: 1
summary: "Making decks that update and produce themselves: linked Excel charts and tables, reuse slides from a library, ready VBA macros (update links, export PDF, replace fonts in every deck, list slide titles), recorded narration to video, and where Power Automate fits."
act: Microsoft PowerPoint
refs: ["Intermediate to advanced"]
last_updated: 2026-12-11
last_verified: 2026-12-11
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft Learn, PowerPoint VBA reference
    url: https://learn.microsoft.com/office/vba/api/overview/powerpoint
tags: [powerpoint, vba, macro, automation, excel link, update links, pdf, video, reuse slides, power automate]
related: [powerpoint/design/01-slides-for-numbers, powerpoint/start/01-masters-layouts-and-templates]
---

## Key points

- Link charts and tables to Excel so a board pack updates from the management accounts.
- Keep a slide library deck of approved slides and build new decks with Reuse Slides.
- PowerPoint has no macro recorder; macros are written in the VBA editor (Alt+F11) and saved in a .pptm or an add in.
- Break links before sending decks outside the firm.

## Linked charts and tables

Copy the chart in Excel, then in PowerPoint Paste, Keep Source Formatting and Link Data. For a range, Paste Special, Paste link. Update with File, Info, Edit Links to Files, Update Now, or the macro below. Keep both files in the same folder.

## Ready macros

Paste into a module (Alt+F11, Insert, Module). Save the deck as .pptm to keep them.

**Update every linked object**

```vb
Sub UpdateAllLinks()
    Dim s As Slide, sh As Shape
    For Each s In ActivePresentation.Slides
        For Each sh In s.Shapes
            If sh.Type = msoLinkedOLEObject Or sh.Type = msoLinkedPicture Then sh.LinkFormat.Update
            If sh.HasChart Then
                On Error Resume Next
                sh.Chart.ChartData.Activate
                sh.Chart.Refresh
                sh.Chart.ChartData.Workbook.Close
                On Error GoTo 0
            End If
        Next sh
    Next s
    MsgBox "Links updated."
End Sub
```

**Save a PDF next to the deck**

```vb
Sub SavePDF()
    Dim p As String
    p = ActivePresentation.Path & Application.PathSeparator & _
        Replace(ActivePresentation.Name, ".pptx", "") & ".pdf"
    ActivePresentation.SaveAs p, ppSaveAsPDF
End Sub
```

**Replace a font on every slide**

```vb
Sub SwapFont()
    Dim s As Slide, sh As Shape
    For Each s In ActivePresentation.Slides
        For Each sh In s.Shapes
            If sh.HasTextFrame Then
                If sh.TextFrame.HasText Then
                    If sh.TextFrame.TextRange.Font.Name = "Arial" Then sh.TextFrame.TextRange.Font.Name = "Calibri"
                End If
            End If
        Next sh
    Next s
End Sub
```

**List slide titles for an agenda or a check**

```vb
Sub ListTitles()
    Dim s As Slide, out As String
    For Each s In ActivePresentation.Slides
        If s.Shapes.HasTitle Then out = out & s.SlideIndex & "  " & s.Shapes.Title.TextFrame.TextRange.Text & vbCrLf
    Next s
    Debug.Print out
    MsgBox out
End Sub
```

## Video

Record, From Beginning records narration, camera and ink slide by slide. File, Export, Create a Video produces an MP4 with the recorded timings. For staff training, keep each slide under two minutes so a mistake means redoing one slide.

## Power Automate

Power Automate has no standard action to build PowerPoint slides from data. The practical route is to automate the Excel side (Power Query refresh, Office Scripts) and keep the deck linked to it, then run UpdateAllLinks and SavePDF.

## Common mistakes

- Sending a deck with live links; the recipient sees security prompts and broken charts.
- Saving macros in a .pptx; they are removed. Use .pptm.
- Running macros on the only copy of a deck.
