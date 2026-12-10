# Catalogue audit — 2026-12-10

A fresh audit was run against the actual mounted files in the current work session. No files were overwritten.

## Exact file counts
| Source | Rows | Distinct IMPA codes | Meaning |
|---|---:|---:|---|
| `RADWAN_IMPA_VISUALLY_VERIFIED_PIPE_SAMPLE.csv` | 163 | 163 | Visually verified sample currently available as a conversation attachment |
| `RADWAN_IMPA_PRIVATE_CATALOGUE_IMPORT.csv` | 24,312 | 24,312 | OCR/text-derived candidates; source file has no verification_status column |
| `RADWAN_IMPA_COMPLETE_IMPORT.csv` | 31,963 hits | 25,197 | Broad code-hit extraction, not a product catalogue |
| `RADWAN_PRIVATE_CATALOGUE_IMPORT_2026-12-09.csv` | 24,475 | 24,440 | 24,312 candidates + 163 verified sample rows |

## Combined import audit
- Status counts: 24,312 `UNVERIFIED_CANDIDATE`; 163 `VISUALLY_VERIFIED`.
- Exact duplicate (code + context) pairs: 0.
- Distinct codes present in both candidate and verified source: 35.
- SHA256: `28dd65a990eead70c6394976eb42751cc92ea3a58c3ffba08294de7c30d428e1`.
- This combined file does not include the separate built-in 222-row catalogue. Those 222 are also present in the app's starter asset and must be reconciled before preparing a single master import, avoiding duplicate rows.
- The historical 1,757-row cumulative file is supported by 2026-11-28 checkpoint notes but its full bytes have not been recovered in the current session. The 163-row attachment is a smaller available sample, not a replacement for the historical dataset.

## App state
- Latest runtime code commit with verified passing regression tests, Android debug APK build and Pages deploy: `401b1a664bd0c28a0ed8300ebad4aa33d6c02b2b`.
- Subsequent commits are documentation/checkpoint updates only; they do not change the app runtime.
- Android artifact from run `48303203895` is a debug APK. No physical device acceptance test has been documented.
- Search prioritizes visually checked records; candidates remain visibly flagged and require confirmation before requisition addition.
- Private catalogue files remain outside public GitHub.

## Next no-loss actions
1. Recover the original historic 1,757-row file bytes and compare all 1,757 records against the 163-row current attachment and built-in 222.
2. Reconcile the 35 cross-source candidate/verified code overlaps by exact description/specification, not code alone.
3. Create a master import with source provenance and verification state, including the starter 222 without duplication.
4. Keep OCR candidate data separate in the UI and never call it confirmed catalogue items.
5. After actual import testing, build a new APK and record offline/device acceptance separately.
