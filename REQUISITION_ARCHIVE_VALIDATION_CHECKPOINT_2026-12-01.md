# RADWAN — Requisition archive validation checkpoint
Date: 2026-12-01

This checkpoint supplements the existing project checkpoints. It preserves all earlier work and does not replace them.

## Source state
- Main commit: a5e93995eb28451c5e2dee085172f691cd87e819.
- The previous verified source and Android Debug APK artifact remain available as rollback references.
- Application runtime files were not changed in this checkpoint series; changes were limited to regression tests and project documentation.

## Added regression coverage
Catalogue import tests now cover:
- adopting normalized entries only after the IndexedDB write succeeds;
- cancellation without replacing the current in-memory catalogue;
- quota/write failure without adopting uncommitted entries;
- rejecting CSV input with no valid six-digit IMPA codes before writing.

Requisition archive tests now cover:
- duplicate requisition header IDs rejected;
- legacy requisitions without history receive an explicit imported-history event;
- malformed serialized history and unknown record types rejected;
- imported requisitions receive fresh independent local IDs.

The initial catalogue-import test attempt failed because the test fixtures encoded literal backslash-n instead of CSV line breaks. The fixtures were corrected in commit 5f6ac1cebc6ff0f67598e1fce10bbf0384875f20. The Android workflow for that corrected commit completed successfully; Pages deployment also completed successfully.

## Latest workflow for this checkpoint
- Commit: a5e93995eb28451c5e2dee085172f691cd87e819.
- Android workflow run: 46599771913 — at checkpoint time the core regression-test step, Android SDK setup, Capacitor install, web asset preparation, Android project creation and Capacitor sync had succeeded; Gradle Debug APK build was still running. No success claim is made for this run until GitHub reports completion and artifact upload.
- Pages deployment run: 46599771850 — completed successfully, including regression tests and deployment.
- Live PWA: https://captainmustafaradwan1977-sudo.github.io/RADWAN-MARINE-STORES-FINDER/

## Remaining safeguards
- Verify final Android workflow conclusion and APK artifact upload before replacing the previous known-good APK.
- Inspect the new APK archive and compare its embedded app version/HTML to this source commit.
- Physical Android installation and offline runtime testing remain unverified.
- No signed Release build has been produced.
- Licensed IMPA catalogue data remains excluded from the public repository and APK; authorized private CSV import is still required.
