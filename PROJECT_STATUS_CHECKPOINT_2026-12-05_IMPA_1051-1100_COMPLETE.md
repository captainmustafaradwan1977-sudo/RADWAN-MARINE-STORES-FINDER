# RADWAN project continuation checkpoint — 2026-12-05

## Scope and safeguards
- Repository: captainmustafaradwan1977-sudo/RADWAN-MARINE-STORES-FINDER, branch main.
- Project: RADWAN MARINE STORES FINDER.
- IMPA Edition 5 only; ISSA data is not required.
- Arabic/English UI, offline-capable web/PWA shell, Android packaging, and iPhone PWA installation remain project goals.
- Public repository must not contain licensed IMPA source text or private catalogue CSV.
- OCR-derived records remain candidates until each product row is checked against its original source page image.
- Do not claim that a page review means product rows were imported into the app.

## IMPA source progress
- User-provided source: IMPA Edition 5-1051-1100.pdf (50 PDF pages).
- In this continuation, pages 1–50 were read and their rendered page images were opened in pairs.
- PDF pages 1–2: flexible pipe couplings, ductile-iron coupling, slide/sleeve expansion joints, anti-corrosive flexible couplings.
- PDF pages 3–4: JIS rubber expansion joints, flexible-coupling gaskets, DIN-flanged rubber bellows and material/pressure/temperature specifications.
- PDF pages 5–6: British and American pipe-thread standards and conversion tables.
- PDF pages 7–8: Valves & Cocks section map and start of code index.
- PDF pages 9–14: code-to-printed-page navigation index.
- PDF pages 15–16: JIS valve application tables for steam, feed water, sea water, bilge/ballast, oil, compressed air and control air; OCR numeric cells require individual rechecking.
- PDF pages 17–50: JIS F/code reference table and ordinary globe/angle valves, union-bonnet valves, screw/union-end valves, compressed-air valves, pressure-gauge/stop valves, gate valves, screw-down/lift/swing check valves, marine cocks, hose valves, emergency shut-off valves and DIN quick-closing valves.
- Separate page-pair visual review reports were committed for all reviewed page groups. These reports document family and table structure, not a row-by-row certification of all numeric values or codes.
- Printed folios within the PDF span 73-41 through 75-36; do not assume the PDF filename's numerical range is the printed catalogue folio range.

## Current repository state observed
- Latest main HEAD at checkpoint time: 75b8c386865cba151cdee8a245a7fd1f2278124a.
- Main app files: index.html, manifest.webmanifest, sw.js, capacitor.config.json, package.json, icon.svg; tests include tests/core.test.cjs and tests/release-signing.test.cjs.
- package scripts: build copies the web shell to www; test runs node --test tests/*.test.cjs.
- Existing app imports a user-selected private CSV into IndexedDB store catalogue, key impa-candidates.
- Required import columns: impa_code plus context or item_name.
- Optional fields: source_file, printed_page/catalogue_page_estimate/catalogue_page/pdf_page, unit, verification_status.
- Search can use imported code/context/source text; requisitions, CSV export and Print/Save PDF are present in app code.
- App shell is offline cached by service worker. Private catalogue is not embedded in public repository and must be imported separately on each browser/device.
- The app's importer trusts the status strings VISUALLY_CHECKED_AGAINST_SOURCE_PAGE and VISUALLY_VERIFIED; never use either unless that exact product row has been visually checked against its source page.
- Existing audit warns not to import the final-segment OCR candidates as complete products; context snippets overlap and are not clean item descriptions.
- Source review documentation does not modify production catalogue or application data.

## Build and release verification boundary
- Successful Android Debug and Pages runs exist for earlier commit aade51a8321e826c9cf8e2c260a910cb99ebea5c (run IDs 47489212943 and 47489212852).
- These runs predate the latest documentation-only source-review commits and do not prove current HEAD has been rebuilt.
- Current HEAD's latest actions listing did not show a new build/deploy for 75b8c386.
- No signed APK is verified; previous audit notes the signed release job needs manually dispatched workflow and configured repository secrets.
- No physical Android or iPhone device acceptance test is confirmed.
- Do not claim the catalogue is bundled, complete, or installed on the user's device.

## Next safe work
1. Do not re-review IMPA 1051–1100 pages 1–50. The source review is complete.
2. Locate the user's private master candidate CSV/database in Library or available conversation files. Inspect its schema and row provenance before any changes.
3. Build a private staging dataset for 1051–1100 only if the underlying row-level extraction source is available; mark every row UNVERIFIED_CANDIDATE unless individually checked against source image.
4. Reconcile duplicate codes and code/page pairs; exclude navigation-index fragments and conversion/reference table numbers from product records.
5. Check the existing importer and tests, then run npm test and current-HEAD Android/Pages workflows. Avoid changing app source unless a real defect is confirmed.
6. Verify offline app, CSV import/search, requisition save/restore, CSV export and print-to-PDF in a real browser/device.
7. For signed Android release, use the repository's existing secure GitHub Actions secret configuration; never ask for keystore passwords in chat.
8. Keep the PWA route for iPhone; a native iOS IPA is not currently established.

## Exact resume point
Source-review phase for IMPA 1051–1100 is complete through PDF page 50. Next task is private candidate dataset discovery and safe item-level reconciliation, not another pass over this PDF.
