# Progress

Current version: v1.0.0
Current phase: Phase 9 complete. Live at https://saphalism007.github.io/saphal-hub/

## Phases

| Phase | Scope | Status |
|---|---|---|
| 1 | Study, CLAUDE.md, PROGRESS.md, app shell, Home, navigation, design system, Markdown pipeline, search, bookmarks, notes, versioning, module placeholders | Done, v0.1.0 |
| 2 | Tools with researched rates; Tax Part A (Direct Tax) | Done, v0.2.0 |
| 3 | Tax Part B (Indirect Tax); Penalties master table | Done, v0.3.0 |
| 4 | AFR: all four frameworks | Done, v0.4.0 |
| 5 | Law: corporate laws and lifecycle guides | Done, v0.5.0 |
| 6 | Audit; Firm Practice | Done, v0.6.0 |
| 7 | AFM; Cost; Other subjects | Done, v0.7.0 |
| 8 | Quick Reference, Due Date Calendar, What's New, Deadlines; full QA; banned item sweep; final Verify list | Done, v0.8.0 |
| 9 | Deploy (only on "deploy") | Done, v1.0.0 |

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

## Phase 3: complete (v0.3.0, 2 December 2026, 16 Mangsir 2083)

- Indirect Tax: 8 articles (VAT scheme, invoice and CBMS, credit and refunds, VAT penalties, excise, Customs Act 2082, HST and local taxes, Finance Act 2083 amnesties).
- Penalty Master Table (src/config/penalties.js, 31 provisions) and the article generated from it; Penalty tool.
- Advance tax interest follows the Income Tax Manual 2077 method (90% floor, up to 3 months).
- Sources: ICAN Sixth Edition 2083 update, VAT Act consolidated text (nepallaws.com, amended to 2078), Customs Act 2082 as reproduced by ICAN.

## Phase 4: complete (v0.4.0, 2 December 2026, 16 Mangsir 2083)

- AFR: 13 articles across the framework guide, full NFRS, NFRS for SMEs, NAS for MEs and NAS for NPOs. Sources: ICAN AFR study material (applicability limits, NFRS 17 notice), ASB Nepal.

## Phase 5: complete (v0.5.0, 2 December 2026, 16 Mangsir 2083)

- Law, corporate laws: 12 articles (Companies Act; contracts, arbitration and insolvency; Labour Act; SSF and Bonus; Industrial Enterprises Act; FITTA and foreign exchange; AML/CFT; Securities Act and SEBON; NCA Act and ICAN; BAFIA, NRB and Insurance; procurement, Audit Act and electricity; Cooperatives Act).
- Law, lifecycle: 6 guides (choosing and registering an entity; registrations after incorporation; foreign investment steps; annual and event compliance; conversion, mergers and IPO; closing down).
- Penalty Master Table: 46 provisions across 10 Acts (added Labour Act, Industrial Enterprises Act, AML, Securities Act, SSF). New calc type perUnitCapped. scripts/penalty-table.mjs regenerates the article from penalties.js.
- rates.js labour: minimum wage from 1 Shrawan 2082 (19,550 = 12,170 basic + 7,380 DA).
- Fixed a broken penalty link in the records and e-invoicing article.
- Sources: ICAN Corporate Laws study material (cross check), Law Commission Labour Act text, DOI and NRB notices as reported by law firms (Niti Partners, Pradhan, Pioneer), FIU TTR guidelines July 2025, news on the minimum wage and the 2081 cooperative amendment.

## Phase 6: complete (v0.6.0, 2 December 2026, 16 Mangsir 2083)

- Audit: 10 articles (NSA framework and effective dates incl. NSQM 1 and 2, NSA 220 and 600 Revised and NSRS 4400 mandatory from 1 Shrawan 2083; acceptance, planning, risk and materiality; evidence and key areas; reports and modified opinions with Companies Act Section 115; quality management; ICAN Code of Ethics 2023; sector audits; internal audit, due diligence and forensic; practical checklists; group audits).
- Firm Practice: 9 templates (engagement letter, representation letter, independence and consent, appointment and previous auditor letters, acceptance and KYC form, document request list, working paper index, board and AGM documents, fee proposal) and 3 guides (ICAN firm compliance and CPE, hydropower, ICAI to ICAN bridge).
- Template boxes have a Copy template button; line breaks inside templates are kept. Checklist items ("- [ ]") render with printable boxes.
- Sources: ICAN Advanced Audit and Assurance study material (NSA Handbook 2024 effective date tables, Code of Ethics 2023 effective 1 Shrawan 2080), Companies Act Section 115.

