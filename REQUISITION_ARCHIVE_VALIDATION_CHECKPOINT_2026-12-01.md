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

## Final Android verification for this checkpoint
- Android workflow run 46599771913 completed successfully for source commit a5e93995eb28451c5e2dee085172f691cd87e819.
- All workflow steps completed, including the 41-test regression suite, Gradle assembleDebug and artifact upload.
- Artifact ID: 15463466216; archive size 3,767,700 bytes; archive SHA-256 a71687aec93d393ecbb693151ca59cd6872ab8e43b3b965ec87925037edcb1bb.
- Downloaded and inspected archive: exactly one entry, app-debug.apk (4,128,518 bytes).
- APK SHA-256: fb5f148beeabe0244de843e31591192dc323fcac77dfc6150da5d79c904196b8.
- Static archive inspection confirms assets/public/index.html (41,101 characters), manifest.webmanifest, sw.js, AndroidManifest.xml and classes.dex. The embedded HTML includes the catalogue importer and requisition archive parser.
- No IMPA catalogue data file was found in the APK. This remains a Debug APK, not a signed Release build; no physical-device installation/runtime test is claimed.
- Pages deployment run 46599771850 also completed successfully for the same source commit.
- Main was advanced afterward by this documentation-only checkpoint update; application source and tests remain at a5e93995eb28451c5e2dee085172f691cd87e819.

## Archive restore atomicity hardening — 2026-12-01
- Source change commit: d70865f5cdaad646f433544ae3ad68fbadf74960.
- `persistActiveRequisition(saveActiveId=true)` now supports saving the requisition collection without writing the active-ID key. Archive import uses `persistActiveRequisition(false)`, so a successful collection write is not followed by a redundant active-ID write that could fail independently.
- Regression tests in commit 21862a5e8b1c0fb5a2610a2d4dc45fe88bf0bf21 cover archive collection-only commit, normal two-key save behavior, and no active-ID write when the collection write fails.
- Test suite now contains 48 test cases. The new Android and Pages workflows for commit 21862a5e8b1c0fb5a2610a2d4dc45fe88bf0bf21 were triggered; at checkpoint creation they had not yet been confirmed complete. Do not treat them as successful until final workflow status is checked.
- The previous confirmed APK (artifact 15463466216, run 46599771913) remains the rollback reference.

## Follow-up test harness correction — 2026-12-01
- The first CI attempt for the three new persistence tests (run 46613587864, commit 21862a5e8b1c0fb5a2610a2d4dc45fe88bf0bf21) failed only in the new test harness: the isolated VM sandbox did not define the requisitionSnapshot helper. The 45 preceding tests passed.
- Added the missing test-only helper in commit 849be5261d4d6c0f00fe0bfa87546af3fa980d97. No application behavior change was made in this correction.
- For the corrected commit, both Pages and Android workflows passed their regression-test step. At the time this note was written, Android Gradle build and Pages deployment were still running; final success and APK upload must be checked separately.

## Rollback-safe archive restore and Android artifact verified — 2026-12-01
- Final source HEAD before this checkpoint: 0c9f887fa0cec88cdbda421ba19ee5fd6279a095.
- Archive restore now stages a deep-copied requisition collection with the current form/header and basket applied to the active requisition, then writes the staged collection once. The live in-memory collection is swapped only after storage confirms success. If storage fails, the existing collection remains unchanged. Existing history is retained and an update event is recorded only when the active requisition differs.
- Added regression coverage for staged import leaving live state unchanged before commit, rollback behavior after simulated write failure, and full inline application JavaScript syntax. Current test file contains 51 test cases.
- Verified Android workflow run 46614976243 completed successfully for HEAD 0c9f887fa0cec88cdbda421ba19ee5fd6279a095. All workflow steps passed: regression tests, Capacitor sync, Gradle assembleDebug, APK upload.
- Verified GitHub Pages deployment run 46614976289 completed successfully for the same HEAD.
- Android artifact: ID 15470520725, RADWAN-MARINE-STORES-FINDER-Android-APK, ZIP size 3,767,828 bytes, ZIP SHA-256 b88130339849358ed4aef92178b936d2605e439d22c975f082b9bdfdb2995d5d, expiry 2027-03-01T09:17:26Z. Artifact contains one app-debug.apk (4,128,726 bytes). Extracted APK ZIP inspection confirms AndroidManifest.xml, six DEX files, and packaged assets/public/index.html, manifest.webmanifest, sw.js, and icon.
- Capacitor config declares application ID com.radwan.marinestoresfinder, app name RADWAN MARINE STORES FINDER. This was read from source config; the binary manifest package ID has not yet been independently decoded in this environment.
- Extracted APK SHA-256: 9ad1c6f8be8fdc7f902e7dcdcbed61c74b72272dd568f26e0f1853760ba1ceb2.
- No physical Android device installation/runtime test has been performed. Artifact is a debug APK, not a signed release build. Keep the previous successful APK as rollback until the user tests this one on-device.
- The latest test suite also checks complete inline JavaScript syntax, which caught and prevented a malformed helper line break from shipping.

