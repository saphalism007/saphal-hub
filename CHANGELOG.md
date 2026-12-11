# Changelog

All notable changes to Saphal Hub (named Saphal CA Intelligence Lab up to v1.0.0). Newest first. Dates in AD with BS.

## v1.31.0, 11 December 2026 (25 Mangsir 2083)

Summary: the owner pointed out that investment companies and private equity companies were missing from Books by industry. Both are now added, with entries checked against the Finance Act 2083 capital gains rates and the NFRS investment entity rules in the ICAN Sixth Edition material.

### Added
- Investment and holding companies: 18 entries covering trading and strategic shares, IPO and right share allotment, bonus shares and their tax, dividends, sales with book gain against tax gain, fair value changes to profit and to OCI, the fair value reserve transfer, deferred tax, associates by the equity method, subsidiaries, debentures, mutual fund units, demat charges and margin loans.
- Private equity, venture capital and fund managers: 19 entries covering first close, capital calls, portfolio investments at fair value under the investment entity exception, deal costs, valuation changes, exits, management fees, carried interest, distributions, wind up, and the manager's own fees, carry and sponsor stake.
- Key points and a full sample year for both industries.
- Capital gains rates in entries now come from rates.js.

### Fixed
- Listed share sale entry: the default capital gains rate is now 10% for a resident entity, and the note gives the Finance Act 2083 rates (individuals 7.5% or 10%), replacing the older 5% and 7.5%.
- Fair value changes on strategic shares now close to the fair value reserve instead of the revaluation reserve.

## v1.30.0, 11 December 2026 (25 Mangsir 2083)

Summary: the owner asked for a new section, leaving the Journal entries screen exactly as it is, holding every journal entry from opening the books to closing them, industry by industry, with explanations and where each line goes in the financial statements. Books by industry is that section: pick an industry and see every entry it needs, change the amounts, and follow a full sample year through to the statements and closing entries.

### Added
- Books by industry (Tools, sidebar, home and search): 406 entries for 29 industries (trading, manufacturing, construction, hydropower, consulting, professional firms, IT, law firms, schools, hospitals, hotels, travel, NGO and INGO, cooperatives, banks, real estate, transport, agriculture, pharmacy, petrol pumps, e-commerce, import and export, media, remittance, manpower, stock brokers, landlords, individuals and proprietors, mining) plus the entries every business uses.
- Entries cover opening, capital and loans, purchases, sales, operations, expenses, payroll and SSF, VAT, TDS, advance tax and income tax, fixed assets, inventory, bank, foreign currency, investments, fines and penalties, donations and CSR, year end adjustments, error correction, closing and reopening.
- Each entry: live amounts that always balance, a card for every line saying whether it raises or lowers an asset, liability, equity, income or expense, the statement and heading it lands in, the cash flow classification, tax and return notes, practical tips, common mistakes and references.
- Each industry: entries by stage with search and an industry only filter, a full sample year (journal, trial balance, profit or loss or income and expenditure, balance sheet, closing entries, post closing trial balance, reopening), key accounting points and the accounts used.
- Chart of accounts page (236 accounts with statement, heading, normal balance and tax notes) and an Opening to closing guide (accounting equation, debit and credit rules, golden rules, the cycle, cash flow classes, book versus taxable profit).
- Tests for the new section, including a guard that its styles stay scoped.

## v1.29.1, 11 December 2026 (25 Mangsir 2083)

Summary: Fix for Excel function pages showing a dark blank screen after v1.29.0. The new PowerPoint preview styles reused a class name that the Excel formula display already used, so each formula piece was drawn as a full screen navy block. The preview styles now have their own names, every new rule is scoped to the Word and PowerPoint screens, and every Excel, Word and PowerPoint page was checked on a phone sized screen.

### Fixed
- Excel function pages (such as SEQUENCE) no longer show a dark empty screen with a stray bracket; the formula, arguments and live example show again.
- PowerPoint preview styles renamed so they cannot affect any other screen.
- The What's new box no longer draws the version history dot and line over the first letter of the notes.

### Content updated
- SEQUENCE example: the Month start column now gives the 1st of each month (it showed the 17th, which was not a month start).

### Added
- A test that stops new styles reusing a class name the app already uses.

## v1.29.0, 11 December 2026 (25 Mangsir 2083)

Summary: New Word and PowerPoint sections, built like the Excel reference. Each has every ribbon feature with its path and steps, a catalogue with live examples (Word field codes you can type and see the result of; PowerPoint animations and transitions with a moving preview), practical recipes for office work, Windows and Mac shortcuts from Microsoft's own lists, automation, and guides.

