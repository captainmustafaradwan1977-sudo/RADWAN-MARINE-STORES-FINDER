# Final segment candidate audit — pages 1451–1476 — 2026-12-04

## Audit performed
Re-read the existing Library file `RADWAN_IMPA_PRIVATE_CATALOGUE_IMPORT.csv` (24,312 rows; columns: impa_code, context, source_file, catalogue_page_estimate). Filtered exact source file `IMPA Edition 5-1451-1476.pdf`.

## Confirmed counts
- 180 candidate rows total.
- 180 distinct six-digit strings in the impa_code field; uniqueness does not validate that a string is a genuine IMPA product code.
- 163 rows mapped to product-page range 1455–1458.
- 17 rows mapped to reference-page range 1460, 1463, 1466–1469 and 1471.
- 0 rows mapped to pages 1451–1454.
- No rows mapped to pages 1459, 1461–1465 (except 1463), 1470, or 1472–1476.

## Correct interpretation
1. The 17 reference-page rows are numeric fragments captured from conversion/reference tables and must be excluded from the product catalogue.
2. The 163 rows on pages 1455–1458 are OCR candidates only. Contexts are overlapping snippets and do not reliably establish a complete item record, description, or unit.
3. Pages 1451–1454 have product text in the extracted master text, but the private candidate import has no corresponding rows. These pages need separate structured extraction; absence from CSV is not absence from source.
4. The final segment includes non-core provisions sections (including regulated or unsuitable categories). Keep those categories segregated from active ordering/search features according to the app's scope and applicable rules.

## Project-state boundary
- This is a data-quality audit only.
- No row was promoted to verified status.
- No production SQLite/app database or app source code was changed.
- No private catalogue CSV or database was uploaded to the public repository.

## Resume point
Continue with the product-page text extraction/reconciliation for pages 1451–1458. Exclude all 17 reference-page OCR fragments. Keep the 163 product-page candidates quarantined pending item-level reconciliation and page-image verification. Text extraction does not equal visual verification or application import.
