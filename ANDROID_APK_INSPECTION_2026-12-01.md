# RADWAN — Android APK inspection addendum
Date: 2026-12-01

This addendum supplements PROJECT_STATUS_CHECKPOINT_2026-12-01.md. It does not replace prior checkpoints or modify application data.

## Exact artifact inspection completed
- Source commit built: 18e7ef78136eeae79e1c9835fd658acc9e5518b0.
- GitHub Actions run: 46597132022 (Build Android APK), successful.
- Artifact ID: 15461922786.
- Downloaded artifact archive: RADWAN-Android-run-46597132022.zip.
- ZIP size: 3,767,697 bytes.
- ZIP SHA-256: 934bde7dda6e331d3964fd78379b74ab9c2a27a36335f6fbf363e7c88adca714.
- ZIP contains exactly app-debug.apk, size 4,128,518 bytes.
- Extracted APK path in working session: /mnt/data/radwan_apk_inspect/app-debug.apk
- APK SHA-256: 8ea428e0e7c4bd3d8f6f852827817a6a8b7cf2169b963e0fb0938a63d7d154c5.
- APK archive inspection confirms assets/public/index.html, manifest.webmanifest, sw.js, icon.svg, Cordova compatibility assets, AndroidManifest.xml and classes.dex are present.
- Embedded app HTML length: 41,101 characters; one inline script block; IndexedDB catalogue storage logic, catalogue import logic, visually-checked status labels, browser print flow and service-worker registration are present.
- APK contains no IMPA CSV/JSON/SQLite catalogue data files. Catalogue must still be imported from an authorized private CSV on each browser/device.
- This is app-debug.apk (Debug build), not a signed production Release APK.
- No physical Android installation/runtime validation was performed. APK static archive inspection is not equivalent to a device test.

## Current verified state
- 37 automated tests passed, 0 failed on the source commit.
- Android workflow and GitHub Pages deployment both succeeded for source commit 18e7ef78136eeae79e1c9835fd658acc9e5518b0.
- Main was subsequently advanced by checkpoint-only commit 73568e29fece474f8ba43b027ad5b2b37d28fb3e. No application source files were changed by that checkpoint commit.

## Safe next steps
1. Keep this exact Debug APK as a reference/rollback artifact; do not describe it as production.
2. Review and test CSV import transaction safety (bad rows, interrupted imports, duplicate records, rollback) before changing import code.
3. Review IndexedDB persistence and archive restore conflict handling with regression tests.
4. Only prepare a signed Release build after the user securely configures Android signing credentials; never ask them to paste private signing passwords into chat.
5. Arrange physical-device install, offline launch, import/search/requisition/export/restore testing.
6. Continue private IMPA data validation with source-page provenance; no catalogue database is bundled in this APK and no licensed catalogue content is to be committed to public GitHub.