## Private IMPA candidate CSV recovered and prepared — 2026-12-01
- Recovered the existing private Library file RADWAN_IMPA_PRIVATE_CATALOGUE_IMPORT.csv (6,028,672 bytes) without asking the user to re-upload it.
- Audited its actual contents: 24,312 rows, 24,312 unique six-digit codes, all rows have non-empty context, 107 distinct source-file labels, 1,847 distinct page-estimate values, and 24 rows have context shorter than 15 characters. It contains OCR/text-derived candidate records, not visually verified catalogue entries; source file has no verification_status column.
- Created a separate device-import copy at /mnt/data/RADWAN_IMPA_CANDIDATES_UNVERIFIED.csv. Original Library file remains untouched. The copy preserves every original field and adds verification_status=UNVERIFIED_CANDIDATE to every row. Validation after writing confirms 24,312 rows, unique six-digit codes, non-empty contexts, and all rows explicitly unverified.
- Private import CSV size 6,563,557 bytes; SHA-256 c7d1cfe8d6e89bbf8e9be662172cb8a55199aee373c2432356af9aa77f856d41. Do not commit this file or the source catalogue data to the public GitHub repository.
- The app importer explicitly accepts impa_code plus context/item_name, supports catalogue_page_estimate and source_file, and only labels rows visually checked when the status is VISUALLY_CHECKED_AGAINST_SOURCE_PAGE or VISUALLY_VERIFIED. Therefore this prepared CSV will import as unverified candidates and will not falsely promote OCR text to verified status.
- Remaining data-quality work: continue source-page visual verification for candidate rows; especially short/noisy OCR contexts and ambiguous tables. Do not represent the 24,312 candidates as an authoritative or complete verified IMPA catalogue.

## Import parser validation and user-facing assets — 2026-12-01
- Ran the current app's CSV parser and normalizeCatalogueRows logic against the prepared 24,312-row private candidate CSV. Result: 24,312 parsed rows, 24,312 normalized entries, zero invalid rows, 24,312 unique codes, zero visually verified, and all 24,312 correctly remain UNVERIFIED_CANDIDATE. Leading-zero codes are preserved as strings.
- Confirmed the app parser handles UTF-8 BOM and CRLF in this actual file; its expected required fields are present.
- Generated a QR PNG for the verified deployed Pages URL and decoded it with a QR detector; the decoded destination exactly matches the live app URL.
- Generated a separate maritime cover/banner image for the app's presentation assets. These are delivered as downloadable assets but have not yet been committed or wired into the app shell.
- APK was extracted from the verified Actions artifact and copied to /mnt/data/RADWAN-MARINE-STORES-FINDER-debug.apk. Its SHA-256 is 9ad1c6f8be8fdc7f902e7dcdcbed61c74b72272dd568f26e0f1853760ba1ceb2.
- Candidate CSV is private and remains outside the public repository. The user should import it from the app's Catalogue tab on each device/browser; browser storage is device-specific.

## Final local artifact and candidate-file inspection — 2026-12-01 10:31Z
- Confirmed the downloadable APK exists in the active workspace and is a readable ZIP/APK. It contains AndroidManifest.xml, classes.dex through classes6.dex, assets/capacitor.config.json, and the built web payload assets/public/index.html, manifest.webmanifest, sw.js, and icon.svg.
- APK size 4,128,726 bytes; SHA-256 9ad1c6f8be8fdc7f902e7dcdcbed61c74b72272dd568f26e0f1853760ba1ceb2. Embedded Capacitor config says appId com.radwan.marinestoresfinder, appName RADWAN MARINE STORES FINDER, webDir www. This is inspection of the archive and embedded config; no physical-device installation test.
- Rechecked the candidate CSV from the actual workspace: 24,312 data rows, 24,312 distinct six-digit codes, all contexts non-empty, all statuses UNVERIFIED_CANDIDATE, 107 source_file labels, 24 short contexts under 15 characters, zero duplicate (code + normalized context) pairs. File size 6,563,557 bytes; SHA-256 c7d1cfe8d6e89bbf8e9be662172cb8a55199aee373c2432356af9aa77f856d41.
- The CSV header is impa_code, context, source_file, catalogue_page_estimate, verification_status; this matches the application's required import fields and supported metadata aliases. Import normalizer preserves source/page metadata and only recognizes VISUALLY_CHECKED_AGAINST_SOURCE_PAGE / VISUALLY_VERIFIED as visually checked. Therefore this dataset imports as unverified candidates.
- No private catalogue data was committed to GitHub. Current public repo main HEAD remains the documentation checkpoint; app source changes are those already tested in Android workflow 46614976243 and Pages workflow 46614976289.

