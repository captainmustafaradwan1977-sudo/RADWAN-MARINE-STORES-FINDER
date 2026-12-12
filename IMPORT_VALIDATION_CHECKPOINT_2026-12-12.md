# Import validation checkpoint — 2026-12-12

This is an additive checkpoint. Preserve all earlier project checkpoints.

## Private import CSV validation
File: `RADWAN_PRIVATE_CATALOGUE_IMPORT_2026-12-12.csv`
SHA-256: `96854ceb15e4ea0bfc193d375774d5c1095beabbe621278e0c513e8dabd1d69e`
Size: 9,804,347 bytes.
Rows: 24,534 data rows.
Columns: impa_code, context, source_file, catalogue_page_estimate, pdf_page, unit, verification_status, verification_note.
- 24,312 UNVERIFIED_CANDIDATE rows.
- 163 VISUALLY_VERIFIED rows.
- 59 VISUALLY_CHECKED_AGAINST_SOURCE_PAGE rows.
- 24,474 distinct six-digit code strings.
- 24,534 distinct code+description/context pairs (no exact duplicates).
- All rows have a source file and a page reference.
- 163 rows have a unit field; other rows have no unit in source staging.
- 0 invalid code rows; 0 blank descriptions.
- 60 codes have more than one distinct description/context. Preserve these as separate records unless exact source evidence establishes same item/variant.
- 24,285 candidate contexts contain another six-digit code string and 3,042 candidate contexts exceed 300 characters. These are OCR/text extraction artifacts likely to require manual curation; all remain explicitly UNVERIFIED_CANDIDATE.
- No verification_note text leaks into the searchable product context after importer normalization.

## App importer simulation
Executed the current app's CSV parser and normalizeCatalogueRows logic against the full 24,534-row CSV:
- Parsed rows: 24,534.
- Normalized entries: 24,534.
- Invalid rows: 0.
- Unique codes: 24,474.
- Visually checked entries: 222.
- Unverified candidates: 24,312.
- Source/page fields present on all 24,534 entries.
- Unit present on 163 entries.
- Verification notes leaking into product description: 0.
This is a code-level parser/normalizer test, NOT an actual browser/device IndexedDB import test.

## Existing app support
- CSV importer merges exact code+description duplicates and keeps differing descriptions/specifications separate.
- Existing records trigger merge confirmation.
- CSV claims of visual verification trigger explicit attestation confirmation.
- Search results visibly distinguish visually checked entries from unverified candidates; adding an unverified candidate requires confirmation.
- Catalogue is stored locally in IndexedDB; no catalogue dataset has yet been imported on the user's physical phone as part of this checkpoint.

## CI
- Latest app commit: `0c2cbd58371356b38ac044cc6a0b2d5910b7dff2`.
- Android build run `48948705290`: SUCCESS, debug APK artifact ID `16605609184`, 5,853,080 bytes.
- Pages deploy run `48948705315`: SUCCESS.
- The APK remains a debug build. No physical device test or signed production release has been confirmed.

## Next
1. Reconcile the built-in 222 records against the 24,534-row import by exact normalized description and specification. Do not collapse distinct variants by code.
2. Use a real browser/device to import the private CSV and confirm IndexedDB persistence, offline restart, search latency and export/restore.
3. Improve OCR candidate extraction/curation by using page-level layout and exact table boundaries; do not bulk-promote OCR candidates to verified.
4. Keep private/licensed IMPA data outside the public repository.
