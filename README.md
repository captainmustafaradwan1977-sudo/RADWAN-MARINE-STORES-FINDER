# RADWAN MARINE STORES FINDER

Bilingual marine stores finder for shipboard procurement.

## Features
- Search by IMPA code or words in catalogue item descriptions.
- A built-in starter catalogue of 222 source-checked entries is loaded automatically on first launch and cached locally for offline use.
- Import an authorized private IMPA Edition 5 CSV to merge additional entries into the catalogue stored on that device.
- Search results distinguish visually checked records from unverified OCR/text candidates.
- Build ship requisitions with vessel, port, department, requisition number, quantities and units.
- Save requisitions locally, export CSV, and print / save as PDF.
- Progressive Web App with local IndexedDB storage and offline shell caching.

## Catalogue scope and accuracy
**The built-in 222 entries are a starter subset, not the complete IMPA Edition 5 catalogue.** The app must not be described as containing all IMPA items until the full structured catalogue has been validated and integrated.

The public repository intentionally does not contain the licensed IMPA book text or the user's private catalogue database. To expand the catalogue, import an authorized private CSV copy from the **Catalogue** tab. The imported catalogue is stored in this browser/device's IndexedDB.

Supported private CSV schema:
- Required: `impa_code` plus at least one of `context` or `item_name`.
- Optional metadata: `source_file`, `catalogue_page_estimate` (or `catalogue_page` / `printed_page`), `pdf_page`, `unit`, and `verification_status`.
- Rows marked `VISUALLY_CHECKED_AGAINST_SOURCE_PAGE` or `VISUALLY_VERIFIED` are labelled as visually checked; all other rows remain unverified candidates.

The full text/OCR extraction across the 1,476-page Edition 5 inventory is a discovery source, not a trusted item database. Six-digit matches can be index references, part numbers, dimensions, conversion values or OCR errors. Never promote OCR-only candidates to visually verified records. Check exact code, item description, size/specification, unit and source-page provenance before ordering.

Import merges with the catalogue already stored on that device after a confirmation prompt. Exact code-and-description duplicates are combined; different descriptions/specifications are retained as separate entries. Export a catalogue CSV backup first if you need a portable copy of local data. Browser storage is device-specific; clearing site data removes the imported catalogue.

## Deployment and status
GitHub Pages deploys the application shell from the `main` branch using GitHub Actions. A successful deployment confirms that the web app shell is published; it does not certify complete catalogue coverage or every search result.

The Android workflow currently produces a **debug APK** for sideload testing, not a signed production release. Physical-device acceptance testing must be recorded separately. iPhone support is currently the installable PWA (Safari → Share → Add to Home Screen); no native iOS IPA is provided.

## Privacy
Keep licensed catalogue files in private storage or on the user's device. Do not commit the book's extracted text or private catalogue CSV to this public repository.

## Phone setup guide
- [Bilingual Arabic/English phone setup guide](PHONE_SETUP_GUIDE_AR_EN.md)
- [Bilingual Android release-signing guide](ANDROID_RELEASE_SIGNING_AR_EN.md)

## Install on a phone
- **Android (web app):** open the Pages link in Chrome, open the browser menu, and choose **Install app** or **Add to Home screen**.
- **iPhone:** open the Pages link in Safari, tap **Share**, then **Add to Home Screen**.
- The Android debug APK is available from the repository's **Actions → Build Android APK** run as a downloadable workflow artifact after a successful build.

## Web app
https://captainmustafaradwan1977-sudo.github.io/RADWAN-MARINE-STORES-FINDER/
