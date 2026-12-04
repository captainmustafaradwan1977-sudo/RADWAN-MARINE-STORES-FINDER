# IMPA 1451–1476 recovery refinement — 2026-12-04

## Repository continuity
- Repository: `captainmustafaradwan1977-sudo/RADWAN-MARINE-STORES-FINDER`
- Branch: `main`
- HEAD checked immediately before this report: `15a0538c679926825cdac00b602ecad57d193092`
- This report supplements (does not replace) `IMPA_1451-1476_FINAL_SEGMENT_SOURCE_AVAILABILITY_CHECKPOINT_2026-12-04.md`.

## Existing source assets rechecked
The Library contains:
- `RADWAN_IMPA_COMPLETE_DATA_PACKAGE.zip` (previously inspected): SQLite index, extracted-code candidate CSV, page inventory CSV, master text, README. It does **not** contain the original final-segment PDF.
- `RADWAN_IMPA_COMPLETE_IMPORT.csv`: OCR-derived code candidates for the final PDF segment.
- `RADWAN_IMPA_PRIVATE_CATALOGUE_IMPORT.csv`: 24,312 private catalogue rows across the catalogue.
- `RADWAN_FULL_1476_PAGE_INVENTORY.csv`: exactly 1,476 page-inventory rows, including 26 rows for `IMPA Edition 5-1451-1476.pdf`.

## What the final-segment data actually contains
The private catalogue import has 234 rows associated with the final PDF segment, distributed as follows:
- 1455: 33 rows
- 1456: 55 rows
- 1457: 56 rows
- 1458: 19 rows
- 1460: 6 rows
- 1463: 1 row
- 1466: 2 rows
- 1467: 2 rows
- 1468: 2 rows
- 1469: 3 rows
- 1471: 1 row

The separate OCR candidate import contains additional extracted candidate records, but its coverage is uneven and several pages in the final segment have no usable six-digit candidate rows. The inventory marks pages 1451–1458 as catalogue-page candidates; pages 1459–1476 are largely review/reference/end-matter pages, not a complete set of product pages.

## Validation boundary
- These CSV records are recovered extraction/candidate data, not proof of visual verification.
- Inventory heuristics and six-digit patterns do not establish that a row is a valid IMPA product code.
- No records from this final segment are newly promoted to verified product records by this report.
- Do not import the private CSV into the public repository or expose its contents in a public build.
- No production app database was changed.

## Exact remaining source needed
Upload only the original `IMPA Edition 5-1451-1476.pdf` (26 pages). Do not re-upload the ZIP, SQLite, inventory CSV, or import CSV. Once the PDF is attached, inspect pages 1451–1476 visually, reconcile the existing candidates, and record visual verification separately from text extraction and app import.

## Resume point
Resume at catalogue page 1451. Preserve all earlier reviewed ranges and all existing repository reports. The current final-segment source requirement is still outstanding.