## Phase 7: complete (v0.7.0, 2 December 2026, 16 Mangsir 2083)

- AFM: 9 articles (capital budgeting; cost of capital and capital structure; valuation; dividend policy and working capital; derivatives, interest rate and FX risk; M&A and restructuring; portfolio management; project finance with a hydropower model; formula sheet).
- Cost and Management Accounting: 9 articles (costing methods; standard costing and all variances; marginal costing and CVP; budgeting; ABC and modern techniques; transfer pricing; performance measurement; decision making; formula sheet).
- Other subjects: strategy (2), IT audit (2), economics (1).
- All worked examples recomputed; no KaTeX errors in the build.

## Phase 8: complete (v0.8.0, 2 December 2026, 16 Mangsir 2083)

- Deadlines tracker: add, edit and delete clients; tick TDS, VAT, SSF, excise, advance tax, income tax return, audit (firm target), AGM and OCR return; add your own items. Due dates are generated from src/config/compliance.js and the BS engine for any FY, with statuses overdue, within 7 days, upcoming and done, filters by status, client and compliance, and a per client start date. Stored on the device (clients, deadlines, deadlineDone) and included in Settings export.
- Home shows the next open deadlines across all clients, overdue first.
- scripts/reference-pages.mjs writes the Quick Reference (rates and thresholds from rates.js) and the Due Date Calendar for the FY (dates computed by the BS engine, with weekday). Rerun it after any rate change or at the start of each FY.
- What's New: Finance Act 2083, auditing standards from 1 Shrawan 2083, business law updates for 2082 and 2083.
- Fixed: year end placeholders now read 32 Ashadh 2084 (Ashadh 2084 has 32 days per Hamro Patro); SSF due date in the annual compliance guide aligned to 15 days.
- Tests: 18 passing (3 new for the deadline engine). Style check passed. Checked at 440, 1032, 1376 and 1470 px, light and dark. No console errors.

- v0.8.1: QA finished at 1032 and 1470 px; fixed the hidden attribute override (toast, tool fields); Verify items 41 and 42 resolved.

## Phase 9: complete (v1.0.0, 2 December 2026, 16 Mangsir 2083)

- Owner said "deploy". Repo saphal-hub (renamed from saphal-ca-intelligence-lab) on GitHub (saphalism007), GitHub Pages through .github/workflows/deploy.yml.
- Live site: https://saphalism007.github.io/saphal-hub/
- Git history checked before the first push: no ICAN material, extracts or secrets.

## v1.1.0, 2 December 2026 (16 Mangsir 2083)

- Renamed to Saphal Hub; repo slug and live URL unchanged.
- Payroll tool (SSF and non SSF) checked against the owner's sample workbook.
- Seven new articles in tax and law; What's New pages.

## v1.2.0, 2 December 2026 (16 Mangsir 2083)

- Repo and live URL renamed to saphal-hub (old address no longer serves the app).
- Work Hub: Today, tasks, clients, checklists, calendar reminders, backup merge, app badge.
- Date tool: Nepali weekday, days between, days after.
- Owner chose Google Drive sync (v1.3.0).

## v1.3.0, 2 December 2026 (16 Mangsir 2083)

- Google Drive sync (drive.appdata scope, OAuth redirect flow, merge then upload). Tested with a simulated Drive; awaiting the owner's client ID for a real test.

## v1.4.0, 3 December 2026 (17 Mangsir 2083)

Done: Compliance by Entity module (8 articles), Cooperatives module (5 articles), Books, Closing and Cleanup (2 articles), Online Filing Guides (5 articles), Important links page, Our services page, two Work checklists, SH app icon.
Pending from the owner's request: penalty coverage for every remaining law, import and export compliance guide, costing guidance, more calculators. The Obsidian vault was not found on this Mac (no .obsidian folder under Documents or iCloud).

