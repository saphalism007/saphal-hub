// Word field codes: the formulas of Word. Names, syntax and switches follow Microsoft's "List of field codes in
// Word" pages (checked 11 Dec 2026). Descriptions and examples are written for this app.
// Line: NAME | syntax | what it does | example field code | category | essential (1)
// Switches per field are in SWITCHES; the general format switches (\* \# \@ \!) work on most fields.

const RAW = `
# Date and time
CREATEDATE|CREATEDATE [\\@ "Date-Time Picture"]|The date and time the document was first saved.|{ CREATEDATE \\@ "d MMMM yyyy" }|
DATE|DATE [\\@ "Date-Time Picture"] [\\l] [\\h] [\\s]|Today's date, updated whenever fields update. Use for templates, not for dated letters.|{ DATE \\@ "d MMMM yyyy" }|1
EDITTIME|EDITTIME|Total minutes the document has been open for editing.|{ EDITTIME }|
PRINTDATE|PRINTDATE [\\@ "Date-Time Picture"]|The date the document was last printed.|{ PRINTDATE \\@ "dd/MM/yyyy" }|
SAVEDATE|SAVEDATE [\\@ "Date-Time Picture"]|The date the document was last saved. Good for a draft stamp in the footer.|{ SAVEDATE \\@ "d MMM yyyy, h:mm am/pm" }|1
TIME|TIME [\\@ "Date-Time Picture"]|The current time.|{ TIME \\@ "h:mm am/pm" }|
# Document information
AUTHOR|AUTHOR ["NewName"]|The author from the document properties.|{ AUTHOR }|
COMMENTS|COMMENTS ["NewComments"]|The Comments property of the document.|{ COMMENTS }|
DOCPROPERTY|DOCPROPERTY "Name"|Any document property, including custom ones such as ClientName or FiscalYear.|{ DOCPROPERTY "ClientName" }|1
FILENAME|FILENAME [\\p]|The file name; with \\p, the full path.|{ FILENAME \\p }|1
FILESIZE|FILESIZE [\\k] [\\m]|Size of the file in bytes, kilobytes or megabytes.|{ FILESIZE \\k }|
INFO|INFO [InfoType] ["NewValue"]|Any document information item, such as Author or Title.|{ INFO Title }|
KEYWORDS|KEYWORDS ["NewKeywords"]|The Keywords property.|{ KEYWORDS }|
LASTSAVEDBY|LASTSAVEDBY|The name of the person who last saved the file.|{ LASTSAVEDBY }|
NUMCHARS|NUMCHARS|Number of characters in the document.|{ NUMCHARS }|
NUMPAGES|NUMPAGES|Total number of pages. Pair with PAGE for Page X of Y.|Page { PAGE } of { NUMPAGES }|1
NUMWORDS|NUMWORDS|Number of words in the document.|{ NUMWORDS }|
SUBJECT|SUBJECT ["NewSubject"]|The Subject property.|{ SUBJECT }|
TEMPLATE|TEMPLATE [\\p]|The name of the attached template.|{ TEMPLATE }|
TITLE|TITLE ["NewTitle"]|The Title property.|{ TITLE \\* Upper }|1
# Equations and formulas
=|= Formula [Bookmark] [\\# Numeric-Picture]|Calculates a result from numbers, bookmarks or table cells, with functions such as SUM, ROUND, IF, MAX and AVERAGE.|{ = Fee*13% \\# "#,##0.00" }|1
ADVANCE|ADVANCE [\\d n] [\\u n] [\\l n] [\\r n] [\\x n] [\\y n]|Moves the text that follows up, down, left or right by points.|{ ADVANCE \\r 12 }|
EQ|EQ Instructions|Builds an equation with old style switches. Use Insert, Equation instead in current Word.|{ EQ \\f(1,2) }|
SYMBOL|SYMBOL CharNum [\\f "Font"] [\\s Points] [\\u]|Inserts a character by its code number.|{ SYMBOL 169 }|
# Index and tables
INDEX|INDEX [Switches]|Builds an index from XE entries.|{ INDEX \\c "2" \\e ", " }|
RD|RD "FileName" [\\f]|Includes another file when building a contents, authorities or index.|{ RD "Chapter2.docx" }|
TA|TA [\\c Category] [\\l "Long"] [\\s "Short"] [\\b] [\\i] [\\r Bookmark]|Marks a citation for the table of authorities.|{ TA \\l "Income Tax Act 2058, section 57" \\s "Section 57" \\c 2 }|
TC|TC "Text" [\\f Type] [\\l Level] [\\n]|Marks an entry for the table of contents without a heading style.|{ TC "Schedule 3: Fixed assets" \\l 2 }|
TOA|TOA \\c Category [Switches]|Builds a table of authorities.|{ TOA \\h \\c "2" \\p }|
TOC|TOC [Switches]|Builds the table of contents from heading styles, TC fields or outline levels.|{ TOC \\o "1-3" \\h \\z \\u }|1
XE|XE "Text" [Switches]|Marks a word or phrase for the index.|{ XE "Depreciation:pool basis" }|
# Links and references
AUTOTEXT|AUTOTEXT AutoTextEntry|Inserts a saved AutoText entry and keeps it linked.|{ AUTOTEXT FeeTerms }|
AUTOTEXTLIST|AUTOTEXTLIST "LiteralText" [\\s StyleName] [\\t "TipText"]|A shortcut menu of AutoText entries to pick from.|{ AUTOTEXTLIST "Right click to choose a clause" \\s "Clause" }|
BIBLIOGRAPHY|BIBLIOGRAPHY [\\l LanguageID] [\\f FormatLanguageID] [\\m]|The list of sources built from citations.|{ BIBLIOGRAPHY }|
CITATION|CITATION Tag [Switches]|A citation to a stored source.|{ CITATION ICAN26 \\p 45 }|
HYPERLINK|HYPERLINK "Filename" [Switches]|A link to a web page, file or bookmark.|{ HYPERLINK "https://ird.gov.np" \\o "IRD website" }|1
INCLUDEPICTURE|INCLUDEPICTURE "FileName" [\\c Converter] [\\d]|Inserts a picture from a file, optionally linked.|{ INCLUDEPICTURE "logo.png" \\d }|
INCLUDETEXT|INCLUDETEXT "FileName" [Bookmark] [Switches]|Inserts text from another document, all of it or one bookmark.|{ INCLUDETEXT "Standard clauses.docx" Liability }|
LINK|LINK ClassName "FileName" [PlaceReference] [Switches]|A linked object such as a range from Excel that updates from the source file.|{ LINK Excel.Sheet.12 "FS.xlsx" "BS!R1C1:R30C4" \\a \\f 4 \\r }|1
NOTEREF|NOTEREF Bookmark [\\f] [\\h] [\\p]|Repeats the number of a footnote or endnote.|{ NOTEREF _Ref123 \\h }|
PAGEREF|PAGEREF Bookmark [\\h] [\\p]|The page number where a bookmark sits.|see page { PAGEREF Contingencies \\h }|1
QUOTE|QUOTE "LiteralText"|Inserts the text given. Useful to test format switches.|{ QUOTE "sita traders" \\* Caps }|
REF|REF Bookmark [Switches]|The text or number in a bookmark, or the number of a heading or note.|{ REF Fee \\# "#,##0.00" }|1
STYLEREF|STYLEREF StyleIdentifier [Switches]|The text of the nearest paragraph in a given style, such as the current chapter heading in a header.|{ STYLEREF "Heading 1" }|1
# Mail merge
ADDRESSBLOCK|ADDRESSBLOCK [Switches]|A formatted address built from several merge columns.|{ ADDRESSBLOCK \\f "<<_TITLE0_ >><<_FIRST0_>><< _LAST0_>>" }|
ASK|ASK Bookmark "Prompt" [\\d "Default"] [\\o]|Asks the user for text and stores it in a bookmark for REF fields.|{ ASK Year "Which fiscal year?" \\d "2083/84" }|
COMPARE|COMPARE Expression1 Operator Expression2|Gives 1 if a comparison is true, else 0. Mostly used inside IF.|{ COMPARE { MERGEFIELD Fee } > 50000 }|
DATABASE|DATABASE [Switches]|Inserts the result of a database query as a table.|{ DATABASE \\d "Clients.xlsx" \\s "SELECT * FROM [Sheet1$]" }|
FILLIN|FILLIN ["Prompt"] [\\d "Default"] [\\o]|Asks for text and puts it in place.|{ FILLIN "Name of the person signing" \\d "CA Saphal Maharjan" }|
GREETINGLINE|GREETINGLINE [Switches]|A salutation such as Dear Mr Sharma, built from merge columns.|{ GREETINGLINE \\f "<<_GREETING_ >><<_LAST0_>>," }|
IF|IF Expression1 Operator Expression2 TrueText FalseText|Shows one text if a condition is true, another if false. Works on merge fields, bookmarks and numbers.|{ IF { MERGEFIELD Type } = "Company" "the Board of Directors" "you" }|1
MERGEFIELD|MERGEFIELD FieldName [Switches]|The value of a column from the data source for the current record.|{ MERGEFIELD Fee \\# "#,##0.00" }|1
MERGEREC|MERGEREC|The number of the current merged record.|Ref: SA/{ MERGEREC }|
MERGESEQ|MERGESEQ|How many records have been merged so far.|{ MERGESEQ }|
NEXT|NEXT|Moves to the next record without starting a new document, used for lists and labels.|{ NEXT }|
NEXTIF|NEXTIF Expression1 Operator Expression2|Moves to the next record if a condition is true.|{ NEXTIF { MERGEFIELD Fee } = 0 }|
SET|SET Bookmark "Text"|Stores text in a bookmark for later REF fields.|{ SET Partner "CA Saphal Maharjan" }|
SKIPIF|SKIPIF Expression1 Operator Expression2|Skips the record if the condition is true.|{ SKIPIF { MERGEFIELD Status } = "Filed" }|
# Numbering
AUTONUM|AUTONUM [\\s Separator]|Old automatic paragraph number. Use built in numbering instead.|{ AUTONUM }|
AUTONUMLGL|AUTONUMLGL [\\e] [\\s Separator]|Old legal style number such as 1.1.1.|{ AUTONUMLGL }|
AUTONUMOUT|AUTONUMOUT|Old outline number.|{ AUTONUMOUT }|
BARCODE|BARCODE "LiteralText" [Switches]|Old postal bar code field; replaced by DISPLAYBARCODE.|{ BARCODE "44600" }|
DISPLAYBARCODE|DISPLAYBARCODE "Data" BarcodeType [Switches]|Draws a bar code or QR code from text.|{ DISPLAYBARCODE "https://ird.gov.np" QR \\q 3 }|2013
LISTNUM|LISTNUM ["Name"] [\\l Level] [\\s StartAt]|A number within a list placed anywhere in a paragraph, such as (a), (b) in one line.|{ LISTNUM LegalDefault \\l 3 }|
PAGE|PAGE [\\* Format Switch]|The current page number.|{ PAGE \\* roman }|1
REVNUM|REVNUM|How many times the document has been saved.|{ REVNUM }|
SECTION|SECTION|The current section number.|{ SECTION }|
SECTIONPAGES|SECTIONPAGES|Pages in the current section, for Page X of Y when numbering restarts each section.|Page { PAGE } of { SECTIONPAGES }|
SEQ|SEQ Identifier [Bookmark] [Switches]|Numbers items in order, such as tables, figures or annexures.|Annexure { SEQ Annex \\* ALPHABETIC }|1
# User information
USERADDRESS|USERADDRESS ["NewAddress"]|The address from Word options.|{ USERADDRESS }|
USERINITIALS|USERINITIALS ["NewInitials"]|The user's initials from Word options.|{ USERINITIALS }|
USERNAME|USERNAME ["NewName"]|The user's name from Word options.|{ USERNAME }|
# Form fields and other
FORMCHECKBOX|FORMCHECKBOX|Legacy form check box. Content controls are preferred now.|{ FORMCHECKBOX }|
FORMDROPDOWN|FORMDROPDOWN|Legacy form drop down list.|{ FORMDROPDOWN }|
FORMTEXT|FORMTEXT|Legacy form text box.|{ FORMTEXT }|
GOTOBUTTON|GOTOBUTTON Destination DisplayText|A clickable text that jumps to a bookmark or page.|{ GOTOBUTTON Summary Go to the summary }|
MACROBUTTON|MACROBUTTON MacroName DisplayText|Text that runs a macro when double clicked. Also used as a click here to type prompt.|{ MACROBUTTON NoMacro [Click and type the client name] }|1
PRINT|PRINT "PrinterInstructions"|Sends commands to the printer.|{ PRINT "%%Page" }|
PRIVATE|PRIVATE|Holds data kept when converting files. Inserted by Word.|{ PRIVATE }|
`;

