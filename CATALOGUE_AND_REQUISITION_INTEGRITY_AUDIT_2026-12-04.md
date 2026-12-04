# RADWAN catalogue and requisition integrity audit — 2026-12-04

## Files inspected
- index.html
- tests/core.test.cjs
- tests/release-signing.test.cjs
- package.json
- README.md
- .github/workflows/android-release.yml

## Verified test coverage present in repository
### Catalogue integrity
- CSV parsing: BOM, CRLF, commas, escaped quotes, multiline cells, blank rows, malformed quoting, inconsistent columns, empty/duplicate headers.
- Six-digit IMPA code validation and rejection of malformed codes or blank descriptions.
- Exact duplicate merging preserves provenance and verification status.
- Different descriptions sharing the same six-digit code remain distinct.
- A verified record does not promote a different unverified description with the same code.
- Arabic search normalization handles common letter forms and diacritics; Latin accents/case/whitespace normalization is covered.
- Search spans description/source fields and source-page references.
- Replacing an existing catalogue requires confirmation.
- Import is committed to IndexedDB before in-memory catalogue state is adopted; cancellation, failed writes and zero-valid-row cases are covered.
- Export preserves source/page/unit/verification metadata, UTF-8 BOM, CRLF and CSV escaping; backup round-trip is covered.

### Requisition integrity
- Normalization of headers, codes, quantities and units.
- Local storage corruption and quota/write failures are not silently treated as successful persistence.
- Independent requisition copies clear the copied requisition number without mutating the source.
- History snapshots preserve each distinct change.
- Archive export/import round-trip includes requisitions, all item rows and history snapshots.
- Archive parser rejects invalid codes, orphan history, duplicate headers, malformed history JSON and unknown record types.
- Archive staging does not mutate live records before commit; failed persistence can discard staged state.
- Active requisition persistence avoids advancing the active ID if the collection write fails.

### Build and release safeguards
- Inline application JavaScript syntax is tested.
- Service-worker cache version is asserted by test.
- Release-signing configuration helper has tests for insertion, idempotence, ambiguous Gradle blocks and avoiding overwrite of existing signing configuration.

## Findings / limitations
- This was a source and test-coverage review; no test runner was executed in this audit.
- No application source code or production data was modified.
- Test coverage does not prove browser/device behavior, offline behavior under every browser, or PDF printing quality; those need actual browser/device checks.
- The app's catalogue is intentionally imported from a private authorized CSV per browser/device. It is not embedded in the public repository.
- OCR candidate codes remain unverified unless the row is explicitly marked VISUALLY_CHECKED_AGAINST_SOURCE_PAGE after checking the original page.
- Current main branch contains documentation-only IMPA review additions after the last confirmed Android Debug and Pages runs; those successful runs are not proof that the current HEAD was rebuilt.
- The most recent signed-release workflow inspected had a successful validation job but build-release was skipped; it did not produce a signed APK.

## Next verification sequence
1. Execute npm test against the current main HEAD in GitHub Actions.
2. Execute the Android Debug build and Pages deployment against the same HEAD.
3. If release signing secrets are already configured, manually dispatch the signed-release workflow and verify that build-release actually ran, the APK artifact exists, and apksigner verification succeeded.
4. Perform device/browser acceptance checks for offline launch, catalogue import/search, requisition save/restore, and print-to-PDF.
5. Only then describe the latest source as validated. Do not claim a real-device test without one.
