# Private master IMPA import checkpoint — 2026-12-18

## Created private import file
- File created in the user's private workspace: `RADWAN_IMPA_MASTER_IMPORT_24534.csv`.
- Container output: `/mnt/data/RADWAN_IMPA_MASTER_IMPORT_24534.csv`.
- 24,534 data rows, UTF-8 with BOM, 12 columns:
  `impa_code, context, item_name, size, finish, source_file, printed_page, catalogue_page_estimate, pdf_page, unit, verification_status, verification_note`.
- 24,474 distinct six-digit codes.
- Status counts:
  - 24,312 `UNVERIFIED_CANDIDATE` from OCR/text extraction.
  - 163 `VISUALLY_VERIFIED` from `RADWAN_IMPA_VISUALLY_VERIFIED_PIPE_SAMPLE.csv`.
  - 59 `VISUALLY_CHECKED_AGAINST_SOURCE_PAGE` from `RADWAN_IMPA_VISUALLY_VERIFIED_SAMPLE.csv`.
- Exact duplicate identity check using the app's normalization semantics (code + composed context including size/finish) found 0 duplicates.
- File size: 6,762,730 bytes.
- Sources were recovered from Library files; no re-upload required:
  - `RADWAN_IMPA_PRIVATE_CATALOGUE_IMPORT.csv` (24,312 candidate rows)
  - `RADWAN_IMPA_VISUALLY_VERIFIED_PIPE_SAMPLE.csv` (163 verified rows)
  - `RADWAN_IMPA_VISUALLY_VERIFIED_SAMPLE.csv` (59 source-page checked rows)
- The three sources were concatenated, not promoted or deduplicated by code alone. The 60 overlapping candidate codes remain as separate candidate descriptions, because code overlap alone is not proof of same description/specification. App import merges only exact code + full context duplicates.
- The combined file is private; do not commit its content to public GitHub.

## Source corpus
- Recovered `radwan_marine_impa_index_ALL_edition5.sqlite` (24,875,008 bytes).
- SQLite inventory: 1,476 pages; 31,963 code-hit occurrences; 25,197 distinct OCR candidate codes; 30 source-part filenames.
- This is an OCR/text index, not a fully verified structured product catalogue. All 24,312 rows remain flagged unverified.

## App/CI status retained
- Latest runtime and tests from commit `ca693fd56a4cc38ace8668e871330c8369d50031`; 76 tests passed.
- Android debug APK workflow `50230991621` succeeded, artifact `17197416397` (5,853,470 bytes).
- Pages deploy workflow `50230991474` succeeded.
- Public built-in starter catalogue remains 222 verified rows (163 + 59), not the 24,534-row master file.
- The 24,534-row file has NOT yet been imported into the user's physical device or embedded in the APK. No physical-device acceptance test is claimed.
- Keep ISSA excluded.

## Next actions
1. Import the private master CSV on the Android app/browser with the existing merge confirmation; check resulting row counts and search examples from both verified and candidate categories.
2. Test close/reopen, airplane mode, requisition creation, PDF print/save, catalogue export and archive backup/restore.
3. Reconcile candidate-vs-verified overlaps by source page, exact description/specification and unit; do not verify based on code alone.
4. Recover the historical 1,757-row cumulative source if possible and compare; current 59-row sample is not its replacement.
5. Do not publish private IMPA catalogue data to public GitHub. Production signing remains separate and requires owner-controlled keystore/secrets.


## Additional private-file QA completed after creation
- Re-opened the exact generated CSV and audited all 24,534 rows.
- All IMPA codes are six digits; invalid code count: 0.
- Missing source filename count: 0.
- Missing catalogue page estimate count: 0.
- Missing both `context` and fallback `item_name` count: 0. The 163 verified pipe rows intentionally use `item_name` plus size/finish rather than a long context paragraph; the app importer correctly uses `context || item_name` and appends extra specification columns.
- Source filenames span 107 source labels in this assembled CSV.
- 60 codes have multiple distinct descriptions/specifications. Retain them separately; do not collapse on code alone.
- The importer detects the 222 verified-labeled rows and presents an explicit visual-attestation confirmation. The user should accept only after confirming the 163 + 59 records have actually been visually checked against source pages, as recorded in their provenance. OCR candidates remain unverified.
- Actual on-device import and persistence/offline checks are still pending; don't claim completion until user confirms or supplies device results.


## Verification provenance code change — 2026-12-18
- App normalizer now preserves three distinct labels:
  - `VISUALLY_VERIFIED` remains exactly `VISUALLY_VERIFIED`.
  - `VISUALLY_CHECKED_AGAINST_SOURCE_PAGE` remains exactly that value.
  - `VISUALLY_VERIFIED_ROW` is normalized to `VISUALLY_VERIFIED` for legacy compatibility.
  - `UNVERIFIED_CANDIDATE` remains unverified.
- Exact duplicate merge retains the strongest verified provenance (VISUALLY_VERIFIED over source-page-checked over unverified), and different descriptions/specifications remain separate.
- Search result chips now show distinct bilingual labels for the two verified states; unverified candidates remain clearly marked.
- Export/import schema already includes the verification status field, so these labels round-trip without schema changes.
- Service-worker cache advanced to `radwan-marine-v31`.
- Regression tests expanded from 76 to 78, including provenance distinction.
- App code commit: `e92a65dc...` with follow-up self-contained normalizer fix `cdcb664a...`.
- Tests corrected after CI review; latest test commit `1ae33e22180e87653636f1f18b99d425189b4a91`.
- Earlier workflow attempts exposed only regression-test expectation/harness issues, not a data-file failure. Latest Android and Pages CI for commit `1ae33e2...` are queued/running; do not call successful until terminal green result is confirmed.
