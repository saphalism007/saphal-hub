# Progress

Current version: v0.1.0
Current phase: Phase 1 complete. Waiting for go ahead on Phase 2

## Phases

| Phase | Scope | Status |
|---|---|---|
| 1 | Study, CLAUDE.md, PROGRESS.md, app shell, Home, navigation, design system, Markdown pipeline, search, bookmarks, notes, versioning, module placeholders | Done, v0.1.0 |
| 2 | Tools with researched rates; Tax Part A (Direct Tax) | Pending |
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

## Next: Phase 2 (waiting for the owner's go ahead)

Tools with researched rates (src/config/rates.js), and Tax Part A, Direct Tax, in full. Research current law (Finance Act 2083, IRD) first; ICAN material is a cross check only.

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
