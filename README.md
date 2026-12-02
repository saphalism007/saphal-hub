# Saphal CA Intelligence Lab

The practice library and toolkit for a Chartered Accountant in Nepal, by Saphal & Associates, Chartered Accountants, Kathmandu.

Tax, financial reporting under all four Nepal frameworks, financial management, law, audit, cost, penalties and firm practice, with Nepal calculators, a compliance tracker and a Nepali calendar checked against Hamro Patro. It installs on iPhone, iPad and Mac, and works fully offline after the first visit. No login, no backend, no tracking.

Live site: https://saphalism007.github.io/saphal-ca-intelligence-lab/

## Running it locally

```
npm install
npm run dev
```

Open http://localhost:5173 on the Mac. On an iPhone or iPad on the same Wi Fi, open http://<the Mac's Wi Fi address>:5173 (find it with `ipconfig getifaddr en0`).

Other commands: `npm run build` (production build in dist/), `npm run preview` (serve the build), `npm test` (unit tests), `npm run check` (banned item scan), `npm run icons` (rebuild icons).

## Installing on your devices

Install and offline mode need HTTPS, so do this from the live site after deployment.

- iPhone and iPad: open the site in Safari, tap Share, then Add to Home Screen.
- Mac: open the site in Safari, choose File, then Add to Dock.

When a new version is published, the app shows "Update available, tap to refresh".

## How to add or update an article

1. Create or edit a Markdown file at `content/<module>/<section>/<slug>.md`. Module and section ids are in `src/config/modules.js`.
2. Start it with frontmatter (the full template is in CLAUDE.md, section 7):
   ```yaml
   ---
   title: Residence of a person
   summary: One or two sentences.
   act: Income Tax Act 2058
   refs: ["Section 2(ka)"]
   last_updated: 2026-12-02
   last_verified: 2026-12-02
   sources:
     - label: Inland Revenue Department
       url: https://ird.gov.np/
   ---
   ```
3. Write the body with `##` headings. Use `$...$` for formulas, `:::tip`, `:::mistake`, `:::example` blocks for callouts, and `{{verify}}` to flag anything not yet confirmed.
4. Save. The dev server reloads, and the article appears in its module, in search and offline.

## How versioning works

- Semantic versions: patch for fixes and small content edits, minor for new features or sections, major only by decision. v1.0.0 is the first deployment.
- Every session ends with a version bump in package.json, a new entry at the top of CHANGELOG.md (date in AD and BS, a plain summary, and Added, Changed, Fixed, Content updated), an updated PROGRESS.md, and a local commit.
- The app reads both files at build time: the version shows in the footer and Settings, Version History renders the changelog, and a What's new notice appears once after each update.
- The offline cache is tied to each build, so devices pick up the new version automatically.

## Disclaimer

Reference material for professional use. Not professional advice. Confirm against the official source before acting.
