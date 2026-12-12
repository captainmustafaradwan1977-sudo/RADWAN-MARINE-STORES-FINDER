# Continuation checkpoint — 2026-12-12 10:45 UTC

## Latest catalogue merge correction
- An experimental duplicate filter was added briefly in commit `f9636b508a61674f50f2ab0f7f947707ed2bbb48`. It was rejected because code+source-page alone could suppress a distinct specification variant.
- Corrected in commit `7f726e257be4fc053a6f8dbc152259de9615dfd1`: removed the broad filter; import returns to normalizing all existing and incoming rows together. Exact code+normalized-description pairs merge, distinct descriptions/specifications remain separate.
- Added three regression tests in commit `9d0a515a4140c90ecbe54f0d52cfafbc10778e32`: preserve different same-code specifications on the same source page; merge exact description duplicates while retaining verified provenance; assert importer passes all incoming rows without broad filtering.
- As of 2026-12-12 10:45 UTC, CI runs `48964500121` (Android) and `48964500123` (Pages) for commit `9d0a515...` are queued; results not yet known. Do not claim success until they finish.
- Prior corrected app commit `7f726e...` had successful Android run `48960668500` and Pages run `48960668476`. Those builds do not include the latest added tests.
- Latest app source at `7f726e...` has no broad same-page filter. The app importer retains the original confirmation prompts, merges exact duplicates and keeps distinct variants.

## Current data state (preserve)
- Private import staging: 24,534 rows; 24,474 distinct codes; 24,312 OCR/text candidates unverified; 163 visually verified rows; 59 previously checked sample rows.
- Parser/normalizer simulation passed: 24,534 parsed and normalized; 0 invalid; 222 rows carry visual-check status.
- This was a code-level simulation only. No import has yet been performed on the user's physical device.
- Historical 1,757-row CSV remains unrecovered. The current 163-row sample is not a replacement.
- Do not commit private/licensed IMPA data to public GitHub.

## Next steps
1. Recheck queued CI runs `48964500121` and `48964500123`. If tests fail, inspect exact failure logs and fix; if pass, record APK artifact.
2. Continue exact reconciliation of 222 built-in starter records with private import by normalized full description/specification and provenance, not code alone.
3. Perform browser/device import with backup, verify IndexedDB persistence, offline restart, search, requisition PDF and CSV export.
4. Keep OCR candidates explicitly unverified; do not describe 24,534 rows as verified catalogue products.
5. Android artifact is debug/sideload only; signed production release and physical-device acceptance remain outstanding. iPhone delivery is PWA, no native IPA.

## User requirements
Preserve progress, no repeated completed work; Arabic/English; offline; IMPA search; requisition list and PDF export; comprehensive coverage. ISSA remains excluded until legitimate source data is supplied.
