# Progress

Current version: v0.2.0
Current phase: Phase 2 complete. Phase 3 in progress (running Phases 2 to 8 continuously per owner instruction)

## Phases

| Phase | Scope | Status |
|---|---|---|
| 1 | Study, CLAUDE.md, PROGRESS.md, app shell, Home, navigation, design system, Markdown pipeline, search, bookmarks, notes, versioning, module placeholders | Done, v0.1.0 |
| 2 | Tools with researched rates; Tax Part A (Direct Tax) | Done, v0.2.0 |
| 3 | Tax Part B (Indirect Tax); Penalties master table | Pending |
| 4 | AFR: all four frameworks | Pending |
| 5 | Law: corporate laws and lifecycle guides | Pending |
| 6 | Audit; Firm Practice | Pending |
| 7 | AFM; Cost; Other subjects | Pending |
| 8 | Quick Reference, Due Date Calendar, What's New, Deadlines; full QA; banned item sweep; final Verify list | Pending |
| 9 | Deploy (only on "deploy") | Pending |

## Phase 1: complete (v0.1.0, 2 December 2026, 16 Mangsir 2083)

- Studied Saphal Book (repo saphal-book): token based CSS, navy brand, BS engine, service worker versioning. Reused the approach, not the code wholesale.
- Studied the website source (1. Saphal Website/ca-platform): seal palette navy, gold, green tick, cream. Reused as the brand tokens.
- ICAN CAP III text extracted to .reference/ican-text/ (gitignored). Cost PDF is scanned. Used as a cross check only.
- CLAUDE.md, PROGRESS.md, CHANGELOG.md, README.md.
- Vite app with PWA (manifest, icons, offline precache, update banner), hash router, lazy views.
- Design system (tokens, light and dark, module accents), SA monogram and all icon sizes.
- Markdown pipeline with KaTeX, callouts, flags; manifest, per article lazy chunks, prebuilt MiniSearch index, changelog parser.
- Home, Library, module landing pages for all modules, article view (TOC, bookmarks, notes, highlights, progress, text size, share, print with branding), Search page and Command K palette, Bookmarks and notes, Settings (theme, text size, export, import, clear), Version History, What's new notice.
- Tools page; BS and AD converter and Nepali calendar ready. Deadlines placeholder.
- BS table corrected against Hamro Patro; tests check every month of 2082 to 2086 and 1 Baisakh of 2070 to 2087.
- Checked at 440, 1032 and 1470 px, light and dark. No console errors.

## Phase 2: complete (v0.2.0, 2 December 2026, 16 Mangsir 2083)

- Research from official sources: Finance Act 2083 Gazette text (Act No. 10 of 2083, 30 Asar 2083), IRD FY 2083/84 rate sheets for natural persons, entities and TDS, IRD information booklet, OCR revenue page, Labour Act 2074 (Law Commission text), SSF Operating Procedure 2075. ICAN Sixth Edition used as a cross check.
- src/config/rates.js with source and date for every figure.
- Tools: Salary TDS, Advance tax, VAT and TDS, Gratuity and leave, Depreciation, OCR fees (plus the earlier finance and date tools).
- Direct Tax: 19 articles. Tests: 13 passing.

## Phase 3: in progress (paused 2 December 2026 when the usage limit was reached)

Done so far: VAT withholding share in rates.js changed to 30% (Rule 6Ga, 28th amendment 2083 per ICAN update; older text 50%), marked Verify.

Research notes gathered (VAT Act 2052, nepallaws.com text amended to 2078, plus ICAN 2083 update):
- s18: monthly return within 25 days of month end; s18(4) new 2083: return may be amended within 7 days of filing.
- s19: late payment additional fee 10% a year; s26 interest 15% a year; no interest on interest or fines.
- s29(1): (a) 20,000 registration breach; (b) 1,000; (b1) 2,000 no tax board; (b2) 10,000; (c) 10,000 not issuing invoice, 1,000 not taking; (d) 100% of tax collected in breach of s15; (d1) 50% of assessed tax for trading without registration (ICAN says 100%, Verify); (e) 10,000 records, 20,000 refusing inspection; (g) 10,000; (g2) 5 lakh e-invoice software that can alter data, 1 lakh other s14Ka breaches (2083); (h) late return: higher of 1,000 per period or 0.05% of tax per day; (j) 2,000 per under-invoice; general fine raised from 1,000 to 10,000 each time (2083); 50,000 per instance for goods transport directive breach (2083).
- s29(2): false invoices or evasion: up to twice the tax and up to 6 months imprisonment. s30: suspension up to 7 days after two offences.
- Refunds: exporter (exports over 40%) within 30 days; others after 4 months, within 60 days; 15% interest on late refund.
- Excise Act s10Ka late return: higher of 0.05% of duty per day or 1,000 per return. Rule 41(1) blocked credits now include purchases by electricity suppliers to end consumers.
- Customs Act 2082 is new (ICAN text lines 13917 to 18370); late interest 0.042% per day.

