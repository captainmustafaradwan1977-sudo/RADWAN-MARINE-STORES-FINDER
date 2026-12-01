# IMPA Edition 5 pp.401–450 — recovered-text continuation review
Date: 2026-12-01

## Scope and evidence
This note records a further review of the recovered OCR/text extraction file `radwan_marine_impa_master_text_ALL_edition5.txt`, which retains page delimiters for the source PDF `IMPA Edition 5-401-450.pdf`. It is a text-level review only. The original PDF page images were not available in this working turn, so no new visual verification is claimed.

## Additional page groups inspected
- Logical pp.401–403: hose specifications and ordering guidance, hose nozzles, air-hose couplings and quick-connect fittings. The text extraction includes dense tables and OCR alignment distortions; code-to-description relationships must be checked against page images before approval.
- Logical pp.413–415: nautical-equipment section divider and code index. These are navigational/index pages, not independent product-description pages. Index references must not be imported as product records without resolving the referenced catalogue page.
- Logical pp.424–427: marine telephones, radio-room and marine clocks, stopwatches, navigation calculators, planimeters, chart plotters and clinometers. Some adjacent columns and item suffixes are vulnerable to OCR column-merging.
- Logical pp.435–437: nautical publications and IMO/ITU publication listings. Treat these as publication references; preserve title, stock/reference number and code association as a separate review type from physical stores.
- Logical pp.448–449: signal flags, pennants, flag accessories, flag blocks, marine electric window wipers and clear-view windshield screens. The flags matrix and window-wiper specification tables remain high-priority visual-review items.
- Logical p.450: GMDSS explanatory/reference material, not a conventional item-description page.

## Review handling decisions
1. No candidate has been promoted to `VISUALLY_VERIFIED` or `VISUALLY_CHECKED_AGAINST_SOURCE_PAGE` on the basis of OCR text.
2. Keep index-only references, publications, explanatory pages and physical-product candidates in distinct review classes.
3. Preserve the existing review queue for p.446 flag matrices and pp.445–447 visual checks; this pass does not supersede prior review notes.
4. OCR anomalies such as split code suffixes, fused columns, misread digits, and displaced units require source-image confirmation.
5. Do not copy licensed catalogue text or the full code index into the public repository. This checkpoint contains only a short process summary.

## Coverage limitation
The extracted text was read in sequential chunks, but the original PDF page images were not accessible. This note is therefore not a claim that every row on pp.401–450 has been exhaustively reconciled. The earlier 1,289-row private triage file remains separate and unchanged; all its entries retain `UNVERIFIED_CANDIDATE`.

## Next safe steps
- Continue sequential page-level review from the recovered text.
- Compare high-risk dense tables with original page images whenever available through the existing library attachment.
- Keep production import disabled for all unverified candidates.
- Preserve all previous checkpoints and the last known working app build.