## v1.5.0, 3 December 2026 (17 Mangsir 2083)

Done: universal search, diary and notebook (store key docs, synced), client groups and year by year view, five new tools (rates, import cost, valuation, projection, loan), Advisory and Case Studies modules, Running an Audit, Preparing Financial Statements, NFRS index, Import and Export, worked computations, individuals and new business roadmap. Tests: 31.
Pending: penalty coverage for remaining laws, costing guidance in practice form, more sector guides, Obsidian vault review.

## v1.6.0, 3 December 2026 (17 Mangsir 2083)

Done: Learning hub (src/config/github.js), AI assistants page, smart calculator and converter (src/lib/calc.js, units.js, words.js), live NRB rates (src/lib/forex.js, cache key scil.fx, outside the backup), compliance finder (src/lib/comply.js), fee bills (store key bills, merged and synced), client messages, glossary. Tests: 37.
Pending: penalty coverage for remaining laws, costing guidance in practice form, more sector guides, Obsidian vault review, real device check of AI app links and Viber/SMS links on iPhone.

## v1.7.0, 3 December 2026 (17 Mangsir 2083)

Done: version tally (src/lib/release.js, version.json written at build and served by the dev server, never cached), instant navigation (prefetch on pointer and idle), smaller start bundle, My Firm (src/config/firm.js public details only, src/lib/renewals.js), private profile loaded from the gitignored file in the firm folder, Time tracker (store keys timelogs and timer), Drafts and letters (src/config/drafts.js), three articles. Quizzes dropped by the owner. Tests: 40.
Pending: owner loads the private profile on each device; international knowledge hub (US, UAE, international auditing, law, tax, accounts, finance) when the owner asks.

## v1.7.1, 3 December 2026 (17 Mangsir 2083)

Done: new passport, visiting card and national ID read from the firm folder; private profile file updated (new passport, previous passport kept as replaced). Owner reloads the private file in My Firm on each device.

## v1.8.0, 3 December 2026 (17 Mangsir 2083)