## Full-size candidate import and backup round-trip test — 2026-12-01
- Re-executed the application's CSV parser and catalogue normalizer logic against the prepared 24,312-row private CSV in the local runtime.
- Result: 24,312 parsed rows -> 24,312 normalized entries; 0 invalid rows; 24,312 unique six-digit codes; 0 visually checked; 24,312 UNVERIFIED_CANDIDATE; 0 missing contexts; source filename and catalogue page metadata present on every normalized entry.
- Ran application-style catalogue CSV serialization followed by parse + normalize: all 24,312 rows returned; no invalid rows; first and last code preserved; every row remained UNVERIFIED_CANDIDATE.
- Additional edge-case round-trip covered commas, embedded quotes, and a newline in description; exact duplicate context merged provenance/page values, and visual verification propagated only across the exact same code+description group.
- Existing repository regression suite remains 51 test cases. The successful Android build run 46614976243 and successful Pages deployment run 46614976289 both correspond to app-source commit 0c9f887fa0cec88cdbda421ba19ee5fd6279a095. The later HEAD 516361fbf508bb707d7ce876b504c15f08cfc2a8 only adds project checkpoint documentation; no app source changed after those successful builds.
- Current verified main HEAD after this checkpoint: 516361fbf508bb707d7ce876b504c15f08cfc2a8.

## Offline shell review — 2026-12-01
- Reviewed sw.js and manifest.webmanifest at current main HEAD. Service worker precaches the app shell (root, index.html, manifest, icon), uses cache-first for same-origin GET assets, falls back to cached index.html for offline navigation, and removes older cache versions under the radwan-marine- prefix on activation.
- Current cache key is radwan-marine-v26. IMPA CSV is intentionally not part of the public static cache; catalogue records are stored separately in device IndexedDB after manual import.
- PWA manifest uses standalone display, portrait orientation, and an SVG icon. This supports installable PWA shell behavior; physical offline behavior still requires device/browser testing after initial visit and catalogue import.
- Android and Pages workflows remain completed successfully for app source commit 0c9f887fa0cec88cdbda421ba19ee5fd6279a095. No source code was changed during this review.

## Bilingual phone setup guide added — 2026-12-01
- Added and verified PHONE_SETUP_GUIDE_AR_EN.md at commit 7b71776b4e8e0e76f5014dfa3c25a1553d180fa7.
- Guide covers Android PWA install, Android debug APK artifact retrieval and installation caveat, iPhone Safari Add to Home Screen, importing the private candidate CSV, unverified-candidate warnings, requisition creation, browser print-to-PDF, offline preparation, and backup/export.
- Documentation-only change. Last verified Android APK artifact remains run 46614976243 / artifact 15470520725 (debug APK); Pages deployment remains run 46614976289. Both workflows succeeded for app source commit 0c9f887fa0cec88cdbda421ba19ee5fd6279a095. No claim that the later documentation-only HEAD was rebuilt into a new APK.
- Latest main HEAD after guide addition: 7b71776b4e8e0e76f5014dfa3c25a1553d180fa7.

## Final README navigation and APK embedded-script check — 2026-12-01
- README now links directly to PHONE_SETUP_GUIDE_AR_EN.md. Verified both files on main; documentation-only change committed as 369735123ece49355c124ed9e184ffe05ef765da.
- Extracted assets/public/index.html from the APK artifact in the active runtime and ran Node's syntax checker against the embedded inline JavaScript. Syntax check passed. The APK embeds Capacitor appId com.radwan.marinestoresfinder and appName RADWAN MARINE STORES FINDER.
- The APK is a debug build; no physical phone install/runtime/offline test is claimed. Binary AndroidManifest package decoding was not independently performed.
- Current public main HEAD at time of this checkpoint: 369735123ece49355c124ed9e184ffe05ef765da. The latest source-code build/deploy validation remains run 46614976243 / 46614976289 for source commit 0c9f887fa0cec88cdbda421ba19ee5fd6279a095. Later commits changed documentation/checkpoints only, not app source.

