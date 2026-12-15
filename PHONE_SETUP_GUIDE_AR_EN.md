# RADWAN MARINE STORES FINDER — Phone Setup Guide
# دليل إعداد تطبيق ردوان على الهاتف

## 1. Open or install the app | فتح التطبيق أو تثبيته

Live web app:
https://captainmustafaradwan1977-sudo.github.io/RADWAN-MARINE-STORES-FINDER/

Android PWA:
1. Open the link in Chrome.
2. Open the browser menu.
3. Choose **Install app** or **Add to Home screen**.

Android APK:
- The current GitHub Actions build is a **debug APK**, not a signed release.
- Download the APK artifact from the successful Build Android APK workflow run:
  https://github.com/captainmustafaradwan1977-sudo/RADWAN-MARINE-STORES-FINDER/actions/runs/48964778692
- Extract the APK from the downloaded artifact ZIP, then open it on the Android device and follow Android's installation prompts. Android may require permission to install apps from that source.
- This build has passed the automated build and regression workflow, but has not yet been physically installed and tested on the user's phone.

iPhone:
1. Open the live link in Safari.
2. Tap **Share**.
3. Choose **Add to Home Screen**.
4. This is a PWA installation, not a native iOS IPA.

## 2. Import the private catalogue | استيراد كتالوج IMPA الخاص

1. Save the consolidated verified file `RADWAN_IMPA_VERIFIED_IMPORT_222.csv` to the phone. Use the download link supplied in the ChatGPT project conversation.
2. Open RADWAN and select the **Catalogue** tab.
3. Choose the CSV file and wait for the import confirmation.
4. Do not clear browser/site storage after import unless you have an exported backup.

Important:
- The supplied `RADWAN_IMPA_VERIFIED_IMPORT_222.csv` contains 222 rows and 222 unique IMPA codes, consolidated from two visually checked sources: 59 rows from `IMPA Edition 5-1-50.pdf` (printed pages 15-4 and 15-8, among the checked source pages) and 163 rows from `IMPA Edition 5-1001-1050.pdf` (catalogue pages 1012–1016; printed pages 73-2 to 73-6). Both sources carry explicit visual-verification status. Size and finish are retained in descriptions where present, and source/page/status fields are preserved. This is still a limited sample, not the full IMPA catalogue, and is not bundled in the public app.
- A separate 24,312-row extraction dataset consists of OCR/text-derived candidates labelled `UNVERIFIED_CANDIDATE`; do not import or relabel it as verified for normal ordering.
- These are not a verified or authoritative IMPA catalogue. Check the original IMPA page before ordering.
- Import the file separately on each phone/browser. The catalogue is not synchronized between devices and is not embedded in the public APK/PWA.
- The app import merges the imported CSV into the catalogue already stored on that device after confirmation. Exact code-and-description duplicates are combined; different descriptions/specifications are retained as separate entries. Export a catalogue CSV backup first as a precaution. The import is stored only in that browser/device and does not sync to another phone.

## 3. Search and create a requisition | البحث وإنشاء طلبية

1. Search by six-digit IMPA code or words from the description.
2. Check the result status. Candidate results are marked unverified and require confirmation before adding them to a requisition.
3. Add the item, then enter quantity and unit.
4. Complete vessel, port, department and requisition number.
5. Save/export the requisition archive periodically to protect your work.

## 4. Save or print a requisition as PDF | حفظ الطلبية بصيغة PDF

1. Open the requisition/print view in the app.
2. Choose the browser or Android print option.
3. Select **Save as PDF** if offered by the device.
4. Choose a folder and save the PDF.

PDF generation uses the device/browser print-to-PDF flow; it is not a server-generated PDF.

## 5. Offline use and backups | العمل دون إنترنت والنسخ الاحتياطي

- Open the app online at least once so the service worker can cache the app shell.
- Import the private catalogue while online or after the CSV has been saved locally on the device.
- After the first successful cache and import, the app shell and local catalogue are designed for offline use. Confirm offline behavior on the actual phone before relying on it at sea.
- Export the catalogue CSV and requisition archive regularly. Store backups somewhere separate from the phone.
- Clearing browser/site data can remove the local catalogue and requisitions.

## Current verification status | حالة التحقق الحالية

- Automated regression tests: 73 test cases are defined across core application and release-signing helpers. The 24,534-row synthetic import stress test is included; its corrected CI run is pending.
- Android debug APK build: successful on commit `5616572eedba39c0c526ecdc88bb4bf4d7b432e5`; workflow run `48964778692`; artifact ID `16612676854` (5,853,082 bytes).
- GitHub Pages deployment: successful on the same application source commit; workflow run `48964778705`.
- APK archive inspected; embedded Capacitor app ID: `com.radwan.marinestoresfinder`.
- Physical Android installation/runtime and offline device tests: not yet completed.
- Signed Android release APK and native iOS IPA: not yet available.