Done: private details sealed into the app (scripts/seal-private.mjs, src/config/private-sealed.js, src/lib/sealed.js; passcode kept in the gitignored firm folder, passcode.txt); journal entries (src/config/journals.js, src/lib/journal.js, #/journal); penalties table (#/fines); ratio, cash flow and interest tools; Accounting Hub section; five articles. Tests: 45.
To change the passcode or the details: edit the private profile file, run node scripts/seal-private.mjs "<new passcode>", release.
Pending: international knowledge hub when the owner asks.

## v1.9.0, 3 December 2026 (17 Mangsir 2083)

Done: client portfolio and engagement tracker (src/lib/portfolio.js, #/portfolio); routines (#/routine, block in Work, Today); store, merge and Drive sync for engagements, routines and routine ticks; Accountant's Desk module (content/desk, 11 articles). Tests: 49.
Pending: more Desk industry guides (non profit, hotels, hydropower) and Tally or other software notes when the owner asks.

## v1.10.0, 3 December 2026 (17 Mangsir 2083)

Done: audit files with team allocation (src/config/audit-programme.js, src/views/audit.js, #/audit); standards encyclopedia (src/config/standards*.js, #/standards); Acts and laws index (src/lib/acts.js, #/acts); International Outsourcing module (content/global, 10 articles); audit practice (6) and sector audit (7) articles; four law articles; link integrity test. Tests: 57.
Pending: Income Tax Act and VAT Act section finders once the consolidated official texts are read; National Civil Code business provisions (limitation, guarantee, agency); SEZ Act and PPP and Investment Act; NFRS for SMEs section by section.

## v1.11.0, 3 December 2026 (17 Mangsir 2083)

Done: All features directory (src/config/features.js, #/features) feeding the grouped sidebar; document checklists (src/config/doc-checklists.js, src/views/checklists.js, #/checklists, store key doclists, synced); business income tax, capital gains and tax saver tools; articles on inclusions and deductions, and individual tax planning. Tests: 65.
Pending: same as v1.10.0, plus a Nepali version of the client request messages for the document checklists.

## v1.12.0, 3 December 2026 (17 Mangsir 2083)

Done: Foreign Clients in Nepal module (content/inbound, 13 articles); Foreign clients desk (src/config/countries.js, src/views/foreign.js, #/foreign); branch tax and foreign payment tools; nonResident block in rates.js. Tests: 68.
Pending: read the treaty texts from IRD and add each treaty's PE periods and royalty and technical fee articles to the country profiles; confirm the OCR branch and liaison fees and the attestation chain; a Chinese and Japanese language version of the client brief if the owner wants it.

## v1.13.0, 3 December 2026 (17 Mangsir 2083)

Done: two document checklists for foreign clients (KYC onboarding, foreign staff work permit). Tests: 68.

## v1.14.0, 3 December 2026 (17 Mangsir 2083)

Done: audit document request and repatriation checklists. Tests: 68.

## v1.15.0, 3 December 2026 (17 Mangsir 2083)

Done: individual tax return and bank loan checklists. Tests: 68.

## v1.16.0, 3 December 2026 (17 Mangsir 2083)

Done: company tax return and personal PAN checklists. Tests: 68.

## v1.16.1, 3 December 2026 (17 Mangsir 2083)

Done: scroll bars and phone chip rows. Tests: 68.

## v1.17.0, 3 December 2026 (17 Mangsir 2083)

Done: new client and monthly bookkeeping checklists. Tests: 68.

## v1.18.0, 3 December 2026 (17 Mangsir 2083)

Done: IRD notice reply checklist. Tests: 68.

## v1.19.0, 3 December 2026 (17 Mangsir 2083)

Done: VAT refund checklist. Tests: 68.

## v1.19.1, 3 December 2026 (17 Mangsir 2083)

Done: idle preloading of main screens; instant taps. Tests: 68.

## v1.20.0, 3 December 2026 (17 Mangsir 2083)

Done: SSF claim checklist. Tests: 68.

## v1.21.0, 3 December 2026 (17 Mangsir 2083)

Done: BS first dates everywhere with AD after, BS readout under date pickers, Obsidian vaults screen and Save to Obsidian on articles, in-app logo now the home screen icon. Tests: 71.

## v1.21.1, 3 December 2026 (17 Mangsir 2083)

Done: reliable updates for the Home Screen app (check on resume and every 15 minutes, Update now banner driven by version.json, one tap install). Verify on iPhone and iPad after the next release that the banner appears.

## v1.22.0, 3 December 2026 (17 Mangsir 2083)

Done: strong highlight of the current screen in sidebar, tab bar and top bar; update button in the top bar. Tests: 71.

## v1.22.1, 3 December 2026 (17 Mangsir 2083)

Done: Update now capped at a few seconds and limited to this app's own caches.

## v1.23.0, 3 December 2026 (17 Mangsir 2083)

Done: BS and AD popup calendar on every date field; everyday tools on Home, top bar and sidebar; today checked against Hamro Patro. Tests: 74.

## v1.23.1, 3 December 2026 (17 Mangsir 2083)

Done: Update now reloads at once (unregister no longer awaited, caches cleared first); quiet switch when already tallied.

## v1.23.2, 3 December 2026 (17 Mangsir 2083)

Done: small precache (app shell only), runtime cache for articles and search index, background warm of all articles once per version. Verify: Mac Safari moves off v1.20.0 and tallies.

## v1.23.3, 3 December 2026 (17 Mangsir 2083)

Done: offline article saving checks the offline store and fills gaps on every online open.

## v1.24.0, 3 December 2026 (17 Mangsir 2083)

Done: Android install (Chrome prompt button, steps per device, icon shortcuts). Verify: install on the owner's Android phone from Chrome.

## v1.25.0, 3 December 2026 (17 Mangsir 2083)

Done: overflow fixes (date pairs, working tables, grid min widths), checked on 82 screens at 390 and 768 px; Back button on every inner screen with parent fallback.

## v1.26.0, 10 December 2026 (24 Mangsir 2083)

Done: Excel Encyclopedia module (27 articles), Excel reference screen with all 532 functions and 137 Windows and Mac shortcuts, tests for the function list; checked at 390 and 1032 px. Function names, categories and versions, and shortcuts, taken from Microsoft support pages on 10 December 2026. Tax rates in Excel examples are illustrations only; articles point to the Rates screen.

## v1.27.0, 10 December 2026 (24 Mangsir 2083)

- Done: function pages for all 532 Excel functions, live Excel style examples for 81 functions, 33 advanced mixed formulas with bracket trees and live sheets, Automation tab with three new guides (30 Excel articles in all), ranked task search, A to Z rail, back to top.
- Checked: every example and formula calculates without an error (unit test), engine answers checked against known values, layout at 390 and 1032 px with no sideways scrolling.
- Verify: none added. Rates inside the Excel examples are marked as illustrations and point to the Rates screen.

## v1.28.0, 11 December 2026 (25 Mangsir 2083)

Done: Back button on every screen except Home; search button in the phone top bar; Excel functions and advanced formulas in global search; recent searches; scroll helper (progress line, top and bottom buttons, drag handle with section label) on every long page; argument meanings for all 532 functions (src/config/excel-args.js) with a test; labelled example sheets and part tables for plain examples; cell notes on live examples and recipes.
Pending: real device check of the drag handle on iPhone and iPad.

## v1.29.0, 11 December 2026 (25 Mangsir 2083)

Done: Word reference (features, field codes with live field engine in src/lib/wordfield.js, recipes, shortcuts, automation, guides) and PowerPoint reference (features, animations and transitions with CSS previews, recipes, shortcuts, automation, guides), sharing one view (src/views/office.js) and app config (src/config/office-apps.js); Word and PowerPoint modules with 13 articles; global search; tests in tests/office.test.js.
Pending: check ribbon paths against a current Word and PowerPoint build on the owner's Mac (Mac menus differ in places); real device check of the previews.

## v1.29.1, 11 December 2026 (25 Mangsir 2083)

Done: fixed the Excel blank page caused by a shared class name (fx-b) between the Excel formula display and the new PowerPoint previews; previews now use pv- names; tests/css-clash.test.js guards against reused class names in the Word and PowerPoint styles; all Excel, Word and PowerPoint pages checked at 375 px.

## v1.30.0, 11 December 2026 (25 Mangsir 2083)

Done: Books by industry (#/books), a new section beside the untouched Journal entries screen. 406 entries in 21 stages from opening the books to reopening next year, for 29 industries plus an Every business view; a chart of 236 accounts mapped to the statements (src/config/books/accounts.js); an engine (src/lib/books.js) that posts entries, explains where each line goes (balance sheet, profit or loss, OCI, cash flow), runs a full sample year per industry into a trial balance, profit or loss (income and expenditure for NGOs), balance sheet, closing entries for each business form and a post closing trial balance; a guide page (cycle, golden rules, where each class goes) and a chart of accounts page; search covers every entry and industry; tests in tests/books.test.js (every entry balances, every sample year balances before and after closing, styles scoped to bk- classes). All 529 Books pages checked at 375 px.
Pending: settle the Verify items 97 to 99; real device check on iPhone and iPad.

## v1.31.0, 11 December 2026 (25 Mangsir 2083)

Done: Books by industry now has 31 industries and 443 entries; added investment and holding companies and private equity and venture capital funds with their managers (src/config/books/ind-4.js); CG token reads capital gains rates from rates.js; fair value OCI closes to the fair value reserve.
Pending: Verify item 100.

## Next

- Owner: create the Google client ID (steps in Settings) and connect each device.

- Install on iPhone, iPad and Mac from the live site and test offline mode.
- Settle the remaining Verify items as official texts become available.

## Pending for later phases

- README screenshots.
- Real device QA on iPhone and iPad over Wi Fi (owner).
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
12. VAT government deposit on contracts: 30% (ICAN 2083, Rule 6Ga) or 50% (earlier rule, 2019 notice).
13. VAT trading without registration: 50% (consolidated text) or 100% (ICAN) of tax.
14. VAT additional fee and interest: by months (part month as month) or by days.
15. Excise return due date and interest rate under Section 17Ka.
16. Health Service Tax rate 5% and exclusions; municipal rent tax rate.
17. Companies Act 81(2) late filing: amounts read as the band reached, not cumulative.
18. VAT input credit time limit of one year; compulsory registration lines under Section 10Ka.
19. VAT on electricity: household 50 unit exemption and 13% for non final consumers (IRD booklet).
20. NAS for MEs and NAS for NPOs detailed requirements (statements required, deferred tax, revaluation, grant conditions): confirm against the ASB texts.
21. NRB impairment carve out and ECL guideline effective year for banks; NFRS 18 decision by ASB Nepal and ICAN.
22. Treatment of a not for profit entity that crosses the public accountability limits.
23. FITTA: Rs 2 crore minimum and the 4 Phalgun 2082 notice (102 automatic route sectors, IT exemption from the minimum, removal of the 50 crore cap) from secondary sources; confirm in the Gazette.
24. FITT Rules 2077 tranche percentages for bringing in investment; NRB recording deadline (7 days or 6 months).
25. NRB bylaw amendment Poush 2082: repatriation approval by class A banks.
26. Companies Act: audit committee test (paid up or authorised capital); event filing deadlines (director change, memorandum amendment); Section 136Ka window currently open or not; status of the Poush 2083 OCR fine waiver instrument.
27. SSF late deposit interest: 10 percent a year or flat.
28. Bonus Act applicability threshold (workers or capital).
29. Cooperatives Act 2081 amendment: Authority, 15 percent dividend cap, two terms, Rs 5 lakh deposit guarantee (news sources only).
30. Public procurement thresholds after the 2083 ordinance and 15th amendment of the Rules.
31. Electricity Act generation licence term (35 years) and current amendment status.
32. ICAN Rule 53 audit ceilings (current figures and measure) and CPE hours under the 2082 guidelines.
33. IPO eligibility (profit record, minimum paid up by sector) and premium issue rules after conversion.
34. BAFIA minimum capital figures (Monetary Policy 2072/73) still current.
35. AML: regulator fine section number and five year record retention.
36. Industrial Enterprises Act thresholds after the 2081 business environment Act.
37. ICAN Code of Ethics 2023: PIE fee dependence (15 percent, two years) and partner rotation and cooling off periods as adopted in Nepal.
38. Hydropower: whether Nepal IPPs apply the service concession model; current COD deadline for the Section 11(3Gha) holiday.
39. Companies Act Section 67 AGM notice period for public and private companies.
40. NRB forward contract availability and hedging products for Nepal importers (AFM derivatives article).
41. Resolved 2 Dec 2026: excise deposit and return by the 25th of the following month under self removal (ICAN Advanced Taxation Sixth Edition; Act text on Scribd agrees). The section number 10Ka could not be confirmed and is no longer cited. Official IRD PDF returned 404.
42. Resolved 2 Dec 2026: section 80(2), every company files audited accounts with OCR within six months of the year end; public companies also file the AGM return within 30 days of the AGM (ICAN Corporate Laws text; Commenda and Narayani Law summaries agree). OCR English PDF returned 404.
43. ICAN membership and COP renewal: "within 60 days of the FY start" versus "by end of Bhadra" in the firm guide; the calendar shows 60 days.
44. Female rebate: 10 percent of tax excluding the 1 percent social security tax, as the owner's workbook does. Confirm against Schedule 1 and IRD practice.
45. SSF mandatory enrolment for all registered employers from FY 2082/83: only secondary sources found.
46. Owner's sample workbook uses dearness allowance 7,370; the minimum from 1 Shrawan 2082 is 7,380 (total 19,550). The app uses 7,380.
47. Tax treaties: list of eleven comprehensive treaties and the November 2025 notice to seven pre 2058 treaty partners; treaty relief approval procedure.
48. Digital services tax threshold Rs 30 lakh from Finance Act 2081, and whether the VAT registration threshold for non resident electronic services is the same.
49. Cheque dishonour: 2082 amendment to the Banking Offence and Punishment Act, complaint window, penalties scaled by amount.
50. Partnership and private firm renewal periods; tax rate for a partnership firm as an entity.
51. Electronic Transactions Act offence penalties; Privacy Act penalty of up to three years and Rs 30,000.
52. NRB annual card limit for IT exporters (US$ 5,000 or 10,000); 5 percent final tax on foreign currency receipts by individuals; VAT on exported services.
53. Entity guides (all of content/entities): renewal periods for firms with ward and department, DAO renewal for NGOs, SWC affiliation and the three year INGO agreement cycle, from secondary sources.
54. Cooperative loan loss provisions 1, 25, 50 and 100 percent from news reports on the 2082 directive; confirm against the NCRA or Department of Cooperatives directive text.
55. Cooperative promotion fund rate: 0.5 percent of the remaining surplus per Section 70 (one English translation shows 0.25 percent).
56. Cooperative income tax rates (5, 7, 10 and 10, 15, 20 percent by area) and 6 percent final TDS on members' interest; confirm with the Finance Act 2083 schedule.
57. Online filing guides: portal menu names and upload formats for e-TDS, the invoice level reporting limit in the VAT return, current ITR form list, OCR online login, SSF member claim portal.

58. EXIM code requirement and the issuing office; NRB period for bringing export proceeds home; current exporter cash incentive and duty drawback schemes.
59. Audit requirement for sole proprietors and partnerships above a turnover level (tax practice or rule), and whether a salaried person with one employer must file a return.
60. Valuation rules set by SEBON (premium pricing) and NRB or DoI (foreign investment) for the current year.
61. NFRS 17 adoption status and any ASB carve outs in the current NFRS list.
62. Companies Act section restricting loans to directors, for the audit case study.
63. Rent TDS: whether 10 percent on rent to an individual is final; day count used for VAT late fees.
64. Customary units in the converter: tola 11.6638 g, dharni 2.3943 kg (12 pau), mana and pathi volumes, haat 18 inches. Land relations (ropani 5,476 sq ft, bigha 72,900 sq ft) follow the Survey Department.
65. Compliance finder: proprietorship audit limits, labour audit period, local business tax renewal timing and the VAT registration thresholds it reads from rates.js.
66. Fee bill TDS note: 1.5 percent for a VAT registered firm and 15 percent otherwise on service fees under section 88; confirm against the current Finance Act each year.
67. Ward business registration renewal window and the 15 percent fine after Ashadh end (Lalitpur Metropolitan City, Ward 8).
68. ICAN COP and firm renewal cycle and due dates (Ashadh end), and the firm renewal recorded up to 16 July 2027.
69. Income tax return extension: current procedure and period on the IRD portal (used in the Drafts extension letter).
70. Companies Act 2063 section for appointment of the auditor and the first auditor (client acceptance article).
71. VAT registration threshold for services used in the fees and billing article.
72. Journal entries marked Verify: VAT share withheld by government bodies (30% after 2083, earlier 50%), bonus provision method under the Bonus Act, VAT on stock lost and free samples, share premium use, tax on bonus shares, cooperative surplus percentages and loan loss and interest suspense rules.
73. VAT late charges: day or month counting for the section 19 additional fee and section 26 interest (computing article, example 3).
74. OCR late filing steps under Companies Act section 81: whether the steps add up or replace each other.
75. Accountant's Desk, cash controls: the Income Tax Act limit on deducting large cash payments (amount and section) in controls/01.
76. Accountant's Desk, construction: section 26 long term contract detail (Rules 10 and 11) and the government VAT deposit share (see item 12).
77. Audit programme: ICAN document identification system for audit reports (whether and from when it applies).
78. Consumer Protection Act 2075 on the spot fines and labelling details; Competition Act penalties.
79. Trademark renewal window and late fee; non use cancellation period; status of the proposed industrial property law.
80. Revenue Leakage Act penalty section and the 2025 ordinance on settlement up to NPR 3 crore.
81. Outsourcing: whether accounting outsourcing counts as BPO for the section 11(3Nga) concession; VAT zero rating conditions for service exports.
82. Overseas figures used in the outsourcing guides: US Form 1099 threshold from 2026, UK VAT threshold, Australian GST threshold and super guarantee rate.
83. Schools: legal minimum scholarship quota under the Education Rules.
84. Companies Act section finder: confirm section numbers against the consolidated Act after the latest amendment.
85. Document checklists: confirm the current document lists with OCR, IRD, ward offices, Department of Industry and the District Administration Office; the foreign investment, branch office, NGO, share transfer, tax clearance, special deregistration and VAT deregistration lists are marked Verify.
86. Capital gains: entity land disposal treated as an advance of 1.5 percent under section 95Ka(6), adjusted in the return; confirm with the current Act.
87. Inclusions and deductions article: vehicle and housing benefit rates, pollution and research limits, and the treatment of unpaid provisions.
88. Individual tax planning article: woman's rebate, medical credit cap, and which family members' premiums qualify.
89. Branch office: which body gives the prior approval under Companies Act section 154(2) (Department of Industry or the sector regulator), whether a liaison office needs it, and the OCR fees reported as Rs 1,00,000 (branch) and Rs 50,000 (liaison).
90. Foreign documents: whether Nepal now accepts apostilles or still needs embassy and foreign ministry attestation.
91. Treaty status: confirm no comprehensive treaty with the US, UK, Australia, UAE, Saudi Arabia, Japan, Singapore and Germany; confirm the 10% interest caps against each treaty text, including Thailand's exceptions.
92. Branch taxation: deductibility of head office cost allocations and internal charges; tax return duty of a liaison office.
93. Foreign staff: work permit procedure and documents, and whether Indian employees need a labour permit.
94. Repatriation: bank versus NRB approval after the Poush 2082 bylaw change, for branch profit and closing balances; OCR procedure to cancel a foreign company's registration.
95. VAT refund checklist: refund conditions and waiting period under the VAT Act and Rules.
96. SSF claim checklist: claim forms, time limits and benefit ceilings.
97. Books by industry entries marked Verify (59): open-share-premium, drawings-goods, partner-salary, bonus-share, customer-advance, utilities, festival-allowance, bonus-provide, vat-withheld, tax-presumptive, fx-restate, shares-sell, donation-pm-fund, donation-in-kind, csr-provide, tr-gift-voucher-sell, tr-expiry, mf-sale-excise, cn-ipc, hp-local-ipo, hp-land, hp-civil, hp-em-import, hp-energy-bill, hp-royalty, it-export, sc-scholarship, sc-tax-guthi, hs-pharmacy, hs-free-treatment, ht-room, tv-ticket, tv-package-earn, tv-guide-insurance, ng-grant-receive, cp-saving-interest, cp-loan-loss, cp-appropriation, cp-dividend, bk-interest-suspense, bk-llp, bk-statutory-reserve, re-apartment-progress, tp-freight, ag-sale, ph-sale, ph-expiry-destroy, ph-licence, ix-export-incentive, md-ad-revenue, rm-fx-margin, mp-licence-deposit, mp-service-fee, mp-employer-fee, mp-welfare-fund, bk2-sell-client, bk2-sebon-fee, rt-local-tax, mn-royalty.
98. Books by industry key points marked Verify: hydropower royalty rates and tax holiday, IT export concessions and bank withholding on IT receipts, school scholarship quota and guthi rate, hospital free treatment duty, hotel beverage credit, travel VAT on tourism services, NGO tax and SSF duties, cooperative loss provision and surplus appropriation, bank loss provision basis, transport VAT exemption scope, agricultural income of firms and companies, VAT on medicines, e-commerce 1% withholding, remittance limits, manpower licence deposit and fee ceilings, presumptive tax for individuals.
99. Sample years in Books by industry use illustrative figures and a flat tax on accounting profit; they show the flow of entries, not a tax computation.
100. Books by industry, investment and private equity: Specialized Investment Fund Regulation 2075 details (manager licence, sponsor minimum stake, fees); whether a specialized investment fund is taxed itself or only its unit holders, and the tax on distributions; NRB margin lending limits; deferred tax rate on unrealised share gains; carried interest recognition (entries iv-margin-loan, iv-deferred-tax, pe-first-close, pe-exit, pe-carry, pe-sebon-fee, pe-distribution-pay, pe-fm-carry, pe-fm-sponsor).
