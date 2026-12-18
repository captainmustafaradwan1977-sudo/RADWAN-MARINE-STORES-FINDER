# Private catalogue recovery checkpoint — 2026-12-18

## Recovered source files and reconciliation
- Recovered from the user's Library without asking for re-upload:
  - `RADWAN_IMPA_VISUALLY_VERIFIED_PIPE_SAMPLE.csv`: 163 rows, 163 unique six-digit codes, all `VISUALLY_VERIFIED`.
  - `RADWAN_IMPA_VISUALLY_VERIFIED_SAMPLE.csv`: 59 rows, 59 unique codes, all `VISUALLY_CHECKED_AGAINST_SOURCE_PAGE`.
  - Combined verified source sample: 222 rows, 222 unique codes, no overlap between the two samples.
- Compared the union of those 222 verified source codes (normalizing leading zeros to six digits) against `builtin-catalogue-222.json`: exact match, 222/222, no missing or extra codes.
- Recovered private SQLite index `radwan_marine_impa_index_ALL_edition5.sqlite`: 1,476 page rows, 31,963 code-hit rows, 25,197 distinct code strings, 30 source-part filenames. This is a text/OCR search index, not a verified structured catalogue.
- Recovered `RADWAN_IMPA_PRIVATE_CATALOGUE_IMPORT.csv`: 24,312 six-digit OCR/text candidate rows, all unverified, no duplicate code rows in that source file. These are not all valid IMPA products.
- Candidate file covers 107 source filenames and page estimates 51–999; do not imply it covers all 1,476 pages or the full IMPA catalogue.

## Private merged import artifact created outside public GitHub
- Created `RADWAN_IMPA_MASTER_IMPORT_24534.csv` in the active conversation file workspace.
- Rows: 24,534 = 24,312 `UNVERIFIED_CANDIDATE` + 163 `VISUALLY_VERIFIED` + 59 `VISUALLY_CHECKED_AGAINST_SOURCE_PAGE`.
- Distinct six-digit code values: 24,474. There are 60 code overlaps between candidate rows and the 222 verified rows; these are retained separately because OCR contexts differ from the source-verified descriptions.
- Exact duplicates under the app's code + normalized full-context grouping: 0.
- File size: 6,762,730 bytes.
- SHA-256: `ab1bc3830bf17f081f3b03e786271adb675dbe9f5f407791d376d367e859164b`.
- Standardized columns: `impa_code, context, item_name, size, finish, source_file, printed_page, catalogue_page_estimate, pdf_page, unit, verification_status, verification_note`.
- The file was not committed to public GitHub because it contains licensed/private catalogue-derived content. It was generated as a conversation download artifact; do not claim it was uploaded to the persistent Library unless a separate upload succeeds.
- App normalizer accepts `context` or `item_name`, preserves size/finish as context details, and maps all three verified statuses to the checked state. The app import flow requires user confirmation before accepting rows that claim visual verification.
- Existing 24,534-row CI test is synthetic. This actual file has been structurally validated in Python, but has not yet been imported on a physical phone.

## Current public app / CI
- Main code commit remains `ca693fd56a4cc38ace8668e871330c8369d50031`; docs checkpoint commits may be newer.
- 76 regression tests pass; Android debug APK and Pages deploy succeed on run `50230991621` / `50230991474`.
- Public built-in catalogue is exactly the 222 verified rows described above.
- No physical Android offline acceptance test, no signed production APK, and no native iOS IPA confirmed.

## Next actions — continue without repeating prior work
1. Give the user the private master CSV download and explain status labels before import.
2. User-device test with the CSV: confirm import prompt, verify 222 verified rows remain visually distinguished from 24,312 OCR candidates, close/reopen, airplane-mode search, requisition and print-to-PDF, export/restore.
3. Review the 60 overlapping code cases by full source page before any candidate promotion; code overlap alone is not identity.
4. Continue source-page visual verification beyond the 222 verified rows. OCR page index remains search assistance only.
5. Do not publish private CSV/SQLite/IMPA text to public GitHub.
