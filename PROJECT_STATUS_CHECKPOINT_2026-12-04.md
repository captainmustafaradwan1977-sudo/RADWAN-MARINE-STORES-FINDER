# RADWAN project continuation checkpoint — 2026-12-04

## Scope preserved
- Repository: captainmustafaradwan1977-sudo/RADWAN-MARINE-STORES-FINDER, branch main.
- IMPA Edition 5 only; no ISSA dataset.
- Public repository must not contain licensed IMPA source text or private catalogue CSV.
- OCR-derived records remain candidates until individually checked against original source pages.
- No production catalogue import or device data was changed during this checkpoint.

## Repository state checked
- Current main HEAD at checkpoint creation: 0bb62039922d760a84653296f6343b4706db145c.
- Main app files present: index.html, manifest.webmanifest, sw.js, capacitor.config.json, package.json.
- Test suite: tests/core.test.cjs and tests/release-signing.test.cjs.
- package scripts: build copies the web shell to www; test runs node --test tests/*.test.cjs.
- README confirms private authorized CSV import on each browser/device, local IndexedDB persistence, requisition CSV export and print/save-to-PDF flow, and PWA install on Android/iPhone.
- App code and tests were inspected; no runtime code changes were made.

## Workflow verification
- Android Debug workflow run #122: completed successfully on source commit 3845474cef12571c5c32d29e6038572b92d5ba98.
  https://github.com/captainmustafaradwan1977-sudo/RADWAN-MARINE-STORES-FINDER/actions/runs/46661152657
- GitHub Pages deployment run #129: completed successfully on the same source commit.
  https://github.com/captainmustafaradwan1977-sudo/RADWAN-MARINE-STORES-FINDER/actions/runs/46661152571
- Signed Android Release workflow run #5: overall run conclusion was success, but inspection of its jobs shows only the validation job ran; build-release was SKIPPED because this run was triggered by push rather than workflow_dispatch. No signed APK artifact or GitHub Release was produced by run #5.
  https://github.com/captainmustafaradwan1977-sudo/RADWAN-MARINE-STORES-FINDER/actions/runs/46662528368
- The signed-release workflow requires four GitHub Actions secrets (ANDROID_KEYSTORE_BASE64, ANDROID_KEYSTORE_PASSWORD, ANDROID_KEY_ALIAS, ANDROID_KEY_PASSWORD) and only runs its build job on manual workflow_dispatch. Do not request passwords or keystore material in chat.

## Important distinction
- The successful Android run #122 and Pages run #129 were for commit 3845474..., while main HEAD is now 0bb6203... due to later documentation-only IMPA review commits. Do not claim that build/deployment ran for 0bb6203 unless a workflow is run for that exact commit.
- No physical Android device test is confirmed.
- No signed Release APK is currently verified.
- No complete visually verified IMPA catalogue is bundled in the app.

## Next safe steps
1. Keep this source state and all previous reports intact.
2. If the owner has configured the four signing secrets, manually dispatch android-release.yml and verify the build-release job, artifact, APK signature and SHA-256. If not, retain the Debug APK as the available build.
3. Run the regression suite and Pages/Android workflows on the current main HEAD before claiming that the latest docs commits were validated by CI.
4. Continue private catalogue reconciliation and source-page visual verification; do not promote OCR candidates or publish licensed catalogue data.
