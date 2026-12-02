# Saphal Hub: standing rules

Owner: CA Saphal Maharjan, Proprietor, Saphal & Associates, Chartered Accountants, Kathmandu.
Purpose: the complete practical library and toolkit for a Chartered Accountant practising in Nepal.
Every session follows these rules without being reminded.

## 1. Working rules

- Work in phases (see PROGRESS.md). At the end of a phase: bump version, update CHANGELOG.md and PROGRESS.md, commit locally.
- The app is named Saphal Hub (renamed from Saphal CA Intelligence Lab on 2 Dec 2026). Repo and live URL renamed to saphal-hub on 2 Dec 2026 (old Pages address no longer serves the app). The localStorage key `scil.v1` must never change, or users lose their data.
- Deployed 2 Dec 2026 (v1.0.0) on the owner's "deploy". Pushing to `main` publishes the live site through GitHub Actions. Commit after every meaningful step.
- End of every chat (standing instruction, 2 Dec 2026): finish the reply with the current app version and the links, so the owner can match the version shown in the app:
  `Version vX.Y.Z | Live: https://saphalism007.github.io/saphal-hub/ | GitHub: https://github.com/saphalism007/saphal-hub`
- The git token in the Mac keychain lacks the `workflow` scope: edit `.github/workflows/` on github.com, not by push.
- Dev server: `npm run dev` (Vite with `--host`, port 5173). The owner tests on iPhone and iPad over home Wi Fi at `http://<Mac LAN IP>:5173`.
- Data stays on the owner's devices. Optional sync goes only to the owner's own Google Drive app data folder (src/lib/gdrive.js); the Google client ID is not secret and may be put in src/config/site.js as googleClientId.
- Deploy target: repo `saphal-hub` on the owner's GitHub account (saphalism007), GitHub Pages through `.github/workflows/deploy.yml`.

## 2. Versioning protocol (automatic, every session)

At the end of EVERY session in which anything changed, without being asked:
1. Bump `version` in package.json using semver: patch for fixes and small content edits, minor for new features or new content sections, major only when the owner says so.
2. Add a CHANGELOG.md entry at the top, in this exact shape:
   ```
   ## v0.4.0, 2 December 2026 (16 Mangsir 2083)

   Summary: plain language summary of what was discussed and decided in the session.

   ### Added
   - ...
   ### Changed
   - ...
   ### Fixed
   - ...
   ### Content updated
   - ...
   ```
   Omit empty groups. Compute the BS date with `node scripts/bs-date.mjs` (never guess it).
3. Update PROGRESS.md (phase status, done, pending, Verify list).
4. The in app version info reads package.json and CHANGELOG.md automatically, so no other file needs editing. The service worker cache is versioned from the build, so the "Update available" banner appears by itself.
5. Run `npm run check`, `npm test` and `npm run build`, commit, then push to `main` and confirm the Actions run passed.

## 3. Accuracy rules (non negotiable)

- Never rely on memory for rates, thresholds, penalties, dates, fees or amendments. Research from official sources: IRD (ird.gov.np), Ministry of Finance (mof.gov.np), Nepal Law Commission (lawcommission.gov.np), OCR (ocr.gov.np), ICAN (ican.org.np) and ASB Nepal, SEBON, NRB, Department of Industry, SSF, Nepal Insurance Authority, ERC.
- Cross check against the ICAN CAP III study materials in `ICAN CAP III Study Material/`. Plain text extracts live in `.reference/ican-text/` (gitignored, never published). The Advanced Taxation material is the Sixth Edition, August 2026, and includes Finance Act 2083 and Customs Act 2082. The Cost material is a scanned PDF with no text layer; read pages visually when needed.
- Write all content in ORIGINAL wording. Never copy ICAN material, textbooks or paid publications. Summarise, restructure, add practical examples, cite section or paragraph.
- Where sources conflict or something cannot be confirmed: set `verify: true` (or add a `{{verify}}` marker inline) and list it in the PROGRESS.md Verify list.
- Every rate in a tool lives in `src/config/rates.js` with a source and date comment.
- Every article carries the disclaimer (rendered automatically) that it is reference material and not professional advice.

