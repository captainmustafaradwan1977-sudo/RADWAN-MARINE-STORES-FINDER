# RADWAN MARINE STORES FINDER — Continuation checkpoint
Date: 2026-12-12

## Preservation and current source state
- Continue on the existing `main` branch; do not restart or replace prior work.
- Repository: https://github.com/captainmustafaradwan1977-sudo/RADWAN-MARINE-STORES-FINDER
- Current main HEAD inspected: `89592bd82212b1b23d21ab430358bb2f65530888`.
- Latest runtime-related changes preserve catalogue specification columns and verification state on import (`b6d0d6da700ddd59c9c26dcf2c397f27787bc412`) and require explicit attestation for `VISUALLY_VERIFIED_ROW` staging records (`89592bd82212b1b23d21ab430358bb2f65530888`).
- Latest main push Android workflow run `48939184361`: completed successfully. Core regression tests, Android debug APK build, and artifact upload all succeeded.
- Android artifact: `RADWAN-MARINE-STORES-FINDER-Android-APK`, artifact ID `16602099643`, size 5,853,034 bytes; not expired at checkpoint time.
- Latest main push Pages deployment run `48939184425`: completed successfully.
- A later pull-request Android build run `48939964618` also succeeded, but it is not the main-branch artifact.
- No physical-device acceptance test is documented. The APK is a debug build, not a signed production release.

## Catalogue data integrity — do not conflate datasets
Latest direct audit notes are `CATALOGUE_AUDIT_2026-12-10.md` and `DATA_AUDIT_2026-12-10.md`.
- Built-in public starter catalogue: 222 rows.
- Currently recovered Library file `RADWAN_IMPA_VISUALLY_VERIFIED_PIPE_SAMPLE.csv`: 163 rows, 163 unique codes, all marked `VISUALLY_VERIFIED`; it is a smaller sample from source PDF `IMPA Edition 5-1001-1050.pdf`, printed pages 73-2 onward.
- Historical continuation notes from 2026-11-28 document a cumulative 1,757-row visually verified CSV through printed page 73-39. The original 1,757-row bytes have NOT been recovered in the latest active audit. Do not claim the 163-row file contains 1,757 rows or overwrite either source.
- Private OCR candidate CSV: 24,312 rows; all are unverified candidates. The broad code-hit extraction (31,963 hits / 25,197 distinct strings) is not a product catalogue.
- Combined private staging file documented on 2026-12-10: 24,475 rows = 24,312 candidates + 163 verified sample rows; 24,440 distinct codes; 35 candidate/verified code overlaps. SHA-256: `28dd65a990eead70c6394976eb42751cc92ea3a58c3ffba08294de7c30d428e1`.
- The combined private file and licensed IMPA catalogue content must not be committed to this public repository.
- Candidate/verified overlap must be reconciled by exact description and specifications, not code alone. Distinct variants/descriptions sharing a code must remain distinguishable.
- Never infer verification from OCR or extracted text. Keep unverified candidates visibly flagged and require source-page attestation before any verified status is accepted.

## Completed source review boundary
- Existing review notes cover IMPA parts through 1051-1100 and later ranges; consult the individual `IMPA_*.md` review files before continuing.
- For 1051-1100, all 50 pages have review/checkpoint notes; visual row-verification is specifically documented for selected product pages, not necessarily every row on every page.
- Later sections 1101-1476 are largely recovered-text/OCR review and candidate preparation, not blanket visual verification.
- Do not repeat completed page reviews; continue only from a genuinely unreviewed source page or a recovered original source file.

## Next actions in order
1. Recover the original historical 1,757-row CSV bytes from the original working path or Library using an exact file lookup/materialization route. Compare SHA-256 and rows before using it; preserve the current 163-row sample unchanged.
2. Reconcile the 1,757 historical records, 163 current sample rows, and 222 built-in records by exact code + item description + size/specification/variant; remove only true exact duplicates and retain provenance.
3. Resolve the 35 candidate/verified code overlaps by exact description/specification. Keep every OCR-only row as `UNVERIFIED_CANDIDATE`.
4. Prepare a private master import with source file, PDF page, printed folio, unit, specification, and explicit verification status. Do not upload licensed/private catalogue content to public GitHub.
5. Test CSV import/merge and preservation of all specification columns, bilingual search, offline restart, requisition save/restore, CSV export, and print-to-PDF on a real device.
6. Rebuild only after source changes that require it. Treat the current APK as a successful debug build only; do not claim device acceptance or signed release.
7. iPhone delivery remains the PWA/Add to Home Screen route; no native iOS IPA has been built.

## User requirements
- Preserve all completed work; no restart and no repeated completed actions.
- Arabic + English; offline use; IMPA search; requisition list with PDF export; expand beyond the 222 starter rows.
- Do not claim visually reviewed data has been imported into the app unless import has actually occurred and been tested.
- Provide a direct download and QR only when the corresponding release/artifact and destination have been verified.
