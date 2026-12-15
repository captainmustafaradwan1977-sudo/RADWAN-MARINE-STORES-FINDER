# Continuation checkpoint — 2026-12-15 05:43 UTC

## Preserved state
- Last fully successful Android debug build and Pages deployment remain on commit `5616572eedba39c0c526ecdc88bb4bf4d7b432e5`.
- Android run `48964778692` succeeded; Pages run `48964778705` succeeded.
- APK artifact from that run: `16612676854`, 5,853,082 bytes. It is a debug APK only; no physical-device acceptance test has been recorded.
- Current built-in public app data is 222 source-checked records (163 VISUALLY_VERIFIED + 59 VISUALLY_CHECKED_AGAINST_SOURCE_PAGE). The separately generated private CSV `RADWAN_IMPA_VERIFIED_IMPORT_222.csv` is a downloadable user artifact, not committed to public GitHub.
- The private 24,534-row import staging CSV remains local/private and is not included in the public app. Of those rows, 24,312 remain unverified OCR/text candidates; do not describe them as verified.
- Historical 1,757-row CSV is still not recovered. Do not treat 163-row sample as its replacement.
- Signed Android release workflow exists but requires user-created four GitHub Actions secrets (keystore base64/password/alias/key password). No secrets or keystore are present in repo. Do not ask the user to send secrets in chat.

## New work on 2026-12-15
- Added a stress regression test in `tests/core.test.cjs` to feed 24,534 generated rows through the current CSV parser and catalogue normalizer and assert row count, zero invalid rows, ordering boundaries, source metadata, and unverified status.
- Commit: `ef2775ffe50b1de40b31f660593b83ad5abcd482`.
- The stress test is synthetic test data; it does not import the private catalogue or claim device performance.
- GitHub Actions runs triggered by that commit:
  - Android build run `49473204408`, job `152298411160`: queued at 05:43 UTC.
  - Pages deploy run `49473204356`, job `152298411331`: queued at 05:43 UTC.
- Recheck these two runs before claiming success. If stress test fails, inspect the failed test log and correct it before proceeding.
- Phone setup guide updated with the current test count and pending CI status in commit `c929553615a33f5f1a09067ddd2ed30950dafc29`.

## Next tasks
1. Recheck CI runs 49473204408 and 49473204356.
2. If successful, record latest APK artifact and deploy status; if failed, diagnose.
3. Next highest value: perform exact reconciliation of 222 built-in rows against private verified CSV (not by code alone), then actual browser/device import, IndexedDB persistence, offline restart, search, requisition PDF, CSV backup/restore.
4. Keep OCR candidates visibly unverified; never bulk-promote.
5. For signed Android release, owner must create permanent keystore locally, back it up securely, and add four GitHub Actions secrets through repository Settings. Do not put secret values in chat.
6. iPhone remains installable PWA via Safari Add to Home Screen; no native IPA workflow currently exists.