## Android release-signing pipeline hardened and regression-tested — 2026-12-01
- Added a separate signed Android Release workflow at .github/workflows/android-release.yml. It runs regression validation on push changes to the workflow; the actual Release build runs only on manual workflow_dispatch after validation. It requires four GitHub Actions secrets: ANDROID_KEYSTORE_BASE64, ANDROID_KEYSTORE_PASSWORD, ANDROID_KEY_ALIAS, ANDROID_KEY_PASSWORD.
- Added ANDROID_RELEASE_SIGNING_AR_EN.md with bilingual, security-conscious instructions to create one permanent keystore locally, back it up securely, and add the four secrets in GitHub Settings. No keystore or signing secret was added to the repository or chat.
- Extracted release signing Gradle configuration into scripts/configure-android-release-signing.cjs and added tests/release-signing.test.cjs for insertion, release-only binding, idempotency, malformed/ambiguous Gradle blocks, and refusing to overwrite an existing signing configuration.
- Updated android-release workflow to use the tested helper instead of embedded Python/regex. The helper is included in npm test (test glob tests/*.test.cjs).
- Verified release-workflow validation run 46662528368 completed success on source/workflow commit 01e851bca2cf44e0263b47b26f985392cd2b3e2f: 55 tests passed, 0 failed. build-release was correctly skipped because this was a push event, not manual dispatch. This is NOT a signed Release APK and no signed artifact was produced.
- Verified debug Android workflow run 46661152657 succeeded for app source commit 3845474cef12571c5c32d29e6038572b92d5ba98; Pages deployment run 46661152571 also succeeded for that same commit. Both included the added signing helper tests.
- Debug APK artifact ID 15493129888, artifact name RADWAN-MARINE-STORES-FINDER-Android-APK, ZIP size 3,767,825 bytes, SHA-256 3c9ac23ba80d0d6750a01f214d4566ea779ff2b89745f79df298ca1ac1a4c119, expires 2027-03-01T13:53:12Z. It is still a Debug APK, not Release.
- README now links to both PHONE_SETUP_GUIDE_AR_EN.md and ANDROID_RELEASE_SIGNING_AR_EN.md.
- Latest public main HEAD at checkpoint time: 05dba0f61f41924f5110409181fa8822c0ded8e0. Changes after the validated 01e851... commit are documentation/checkpoint updates; no app source behavior changed.
- Remaining gating item for signed Release: repository owner must create and securely add the four signing secrets, then manually run Actions → Build signed Android Release APK → Run workflow. Do not ask the user to paste secrets into chat.

## IMPA 401–450 private candidate reconciliation — 2026-12-01
- Re-audited the private Library file RADWAN_IMPA_PRIVATE_CATALOGUE_IMPORT.csv locally; the original 24,312-row CSV was not modified.
- Whole-file structural checks: 24,312 rows, 24,312 unique code strings, every code six digits, no blank context/source/page fields, 107 source-file labels. These checks do not prove visual correctness.
- 1,289 records are associated with IMPA Edition 5-401-450.pdf, including multi-source references; all 1,289 codes are unique within this subset.
- Primary-page triage: 683 item-page candidates (logical pages 401–412 and 417–449), 543 section/index/reference cases (pp.413–416), and 63 cross-reference cases whose first page estimate is outside the target item-page range. Page 450 has no candidate row in the private import, consistent with its explanatory-reference role in the prior review.
- Created a separate private file RADWAN_IMPA_401-450_REVIEW_TRIAGE_PRIVATE.csv (1,289 rows) with triage labels and verification_status=UNVERIFIED_CANDIDATE. It is not in the public GitHub repository.
- Updated IMPA_401-450_SOURCE_REVIEW_CHECKPOINT.md in commit 55d0770de13924a74e777c7c3a9122e199e9c0fe to preserve this non-sensitive reconciliation summary only.
- The original source PDF is not currently accessible in this working turn, so no new visual verification was performed. Existing visual review record for pp.445–447 and pending merchant-flag matrix remain unchanged. No candidate was promoted to visually verified.
- Current public main HEAD at time of this update: 55d0770de13924a74e777c7c3a9122e199e9c0fe. No app source or licensed catalogue data changed.

## Page-level candidate distribution added — 2026-12-01
- Added a page-by-page primary-page count table for logical pages 401–450 to IMPA_401-450_SOURCE_REVIEW_CHECKPOINT.md in commit bcb89dc06d649144ba1b6814e1897b6ec88a10b0.
- The table explicitly marks the absence of first-page candidate references on pages 401, 411, 412 and 450 as an extraction coverage gap, not proof that no products exist on those pages.
- The 109-row cluster on page 446 is flagged for careful visual review. The 543 primary-page references on pp.414–416 remain an index/section-reference queue.
- All records remain UNVERIFIED_CANDIDATE. No production CSV, app source, or public catalogue data changed.
- The private 1,289-row review-triage CSV remains available separately; it is not uploaded to the public repository.
