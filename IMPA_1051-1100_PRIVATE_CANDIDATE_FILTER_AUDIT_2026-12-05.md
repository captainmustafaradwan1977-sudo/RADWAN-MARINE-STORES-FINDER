# IMPA 1051–1100 private candidate filter audit
Date: 2026-12-05

## Source files inspected
- User-provided source: IMPA Edition 5-1051-1100.pdf.
- Existing private extraction: RADWAN_IMPA_extracted_code_candidates_COMPLETE.csv.
- Existing private import file: RADWAN_IMPA_PRIVATE_CATALOGUE_IMPORT.csv.
- The extraction file has 31,963 total rows and columns for IMPA code, source file, estimated catalogue page, PDF page, character offset, OCR context, code length and candidate flag.
- The private import file has 24,312 rows with code, context, source file and estimated page. It contains many OCR/index-derived entries; it is not a trusted verified catalogue.

## Findings for source file IMPA Edition 5-1051-1100.pdf
- The complete extraction contains 2,984 code-hit rows and 2,729 distinct raw code values attributed to this PDF.
- This includes false positives from the pipe-thread and conversion reference tables (PDF pages 5–6), the Valves & Cocks section map and code indexes (PDF pages 7–14), and JIS application/reference tables (PDF pages 15–17).
- For a conservative staging pass, only code hits from product/specification pages PDF 1–4 and 18–50 were retained. Reference/index pages were excluded.
- This produced 209 source hits and 186 distinct six-digit candidate values:
  - prefix 734: 9
  - prefix 735: 20
  - prefix 750: 71
  - prefix 751: 66
  - prefix 874: 20
- The printed folio mapping used in the staging file is PDF pages 1–4 → 73-41 through 73-44, and PDF pages 18–50 → 75-4 through 75-36.
- The output candidate file carries source file, PDF page, printed folio and status UNVERIFIED_CANDIDATE.

## Candidate staging artifact
- Generated locally as RADWAN_IMPA_1051-1100_PRODUCT_PAGE_CANDIDATES_UNVERIFIED.csv (186 unique rows).
- It is a review/staging extract only, not a production import and not a visually verified catalogue.
- Upload into the persistent Library was attempted but blocked by the account's Library storage limit; no existing Library files were deleted or overwritten.
- The exact generated CSV remains available as a conversation file attachment from the current work session.
- Do not change any candidate status to visually verified merely because the source pages were visually opened in the review workflow. Each individual code/description/variant/size row needs its own source-image check.

## Data-quality limits
- A code hit on a product/specification page does not guarantee that the OCR context is a clean item description or that the code is valid.
- Candidate extraction may miss continuation codes or misread digits. The 186-row set is a conservative starting point, not a complete list of all catalogue items on these pages.
- Do not merge distinct variants sharing a base code. Preserve material, nominal size, connection, pressure rating, pattern and maker/model where the source provides them.
- Exclude conversion factors, pipe thread dimensions, page-index fragments, JIS standard numbers and other reference numerals from product records.
- Do not import this staging CSV into production until candidate rows have been normalized and checked item by item against the exact page image.

## Resume point
- IMPA 1051–1100 source review is complete for PDF pages 1–50.
- Next: row-level verification of the 186 staged candidates, beginning with flexible pipe couplings and expansion joints (printed folios 73-41 to 73-44), then ordinary and special valves (printed folios 75-4 to 75-36).
- Preserve the existing app and catalogue state. No production CSV, IndexedDB, application source or APK was changed by this candidate-filter audit.
