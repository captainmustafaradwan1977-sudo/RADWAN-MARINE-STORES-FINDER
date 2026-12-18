# Project continuation checkpoint — 2026-12-18

## Work completed in this continuation
- Reviewed the existing app implementation, import flow, IndexedDB persistence, requisition archive, print/PDF, and CSV backup/restore code.
- Found a mismatch in the catalogue import help text: it said an imported CSV replaces the existing catalogue, while the actual implementation merges rows into the existing device-local catalogue after confirmation.
- Corrected the bilingual Arabic/English help text in `index.html` to accurately state:
  - CSV imports merge with the existing device catalogue.
  - Exact code + full-description duplicates are combined.
  - Different descriptions/specifications are retained.
  - Imported data stays on this device and does not sync to other phones.
  - OCR candidates and visually checked rows remain clearly distinguished.
- Added regression test in `tests/core.test.cjs` to assert that user-facing Arabic and English import instructions match actual merge behavior.
- App copy commit: `30264e240fdff0233a2f5bce1056d2be480c9cfd`.
- Test commit: `ca693fd56a4cc38ace8668e871330c8369d50031`.
- Regression tests now 76 in total.
- Pages deploy for app copy commit `30264e2...` succeeded: run `50230750558`, Pages artifact `17197811630`.
- Android build for app copy commit `30264e2...` succeeded: run `50230750476`, APK artifact `17197062356`, 5,853,466 bytes.
- CI for latest test commit `ca693fd...`: Android run `50230991621` and Pages run `50230991474`; at checkpoint, regression-test step passed in both, but later build/deploy steps were still in progress. Recheck before claiming terminal success.

## Existing app functionality confirmed by source inspection (not physical-device acceptance)
- Catalogue stored in IndexedDB; requisitions stored in localStorage.
- Import merges rows after confirmation, preserving separate specifications and verification state.
- Catalogue CSV export includes source, page, unit, verification metadata.
- Requisition archive supports export/import with history.
- Requisition print uses browser print dialog and A4 print stylesheet, allowing Save as PDF.
- Service worker precaches the app shell and built-in 222 catalogue.
- Existing tests cover import, merge, IndexedDB write failure handling, archive round-trip, requisition print, PWA/offline shell and 24,534-row synthetic CSV stress test.
- These are code/CI checks, not proof of actual device offline restart or physical phone import performance.

## Data truth / preserved status
- Built-in public catalogue remains 222 visually checked entries: 163 VISUALLY_VERIFIED + 59 VISUALLY_CHECKED_AGAINST_SOURCE_PAGE.
- Private larger staging catalogue is 24,534 rows; 24,312 remain unverified OCR/text candidates. Keep private; do not publish in public repository or promote unverified records.
- Historical 1,757-row file remains unrecovered.
- No successful import of full private data on user's physical phone has been confirmed.
- No native iOS IPA; iPhone path remains installable PWA via Safari Add to Home Screen.
- Android artifact is a debug APK, not signed production release. Signing needs owner's permanent keystore and four GitHub Actions secrets; never request secret values in chat.

## Next tasks — continue without repeating completed work
1. Recheck CI runs `50230991621` and `50230991474` for terminal status.
2. Perform actual user-device test: install/open, wait for 222 built-in catalogue initialization, import the verified CSV and then larger private CSV only after user chooses, close/reopen, switch airplane mode, search, create requisition, print/save PDF, export/import archive and catalogue backup.
3. Reconcile catalogue records by exact normalized full description/specification and provenance, never by code alone.
4. Obtain the original historical 1,757-row data if user can recover it; do not treat the 222-row seed as comprehensive.
5. Configure signed Android release only after permanent keystore and secrets are set by repository owner.
