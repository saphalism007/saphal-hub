---
title: Long reports, sections, headers and numbering
section: long
order: 1
summary: "Everything a long report needs: section breaks and what they control, different first page and odd and even headers, page numbering in roman and arabic, landscape pages, numbered headings, table of contents, captions and cross references, footnotes, and a checklist before issuing."
act: Microsoft Word
refs: ["Intermediate"]
last_updated: 2026-12-11
last_verified: 2026-12-11
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft Word help and learning
    url: https://support.microsoft.com/word
tags: [word, section break, header, footer, page number, landscape, table of contents, caption, cross reference, footnote, report]
related: [word/start/01-styles-and-templates, word/fields/01-field-codes-explained]
---

## Key points

- Section breaks let parts of a document have their own margins, orientation, headers, footers and page numbering.
- Headers of a new section are linked to the previous section until you click Link to Previous to unlink.
- Numbered headings, the table of contents, captions and cross references are all fields. Select all and press F9 before printing or saving as PDF.

## Section breaks

Layout, Breaks offers four kinds:

| Break | Starts the next section | Use |
|---|---|---|
| Next Page | On a new page | Landscape schedules, new numbering, new headers |
| Continuous | On the same page | Two columns for part of a page |
| Even Page, Odd Page | On the next even or odd page | Chapters that must start on a right hand page in printed books |

The break carries the settings of the section before it. Deleting a break merges the two sections, and the earlier part takes the later part's settings, which is why layouts sometimes jump when a break is removed. Show/Hide shows breaks as dotted lines.

## Headers and footers

Double click the top or bottom margin. The Header & Footer tab gives:

- Different First Page: letterhead on page 1 only.
- Different Odd & Even Pages: page numbers on the outside edge for double sided printing.
- Link to Previous: on in every new section. Click it off before changing that section's header.
- Go to Header, Go to Footer, Previous, Next: move between sections.

Useful fields in headers: { STYLEREF "Heading 1" } shows the current chapter name, { FILENAME } and { SAVEDATE } stamp drafts, { PAGE } of { NUMPAGES } or { SECTIONPAGES } number pages.

## Page numbering

Insert, Page Number places a PAGE field. Format Page Numbers sets the style (1, i, I, a, A) and Start at. For roman numbers on front pages and arabic from the body: section break after the contents, unlink the body footer, set i, ii in section 1 and 1, 2, 3 starting at 1 in section 2.

When printing, page ranges follow the numbers you see when numbering restarts. Type p1s2 to p5s2 for pages 1 to 5 of section 2.

## Landscape pages

Put a Next Page section break before and after the wide table, click inside, Layout, Orientation, Landscape. Only that section turns. Headers stay at the top of the paper, so they run along the long edge.

## Numbered headings and contents

Use a multilevel list linked to Heading 1, 2 and 3 (Home, Multilevel List, Define New Multilevel List, More, Link level to style). Then References, Table of Contents builds the contents. The Word reference has a recipe for each.

## Captions and cross references

References, Insert Caption numbers tables and figures (Table 1, Figure 2) with SEQ fields. References, Cross-reference inserts see Table 3 or see Note 12 on page 18 that updates when items move. Use Insert Table of Figures for a list of tables.

## Footnotes

Ctrl+Alt+F inserts a footnote. Use them for section references of Acts and sources, so the body stays readable. Footnote numbering can restart each section or page (References, Footnotes dialog launcher).

## Before issuing a report

1. Ctrl+A, F9 to update every field. Answer Update entire table for the contents.
2. Check headers in each section, especially after landscape pages.
3. Review, Reviewing Pane shows 0 revisions and no comments.
4. File, Info, Inspect Document to remove personal information.
5. Save as PDF with Create bookmarks using Headings.

## Common mistakes

- Typing the page number in the footer instead of inserting the PAGE field.
- Changing the header of the landscape section without unlinking, which changes every section.
- Contents page numbers not updated before making the PDF.
