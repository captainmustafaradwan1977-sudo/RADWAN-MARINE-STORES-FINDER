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
