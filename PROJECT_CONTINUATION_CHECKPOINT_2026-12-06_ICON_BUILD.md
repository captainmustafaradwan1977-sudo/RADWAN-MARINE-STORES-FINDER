# RADWAN continuation checkpoint — 2026-12-06 (icon/build workflow)

## Confirmed repository state
- Default branch: main.
- Current change commit: 422b96fa6d8ba0484a4f78b364b8b1872062f64c.
- Updated `.github/workflows/android-apk.yml` so a change to `scripts/generate-icons.cjs` triggers the Android APK build. Previously the Pages workflow watched this script, but the Android APK workflow push-path filter did not.
- Existing source includes:
  - `icon.svg`
  - manifest references `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, and `icon.svg`
  - `index.html` references `apple-touch-icon.png` and `icon-192.png`
  - `scripts/generate-icons.cjs` creates those four web PNG assets and native `assets/icon-only.png` and `assets/splash.png`
  - `package.json` build script copies `index.html`, manifest, service worker, SVG to `www`, then runs the icon generator into `www`.
- The APK workflow runs tests, prepares assets, creates/syncs Capacitor Android, generates native launcher/splash resources, builds debug APK and uploads it as an artifact.
- Current workflow run: https://github.com/github/actions/runs/47631581562 (run ID 47631581562), commit 422b96fa6d8ba0484a4f78b364b8b1872062f64c.
- At checkpoint time, regression tests completed successfully; Android SDK setup was still in progress. No success claim for the full APK build yet.

## Important qualifications
- No PNG binary files are committed in the repository root; they are generated during the build into `www` and native `assets`.
- The workflow path-filter fix is committed, but the run must finish successfully before calling the new APK validated.
- This is still the debug APK workflow. The separate signed release workflow requires configured GitHub Actions signing secrets and a manual dispatch.
- Do not add OCR-only IMPA candidates to the public repository or production catalogue. No catalogue data was imported in this change.
- No earlier completed IMPA page review was repeated.

## Follow-up result — Android APK run completed
- Run 47631581562 completed with conclusion SUCCESS on commit 422b96fa6d8ba0484a4f78b364b8b1872062f64c.
- All steps passed, including regression tests, web asset preparation, Capacitor project creation/sync, native launcher and splash generation, debug APK build, and artifact upload.
- Artifact: RADWAN-MARINE-STORES-FINDER-Android-APK; 5,645,851 bytes; artifact ID 15980286491; not expired at verification; expires 2027-03-06T09:09:17Z.
- SHA-256: 8a7dd088a7cbd572d451315aef1552b7ecf9c032c2a7f8062ac1e271cce62c7d.
- This is a DEBUG APK artifact, not a signed release APK. Artifact download is through GitHub Actions and may require GitHub sign-in.
- No Pages deployment was triggered for commit 422b96fa because the commit only changed the Android workflow and checkpoint docs; latest successful Pages deployment visible at audit time was run 47620356236 on commit f4c0c7dfdeca9bb7e267305a2643a54064793169.

## Offline cache refresh change — 2026-12-06
- Updated `sw.js` cache key from `radwan-marine-v28` to `radwan-marine-v29` so existing installations fetch the newly generated PNG icons and current web assets on activation.
- Commit: f7969858a6a51a1e0a8bc3ba3d12dbd29ba7f3ec.
- GitHub Actions automatically queued:
  - Pages deployment run 47632139217: https://github.com/captainmustafaradwan1977-sudo/RADWAN-MARINE-STORES-FINDER/actions/runs/47632139217
  - Android debug build run 47632139174: https://github.com/captainmustafaradwan1977-sudo/RADWAN-MARINE-STORES-FINDER/actions/runs/47632139174
- At checkpoint time, Pages was waiting and APK build was queued; neither new run is yet confirmed successful.
- Previous debug APK run 47631581562 succeeded; do not confuse its artifact with a build from this newer service-worker commit.

## Cache-version regression test correction — 2026-12-06
- The v29 service-worker update correctly triggered workflows, but both workflows failed at the existing core regression test because it still asserted the old v28 cache constant.
- Corrected `tests/core.test.cjs` to expect `radwan-marine-v29`.
- Test correction commit: ba3f0a15c6e198ee4ea47395c2730c878b0ba4e7.
- New Pages deployment run 47632741160 and Android build run 47632741126 were queued for the corrected commit; their outcomes were not yet confirmed at checkpoint time.
- The previous v29-only commit did not deploy and must not be treated as live.

## Verified 163-row private starter import prepared — 2026-12-06
- Source file in user Library: `RADWAN_IMPA_VISUALLY_VERIFIED_PIPE_SAMPLE.csv`.
- Source audit confirmed 163 rows, 163 unique six-digit IMPA codes, no duplicate codes, all statuses `VISUALLY_VERIFIED`, and non-empty item names.
- Prepared a device-import-ready CSV snapshot in the conversation output: `RADWAN_IMPA_VERIFIED_IMPORT_163.csv` (163 rows). Schema uses `impa_code, context, source_file, catalogue_page, printed_page, unit, verification_status`.
- The `context` field combines item name + size + finish, because the current app importer stores the description/context field and otherwise would discard separate size and finish columns.
- All source records and page metadata are retained. The file remains private; it was not committed to the public repository and was not imported into any user's device.
- The dataset is only a small verified pipe-fitting sample from IMPA Edition 5-1001-1050, catalogue pages 1012–1016 / printed pages 73-2 to 73-6. It is not a complete IMPA catalogue.
- Current app importer accepts `impa_code` plus `context` or `item_name`, and recognizes `VISUALLY_VERIFIED`; it displays visually checked status after import.
- During import, app prompts user to attest verified rows were individually checked against the original source; the user must confirm this prompt.
