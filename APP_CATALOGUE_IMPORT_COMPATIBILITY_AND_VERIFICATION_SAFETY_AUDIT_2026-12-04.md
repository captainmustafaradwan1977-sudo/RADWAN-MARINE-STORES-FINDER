# App catalogue import compatibility audit — 2026-12-04

## Existing application import contract
The current web/PWA/Capacitor app in `index.html` imports a user-selected CSV into IndexedDB store `catalogue`, key `impa-candidates`. Required CSV columns:
- `impa_code`
- `context` (or `item_name`)

Optional columns consumed by the importer:
- `source_file`
- `printed_page` (or `catalogue_page_estimate`, `catalogue_page`, `pdf_page`)
- `unit`
- `verification_status`

Rows are grouped by code + normalized context. The UI sorts visually verified entries before candidates and explicitly warns before adding unverified candidates to a requisition. Requisition export supports Print / Save PDF and CSV.

## Important import-safety finding
The importer currently accepts the literal values `VISUALLY_CHECKED_AGAINST_SOURCE_PAGE` and `VISUALLY_VERIFIED` in `verification_status` and promotes those rows to the visually checked UI state. Therefore, a CSV must never carry either status unless each corresponding product row has actually been checked against its source page image. OCR-only reports and recovered text must use `UNVERIFIED_CANDIDATE` or leave the field blank.

## Final segment handling
- The private candidate CSV has only four columns: `impa_code, context, source_file, catalogue_page_estimate`.
- Its 180 rows from the final segment include 163 product-page OCR candidates (pages 1455–1458) and 17 numeric fragments from reference pages.
- Exclude the 17 reference-page fragments from any product import.
- Do not import the 163 candidates as complete products: their context fields are overlapping OCR snippets, not clean item descriptions or reliable units.
- Pages 1451–1454 need item-level structured extraction; the separate report records candidate transcriptions and explicit uncertain rows.

## Safe next import format
For any future local candidate CSV, use:
`impa_code,context,source_file,printed_page,unit,verification_status`
Set every row to `UNVERIFIED_CANDIDATE` until visual page verification has occurred. Keep raw OCR context in a separate field/file if it cannot be confidently normalized. Do not include reference-page numeric fragments.

## Verification boundary and build state
- This audit is based on source inspection of the existing application code; no application source was modified.
- No data was imported into a user's device or production IndexedDB.
- No APK build is triggered by this documentation-only commit because the Android workflow only runs for app source/config/test paths.
- Do not claim a new APK exists for this commit.
