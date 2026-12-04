# Correction — final segment private-catalogue row count — 2026-12-04

This correction supersedes the preliminary row-count statement in `IMPA_1451-1476_RECOVERY_REFINEMENT_AND_RESUME_CHECKPOINT_2026-12-04.md`.

## Recount method
The Library file `RADWAN_IMPA_PRIVATE_CATALOGUE_IMPORT.csv` was materialized and read directly. Filtering rows where `source_file` equals `IMPA Edition 5-1451-1476.pdf` produced **180 rows**, not 234.

Distribution by `catalogue_page_estimate`:
- 1455: 33
- 1456: 55
- 1457: 56
- 1458: 19
- 1460: 6
- 1463: 1
- 1466: 2
- 1467: 2
- 1468: 2
- 1469: 3
- 1471: 1

## Inventory cross-check
The page inventory contains 26 rows for this PDF, representing catalogue pages 1451–1476. It classifies pages 1451–1458 as catalogue-page candidates and most remaining pages as review/reference/end matter. Six-digit candidate hits on reference pages are not evidence of product codes.

## Integrity and resume status
- 180 is a count of private CSV rows, not a count of verified product records.
- No final-segment row is promoted to visually verified by this correction.
- No production app database or public catalogue data is changed.
- The original PDF `IMPA Edition 5-1451-1476.pdf` is still required for visual verification.
- Resume at page 1451; do not repeat earlier catalogue ranges.