// Switches for each field: [switch, meaning]. General format switches are in GENERAL_SWITCHES.
export const SWITCHES = {
  DATE: [['\\@ "picture"', 'The date format, such as "d MMMM yyyy" or "dd/MM/yyyy".'], ['\\l', 'Uses the last format chosen in the Date and Time dialog.'], ['\\h', 'Uses the Hijri or Lunar calendar.'], ['\\s', 'Uses the Saka Era calendar.']],
  CREATEDATE: [['\\@ "picture"', 'The date format.']], SAVEDATE: [['\\@ "picture"', 'The date format.']], PRINTDATE: [['\\@ "picture"', 'The date format.']], TIME: [['\\@ "picture"', 'The time format, such as "h:mm am/pm" or "HH:mm".']],
  DOCPROPERTY: [['"Name"', 'The property, built in (Title, Company, Author) or custom (set in File, Info, Properties, Advanced Properties, Custom).']],
  FILENAME: [['\\p', 'Adds the folder path before the file name.']], TEMPLATE: [['\\p', 'Adds the folder path.']], FILESIZE: [['\\k', 'Size in kilobytes.'], ['\\m', 'Size in megabytes.']],
  INFO: [['InfoType', 'Which item: Author, Comments, CreateDate, FileName, FileSize, Keywords, LastSavedBy, NumChars, NumPages, NumWords, PrintDate, RevNum, SaveDate, Subject, Template, Title.'], ['"NewValue"', 'Sets that property to new text.']],
  '=': [['Formula', 'Numbers, bookmark names, table cells (A1, B2, ABOVE, LEFT) and operators + - * / % ^ = < > <= >= <>.'], ['Functions', 'ABS, AND, AVERAGE, COUNT, DEFINED, FALSE, IF, INT, MAX, MIN, MOD, NOT, OR, PRODUCT, ROUND, SIGN, SUM, TRUE.'], ['\\# "picture"', 'The number format of the result.']],
  ADVANCE: [['\\d n', 'Down n points.'], ['\\u n', 'Up n points.'], ['\\l n', 'Left n points.'], ['\\r n', 'Right n points.'], ['\\x n', 'n points from the left margin.'], ['\\y n', 'n points from the top of the page.']],
  SYMBOL: [['CharNum', 'Character code, decimal or hexadecimal such as 0x20B9.'], ['\\f "Font"', 'Font to use.'], ['\\s Points', 'Size in points.'], ['\\u', 'Treats the number as Unicode.'], ['\\h', 'Does not change the line spacing.']],
  EQ: [['\\f(a,b)', 'A fraction.'], ['\\r(n,x)', 'A root.'], ['\\s\\up8()', 'Superscript.'], ['\\b()', 'Brackets.'], ['\\o()', 'Overstrike.']],
  INDEX: [['\\b Bookmark', 'Only for the text in the bookmark.'], ['\\c "n"', 'Number of columns.'], ['\\e "sep"', 'Separator between entry and page number.'], ['\\f "x"', 'Only entries of one type.'], ['\\h "A"', 'Heading letters between groups.'], ['\\r', 'Sub entries on the same line.'], ['\\z "LCID"', 'Language for sorting.']],
  TOC: [['\\o "1-3"', 'Builds from heading styles 1 to 3.'], ['\\h', 'Entries are clickable links.'], ['\\z', 'Hides page numbers and tab leaders in Web Layout.'], ['\\u', 'Uses paragraph outline levels too.'], ['\\t "Style,1"', 'Adds other styles at a level, such as "Schedule Title,2".'], ['\\n "2-3"', 'No page numbers for those levels.'], ['\\p "sep"', 'Separator between entry and number.'], ['\\f', 'Builds from TC fields.'], ['\\l "1-2"', 'Only TC fields of those levels.'], ['\\c "Table"', 'A list of captions with that label (a table of figures).'], ['\\b Bookmark', 'Only the part of the document in a bookmark.']],
  TC: [['"Text"', 'The entry text.'], ['\\f Type', 'Which list the entry belongs to.'], ['\\l Level', 'The level, 1 to 9.'], ['\\n', 'No page number.']],
  TA: [['\\l "Long"', 'The full citation as it appears in the table.'], ['\\s "Short"', 'The short form used for later mentions.'], ['\\c n', 'Category number (1 Cases, 2 Statutes and so on).'], ['\\b', 'Bold page number.'], ['\\i', 'Italic page number.'], ['\\r Bookmark', 'Page range of a bookmark.']],
  TOA: [['\\c n', 'Category to list.'], ['\\h', 'Category heading.'], ['\\p', 'Replaces five or more pages with passim.'], ['\\e "sep"', 'Separator before the page number.'], ['\\l "sep"', 'Separator between page numbers.']],
  XE: [['"Text"', 'The entry. A colon makes a sub entry, such as "VAT:refund".'], ['\\b', 'Bold page number.'], ['\\i', 'Italic page number.'], ['\\r Bookmark', 'Page range of a bookmark.'], ['\\t "Text"', 'Text instead of the page number, such as "See TDS".'], ['\\f "x"', 'Entry type.'], ['\\y "Yomi"', 'Reading for sorting in Japanese.']],
  HYPERLINK: [['"Filename"', 'The address or file.'], ['\\l "Bookmark"', 'A place in the file or document.'], ['\\o "Tip"', 'Screen tip text.'], ['\\t "Frame"', 'Target frame.'], ['\\n', 'Opens in a new window.'], ['\\m', 'Server side image map.']],
  INCLUDEPICTURE: [['"FileName"', 'Path of the picture, with double backslashes.'], ['\\d', 'Keeps only a link, not the picture data, so the file stays small.'], ['\\c Converter', 'Graphics filter.']],
  INCLUDETEXT: [['"FileName"', 'The document to take text from.'], ['Bookmark', 'Only this bookmark of that document.'], ['\\!', 'Stops fields in the included text updating.'], ['\\c Class', 'Converter.']],
  LINK: [['ClassName', 'Type of linked object, such as Excel.Sheet.12.'], ['"FileName"', 'Source file.'], ['PlaceReference', 'Range, such as "Sheet1!R1C1:R10C3" or a named range.'], ['\\a', 'Updates automatically.'], ['\\f n', 'How formatting is kept: 0 keep source, 1 keep Word, 4 keep source formatting of a table.'], ['\\r', 'Rich text.'], ['\\t', 'Plain text.'], ['\\p', 'Picture.'], ['\\h', 'HTML.'], ['\\b', 'Bitmap.'], ['\\d', 'Graphic data not stored.'], ['\\u', 'HTML format.']],
  NOTEREF: [['\\f', 'Uses the note reference format.'], ['\\h', 'Clickable link to the note.'], ['\\p', 'Adds above or below.']],
  PAGEREF: [['\\h', 'Clickable link to the bookmark.'], ['\\p', 'Adds above or below if on the same page.']],
  REF: [['Bookmark', 'Name of the bookmark.'], ['\\f', 'Increments footnote or endnote numbers.'], ['\\h', 'Clickable link.'], ['\\n', 'Paragraph number only, no higher levels.'], ['\\p', 'Adds above or below.'], ['\\r', 'Paragraph number in relative context.'], ['\\t', 'Leaves out non digit text with \\n, \\r or \\w.'], ['\\w', 'Paragraph number in full context, such as 2.3(a).'], ['\\d "sep"', 'Separator for a sequence number.']],
  STYLEREF: [['"Style"', 'The style to look for, such as "Heading 1".'], ['\\l', 'Searches from the bottom of the page up.'], ['\\n', 'The paragraph number only.'], ['\\p', 'Adds above or below.'], ['\\r', 'Relative number.'], ['\\t', 'Leaves out non numeric text.'], ['\\w', 'Full context number.']],
  QUOTE: [['"LiteralText"', 'The text to insert.']],
  ASK: [['Bookmark', 'Where the answer is stored.'], ['"Prompt"', 'The question shown.'], ['\\d "Default"', 'The default answer.'], ['\\o', 'Asks only once in a merge.']],
  FILLIN: [['"Prompt"', 'The question shown.'], ['\\d "Default"', 'The default answer.'], ['\\o', 'Asks only once in a merge.']],
  IF: [['Expression1', 'A merge field, bookmark, number or text.'], ['Operator', '= <> > < >= <=, with a space either side.'], ['Expression2', 'The value to compare with. Text in quotes; * and ? work as wildcards with = and <>.'], ['TrueText', 'Shown when the condition is true, in quotes.'], ['FalseText', 'Shown when false, in quotes.']],
  COMPARE: [['Expression1', 'First value.'], ['Operator', '= <> > < >= <=.'], ['Expression2', 'Second value.']],
  MERGEFIELD: [['FieldName', 'The column heading in the data source.'], ['\\b "Text"', 'Text before the value, only if it is not blank.'], ['\\f "Text"', 'Text after the value, only if it is not blank.'], ['\\m', 'Mapped field.'], ['\\v', 'Vertical formatting for East Asian text.']],
  SET: [['Bookmark', 'Name to store under.'], ['"Text"', 'The value.']],
  NEXTIF: [['Expression1 Operator Expression2', 'The condition.']], SKIPIF: [['Expression1 Operator Expression2', 'The condition.']],
  ADDRESSBLOCK: [['\\c 0 or 1', 'Include the company name.'], ['\\d', 'Format by the country of the recipient.'], ['\\e "Country"', 'Leave out this country.'], ['\\f "format"', 'The layout of the parts.'], ['\\l LanguageID', 'Language of the format.']],
  GREETINGLINE: [['\\f "format"', 'The layout of the parts.'], ['\\e "Text"', 'Greeting when a name is missing, such as "Dear Sir or Madam,".'], ['\\l LanguageID', 'Language of the format.']],
  DATABASE: [['\\d "Path"', 'The database file.'], ['\\s "SQL"', 'The query.'], ['\\c "Connect"', 'Connection string.'], ['\\h', 'Adds a header row.'], ['\\l n', 'Table AutoFormat.'], ['\\f n', 'First record.'], ['\\t n', 'Last record.'], ['\\b n', 'Which table formats.']],
  SEQ: [['Identifier', 'Name of the sequence, such as Table, Figure or Annex.'], ['\\c', 'Repeats the last number.'], ['\\h', 'Hides the number (used to reset silently).'], ['\\n', 'Next number (the default).'], ['\\r n', 'Restarts at n.'], ['\\s n', 'Restarts at each heading level n.'], ['Bookmark', 'The number of the item at that bookmark.']],
  LISTNUM: [['"Name"', 'List type: NumberDefault, OutlineDefault or LegalDefault.'], ['\\l Level', 'Level in the list.'], ['\\s n', 'Start value.']],
  PAGE: [['\\* Format', 'Number style: Arabic, roman, ROMAN, alphabetic, ALPHABETIC, Ordinal, CardText.']],
  DISPLAYBARCODE: [['"Data"', 'The text to encode.'], ['BarcodeType', 'QR, CODE128, CODE39, JPPOST, EAN13 and others.'], ['\\q n', 'QR error correction 0 to 3.'], ['\\s n', 'Scale percent.'], ['\\h n', 'Height in twips.'], ['\\t', 'Shows the text under the bar code.']],
  AUTONUM: [['\\s "sep"', 'Separator character.']], AUTONUMLGL: [['\\e', 'Leaves out the trailing full stop.'], ['\\s "sep"', 'Separator.']],
  GOTOBUTTON: [['Destination', 'Bookmark or page.'], ['DisplayText', 'The text shown.']],
  MACROBUTTON: [['MacroName', 'The macro to run; NoMacro does nothing, which makes a click here prompt.'], ['DisplayText', 'The text shown.']],
  AUTHOR: [['"NewName"', 'Sets the author property.']], TITLE: [['"NewTitle"', 'Sets the title.']], SUBJECT: [['"NewSubject"', 'Sets the subject.']], KEYWORDS: [['"NewKeywords"', 'Sets keywords.']], COMMENTS: [['"NewComments"', 'Sets comments.']],
  USERNAME: [['"NewName"', 'Sets the name.']], USERINITIALS: [['"NewInitials"', 'Sets the initials.']], USERADDRESS: [['"NewAddress"', 'Sets the address.']],
  AUTOTEXT: [['AutoTextEntry', 'Name of the entry.']], AUTOTEXTLIST: [['"LiteralText"', 'Text shown.'], ['\\s Style', 'Lists entries of this style.'], ['\\t "Tip"', 'Screen tip.']],
  CITATION: [['Tag', 'The source tag.'], ['\\p n', 'Page number.'], ['\\v n', 'Volume.'], ['\\s', 'Suppress author.'], ['\\y', 'Suppress year.'], ['\\t', 'Suppress title.']],
  BIBLIOGRAPHY: [['\\l ID', 'Language of the list.'], ['\\f ID', 'Format language.'], ['\\m', 'Filter by tag.']],
  RD: [['"FileName"', 'The file to include.'], ['\\f', 'Relative path.']],
  PRINT: [['"Instructions"', 'Printer commands.']],
};