Next steps: Indirect Tax articles (VAT scheme, registration, invoice and CBMS, credit, returns and refunds, penalties, excise, customs 2082, HST, local taxes), Penalties master table (Income tax 117 to 120, VAT 19 and 29, excise, customs, Companies Act 81 OCR fines in rates.js), penalty calculator, then v0.3.0 and Phases 4 to 8.

## Pending for later phases

- README screenshots (at deployment).
- 1376 px width and real device QA (Phase 8).
- PWA install and offline test on the devices (after deployment, HTTPS).

## Owner instructions recorded this session

- ICAN folder may be outdated: use it only as a cross check. Write only current law, and separate current from superseded provisions.
- For BS and AD dates, Hamro Patro is the reference. Put a BS/AD calendar in the app.

## Verify list

1. BS calendar table. Hamro Patro (checked 2 Dec 2026) agrees with the Saphal Book table for 2082 and 2083 but NOT for 2084 onward.
   Hamro Patro 2084 month lengths: 31,31,32,31,31,30,30,30,29,30,30,30 (old table: 31,32,31,32,31,30,30,30,29,29,30,31). 1 Ashadh 2084 = 15 Jun 2027 per Hamro Patro (old table gave 16 Jun).
   Hamro Patro 2085 month day 1 dates: Apr 13, May 14, Jun 15, Jul 16, Aug 17, Sep 16, Oct 17, Nov 16, Dec 16 2028, Jan 14, Feb 13, Mar 15 2029.
   Hamro Patro 2086 day 1 dates: Apr 14, May 14, Jun 15, Jul 16, Aug 17, Sep 17, Oct 17, Nov 16, Dec 16 2029, Jan 14, Feb 13, Mar 15 2030.
   Hamro Patro 1 Baisakh, 2070 to 2100: 2070 Apr14 2013, 2071 Apr14, 2072 Apr14, 2073 Apr13 2016, 2074 Apr14, 2075 Apr14, 2076 Apr14, 2077 Apr13 2020, 2078 Apr14, 2079 Apr14, 2080 Apr14, 2081 Apr13 2024, 2082 Apr14, 2083 Apr14, 2084 Apr14 2027, 2085 Apr13 2028, 2086 Apr14 2029, 2087 Apr14 2030, 2088 Apr16 2031, 2089 Apr15 2032, 2090 Apr15 2033, 2091 Apr15 2034, 2092 Apr16 2035, 2093 Apr15 2036, 2094 Apr15 2037, 2095 Apr15 2038, 2096 Apr16 2039, 2097 Apr14 2040, 2098 Apr14 2041, 2099 Apr14 2042, 2100 Apr14 2043.
   Hamro Patro month day 1 dates also fetched for 2088 to 2090, but 1 Baisakh 2087 (14 Apr 2030) to 1 Baisakh 2088 (16 Apr 2031) implies a 367 day year, so Hamro Patro's own data after 2087 looks provisional. The app marks BS 2087 onward as projected with a link to Hamro Patro.
   Still to check month by month: 2070 to 2081 (year starts already match) and 2087 onward once Hamro Patro settles.
2. Medical tax credit ceiling: IRD rate sheet 2083/84 says 750, ICAN Sixth Edition says 1,500. App uses 750 (rates.js personal.medicalCredit). Read Rule 17.
3. Schedule 1, 1(1)(Ka) first band: enacted text says employment income up to 10 lakh at 1%; IRD sheet says taxable income. Treatment of non employment income in the first band unclear.
4. OCR fee above the top slab (private above 10 crore, public above 50 crore): read as top slab fee plus 3,000 per crore. OCR page has typos; confirm with OCR.
5. Employee benefit valuation rates (vehicle 0.5%, housing 2%, Rule 4) in the salary article.
6. Advance tax interest practice: 90% tolerance and months counted per installment (Income Tax Directive).
7. Section 11 concessions: remote area rebate wording (10, 20, 30 percent of tax or reduced by 90, 80, 70); confirm sunset dates.
8. Bank loan loss provision limit under Section 59; presumptive tax D-02 detail by business type.
9. Non resident individual flat 25%.
10. Pollution control and R&D limits (50% of adjusted taxable income) and carry forward to Pool D.
11. VAT registration thresholds 50 lakh goods, 30 lakh services (no amendment found; confirm).