## 4. Writing rules

BANNED everywhere (UI text, content, code comments, docs, commit messages, changelog):
- Em dashes and en dashes. Use commas, colons, full stops or "to" (for ranges: "2081 to 2083").
- Emoji, sparkle, magic wand or robot icons, decorative arrow characters in text.
- AI style phrases: "delve", "unlock", "seamless", "leverage", "in today's fast paced world", "game changer", "elevate", "empower", "robust" as filler.
- Excessive bold text, random badges or pills.
`npm run check` scans the repo for dashes, emoji and banned phrases. It must pass before every commit.

Tone: calm, plain, precise, practitioner to practitioner. Short sentences. Nepali amounts as NPR with lakh and crore grouping (12,34,567). Dates in BS with AD equivalents where useful.

## 5. Design rules

- Brand from casaphalmaharjan.com.np (the Saphal & Associates seal): deep navy `#16273c` to `#254568`, gold `#b98a24`, tick green `#4a772a`, cream paper `#fdfbf6`.
- Native system font stack for text (-apple-system, SF Pro). `ui-serif` (New York) only for display titles and the wordmark, echoing the seal's serif lettering.
- 8 px spacing grid, hairline borders, soft minimal shadows, around 70 character reading line, generous line height.
- One icon set only: Lucide (through `src/lib/icons.js`).
- Each module has one restrained accent within the brand palette, defined in `src/config/modules.js`.
- BANNED: purple, violet or indigo, neon glows, glassmorphism, rainbow accents, default Tailwind indigo or blue, gradient hero text.
- Mobile first, fluid. No hardcoded device sizes. Test at 440, 1032, 1376 and 1470 px. Tap targets at least 44 px. Inputs at least 16 px. Safe area insets with `viewport-fit=cover`. Light and dark follow the system. Animations short, purposeful, and off under `prefers-reduced-motion`.
- Phone: bottom tab bar (Home, Library, Tools, Deadlines, Search). Width 960 px and up: sidebar with every module.

## 6. Folder structure

```
content/<module>/<section>/<slug>.md   all library articles (Markdown + frontmatter)
src/config/modules.js                  module registry: add a module here + a content folder
src/config/site.js                     firm identity, disclaimer
src/config/rates.js                    every rate used by tools (Phase 2), sourced and dated
src/lib/                               nepali-date, format, icons, dom helpers, store
src/views/                             one file per screen, lazy loaded
src/components/                        shell pieces: sidebar, tab bar, search, banners
src/styles/                            tokens, base, layout, components, article, print
scripts/content-plugin.js              Vite plugin: Markdown to HTML, manifest, search index, changelog
scripts/check-style.mjs                banned item scanner
scripts/bs-date.mjs                    prints today's date in AD and BS
scripts/make-icons.mjs                 builds the SA monogram icons from public/logo.svg
public/                                icons, logo, static assets
tests/                                 node --test unit tests
.reference/                            gitignored local extracts of study material
```

## 7. Article frontmatter

```yaml
---
title: Residence of a person
module: tax            # must match an id in src/config/modules.js
section: direct-tax    # must match a section id of that module
order: 10              # position within the section
summary: One or two sentence plain summary shown at the top and in search.
act: Income Tax Act 2058   # or standard: NAS 16
refs: ["Section 2(ka)", "Rule 3"]
last_updated: 2026-12-02
last_verified: 2026-12-02
updated_fy: "2083/84"  # shows the "Updated in FY 2083/84" badge
verify: false          # true shows the Verify badge and must be listed in PROGRESS.md
sources:
  - label: Income Tax Act 2058 (as amended), IRD
    url: https://ird.gov.np/
tags: [residence, individual]
related: [tax/direct-tax/heads-of-income]
penalties: []          # ids from the Penalty Master Table (Phase 3)
---
```
Body sections, in this order where they apply: Key points, the substance with section references and tables, Worked example, Practical tips, Common mistakes. Formulas use KaTeX: `$...$` inline, `$$...$$` display. Inline Verify marker: `{{verify}}`.
