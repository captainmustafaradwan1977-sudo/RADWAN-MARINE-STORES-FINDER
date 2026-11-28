# RADWAN MARINE STORES FINDER

Bilingual marine stores finder for shipboard procurement.

## Features
- Search by IMPA code or words found in extracted catalogue-page text.
- Build ship requisitions with vessel, port, department, requisition number, quantities and units.
- Export requisitions to CSV and print / save as PDF.
- Progressive Web App with local IndexedDB storage and offline shell caching.

## Catalogue import
The public app does **not** contain the licensed IMPA book text or a redistributed catalogue database. Import an authorized CSV copy on the device from the **Catalogue** tab.

Expected CSV columns:
- `impa_code`
- `context`
- `source_file`
- `catalogue_page_estimate`

The extraction is OCR-derived candidate data. A six-digit match is not proof that the entry is a valid current IMPA item or description. Check the original licensed guide before ordering.

After import, the catalogue is stored in the browser's IndexedDB on that device. The user only needs to import it once per browser/device unless site data is cleared.

## Deployment and status
GitHub Pages deploys the application shell from the `main` branch using GitHub Actions. A successful deployment confirms the web app shell is published; it does not certify the imported catalogue contents or every search result.

## Privacy
Keep licensed catalogue files in private storage or on the user's device. Do not commit the book's extracted text or private catalogue CSV to this public repository.


## Install on a phone
- **Android (web app):** open the Pages link in Chrome, open the browser menu, and choose **Install app** or **Add to Home screen**.
- **iPhone:** open the Pages link in Safari, tap **Share**, then **Add to Home Screen**.
- The Android APK build is available from the repository's **Actions → Build Android APK** run as a downloadable workflow artifact after a successful build.

## QR code
Open the deployed Pages URL:
https://captainmustafaradwan1977-sudo.github.io/RADWAN-MARINE-STORES-FINDER/

## Important data note
The app shell can be installed and used offline, but the private IMPA candidate CSV is intentionally not published in this public repository. Import the supplied private CSV once on each browser/device. Browser storage is device-specific; clearing site data removes the imported catalogue.
