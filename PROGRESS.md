# Progress

Current version: v0.1.0 (in progress, not yet released)
Current phase: Phase 1, in progress

## Phases

| Phase | Scope | Status |
|---|---|---|
| 1 | Study, CLAUDE.md, PROGRESS.md, app shell, Home, navigation, design system, Markdown pipeline, search, bookmarks, notes, versioning, module placeholders | In progress |
| 2 | Tools with researched rates; Tax Part A (Direct Tax) | Pending |
| 3 | Tax Part B (Indirect Tax); Penalties master table | Pending |
| 4 | AFR: all four frameworks | Pending |
| 5 | Law: corporate laws and lifecycle guides | Pending |
| 6 | Audit; Firm Practice | Pending |
| 7 | AFM; Cost; Other subjects | Pending |
| 8 | Quick Reference, Due Date Calendar, What's New, Deadlines; full QA; banned item sweep; final Verify list | Pending |
| 9 | Deploy (only on "deploy") | Pending |

## Phase 1: done so far

- Studied Saphal Book (`5. Chartered Book`, repo saphal-book): token based CSS, navy brand, BS engine, service worker versioning, plain language decisions doc.
- Studied the website source (`1. Saphal Website/ca-platform`): seal palette navy, gold, green tick, cream.
- Extracted ICAN CAP III text to `.reference/ican-text/` (gitignored). Cost PDF is scanned (no text).
- CLAUDE.md written.
- Vite project, dependencies, vite.config.js with PWA.
- Content pipeline plugin `scripts/content-plugin.js`.
- SA monogram and all icons (`npm run icons`).
- Nepali date library and tests; format helpers (lakh and crore).
- Styles: tokens, base, components, article, print.
- Module registry `src/config/modules.js`; site config; dom, icons helpers.

## Phase 1: remaining (resume here)

1. Fix the BS table to match Hamro Patro (see Verify item 1), then add an offline BS/AD calendar view (owner request: Hamro Patro style calendar in the app).
2. Write `src/lib/store.js` (localStorage, export/import), `src/lib/content.js`, `src/router.js`.
3. Shell: sidebar, top bar, phone tab bar, search overlay (Cmd+K), update banner, What's new notice.
4. Views: home, library, module landing, article (TOC, bookmarks, notes, highlights, progress, text size, share, print), search, tools (date converter + calendar), deadlines placeholder, saved, settings, version history.
5. `index.html`, sample articles under `content/reference/about/`.
6. `scripts/check-style.mjs`, CHANGELOG.md v0.1.0, README.md.
7. Run, check at 440, 1032, 1376, 1470 px, commit, report LAN URL.

## Owner instructions recorded this session

- ICAN folder may be outdated: use it only as a cross check. Write only current law, and separate current from superseded provisions.
- For BS and AD dates, Hamro Patro is the reference. Put a BS/AD calendar in the app.

## Verify list

1. BS calendar table. Hamro Patro (checked 2 Dec 2026) agrees with the Saphal Book table for 2082 and 2083 but NOT for 2084 onward.
   Hamro Patro 2084 month lengths: 31,31,32,31,31,30,30,30,29,30,30,30 (old table: 31,32,31,32,31,30,30,30,29,29,30,31). 1 Ashadh 2084 = 15 Jun 2027 per Hamro Patro (old table gave 16 Jun).
   Hamro Patro 2085 month day 1 dates: Apr 13, May 14, Jun 15, Jul 16, Aug 17, Sep 16, Oct 17, Nov 16, Dec 16 2028, Jan 14, Feb 13, Mar 15 2029.
   Hamro Patro 2086 day 1 dates: Apr 14, May 14, Jun 15, Jul 16, Aug 17, Sep 17, Oct 17, Nov 16, Dec 16 2029, Jan 14, Feb 13, Mar 15 2030.
   Hamro Patro 1 Baisakh, 2070 to 2100: 2070 Apr14 2013, 2071 Apr14, 2072 Apr14, 2073 Apr13 2016, 2074 Apr14, 2075 Apr14, 2076 Apr14, 2077 Apr13 2020, 2078 Apr14, 2079 Apr14, 2080 Apr14, 2081 Apr13 2024, 2082 Apr14, 2083 Apr14, 2084 Apr14 2027, 2085 Apr13 2028, 2086 Apr14 2029, 2087 Apr14 2030, 2088 Apr16 2031, 2089 Apr15 2032, 2090 Apr15 2033, 2091 Apr15 2034, 2092 Apr16 2035, 2093 Apr15 2036, 2094 Apr15 2037, 2095 Apr15 2038, 2096 Apr16 2039, 2097 Apr14 2040, 2098 Apr14 2041, 2099 Apr14 2042, 2100 Apr14 2043.
   Still to fetch: all months of 2075 to 2081 and 2087 to 2100 for month level accuracy.