### Added
- Word reference (#/word): 111 features by ribbon tab with path, steps, use in practice and tips; 79 field codes with every switch explained and a live box that works out the result against a sample document (dates, page numbers, totals with VAT, merge fields, IF rules, text and number formats); 24 recipes such as engagement letters by mail merge, firm letterhead template, numbered headings, contents, landscape pages, linked Excel schedules, tracked review, client forms and Nepali Unicode; 129 shortcuts for Windows and Mac.
- PowerPoint reference (#/powerpoint): 66 features by ribbon tab; 60 animations and transitions, each with options, when it suits a business deck and a live preview; 17 recipes such as the firm slide master, Excel linked charts, revealing a chart by year, Morph zoom, clickable agenda, Presenter view, kiosk loop, PDF handouts and training videos; 88 shortcuts for editing and presenting.
- Word and PowerPoint guide modules with 13 articles: styles and templates, long reports, field codes, mail merge, review and protection, Word automation with ready VBA, slide masters, slides for numbers, animation used well, presenting, PowerPoint automation, and learning paths.
- Both references in global search, the sidebar, All features and the home screen.

## v1.28.0, 11 December 2026 (25 Mangsir 2083)

Summary: Two requests. First, a Back button on every screen, a fuller search and a scroll helper on every long page. Second, every Excel example now says exactly what each cell holds: plain examples such as =AMORLINC(B1,B2,B3,0,1,20%) are laid out as a small sheet with B1, B2 and B3 labelled as cost, date purchased and first period, and a table maps each part of the formula to its argument and meaning. All 532 functions now have a plain meaning for every argument.

### Added
- What each part is: under every example, a table mapping each piece of the formula (B1, B2, 0, 20% and so on) to the argument it fills, its position, and what it means. 509 functions have one; the rest take no arguments.
- Labelled example sheets for 239 functions that had only a one line example: each referenced cell shows the name of the figure that goes there with a label beside it, and the formula sits in its own Result cell.
- What each cell in the formula holds: on live examples and all 33 advanced formulas, each reference is listed with its column heading or label and current value. Tap a reference to jump to that cell in the sheet.
- Search everywhere: a search button in the top bar on phones, Excel functions and advanced formulas in the global search, and recent searches you can tap again or clear.
- Scroll helper on every long page: a thin progress line under the top bar, buttons for top and bottom, and on touch screens a drag handle that shows which section you are in.

### Changed
- Back button now shows on every screen except Home, including Library, Tools, Work and Search.
- Argument meanings moved to their own file and now cover all 532 functions, with wording specific to the function where a name means different things (rate in a bond against rate in a loan, for example).
- Scrollbars are wider and easier to grab on computers throughout the app.

### Fixed
- Plain examples no longer show the Name Box as B2 while the formula itself uses B2.
- Arguments no longer show "See the syntax above" with no meaning.

## v1.27.0, 10 December 2026 (24 Mangsir 2083)

Summary: The Excel reference now works like a learning app. Tapping any function opens its own page, and 81 of the most used functions have a working Excel style sheet where the reader can change the blue input cells and watch the answers recalculate. A new Advanced formulas tab holds 33 formulas that combine several functions, each with the case, when to use it, the brackets laid out one by one, errors and other ways to write it. A new Automation tab and three guides cover dashboards that refresh and send themselves.

### Added
- Function pages for all 532 functions: syntax with a Copy button, every argument explained as required or optional, version notes, related functions and the advanced formulas that use it.
- Live Excel style examples for 81 functions (96 function names with aliases): Name Box, formula bar, column letters and row numbers, blue input cells that recalculate as you type, the cells a formula refers to outlined in colour, spill ranges and errors shown as in Excel.
- Advanced formulas tab with 33 mixed formulas in eight groups (decisions, lookups, totals, text, dates, dynamic reports, audit checks, tax and loans), such as nested IF ageing, IF with AND and OR, TDS by nature with a threshold, slab tax with LET and XMATCH, two way INDEX MATCH, XLOOKUP on two conditions, PAN from a narration, Dr and Cr text into numbers, fiscal year from a date, FILTER SORT TAKE top lists, duplicate bills, first digit test, gross up and a loan schedule. Each page has a bracket tree that puts every function on its own line with a coloured rail joining each pair of brackets, the bracket count, how Excel works it out, a live sheet, errors and fixes, and versions for older Excel.
- Automation tab and three guides: Build a dashboard that updates itself, The monthly reporting pipeline, and Automation recipes for everyday office work.
- Search that understands tasks: emi finds PMT, age finds DATEDIF, duplicate finds COUNTIF and UNIQUE, ranked with the best match first. Filters for category, the Excel version a file must work in, Essentials and Live examples.
- A to Z letter rail beside the function list (tap or drag), a Back to top button, and wider, easier to grab scrollbars on the Excel screens on computers.

### Changed
- The function list is now A to Z with the category under each name, and only the search box stays pinned while scrolling so more of the list is visible on a phone.

## v1.26.0, 10 December 2026 (24 Mangsir 2083)

Summary: A new Excel Encyclopedia module and an Excel reference screen, covering Excel from the first formula to automation for practice in Nepal. Every worksheet function is listed with syntax and an example, shortcuts are given for Windows and Mac, and 27 guides cover functions, pivots, data tools, what if analysis, Power Query, Power Pivot, VBA and ready workbooks.

### Added
- Excel reference screen (Library, sidebar and Home): all 532 Excel worksheet functions from Microsoft's official list, each with syntax, a plain description, an example and the Excel version it needs, searchable and filterable by category, with an Essentials filter of 118 functions to learn first.
- Shortcut finder with 137 Windows and Mac shortcuts side by side from Microsoft's shortcut page, a Windows or Mac only view, and the common ribbon key sequences.
- Excel Encyclopedia module with 27 articles in seven sections: Foundations (references, number formats with lakh and crore, Tables); Functions by family (maths and rounding, logic, lookup, text cleaning, dates with a Saturday weekend, statistics, financial, dynamic arrays and LAMBDA); Pivot tables (start to finish, and 30 pivot ideas for accountants and auditors); Features (data tools and validation, conditional formatting and charts, Goal Seek, Data Tables and Solver, auditing, protection and printing); Automation (Power Query with M code, Power Pivot and DAX, macros and VBA with twelve ready macros including amount in words in lakh and crore, LAMBDA library, Office Scripts, Power Automate, Python and Copilot); Shortcuts for Windows and Mac; Practice (ten workbooks for practice in Nepal, errors and fixes, fifty tips with modelling rules, and a learning path from beginner to advanced).

### Changed
- The Excel for accountants article in Accountant's Desk links to the new module.

## v1.25.0, 3 December 2026 (17 Mangsir 2083)

Summary: Screens now fit phones and iPads without text running outside the boxes, and a Back button sits in the top bar on every inner screen.

### Added
- Back button in the top bar on every screen except Home and the main tabs. It returns to the previous screen; when there is none (opened from a link or a fresh launch) it goes to the parent screen, for example an article to its module and a calculator to Tools. On phones it shows as an arrow in place of the logo; on iPad and Mac it reads Back.

### Fixed
- Date fields in calculators no longer run past the edge of the screen: on phones they stack one under the other, and long dates shorten neatly.
- Working tables wrap words (provision names, dates, delay) inside the table instead of cutting them off; amounts stay on one line and aligned.
- Fields, cards and grids can no longer push the page wider than the screen. Every screen was checked at iPhone (390 px) and iPad (768 and 1032 px) widths.

## v1.24.0, 3 December 2026 (17 Mangsir 2083)

Summary: Saphal Hub can be installed on Android from Chrome, like Add to Home Screen on iPhone. An Install app button appears where Chrome offers it, with steps for every other device.

### Added
- Install card on Home (until installed, with Not now) and in Settings: an Install app button on Chrome for Android, Windows and Mac, and the steps for Safari on iPhone, iPad and Mac.
- Android and Windows install steps in Settings.
- App icon shortcuts: long press the icon on Android for Calculator, Date converter, Nepali calendar and Work.

### Changed
- The app card at the foot of Home uses the Saphal Hub app icon.

## v1.23.3, 3 December 2026 (17 Mangsir 2083)

Summary: Background saving of articles for offline use now checks what is actually saved on the device and fetches only what is missing, every time the app opens online, instead of trusting a one time mark.

### Fixed
- Articles and the search index are reliably saved for offline use after an update, even when the update finished while the old version was still running.

## v1.23.2, 3 December 2026 (17 Mangsir 2083)

Summary: Safari on the Mac stayed on v1.20.0 and Check for update did nothing. Version 1.20.0 waits for the whole new offline copy, about 390 files, to download before it reacts, and Safari could stall on that. The update download is now about a third of the size, so it finishes quickly in Safari as well, and the articles are saved for offline use afterwards.

### Fixed
- Updates install quickly in Safari on the Mac: the offline update now holds only the app itself (129 files, about 1.4 MB, down from about 390 files and 4.9 MB).
- Articles, the search index and maths fonts are saved for offline use the first time they load, and the app fetches every article quietly in the background once per version, so the whole library still works offline.

## v1.23.1, 3 December 2026 (17 Mangsir 2083)

Summary: Update now could still wait while the phone downloaded the new offline copy in the background. It now clears the old copy and reloads from the live site straight away, and when the app is already on the live version it finishes the background update quietly instead of asking again.

### Fixed
- Update now no longer waits for the background download: it clears this app's old offline copy and reloads at once.
- No second update prompt after updating: when this copy already matches the live release, the finished background download is applied quietly.

## v1.23.0, 3 December 2026 (17 Mangsir 2083)

Summary: Every date in the app now opens a popup calendar, BS and AD together like Hamro Patro, so no date is typed by hand. The calculator, date converter, Nepali calendar, unit and currency converters are now the face of the app on Home, in the top bar and in the sidebar.

### Added
- Popup calendar on every date field: BS months with the AD date small in each day, or AD months with the BS date small; month and year jump, Today, Clear where a date is optional, Saturdays marked, today ringed, and the chosen date shown in full with weekday and fiscal year. The BS or AD choice is remembered.
- Works on Client messages, Drafts, Work tasks, Fee bills, Diary, Time, My Firm renewals, Deadlines, the date converter, and the penalty and interest calculators, including forms that open later.
- Home opens with six everyday tools: Calculator, Date converter, Nepali calendar, Unit converter, Currency and NRB rates.
- Calculator and Nepali calendar buttons in the top bar on every screen.
- Calculator, Date converter, Nepali calendar, Unit converter and Currency converter in the sidebar, each opening straight to its tab.

### Changed
- Date buttons read BS first with AD after, for example 17 Mangsir 2083 BS (3 Dec 2026).
- Only the most specific sidebar link lights up, and it follows the calculator tabs.

### Content updated
- Calendar spot check: 3 December 2026 is 17 Mangsir 2083, Thursday, matching Hamro Patro on 3 December 2026.

## v1.22.1, 3 December 2026 (17 Mangsir 2083)

Summary: Update now could sit on "Updating" while the phone downloaded the full offline copy. It now waits at most a few seconds, then loads the new version straight from the live site.

### Fixed
- Update now finishes in seconds instead of waiting for the whole offline download.
- Update now clears only Saphal Hub's own offline copy; other apps on the same github.io address are left alone.

## v1.22.0, 3 December 2026 (17 Mangsir 2083)

Summary: The screen you are on is now clearly highlighted everywhere, and an update button sits in the top bar on every screen.

### Added
- Update button in the top bar on phone, iPad and Mac. A gold dot shows when a newer version is live; one tap installs it, otherwise it confirms the version you have.

### Changed
- Current place highlighted clearly: the sidebar link is filled in navy with a gold edge (pale blue in dark mode), the phone tab has a filled pill behind its icon, a gold bar and bold label, and Settings and Bookmarks in the top bar light up when open.
- Phone tabs now light up for every screen: Library for glossary, links and learning; Tools for AI, Obsidian and services; Work for My Firm.
- The sidebar scrolls to keep the highlighted link in view.

## v1.21.1, 3 December 2026 (17 Mangsir 2083)

Summary: New releases were not reaching the app opened from the Home Screen, and no update button showed. The app now checks for updates whenever it comes back to the front and every 15 minutes, and offers an Update now button as soon as the live site has a newer version.

### Fixed
- Update check on return to the app and every 15 minutes, not only on a full restart.
- The Update now banner appears whenever the live release is newer than the copy on the device, even before the background check finishes.
- Update now installs the new release in one tap: it uses the waiting update when there is one, otherwise clears the old offline copy and reloads from the live site. Saved data is not touched.
- Settings, Check for update now installs the update when one is live; Version history has the same Update now button.

## v1.21.0, 3 December 2026 (17 Mangsir 2083)

Summary: BS is now the main date across the app, with AD alongside, because compliance in Nepal runs on BS. Added an Obsidian section for the three vaults, and the logo inside the app now matches the home screen icon.

### Added
- Obsidian vaults screen (#/obsidian): open Saphal CA Intelligence, Saphal Market Intelligence and Saphal Knowledge Universe in one tap, search a vault, quick capture a note, and ready notes for client meetings, IRD notices, practice learnings, market notes and ideas, dated in BS with AD.
- Save to Obsidian button on every article: keeps the title, summary and link in the CA vault.
- A BS readout under every date picker that had none (Time, My Firm renewals and others), updated as the date changes.
- Obsidian on the sidebar, All features and the Home quick tools.

### Changed
- Dates read BS first with AD after everywhere: the top bar, article dates, printouts, forex and penalty results, My Firm renewals and the Time log.
- The Home date now reads in BS with the Nepali month name and opens the Nepali calendar.
- The logo in the sidebar and top bar is now the Saphal Hub app icon, the same as on the home screen.

## v1.20.0, 3 December 2026 (17 Mangsir 2083)

Summary: One more checklist within the remaining session limit.

### Added
- Document checklist: SSF claim for an employee (marked Verify).

## v1.19.1, 3 December 2026 (17 Mangsir 2083)

Summary: The owner asked for every tap to feel instant and the app to open without lag.

### Changed
- The most used screens (Library, Tools, Work, Search, Deadlines, articles, All features, Document checklists, Foreign clients) load quietly in the background once the app is idle, so the first tap on each opens at once.
- Taps respond immediately on phones and tablets, with no double tap zoom delay or grey flash.

## v1.19.0, 3 December 2026 (17 Mangsir 2083)

Summary: One more checklist within the remaining session limit.

### Added
- Document checklist: VAT refund claim (marked Verify).

## v1.18.0, 3 December 2026 (17 Mangsir 2083)

Summary: One more checklist within the remaining session limit.

### Added
- Document checklist: replying to an IRD notice or assessment.

## v1.17.0, 3 December 2026 (17 Mangsir 2083)

Summary: The owner asked for more checklists and client guidance within the remaining session limit. Two client checklists were added.

### Added
- Document checklist: onboard a new Nepali client, with the papers to collect at the first meeting.
- Document checklist: monthly documents from a bookkeeping client, to request by the 7th of each month.

## v1.16.1, 3 December 2026 (17 Mangsir 2083)

Summary: The owner asked for smoother scrolling with proper scroll bars where needed.

### Changed
- Thin, visible scroll bars on tables, the sidebar and filter rows, in light and dark.
- On phones, long rows of filter chips (countries, standards, audit filters) scroll sideways in one line instead of filling the screen.
- Smooth scrolling (off when the device asks for reduced motion), and jumps to a section no longer hide under the top bar.

## v1.16.0, 3 December 2026 (17 Mangsir 2083)

Summary: The owner asked for more quick Nepal features within the remaining session limit. Two more document checklists were added.

### Added
- Document checklist: company or firm income tax return (D-03).
- Document checklist: personal PAN for an individual (marked Verify).

## v1.15.0, 3 December 2026 (17 Mangsir 2083)

Summary: The owner asked for more Nepal features within the remaining session limit. Two more document checklists were added.

### Added
- Document checklist: individual income tax return, from salary and TDS certificates to insurance and CIT receipts.
- Document checklist: business bank loan application, with tax clearance, projections, collateral papers and KYC (marked Verify).

## v1.14.0, 3 December 2026 (17 Mangsir 2083)

Summary: The owner asked for more small features within the remaining session limit. Two more document checklists were added.

### Added
- Document checklist: documents to request from a client for a statutory audit.
- Document checklist: repatriating profit or dividend abroad (marked Verify).

## v1.13.0, 3 December 2026 (17 Mangsir 2083)

Summary: The owner asked for a few small features within the remaining session limit. Two document checklists were added for foreign client work.

### Added
- Document checklist: onboard a foreign client (KYC), from incorporation papers to beneficial owners, source of funds and the engagement letter.
- Document checklist: work permit and visa for foreign staff (marked Verify).

## v1.12.0, 3 December 2026 (17 Mangsir 2083)

Summary: The owner is being approached by companies from China, India, the UK, the US, Australia, the UAE, Saudi Arabia, Japan and elsewhere that want to open a branch office in Nepal, and asked for a knowledge hub to guide them on company law, tax, TDS, accounting and bookkeeping, as part of plans to take the firm international. The app now has a Foreign Clients in Nepal module, a Foreign clients desk with country profiles and a client brief, and two calculators. Company law points are taken from Companies Act sections 154 to 157 as set out in the ICAN material; treaty points from the ICAN Advanced Taxation text. Items that could not be confirmed from an official source are marked Verify.

### Added
- Foreign clients desk: suggests the entry route (liaison office, branch, subsidiary or joint venture) from three questions, compares the routes, and has profiles for 19 countries showing treaty status, interest withholding cap, parent reporting framework, usual year end, currency and practical points. Copy a ready English brief for the client covering route, approvals, tax, documents and reporting.
- Foreign branch tax and repatriation calculator: tax on the branch profit, 5% on profit sent to the head office, and what the head office receives.
- Paying a foreign party calculator: withholding on service fees, royalty, interest, dividends and contract payments to non residents, treaty interest caps by country, reverse charge VAT, and gross up.
- Foreign clients desk and calculators in the sidebar, All features, Home and search; every country is searchable.

### Content updated
- New library module, Foreign Clients in Nepal, with 13 guides: choosing the entry route; registering a branch office; liaison office; subsidiary or joint venture; compliance calendar for a foreign branch; foreign staff work permit, visa and tax; taxing a branch; paying foreign parties; tax treaties for foreign clients; accounting and reporting to the head office; repatriating money; closing a branch or liaison office; running foreign client engagements.
- Rates file: payments to non residents, repatriation tax and treaty interest caps, with sources.

## v1.11.0, 3 December 2026 (17 Mangsir 2083)

Summary: The owner asked for an easier to navigate app with many more features: document checklists for opening and closing a company or firm (ward registration, tax clearance and the rest), capital gains calculations, income tax computation guidance, what is allowed and not allowed as a deduction, what is included in income, CIT and SSF, and more knowledge. The app now has a directory of every feature grouped by task, a sidebar grouped the same way, three new tax calculators, 23 document checklists and two new tax articles. Items that could not be confirmed against an official list are marked Verify.

### Added
- All features: every screen in one directory grouped by what you want to do (look something up, calculate, serve clients, run the practice, learn and grow), plus all library modules, with a filter. Open it from Home or the sidebar.
- Document checklists: 23 lists of what offices usually ask for, grouped as open a business (private and public company, sole proprietorship, partnership firm, foreign investment company, branch or liaison office, NGO), registrations after opening (PAN, VAT, ward, industry, SSF), changes (capital increase, share transfer, director change, address change), yearly items (OCR annual filing, tax clearance certificate, renewals) and closing (voluntary liquidation, special deregistration, closing a firm, VAT deregistration). Copy a request message for the client listing only what is still needed, print, or start a list for a client and tick documents as they arrive. Synced across devices.
- Business income tax computation: from profit per accounts to tax payable, with add backs, allowed items, Schedule 2 depreciation, the donation limit, losses brought forward, the entity rate or slabs for a sole proprietor, advance tax and TDS.
- Capital gains tax: land, buildings, listed and unlisted shares, by seller and holding period, with the private dwelling exemption, compulsory acquisition, and the advance under section 95Ka(6) for sellers other than individuals.
- Tax saver: room left for CIT, SSF or provident fund contributions and for life and health insurance, and the tax each saves at the client's slab.
- Tests for the new calculators, checklists and features directory.

### Changed
- Sidebar grouped by task, with All features at the top. Home quick links lead with the new screens.
- Search finds every document checklist and the new pages.

### Content updated
- New article: Inclusions and deductions, allowed and not allowed, with the order of computation and the section for each item.
- New article: Individual tax planning with CIT, SSF, insurance and reliefs, with a checklist to run before Ashadh end.
- Rates file: remaining capital gains rates (other persons 25 percent, section 95Ka(6) 1.5 percent, private dwelling conditions) and business deduction limits (donation, CSR, cash payment limit).

## v1.10.0, 3 December 2026 (17 Mangsir 2083)

Summary: The owner asked for the whole audit cycle (starting, what to check, assigning work, ending) across every sector in Nepal, guidance on winning and doing international outsourcing work, every NFRS chapter with practical use in preparing and auditing statements, complete coverage of Nepal law and tax, and smart features, so the app works as a single encyclopedia. Section numbers and penalty amounts that could not be confirmed from official texts are marked Verify.

### Added
- Audit files: open one per client and year and the full programme appears, from acceptance to archive, about 120 procedures in 21 areas, plus procedures for 17 sectors (banks, microfinance, insurance, cooperatives, NGOs, schools, hospitals, hydropower, construction, manufacturing, trading, hotels, real estate, remittance, IT exporters, public entities, listed companies). Assign whole areas or single procedures to team members, mark Done, Reviewed or Not applicable, write working paper references and findings, see progress by person, print or download as CSV. Synced across devices.
- NFRS and NAS, standard by standard: all 41 pronouncements in the full set (Framework, NFRS 1 to 17, 24 NAS), each with key rules, preparing the statements in Nepal, what the auditor checks, disclosures, Nepal notes on tax and regulators, and common mistakes. Searchable, in global search, copy and print.
- Acts and laws index: every Act, Rules, Code and Directive the library covers, with the articles and sections for each, built from the articles so it grows with them.
- New library module, International Outsourcing, with ten guides.
- A test that checks every link between articles, so none break as the library grows.

### Content updated
- Audit practice: running an audit with a team end to end; assigning work and supervising; working papers, referencing and review; sampling; closing the audit and the management letter; growing an audit practice in Nepal.
- Sector audits: banks, financial institutions and microfinance; insurance; cooperatives; NGOs, INGOs and projects; schools, colleges and hospitals; public entities and listed companies; hotels, travel, real estate and other sectors.
- International outsourcing: the market and service models; skills and software; where the work comes from; proposals, pricing and contracts; US bookkeeping; UK and Australia; delivery workflow; data security; getting paid and tax in Nepal; building a team.
- Law: Companies Act 2063 section finder by topic; consumer protection and competition; trademarks, patents, designs and copyright; Revenue Leakage Act and tax investigations.

## v1.9.0, 3 December 2026 (17 Mangsir 2083)

Summary: The owner asked for guidance on starting as accountant or finance manager in a business with no system, the daily to yearly work and compliances, an organised portfolio of clients with work tracking, and a daily task list, taking ideas from Khata Academy's topics without PDFs and without repeating what the app already has. The portfolio is built from the bills, time, tasks and deadlines already in the app, so nothing is entered twice.

### Added
- Client portfolio: every active client for the fiscal year with agreed fee, billed, received, outstanding, hours, billed per hour, open tasks, overdue items and the next deadline. Sort, filter by group, and download as CSV.
- Engagement tracker: a board of clients by service (audit, income tax return, VAT, TDS, SSF, OCR, bookkeeping, advisory). Tap a cell to move it from not started to documents awaited, in progress, review, done and filed; each column shows how many are finished.
- Routines: a daily, weekly and monthly checklist that resets each day, week or BS month, with a ready accountant's routine to start from. Today's routine shows at the top of Work, Today.
- New library module, Accountant's Desk, with eleven articles.
- Portfolio, tracker and routines sync through Google Drive and merge across devices like the rest of Work.

### Content updated
- Starting in a new job: the first 90 days in a business with no system; taking over from the previous accountant.
- Daily, monthly and yearly work: the accountant's work calendar.
- Controls: cash, bank and petty cash; purchases to payment and sales to collection; inventory and fixed asset registers.
- Reporting to owners: the monthly report pack; budget and 13 week cash forecast.
- Industry accounting: construction contractors (section 26 long term contracts, retention, mobilisation advance); manufacturing (cost sheet, overhead absorption, losses); import based trading (goods in transit, LC, landed cost).
- Skills and career: Excel for accountants in Nepal (lakh number format, SUMIFS, XLOOKUP, matching lists); interview questions for accountants and finance managers.

## v1.8.0, 3 December 2026 (17 Mangsir 2083)

Summary: The owner asked for private details as plain text in the app with no files to load and no images or PDFs stored, and for many more features and much more knowledge: tax and law guidance, rates in tables, the full penalty, fine, fee and interest table, an accounting hub with journal entry guidance, projection ideas, while keeping the app fast. Because the app and its code are public, the identity details are built in as encrypted text that opens with the owner's passcode on each device.

### Added
- Private details built in: citizenship, national ID, passport (new and previous), date of birth, family and registration details now live inside the app as locked text. Enter the passcode once on a device; no file to load. Nothing readable by anyone else.
- Journal entries: 82 entries for Nepal practice in 12 areas (VAT, TDS and advance tax, SSF and PF payroll, fixed assets, year end, bank and loans, imports and foreign currency, inventory, equity and dividend, current and deferred tax, NFRS, cooperatives and NGOs). Put in your amounts and each entry balances itself; copy or print.
- Penalties, fines, fees and interest: every provision across 10 laws in one searchable table, the interest charges on their own, OCR late filing fines and registration fees, each linked to the calculator.
- Ratio analysis: liquidity, margins, returns, debtor, stock and creditor days, cash cycle, gearing, interest cover and DSCR, each with a reading.
- Cash flow statement builder, indirect method, with a check against closing cash.
- Interest calculator: late tax interest by month (part month as a month), simple and compound interest, fixed deposit after TDS.
- Journal entries and every entry in search; new tools on Home, in the sidebar and under Tools.

### Content updated
- New Accounting Hub section: Journal entries in Nepal practice; Model chart of accounts; Monthly reconciliations.
- New: Projection assumptions and ideas that hold up.
- New: Computing interest, fees and fines in practice, with four worked examples.

## v1.7.1, 3 December 2026 (17 Mangsir 2083)

Summary: The owner added a new passport, the firm visiting card and the national ID card to the firm folder. The visiting card and national ID agree with what the app already holds. The new passport replaces the old one in the private profile file, so the expiry alert now follows the new passport. No identity numbers are in the public app.

### Changed
- My Firm, Private details: shows the passport's issuing office and the previous passport as replaced.

## v1.7.0, 3 December 2026 (17 Mangsir 2083)

Summary: The owner asked for a faster app that opens every screen at once, the firm's website and details from the firm folder (information only, no images or PDFs), a section with everything about the owner and the firm, more practice features and knowledge, and a visible check that the app's version tallies with the version given in the chat. Quizzes were dropped at the owner's request. Identity numbers from the folder are kept out of the public app; they load from a private file on the owner's devices only.

### Added
- Version tally: the app compares its version with the live release and shows "Tallied with live" in the sidebar, the footer and Version history, with a Check again button. Each chat ends with the same version number.
- My Firm: registrations (ICAN membership 2358, COP 1596, Firm No. 1421, PAN, ward registration), contact details with copy, share and save contact card, the firm website, the proprietor's profile from the CV, and a Renewals tab for COP, firm renewal, ward business tax, the firm's own return and any item of your own, with alerts on Home.
- Private details: citizenship, national ID and passport details load from a private file kept on your devices and your own Google Drive only, never in the public app. The passport expiry joins the renewals.
- Time: a one tap timer per client, time added by hand, last 7 days, unbilled time valued at your hourly rate, and Bill it to turn unbilled hours into a fee bill. Running timer shows on Home. Included in backups and sync.
- Drafts and letters: engagement letter, management representation letter, balance and bank confirmations, board minute approving the accounts, AGM notice, auditor's consent, letter to the previous auditor and a return extension request, filled with the client and the firm, editable in place, printed on the firm letterhead where the letter is from the firm.
- Time and Draft buttons on each client page; My Firm, Time and Drafts in the sidebar, Home and search.

### Changed
- Faster: screens load ahead when you point at or touch a link and in idle time after start, so a tap opens the screen at once. The start bundle is about 40 percent smaller (article metadata and the changelog load only when needed).

### Content updated
- New: Confirmations and written representations in practice (NSA 505 and 580).
- New: Accepting a new audit client and the previous auditor.
- New: Fees, time and billing for a small CA firm.

## v1.6.0, 3 December 2026 (17 Mangsir 2083)

Summary: The owner asked for more features and knowledge, every GitHub project gathered in one place as study material, more Nepal specific help for advising clients, links that open Claude, ChatGPT, Gemini and NotebookLM on Apple devices, and a smart calculator with unit and currency converters. This release adds a Learning hub, an AI assistants page, a smart calculator and converter, live NRB exchange rates, a compliance finder, fee bills, client message templates in English and Nepali, and a Nepali and English glossary.

### Added
- Learning hub: all 11 public GitHub projects with their live sites and source, filterable, with copy links.
- AI assistants: Claude, ChatGPT, Gemini and NotebookLM open their apps on iPhone, iPad and Mac. Type a question once; it is sent to Claude and ChatGPT and copied for the others. Prompt starters for sections, IRD notice replies, client letters, audit procedures, NFRS treatment, Excel formulas and summaries.
- Smart calculator and converter: desk calculator rules (500 + 13% is 565), lakh and crore words, VAT and TDS keys, history, amount in words; units for area and land (ropani, aana, paisa, daam, bigha, kattha, dhur, with the lalpurja style breakdown), length, weight (tola, lal, pau, dharni), volume, temperature, time, speed, data, energy, power, pressure, angle and fuel; any currency to any currency at NRB rates; amounts in words with Devanagari digits.
- NRB exchange rates, live: today's Nepal Rastra Bank buying and selling rates with a converter, kept on the device for offline use. The Import cost tool can fill in today's NRB selling rate.
- Compliance finder: answer a few questions about a client and see every duty that applies, when it is due and the article that explains it, then add the client with the right deadline ticks.
- Fee bills: fee notes with VAT, the TDS the client deducts, amount in words, part payments, outstanding by client, numbering by fiscal year, print or save as PDF. On each client page too. Included in backups and Google Drive sync.
- Client messages: nine ready texts (monthly bills for VAT and TDS, deadlines, advance tax, audit documents, income tax return, AGM and OCR, fee reminder, payment received, meeting) in English and simple Nepali, filled with the client's details and outstanding fee, sent through WhatsApp, Viber, SMS, email or the share sheet.
- Nepali and English glossary of 121 terms from notices, Acts and forms, searchable either way and in the main search.
- Sidebar, Home and search entries for every new page.

## v1.5.0, 3 December 2026 (17 Mangsir 2083)

Summary: The owner asked for an all in one app: more calculators and reading material, every rate in one place, import costing from the customs declaration, due diligence and valuation, audit guidance, NFRS standards, financial statements and projections, case studies, tax planning, a search that shows everything from the first letter, a client section filed by fiscal year, month and day, and a diary and notebook with the owner's own folders and notes. This release adds all of these. Points not confirmed from official text carry the Verify marker.

### Added
- Search everything: results from the first letter, narrowing with each letter, grouped by Library, Tools, Rates, Penalties, Clients, Tasks, Diary and notes, Checklists, Deadlines, Modules, Links and Pages, with filters and full text search of the library.
- Diary and notebook: a daily diary filed by fiscal year, BS month and day, with tasks shown on their dates; a notebook with folders inside folders and notes that save as you type, pin, copy and share; entries can be tied to a client. Included in backups and Google Drive sync.
- Clients: groups of your own (for example Audit clients, Retainer), arrange by group, type or A to Z, overdue flag, Engaged since, a Year by year view of everything for the client by fiscal year, month and day, and Diary and notes on the client page.
- New calculators: All rates (every slab, TDS rate, entity rate, capital gains, VAT, advance tax, depreciation, payroll and OCR fines on one filterable page), Import landed cost from the pragyapan patra, Business valuation (DCF with net asset and earnings cross checks), Projection and DSCR, Loan instalment and schedule. Tools are now grouped.
- Advisory module: financial due diligence, request list and report outline, valuation in Nepal practice, DCF worked example, projected statements with DPR and DSCR, tax planning for individuals and for businesses.
- Case Studies module: income tax cases, VAT and TDS cases, audit and company law cases, each with facts, law and computation.
- Audit: Running an Audit section with who needs an audit and starting an audit step by step.
- Financial reporting: preparing financial statements from trial balance to signed set, and every NFRS and NAS in one table.
- Tax: Import and Export section (import costing from the customs declaration, import and export compliance) and worked tax computations for FY 2083/84.
- Compliance by Entity: individuals' personal duties, and a first year roadmap for a new business.
- Home quick links to All rates, Import cost, Diary and Notebook.

## v1.4.0, 3 December 2026 (17 Mangsir 2083)

Summary: The owner asked for the library to cover every kind of client and every routine filing, a cooperative hub, book closing and cleanup guidance, links to official sites, a services page to show clients, and a new colourful app icon. This release adds two new modules and two new sections, the important links and services pages, two new Work checklists and the SH app icon. Points that could not be confirmed from official text carry the Verify marker.

### Added
- Compliance by Entity module: a compliance matrix, and guides for sole proprietorships, partnership firms, private companies, unlisted and listed public companies, NGOs and NPOs, INGOs, and every employer.
- Cooperatives module: compliance calendar, loan classification and provisioning with a worked example, surplus distribution and the reserve and other funds with a worked bifurcation, taxation, and accounts and audit.
- Books, Closing and Cleanup section in Firm Practice: month end and year end closing, and a step by step guide to rebuilding messy books starting from the bank.
- Online Filing Guides section in Tax: e-TDS, VAT return, income tax return, OCR filings and SSF contributions.
- Important links page with official sites for tax, company, payroll, regulators, law and standards, with a filter.
- Our services page from the firm website, with sectors, contact details, and Copy as message or Share for clients.
- Work checklists: Month end book closing and Rebuild messy books, with client requirement lists.
- Home quick links to Important links and Our services; both are also in the sidebar.

### Changed
- New app icon: SH initials in cream on a navy field inside a gold, green and cream ring, with the gold rule and green tick from the firm seal. The in app firm seal is unchanged. Reinstall from the Home Screen to see the new icon.
- The Year end closing checklist links to the new closing guide.

## v1.3.0, 2 December 2026 (16 Mangsir 2083)

Summary: The owner chose Google Drive for keeping iPhone, iPad and Mac in step. Sync stores one file in the hidden app data folder of the owner's own Google Drive, which only this app can open; there is still no server of ours. Each device signs in once. Changes go to Drive a few seconds after they are made, and each device picks up the others' work when it opens or comes back to the front, and every two minutes while open. The owner creates a free Google client ID once, with the steps shown in Settings.

### Added
- Sync with Google Drive in Settings: save the client ID, connect, status with the account and last sync time, Sync now, Disconnect. Step by step setup for the client ID.
- Automatic sync after each change, on returning to the app, every two minutes while open, and when the connection comes back. An expired one hour pass is renewed silently once per launch.
- Unticking a statutory deadline now carries across devices.
### Fixed
- Settings no longer leaves its tap handler running after you leave the page.

## v1.2.0, 2 December 2026 (16 Mangsir 2083)

Summary: The owner asked for a work hub to run client work day to day, with reminders, checklists, client requirements and backup to iCloud or Google Drive that works across iPhone, iPad and Mac, and for the date converter to show days. The repository and live address are renamed to saphal-hub. Work is a new tab: a Today list, tasks with steps and repeats, client profiles with what is awaited from each client and a work log, and twelve practice checklists. Reminders go to the device Calendar with alerts, which iCloud carries to every Apple device. Backups are saved through the share sheet to iCloud Drive or Google Drive, and loading one on another device combines both devices' work. Everything still stays on the user's own devices; there is no server.

### Added
- Work tab (replaces Deadlines in the phone tab bar; Deadlines stays in the sidebar and inside Work): Today list with quick add, overdue, today, next 7 days, statutory deadlines due within a week, waiting on clients and done today.
- Tasks: client, due date shown in BS and AD, time, status, priority, assignee, notes, checklist steps, and repeats every day, week, BS month, three BS months or BS year.
- Client profiles: contact details with call and email links, compliances, open tasks, next deadlines, documents awaited (copy as a message to the client), work log.
- Twelve checklists: VAT, TDS, SSF, payroll, advance tax, income tax return, statutory audit, OCR annual compliance, year end closing, new company, PAN and VAT registration, closing down.
- Add to Calendar for one task or everything due in the next 60 days, with alerts the day before and on the day.
- Backup: Save backup through the share sheet to iCloud Drive or Google Drive; Load and combine merges another device's backup, keeping the newer edit and carrying deletions; reminder on Today when the last backup is a week old.
- App icon badge with the count of overdue and today's tasks (installed app, notifications allowed).
- Team names for assigning work.
- Date converter: weekday in Nepali, days between two dates (BS or AD), and the date a number of days before or after.
### Changed
- Repository and live address renamed to saphal-hub.
- Home shows today's work above the deadlines.

## v1.1.0, 2 December 2026 (16 Mangsir 2083)

Summary: The app is renamed Saphal Hub everywhere in the interface, manifest and documents; the repository and live address keep the old slug so installed copies keep working. A payroll tool now runs a full year for one employee under SSF or under the older provident fund and gratuity scheme, matched to the owner's sample workbook to the rupee. Seven new articles cover payroll, non residents and treaties, digital services tax, cheque dishonour, partnership firms, electronic transactions and privacy, freelancers and IT exporters, plus What's New pages for the Finance Act 2083. Every reply now ends with the version and links so the owner can match the version shown in the app.

### Added
- Payroll tool: salary structure, annual tax computation, 12 month salary sheet, deposit schedule for SSF, PF and gratuity, SST and TDS with BS and AD due dates, and checks that the months agree with the annual figures.
- Articles: Payroll in practice, SSF and non SSF; Non residents, tax treaties and foreign tax credit; Digital services tax and VAT on foreign electronic services; Cheque dishonour; Partnership firms and sole proprietorships; Electronic transactions, cyber offences and privacy; Freelancers, IT exporters and social media earners.
- What's New: Finance Act 2083, auditing standards 2083, business law updates.
- Revenue codes 11111 (social security tax) and 11211 (remuneration tax) and the SSF contribution split in the rates file.
### Changed
- App name Saphal Hub in the title, manifest, header, backup file name and documents.
- Female rebate in the salary tool is now 10 percent of tax other than the 1 percent social security tax (marked Verify).
### Fixed
- Hidden elements now stay hidden where component styles set a display value.

## v1.0.0, 2 December 2026 (16 Mangsir 2083)

Summary: First public release. The owner said "deploy", so the library and toolkit built in Phases 1 to 8 are published on GitHub Pages at https://saphalism007.github.io/saphal-ca-intelligence-lab/, built and checked by a GitHub Actions workflow on every push. The ICAN study material and local extracts stay off the repository.

### Added
- GitHub Actions workflow that runs the style check, the unit tests and the build, then publishes to GitHub Pages.
- Live site address in the README.

## v0.8.1, 2 December 2026 (16 Mangsir 2083)

Summary: Phase 8 follow up. Finished the layout checks at 1032 and 1470 px, fixed toasts and tool fields that never hid, and settled two of the three new Verify items against the ICAN Sixth Edition texts.

### Fixed
- Toast messages now disappear after two seconds, and the penalty and finance tools now hide fields that do not apply. A component display rule had been overriding the hidden attribute since v0.1.0.
### Content updated
- Excise: deposit and monthly return by the 25th of the following month under self removal. The unconfirmed section 10Ka citation was removed and the Verify flag cleared.
- OCR filing: audited accounts within six months of the year end under Companies Act section 80(2), and the AGM return within 30 days of the AGM for public companies. Verify flag cleared.
- Due Date Calendar regenerated; the ICAN renewal row is marked Verify.

## v0.8.0, 2 December 2026 (16 Mangsir 2083)

Summary: Phase 8, the last content and feature phase before deployment. The Deadlines tracker is live: add clients, tick the compliances that apply, and every due date for the fiscal year appears in BS with the AD date, marked overdue, due within 7 days, upcoming or done. The Quick Reference and the Due Date Calendar are generated from the same rate table and calendar the tools use, and What's New lists this year's changes in tax, auditing and business law.

### Added
- Deadlines tracker with clients, compliance ticks, your own items, status filters, fiscal year switcher and a start date per client.
- Upcoming deadlines on Home, overdue first.
- Generator script for the Quick Reference and Due Date Calendar pages.
- Unit tests for the deadline engine.
### Changed
- Settings export and import now carry deadline ticks as well as clients and custom items.
### Fixed
- Year end in templates and the rate table comment corrected to 32 Ashadh 2084.
- SSF deposit date in the annual compliance guide set to within 15 days of month end, matching the SSF article.
### Content updated
- Quick Reference: rates and thresholds at a glance for FY 2083/84.
- Statutory due date calendar for FY 2083/84 with AD dates and weekdays.
- What's New: Finance Act 2083; auditing standards effective from 1 Shrawan 2083; business law updates for 2082 and 2083.

## v0.7.0, 2 December 2026 (16 Mangsir 2083)

Summary: Phase 7. Advanced Financial Management and Cost and Management Accounting are written in full with worked examples and a formula sheet each, and the Other Subjects module covers strategy, IT audit and data analytics, and Nepal's economy and policy tools. The hydropower project finance model shows how tenor and cost per MW decide bankability.

### Content updated
- AFM: capital budgeting, cost of capital and capital structure, valuation, dividend policy and working capital, derivatives and FX risk, mergers and restructuring, portfolio management, project finance with a hydropower case, formula sheet.
- Cost: costing methods, standard costing and variances, marginal costing and CVP, budgeting, ABC and modern techniques, transfer pricing, performance measurement, decision making, formula sheet.
- Other subjects: strategic analysis and choice, implementation and governance, IT general and application controls, data analytics in audit, Nepal macroeconomic indicators with monetary and fiscal policy.

## v0.6.0, 2 December 2026 (16 Mangsir 2083)

Summary: Phase 6. The Audit module covers the NSA Handbook 2024 set and the quality management standards that became mandatory from 1 Shrawan 2083, from acceptance to the audit report, with sector audits, ethics and ready checklists. Firm Practice now has nine templates written for Nepal practice and three practice guides.

### Added
- Copy template button on every template box, keeping the letter's line breaks.
- Printable checkboxes for checklist items in articles.

### Content updated
- Audit: NSA framework and effective dates; acceptance, planning, risk and materiality; evidence and key areas; audit reports, modified opinions and Section 115 matters; NSQM 1, NSQM 2 and NSA 220 (Revised); ICAN Code of Ethics 2023; sector audits; internal audit, due diligence and forensic basics; practical checklists; group audits under NSA 600 (Revised).
- Firm Practice templates: engagement letter, management representation letter, independence declaration and consent, appointment and previous auditor letters, client acceptance and KYC form, document request list, working paper index, board and AGM documents, fee proposal.
- Firm Practice guides: running the firm under ICAN rules, hydropower sector guide, ICAI to ICAN bridge.

## v0.5.0, 2 December 2026 (16 Mangsir 2083)

Summary: Phase 5. The Law module is written: twelve articles on the corporate, business and economic laws a Nepal practitioner meets, and six step by step lifecycle guides from registration to closure. Labour, industry, AML, securities and SSF fines join the Penalty Master Table and calculator. Recent changes are marked: the 2081 business environment amendments, the 2082 FDI notice, the minimum wage from Shrawan 2082 and the 2081 cooperative amendment.

### Added
- Penalty Master Table now covers 46 provisions across 10 Acts, including Labour Act 2074, Industrial Enterprises Act 2076, Asset (Money) Laundering Prevention Act 2064, Securities Act 2063 and SSF late deposit.
- Per worker fines with a cap in the Penalty calculator.

### Fixed
- A penalty link in the records and e-invoicing article pointed to a provision that did not exist.

### Content updated
- Corporate laws: Companies Act 2063; contracts, arbitration and insolvency; Labour Act 2074; SSF and Bonus Act; Industrial Enterprises Act 2076; FITTA 2075 and foreign exchange; AML/CFT; Securities Act and SEBON; NCA Act and ICAN rules; BAFIA, NRB and Insurance Act 2079; public procurement, Audit Act and electricity; Cooperatives Act 2074.
- Lifecycle: choosing and registering an entity; PAN, VAT, ward, industry and SSF; foreign investment step by step; annual and event compliance; conversion, mergers and IPO; closing down.
- Minimum wage from 1 Shrawan 2082 (Rs 19,550 a month) recorded in rates.

## v0.4.0, 2 December 2026 (16 Mangsir 2083)

Summary: Phase 4. Advanced Financial Reporting now covers all four Nepal frameworks, with a decision guide built on ASB Nepal's public accountability and size limits, a comparison table, the full NFRS in grouped articles, and separate guides for NFRS for SMEs, NAS for Micro Entities and NAS for NPOs.

### Content updated
- Framework guide: which framework applies (two year tests, economic significance limits), comparison of the four frameworks.
- Full NFRS: Conceptual Framework and presentation; PPE, inventories, intangibles, investment property, borrowing costs, impairment, held for sale; NFRS 15 and NFRS 16; financial instruments and ECL; group accounts; income taxes, employee benefits, provisions and other standards; insurers (NFRS 17 from FY 2082/83) and banks; first time adoption and Nepal specific points.
- NFRS for SMEs, NAS for MEs and NAS for NPOs guides.

## v0.3.0, 2 December 2026 (16 Mangsir 2083)

Summary: Phase 3. Indirect Tax is written in full for FY 2083/84, including the new Customs Act 2082 and the Finance Act 2083 amnesty schemes, and the Penalty Master Table and Penalty calculator are live. The advance tax interest method now follows the Income Tax Manual 2077.

### Added
- Penalty Master Table: 31 provisions across the Income Tax, VAT, Excise, Customs and Companies Acts, held in one data file with the basis of each.
- Penalty and interest calculator: choose a provision, enter the amount and dates; months count a part month as a month; dates shown in AD and BS.
- Related penalties on articles now link straight into the calculator.

### Changed
- Advance tax interest: shortfall measured against 90 percent of each cumulative installment, at most 3 months each (Income Tax Manual 2077).
- VAT and TDS tool: government VAT deposit on contracts shown at 30 percent (Rule 6Ga as amended 2083), marked Verify.

### Content updated
- Indirect Tax: VAT scheme and registration (5 percent rate for ride sharing and electricity), invoices and CBMS, credit, returns and refunds, VAT fines and offences, excise duty, Customs Act 2082, Health Service Tax and local taxes, Finance Act 2083 amnesties with the Poush 2083 deadline.

## v0.2.0, 2 December 2026 (16 Mangsir 2083)

Summary: Phase 2. The calculators now run on researched FY 2083/84 rates held in one sourced file, and Direct Tax is written in full against the Finance Act 2083 (gazetted 30 Asar 2083), with superseded rules shown beside the current ones.

### Added
- Rates file with a source and check date for every figure: Schedule 1 slabs, reductions and credits, capital gains, entity rates, TDS, advance tax, VAT, depreciation pools, Labour Act and SSF, OCR fees and late filing fines.
- Calculators: Salary TDS FY 2083/84, Advance tax with section 118 interest, VAT and TDS, Gratuity and leave encashment, Depreciation by pool, Company registration and OCR fees.
- Unit tests for the tax engine, checked against IRD's own example (tax of 12,45,000 on 60 lakh).

### Content updated
- Direct Tax articles: Finance Act 2083 changes, rates and slabs, employment income and salary TDS, business income and deductions, depreciation, capital gains and investment income, retirement payments, TDS, advance tax, exemptions and incentives, special provisions, alongside the earlier articles on scheme, residence, losses, change in control, transfer pricing, returns and appeals, records and e-invoicing.
- Losses and change in control articles now record that Section 47Ka was repealed by Finance Act 2083.

## v0.1.0, 2 December 2026 (16 Mangsir 2083)

Summary: Phase 1. We studied Saphal Book, the firm website and the ICAN CAP III study materials, and agreed the standing rules for the project. We built the app foundation: the shell, Home, navigation for all nine modules, the design system in the firm's navy and gold, the Markdown content pipeline, offline search, bookmarks, notes and highlights, and versioning. On the owner's instruction, Nepali dates are now checked against Hamro Patro, and an offline BS calendar was added. That check found and corrected errors in the inherited BS table from 2084 onward, including the start of Ashadh 2084, which falls in FY 2083/84.

### Added
- CLAUDE.md with the standing rules: phases, versioning, accuracy, writing and design rules, folder structure.
- PROGRESS.md with phase tracking and the Verify list.
- App shell: sidebar on iPad landscape and Mac, bottom tab bar on iPhone, safe area handling, light and dark mode.
- Home dashboard: date in BS and AD with fiscal year, upcoming deadlines, quick tools, recently viewed, bookmarks, What's New, modules and version.
- Landing pages for all nine modules plus Quick Reference, each with its own accent and table of contents of planned coverage.
- Markdown pipeline with frontmatter, KaTeX formulas, callouts, Verify and Updated flags, tables that scroll on a phone.
- Offline full text search with fuzzy matching, module filters and highlighted results; Command K palette on the Mac.
- Article view: summary, flags, last updated and last verified dates in AD and BS, table of contents rail, bookmarks, notes, highlights, reading progress, text size, share link, print with firm branding.
- BS and AD date converter and an offline Nepali calendar for BS 2000 to 2099.
- Settings: theme, text size, export and import backup, clear data, install instructions.
- Version History page and a one time What's New notice after each update.
- Installable app: manifest, SA monogram icons in every Apple size, offline service worker with an Update available banner.
- Style checker for dashes, emoji, arrows and banned phrases.

### Fixed
- BS calendar data for 2084 to 2086 corrected to match Hamro Patro.

### Content updated
- Three articles on how to use the library, how content is verified, and the article format.