export const GENERAL_SWITCHES = [
  ['\\* Upper', 'ALL CAPITALS.'], ['\\* Lower', 'all lowercase.'], ['\\* Caps', 'Capital First Letter Of Each Word.'], ['\\* FirstCap', 'Capital first letter of the first word.'],
  ['\\* Arabic', 'Ordinary numbers 1, 2, 3.'], ['\\* roman, \\* ROMAN', 'Roman numbers, small or capital.'], ['\\* alphabetic, \\* ALPHABETIC', 'Letters a, b, c or A, B, C.'],
  ['\\* Ordinal', '1st, 2nd, 3rd.'], ['\\* OrdText', 'first, second, third.'], ['\\* CardText', 'Number in words, such as one hundred twenty-three (international system, not lakh and crore).'],
  ['\\* DollarText', 'Amount in words with cents as a fraction, such as one hundred twenty-three and 45/100.'], ['\\* Hex', 'Hexadecimal.'],
  ['\\* MERGEFORMAT', 'Keeps formatting you applied to the result when the field updates.'], ['\\* CHARFORMAT', 'Uses the formatting of the first character of the field name.'],
  ['\\# "#,##0.00"', 'Number format: 0 shows a digit always, # only if needed, comma groups thousands, a full stop sets decimals. A ; separates positive and negative formats.'],
  ['\\@ "d MMMM yyyy"', 'Date format: d, dd, ddd, dddd for the day; M, MM, MMM, MMMM for the month; yy or yyyy; h, hh, H, HH, mm, ss, am/pm for time; text in single quotes.'],
  ['\\!', 'Stops fields inside an INCLUDETEXT or REF result updating.'],
];

let LIST;
export function wordFields() {
  if (LIST) return LIST;
  LIST = [];
  let cat = '';
  for (const line of RAW.split('\n')) {
    if (!line.trim()) continue;
    if (line.startsWith('# ')) { cat = line.slice(2).trim(); continue; }
    const [name, syntax, what, example, ess, ver] = line.split('|');
    LIST.push({ name, syntax, what, example, cat, essential: ess === '1', ver: (ver || (ess && ess !== '1' ? ess : '')).trim() });
  }
  return LIST;
}
export const FIELD_CATEGORIES = () => [...new Set(wordFields().map((f) => f.cat))];
