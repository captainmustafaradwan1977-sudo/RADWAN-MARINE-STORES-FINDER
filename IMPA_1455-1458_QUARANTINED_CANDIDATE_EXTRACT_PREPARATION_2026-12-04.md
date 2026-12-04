# Quarantined candidate extract prepared — pages 1455–1458 — 2026-12-04

## Artifact prepared locally
Filename: `RADWAN_IMPA_1455-1458_QUARANTINED_CANDIDATES_DO_NOT_IMPORT.csv`

- 163 rows copied from the private Library import, filtered strictly to catalogue pages 1455–1458.
- Original OCR `context` retained verbatim; it is not treated as a clean item description.
- All rows explicitly marked `UNVERIFIED_CANDIDATE`.
- `unit` intentionally blank because the source CSV does not contain a reliable unit field.
- Reference-page numeric fragments (17 rows on pages 1460, 1463, 1466–1469 and 1471) excluded.
- CSV columns match the existing app importer: `impa_code, context, source_file, printed_page, unit, verification_status`.

## Critical import warning
This is a quarantine/reconciliation artifact only. It is **not approved for production import** because context snippets overlap multiple printed entries and can include neighboring item codes/descriptions. The file name and companion README explicitly say DO NOT IMPORT. It must not be loaded as the live catalogue until each row is reconciled against page images and clean item-level descriptions are created.

## What was not included
- Pages 1451–1454: their products are present in extracted master text but have no corresponding rows in the private candidate import; separate transcription still required.
- Pages 1459–1476: tables, reference material, indexes and acknowledgements; excluded from product candidates.
- No alcohol/tobacco product recommendations were generated.
- No private candidate data was committed to this public repository.
- No production IndexedDB, SQLite, app source, or APK was modified.

## Resume point
Next step: turn the raw OCR snippets into item-level candidate rows, starting with code/context boundary reconciliation on pages 1455–1458, then compare against the structured text transcription for pages 1451–1454. Visual verification remains outstanding.
