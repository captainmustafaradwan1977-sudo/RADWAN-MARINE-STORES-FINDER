# RADWAN MARINE STORES FINDER — SESSION RESUME CHECKPOINT
Date: 2026-11-28

## User-approved scope (do not change)
- IMPA Edition 5 only; do NOT add ISSA.
- Ship requisition with vessel, port, department, requisition number, item descriptions, quantities and units.
- Save/print requisition as PDF; export CSV.
- Arabic and English UI.
- Offline-capable; catalogue data should be stored locally/bundled.
- Android and iPhone support. Current iPhone route is an installable PWA; no native IPA is built.
- Final direct APK/download link and QR only after verifying the exact build and destination.

## Repository and deployed app
- Repository: https://github.com/captainmustafaradwan1977-sudo/RADWAN-MARINE-STORES-FINDER
- Live PWA: https://captainmustafaradwan1977-sudo.github.io/RADWAN-MARINE-STORES-FINDER/
- Latest source commit: fdb9cde0f506ae2726fb1e3aeb563fafda069515
- index.html changes: fixed language-toggle tab label handling; persisted vessel/port/department/requisition number in localStorage; CSV export UTF-8 BOM.
- Inline JavaScript syntax was checked with new Function(...) and is valid.
- sw.js cache version: radwan-marine-v5.
- Pages deploy run 46122365324 succeeded for latest commit.

## Build status at checkpoint
- Latest Android build run 46122365329 for commit fdb9cde... was still in progress at "Build debug APK"; no artifact was uploaded at last check.
- Recheck: https://github.com/captainmustafaradwan1977-sudo/RADWAN-MARINE-STORES-FINDER/actions/runs/46122365329
- Previous build run 46122248180 succeeded but is for older commit 34591f1...; artifact ID 15254297183, size 3,767,293 bytes. Do not present as latest.
- CI success does not establish app runtime correctness or database bundling.

## Verified limitations
- Current index.html still asks the user to manually import a CSV (impa_code, context) into IndexedDB. There is no IMPA dataset bundled in web app/APK.
- Catalogue search requires import first. Do not ask user to re-upload files already present in Library.
- PDF flow is browser Print via window.print() plus print CSS; user chooses Save as PDF / Print on device. CSV export exists.
- iPhone support currently means PWA/Add to Home Screen, not native IPA.
- No complete ISSA data was verified; keep ISSA excluded.

## IMPA source-data quality warning
- User's segmented IMPA Edition 5 PDFs, SQLite index, CSV extracts and master text are already in ChatGPT Library; previous session materialized key files in /mnt/data/radwan_recovery/.
- Extraction summary previously recorded: 1,476 pages, 31,963 code-hit occurrences, 25,197 distinct six-digit candidates. These are OCR/text-extracted candidates, NOT verified IMPA catalogue entries.
- Known false positives include conversion/measurement tables, numeric columns, parts lists, and OCR errors. Validate code and context against source pages before treating any as genuine IMPA item.
- Do not publish the complete licensed IMPA catalogue to this public repository. Determine licensing and use private/local packaging if permitted.

## Resume sequence
1. Recheck workflow 46122365329; inspect job logs/artifacts. If successful, identify and inspect exact APK; if failed, inspect logs and fix.
2. Inspect APK contents. Confirm whether data is bundled (expected: not yet).
3. Validate SQLite schema and candidate records against source page text; retain provenance/page references; do not blindly import candidates.
4. Implement safe local/private offline catalogue loading after validation/licensing. Remove manual import dependency only once data is validated.
5. Test search, requisition add/edit/delete, persistence, CSV, print-to-PDF, language switch, offline launch, Android APK and iPhone PWA.
6. Generate final direct download and QR only after the exact release artifact is verified.

## User interaction
User is Arabic-speaking and uses Android. User explicitly asked to preserve progress across session expiry. Do not promise background work; perform work during active turns. Clearly distinguish verified, pending and blocked items. Never claim complete or reuse old APK/QR as final.

 
## Follow-up verification (2026-11-28 07:46Z)
- Latest Android workflow run 46122365329 completed successfully; commit fdb9cde0f506ae2726fb1e3aeb563fafda069515.
- Artifact ID 15253929616, archive size 3,767,295 bytes; downloaded and extracted successfully.
- APK extracted as app-debug.apk, size 4,127,834 bytes.
- APK SHA-256: 82c417d3587611477bdbf60732927dde39e53e9c1f848b587bf042048954c7f0
- APK internal Capacitor config: appId com.radwan.marinestoresfinder; appName RADWAN MARINE STORES FINDER.
- Inspected APK archive: assets/public/index.html, manifest.webmanifest and sw.js are present. No IMPA CSV/JSON/SQLite asset exists in APK.
- Verified embedded index.html contains print flow (window.print / print CSS), CSV export, localStorage persistence for requisition header, language data attributes and impa-candidates import-related logic. Node syntax check passed on embedded inline JavaScript.
- Important: APK is a successful DEBUG build, not a signed production release; no installation/runtime test on a physical Android device has been performed. PDF is browser print-to-PDF, not a native generated PDF file.
- Latest APK currently extracted in working container: /mnt/data/radwan_latest_apk/app-debug.apk
- Latest artifact ZIP: /mnt/data/RADWAN-Android-latest-build.zip
- Do not call this the final complete catalogue app: IMPA database is still absent; iPhone is PWA only, no IPA.

## Data-quality investigation (continued 2026-11-28)
- Inspected SQLite directly: pages table has 1,476 rows; code_hits has 31,963 rows and 25,197 distinct six-digit tokens. This includes category index pages and OCR noise; not an item catalogue.
- Inspected RADWAN_IMPA_PRIVATE_CATALOGUE_IMPORT.csv: 24,312 distinct candidates, 107 source-file labels, estimated catalogue pages 3–1471. Most candidates have contextual text but some are clearly weak/noisy (24 contexts under 15 chars, and some context consists only of code + dimensions/measurements). This is still a candidate extraction, not fully validated.
- Confirmed some item pages contain usable code/description records (e.g. category 17 item pages); however the code index pages themselves should not be treated as item descriptions.
- Next data-processing improvement: map each candidate code to item-page occurrence(s), prioritize direct item-page context, exclude index-only occurrences and retain catalogue page references; flag ambiguous/weak matches for manual review. Do not label result "complete/verified" until tested against source page images/text.

## Recovery audit and continuation — 2026-11-29 01:39 local
- Rechecked the public repository through GitHub: current main is commit e7ff81ed3c38983fe235cff58b7e71d28619d2fa, parent 4e7ee6a9d19af2edeebdd5a23ba36fa711450345. Latest commit message: "Support visually verified IMPA catalogue CSV schema"; it changes only index.html (1 insertion, 1 deletion). This supersedes the older commit recorded above.
- Earlier recovery record identifies successful Android workflow run 46141128174 and Pages deployment run 46141128178 for commit 4e7ee6a.... These are CI/deployment results only; they do not prove physical-device runtime or a complete bundled catalogue.
- Latest recorded APK: debug APK, 4,128,566 bytes, SHA-256 c893f4439bb94934e2163521e312005dc8b843690c27a8d80355383295ab6d78. It was inspected previously and does not contain the IMPA CSV/SQLite catalogue. No physical Android/iPhone runtime test is confirmed.
- PWA remains at https://captainmustafaradwan1977-sudo.github.io/RADWAN-MARINE-STORES-FINDER/ . Android APK and iPhone PWA remain separate delivery paths; no native iOS IPA.
- Latest catalogue review state from the prior working session: pages 1439–1455 produced 895 text-derived code candidates; 862 were absent from the older app-import CSV (683 HIGH_TEXT_MATCH, 163 MEDIUM_TEXT_MATCH, 16 LOW_TEXT_MATCH). There are 161 OCR anomaly records. All remain text/OCR candidates, not visually verified; none were merged into the production catalogue.
- Pages 1456–1458 yielded 130 product-like text rows; all 130 codes already existed in the older app-import CSV, so there were zero new codes. Pages 1459–1476 are classified as tables/reference matter, not ordinary product catalogue pages.
- A page-level visual review plan was created for the 17 pages 1439–1455. It is a work-order only, not a verification result. Priority batch contains 14 pages; second batch 2 pages; third batch 1 page.
- Current Library audit found the master extracted text file and the full page inventory CSV, but the original late-volume PDFs IMPA Edition 5-1401-1450.pdf and IMPA Edition 5-1451-1476.pdf are NOT currently present among the accessible Library PDFs. The current conversation has no uploaded files. Therefore the next visual check of pages 1439–1455 is blocked until those exact source PDFs are accessible. Do not mark any of these candidates visually verified based on extracted text alone.
- The previous reply mentioned RADWAN_IMPA_1439_1455_VISUAL_VERIFICATION_WORKSHEET.csv and related report/QA files in /mnt/data/radwan_resume/. Audit of the active runtime found that directory and those exact files are not present in this session. Treat those paths as unverified, do not provide download links, and do not claim the worksheet is available. The durable page-level review plan and its filenames/hashes remain recorded in the prior session summary.
- Active runtime /mnt/data is empty in this session; no local project working tree is mounted. The GitHub checkpoint and Library files are the recovery sources. No app source, catalogue, APK or deployment was modified in this audit.
- Safe next step: continue only with work supported by the Library text/inventory, or resume visual verification when the two original PDFs are accessible. Keep all unverified candidates separate from the app's production CSV. Do not repeat completed extraction or SQLite integrity checks.

## New source-page visual verification batch — IMPA Edition 5-301-350 — 2026-11-29
- Source PDF recovered from Library: IMPA Edition 5-301-350.pdf (50 pages; Library file id file_00000000842c8207bd3a30e813625560).
- Visually inspected original PDF pages 2–5, printed catalogue pages 31-1 through 31-4.
- Verified legible product-table code/description entries across these four pages, approximately 66 code variants. This batch includes safety helmets and helmet accessories, face-shield frames/visors, fire-fighter helmets, protective eyewear/goggles, and harness variants.
- Page mapping confirmed directly from rendered PDF page images: PDF p2=31-1, p3=31-2, p4=31-3, p5=31-4.
- This is a separate verified page batch; it does not resolve the inaccessible late-volume PDFs for pages 1439–1455. It does not imply the remaining pages in 301–350 were reviewed.
- No catalogue CSV or app production data was changed. No IMPA product descriptions/codes were added to the public repository because the catalogue data is licensed.
- Next page to review in this source PDF is PDF page 6 (printed catalogue page 31-5), continuing sequentially without revisiting pages 2–5.

## Continued visual source review — IMPA Edition 5-301-350 — 2026-11-29
- Continued from the previously recorded PDF p2–p5; did not repeat those pages.
- Inspected PDF p6–p25 as page images. Product catalogue pages reviewed: printed 31-5 and 31-6 (PDF p6), and printed 33-1 through 33-15 (PDF p11–p25).
- PDF p7 is the chapter 33 section divider; PDF p8–p10 are code-index/reference pages, not product item pages. These were identified and kept out of product extraction.
- Visually reviewed product tables and code/description associations on 31-5/31-6 (harnesses, antistatic footwear and industrial wellington boots); 33-1–33-7 (liferafts, lifeboats, lifejackets, lifebuoys, survival/rescue equipment and accessories); 33-8 (liferaft/lifeboat accessory lists); and 33-9–33-15 (photoluminescent IMO/safety/fire-control symbols, tapes, lighting and sign-fixing components).
- Pages 33-9–33-15 contain extensive symbol/graphic product tables. The codes are visually legible at page level; individual small labels should be transcribed only with a careful table-level pass, not inferred from index pages.
- No production CSV, app source, APK, or public catalogue data was changed. No unverified OCR candidates were promoted.
- Next sequential source page: PDF p26 (printed catalogue page 33-16).

## Visual review continuation — IMPA Edition 5-301-350 — 2026-11-29
- Inspected PDF pages 26–33 (printed catalogue pages 33-16 through 33-23) as original page images, continuing sequentially after PDF p25.
- Reviewed fire-control ISO 17631 symbols and fire-plan pictograms; additional LSA signs; fire signs; mandatory signs; hazard and prohibition signs; combination/space-identification signs; and ISPS/security signs.
- These pages contain dense pictogram/code grids. Visual inspection confirms page-level code-label layout and categories; exact row-level transcriptions from small labels still require a dedicated legibility/transcription pass before any app catalogue import.
- No production CSV, app source, APK, or public catalogue data was changed. No OCR candidate was promoted.
- Next sequential page: PDF p34 (printed catalogue page 33-24).

## Visual review continuation — IMPA Edition 5-301-350 — 2026-11-29
- Inspected PDF pages 34–41 (printed catalogue pages 33-24 through 33-31) as source page images.
- Reviewed galley and accommodation signs, miscellaneous signs, temporary tie tags, passenger-vessel/terminal signs, hazard diamonds, training/safety/environmental posters, pipe identification tapes under ISO 14726 and BS 1710, and poster/mandatory placards.
- Page 33-28 includes a reference/title listing for poster products; page 33-31 shows selected placard examples. Codes and visual categories were recorded as page-level review, not bulk-transcribed into the app.
- These symbol/tape tables have compact labels and cross-reference sequences; exact product row transcription remains a separate quality-control task before catalogue import.
- No production CSV, app source, APK, or public catalogue data was changed. No unverified OCR candidate was promoted.
- Next sequential page: PDF p42 (printed catalogue page 33-32).

## Completion of source PDF 301-350 — visual review status — 2026-11-29
- Inspected PDF p42 (printed catalogue page 33-32): Training Manuals and Log Books. This is a product page with visible reference numbers and descriptions.
- Inspected PDF p43–p50 (printed pages 33-33 through 33-40): these are Safety Signs / Maritime Progress / JALITE cross-reference index pages and related index/reference material, not new product catalogue tables. They were classified as index/reference pages and not treated as new product rows.
- This completes the sequential page-image pass of the 50-page source file IMPA Edition 5-301-350.pdf. Previously inspected PDF p2–p5, p6–p25, p26–p33, and p34–p41; PDF p1 is the volume opening/cover and not a product table.
- No catalogue CSV, app source, APK, or public catalogue data was changed. No unverified OCR candidate was promoted.
- Next step: select the next available IMPA source volume not yet reviewed, or perform a dedicated row-by-row transcription/QA pass on the visually reviewed product pages before any private catalogue import.

## New source volume started — IMPA Edition 5-351-400 — 2026-11-29
- Found the next sequential source PDF in the user's Library: IMPA Edition 5-351-400.pdf (50 pages; Library file id file_0000000042248207979395f3f160639d). This follows the completed 301-350 volume.
- Visually inspected PDF pages 2–17, printed catalogue pages 33-42 through 33-57, in sequential batches. The cover/opening page was not treated as a product page.
- Product topics reviewed: line-throwing apparatus and spare kits; rocket parachute flares, hand flares, rocket signals and smoke signals; lifebuoy lights and distress kits; pneumatic line thrower; self-contained breathing apparatus, spare cylinders and emergency escape breathing devices; SCBA communications; breathing-air compressors; universal airline systems; oxygen/gas detectors and monitors (single, combination, multi-gas, tube type and sampling systems).
- Important cross-reference for ship procurement: printed page 33-47 shows breathing-air compressor models and their charging rates/working pressures; product codes visible in the table include 33 04 67, 33 04 68 and 33 04 69. This is a visual reference only; no recommendation or catalogue import has been made from it.
- Pages reviewed contain detailed specification tables. Small table entries must be transcribed and independently checked before import; this page-image pass is not a row-by-row validated dataset.
- No production CSV, app source, catalogue, APK, or public catalogue data was changed. No unverified OCR candidate was promoted.
- Next sequential page: PDF p18 (printed catalogue page 33-58).

## Continued visual review — IMPA Edition 5-351-400 — 2026-11-29
- Continued sequentially from PDF p18 (printed 33-58); visually inspected PDF p18–p29, printed pages 33-58 through 33-69. No previously reviewed page was repeated.
- Product groups reviewed: combustible-gas detectors; calibration/test gases, span-gas mixtures, regulators, sample bags and accessories; personal gas monitors and sampling systems; Cyalume lights, safety handlamps, rechargeable and intrinsically safe head torches, chargers; compressed-air/electric safety lights; daylight signalling lamps; fire hoses, hose boxes, hydrant spanners, hydrant couplings, fire-hose nozzles, international shore connections, hose couplings, rubber packings and reducing couplings.
- Printed page 33-65 specifically shows compressed air/electric safety lights intended for tank-cleaning operations; visible IMPA references include 33 06 21 and 33 06 23 for the pictured models, with a separate accessories/model table. This is recorded as a visual page reference only, not an approved purchasing specification.
- Printed pages 33-66–33-69 contain fire hose tables with nominal sizes, lengths, working pressures and coupling variants. These specifications must be transcribed carefully before catalogue import.
- No production CSV, app source, catalogue, APK, or public catalogue data was changed. No unverified OCR candidate was promoted.
- Next sequential page: PDF p30 (printed catalogue page 33-70).

## Completion of source PDF 351-400 — visual review status — 2026-11-29
- Continued from the previously recorded PDF p18–p29; no earlier pages were repeated. Inspected original PDF page images p30–p50 in sequential batches, completing the 50-page source file. PDF p1 is the cover/opening; PDF p44 is the chapter 35 "Hose & Couplings" divider.
- Product pages 33-70 through 33-83 were visually reviewed (PDF p30–p43): fireman's outfits, fire blankets, sterile burn dressings, fire axes and lifelines; chemical/gas protection suits; fire extinguishers, refills, CO2 cartridges, maintenance equipment, foam applicators and foam concentrates; heat/smoke detector testers; safety harnesses, self-locking lifelines, dust masks, respirators and cartridges; safety helmets, ear protection, faceshields, goggles, work vests, life jackets, whistles, anti-slip and photoluminescent/reflective/barrier tapes; breath alcohol and drug test instruments. Note: the breath/drug testing devices are catalogued items, not recommended here for procurement.
- PDF p44 is a section divider for chapter 35. Product pages 35-1 through 35-6 (PDF p45–p50) were visually reviewed: rubber air/oxygen/acetylene and welding hoses; corrugated and water hoses; PVC suction/delivery, water discharge and domestic hoses; chemical transfer, air duct, steam and Tetoron-reinforced hoses; PVC steel-coil reinforced and hydraulic hoses; rubber oil delivery/suction hoses; petroleum and hazardous-chemical cargo hoses; large-bore composite hoses; suction/discharge hoses with built-in fittings; application/size tables and Class 150 flange specifications.
- This records a page-image review and classification only. It is not a full row-by-row transcription or independent code-to-description QA for every compact table. Exact small-font hose codes/specifications must be transcribed and cross-checked before adding to the private production catalogue.
- No production CSV, app source, APK, deployment, or public catalogue data was changed. No unverified OCR candidates were promoted.
- Next step: locate the next sequential IMPA Edition 5 volume after 351–400 in the user's Library and continue from its first unreviewed product page. Preserve all prior checkpoints; do not re-review the completed 301–350 or 351–400 source PDFs.

## Text-only continuation — IMPA Edition 5-401-450 — 2026-11-29
- Recovered the next volume's extracted text from the existing Library master text file. The original PDF file IMPA Edition 5-401-450.pdf is still not present in the accessible Library PDF listing; therefore this work is explicitly text-only and NOT visual verification.
- Located extracted sections for catalogue pages 401–404 (printed pages 35-7 through 35-10) and reviewed the available text.
- Page 35-7 / catalogue p401: hose application/specification tables for air/water suction & discharge, oil suction/discharge, abrasion-material suction/discharge, chemical suction/discharge, and heavy-acid suction/discharge hoses. The text itself says these hose types are described for reference and are not coded; orders require specifying fluid, nominal size, working pressure, hose-end fitting/flange, temperature and length. Do not invent IMPA item codes for these tables.
- Page 35-8 / catalogue p402: hose-ordering guide and hose nozzles/couplings. Text-extracted visible references include 351001 (plastic garden-hose nozzle, 15 mm end), 351008 (pistol-grip hose nozzle, 15 mm hose end), 351011 and 351013 (lock-type air-hose coupling size variants), 351004/351005 (cast-aluminium garden-hose nozzle variants), and 351036 (packing for universal coupling). These are OCR/text candidates only and must not be marked visually verified or merged into the production CSV.
- Page 35-9 / catalogue p403: universal air-hose coupling size/thread variants, cast-bronze air-hose couplings M42x2, brass screw air-hose couplings, and quick-connect couplers. Text-extracted code families include 351021–351036, 351051–351057, 351061–351065; row suffix inheritance and table alignment need image-level confirmation before creating individual rows.
- Page 35-10 / catalogue p404: tables for SH/PH/SF/PF series quick-connect sockets and plugs in steel, brass and stainless steel. Text extraction shows code families 351201–351256 and 351401–351456, with suffix continuation rows. These remain OCR candidates; exact material/series/size mapping must be checked against the original page image.
- No original page images were available for pages 401–404 in this continuation, so no visual verification is claimed. No app catalogue, production CSV, app source, APK, deployment, or public product data was changed. No candidate codes were promoted.
- Next work: continue text-only triage from catalogue page 405 in the existing master text if useful, while seeking the original 401–450 PDF for visual verification. Preserve all prior verified page reviews and keep these text-only candidates quarantined.

## Continued text-only triage — IMPA Edition 5-401-450 — 2026-11-29
- Continued from catalogue page 405 (printed 35-11), without repeating pages 401–404. Used the existing master extracted text in Library; original source PDF 401-450 remains unavailable for page-image inspection.
- Reviewed catalogue pages 405–411 (printed 35-11 through 35-17):
  - 35-11: standard-pressure double-shutoff quick couplers; high-pressure (210 kgf/cm²) socket/plug sets; ultra-high-pressure 700R series (700 kgf/cm² normal / 1,000 maximum) for hydraulic tool oil. Extracted code families include 351501–351559, 351601–351615, and 351621–351624; verify row/material/thread mapping from original images before using.
  - 35-12: 700R ultra-high-pressure sockets/plugs, pressure gauge and drain cock accessories, branch air-distribution couplers and rotary line couplers. Text includes references 351650–351657 and accessories 351658–351659. These are text candidates only.
  - 35-13: purge-system high couplers and line couplers; extracted family 351661–351671; cam-and-groove coupling overview begins.
  - 35-14 through 35-16: cam-and-groove coupling types A, B, C, D, E, F and dust caps/plugs across aluminium alloy, brass and stainless steel. Extracted families include 351701–351991 and 352001–352091. Many table rows use abbreviated suffix continuation, so no row-level production import is justified from OCR text alone.
  - 35-17: coupling assembly accessories (spool adaptors, gaskets, handles, brass chains); explanatory material without a clear coded item table in the extracted text.
- Catalogue page 412 (printed 35-18) is a conversion table (length, mass, volume, pressure, stress, force), not product entries. Page 413 is the chapter 37 Nautical Equipment divider. Pages 414–415 are chapter 37 code-index pages, not product descriptions; index codes must not be treated as catalogue item rows.
- This remains text-only triage. No source images were available; no visual verification is claimed. No app catalogue, production CSV, app source, APK, deployment or public product data was changed. No candidate codes were promoted.
- Next step: continue with catalogue page 416 and chapter 37 product pages using the extracted text, keeping code-index pages separate; seek original PDF 401-450 for image verification before row-level approval.

## Continued text-only review — IMPA Edition 5-401-450 — 2026-11-29
- Continued after page 415; no earlier pages repeated. Source used: existing Library master extracted text, not original page images. The original PDF 401-450 is still unavailable for visual verification.
- Catalogue page 416 is an index/reference listing for chapter 37, not a product page; excluded from item extraction.
- Reviewed product pages 417–430 (printed 37-1 through 37-14):
  - 37-1: signal bells, air horns, handheld marine VHF/UHF radios, intrinsically safe handheld radios and battery chargers. Visible codes include 370101–370103 (signal bells), 370115/370116 (handheld radio models), 370120/370124/370125 (charger models), and air-horn series around 370185–370197. OCR spacing/continuation is uncertain; no import.
  - 37-2: GMDSS two-way VHF radiotelephone, chargers and intrinsically safe handheld radios. Extracted references include 370133 and 370135; table contains technical specifications and charger details.
  - 37-3: radio accessories and MSA L'Com / Osteo headband communication systems; visible product references 370145 and 370146. Ear-muff communication products follow.
  - 37-4: communication headsets, marine automatic telephones, wall/desk telephone sets, telephone system variants. Some code series 370147–370148 and 372101 onward; suffix mapping is layout-dependent.
  - 37-5 through 37-8: marine automatic telephones, common-battery direct telephones, 1:1, 1:2, 1:3 and multi-link communication sets, radio-room clocks, marine clocks, quartz chronometers and waterproof microphones. Multiple code series 372105–372175 and 370201/370204/370207.
  - 37-9: stopwatches (analogue/digital), digital stopwatch printer and paper rolls; astro-navigation calculator. References visible include 370211–370219 and 370227.
  - 37-10: digital planimeters, automatic chart plotters, clinometers. Visible codes include 370231, 370232, 370236, 370241 and 370242.
  - 37-11: wet/dry bulb hygrometers, dial thermo-hygrometers, sling psychrometers, hair hygrometers, marine aneroid barometers and azimuth circles. Visible codes include 370251, 370256, 370261, 370266, 370246/370247 and 370321–370323. OCR may have split code columns.
  - 37-12: hand anemometers, barographs and recording paper, sounding leads, sounding rods, nautical sextants. Visible references include 370271, 370286–370288 and 370301–370310.
  - 37-13: binoculars, all-weather stand binoculars and internally gyro-stabilized binoculars. Visible families include 370331–370334, 370341–370348 and 370351/370352.
  - 37-14: navigation lights, beginning of navigation light tables. The visible table starts at code 370421 and includes masthead, side, stern, towing and anchor/not-under-command lights; continue next page for remaining rows and variants.
- The extracted text has alignment/OCR errors in several multi-column tables, so the code ranges above are navigational review notes only, not validated row-by-row code-description associations. No candidate promoted.
- No visual verification is claimed; no production catalogue CSV, app source, APK, deployment or public product data was changed.
- Next sequential page: catalogue page 431 (printed 37-15), continuing navigation-light tables and related navigation equipment.

## Continued text-only triage — IMPA Edition 5-401-450 — 2026-11-29
- Continued from printed page 37-15; did not repeat prior pages 37-1 through 37-14. Source is the existing extracted master text only; original PDF images remain unavailable, so no visual verification is claimed.
- Reviewed catalogue pages 431–441 (printed 37-15 through 37-25).
- 37-15 and 37-16: navigation lamps and spare lamps, red/green flashing signal lights, marine searchlights, xenon searchlights and related lamp variants. Text references include 370461–370475, 370481–370492, 370501–370513, 370521–370533; 790401/790411 appear in a separate lamp table and require checking against source. No row-level associations promoted.
- 37-17: Suez Canal searchlights and replacement incandescent/halogen lamps; code families 370501–370513 and 370521–370533 appear in extracted table. These are candidates only.
- 37-18: ISPS-compliant camera monitoring system (reference 370541), day shapes (370581–370585), nautical publications begin. The system specification and ISPS explanatory note are not individual spare parts.
- 37-19 through 37-25: nautical publications and references, including British, American, Japanese, NIMA, ITU and IMO publications; sailing directions, tide tables, lists of lights, radio signal publications and chart/navigation reference books. Many entries carry IMPA publication ordering references (e.g. 370601 onward, 371601 onward), but these are publications, not physical marine stores. They should be kept in a distinct publication category and not confused with equipment codes.
- Important caution: extracted text has OCR split digits, e.g. spaces in codes such as 3717 43; do not normalize or repair these without source-image confirmation.
- No production CSV, app source, APK, deployment or public product data changed. No candidates were merged. Next sequential page is catalogue page 442 (printed 37-26).

## Completed text-only triage — IMPA Edition 5-401-450 — 2026-11-29
- Continued sequentially from catalogue page 442 (printed 37-26) through page 450 (printed 37-34); no repetition of earlier pages.
- Pages 37-26 to 37-27: US publications and regulatory references, Marine Stores Guide, chart catalogues/charts, marine forms and logbooks. Publication/form references are catalogue entries, not equipment components.
- Pages 37-28 to 37-29: chartwork tools (parallel rules, nautical triangles, chart dividers, chart-room compasses, chart weights), magnifying glasses/illuminated magnifiers and chart brushes; flag listings begin.
- Pages 37-29 to 37-31: merchant flags by nationality and size. OCR shows numerous codes in 3712xx/3713xx/3714xx families; split digits and column alignment make individual flag-to-code mappings unsafe without original page images.
- Pages 37-31 to 37-33: international signal flags, pennants, substitutes, table flags/stands, repairing bunting, flag hooks and brass flag blocks; marine electric window wipers and clear-view windshield screens. Visible reference families include 371501–371558, 371565–371588 and 372011–372020; do not promote OCR-derived associations without visual verification.
- Page 37-34 begins GMDSS/Inmarsat background information and is explanatory reference material, not a product table. Its text continues into the next 451-500 volume.
- Volume 401-450 sequential text review is now complete through catalogue page 450. Source PDF 401-450 was not available for page-image inspection; this entire final volume review is text-only triage, not visual verification or full row-by-row transcription.
- OCR hazards include split digits, merged columns, malformed country names and ambiguous code suffixes. No candidate code-description mapping from this text-only pass is production-approved.
- No production CSV, app source, APK, deployment or public product data changed. No candidates merged. Next sequential source is IMPA Edition 5-451-500, beginning at catalogue page 451 (printed 37-35).

## Continued text-only triage — IMPA Edition 5-451-500 — 2026-11-29 (through catalogue page 486)
- The 451-500 original PDF was not found in the accessible Library PDF listing. Continued from the existing extracted master text only; no page-image verification is claimed.
- Pages 37-35 to 37-37 (catalogue pages 451-453): Inmarsat-C/M/mini-M/M4 and Cospas-Sarsat/GMDSS explanatory material, then SOLAS radio equipment requirements and sea-area definitions. These are reference/explanatory pages, not product item tables.
- Page 37-38 (454): Automatic Identification System (AIS) reference 372401; radar SART 372501; NAVTEX receivers 372506/372507. Text describes carriage/use context and specs.
- Pages 37-39 to 37-41 (455-457): satellite EPIRB 372511; INMARSAT B ship earth station 372515/372516; facsimile receiver 372521/372522; satellite navigators 372526/372527; GPS navigators 372531/372532; DSC watch receivers 372536 onward; VHF radio telephones 372541 onward; personal location beacons 372811, wristwatch man-overboard beacon 372815, emergency receiver/direction finder 372817/372818. OCR alignment and suffix continuation require image review.
- Pages 37-42 to 37-44 (458-460): magnetic compasses, azimuth mirrors, gyro compasses, radars, ARPA, navigation systems, Loran-C and Decca navigators, echo sounders, direction-finding apparatus and weather facsimile receivers. Text-only equipment references include 372551, 372553, 372556, 372561, 372563, 372571, 372576; do not treat these as fully validated associations.
- Pages 37-45 to 37-50 (461-466): weather facsimile receiver, personal location beacon and wristwatch MOB beacon details, direction-finding equipment, ECDIS and voyage data recorder reference 372831; course/echo-sounder/weather-fax recording papers and teleprinter/NAVTEX paper/styli/recording supplies (372601 onward, 372621 onward, 372638 onward, 372648 onward, 372681 onward, 372685 onward, 372701 onward). Several manufacturer/model/part-number columns are tightly aligned and require visual QA.
- Page 39 chapter divider and page 39 index pages (467-469): medicine chapter divider and code index/reference pages; not product rows.
- Pages 39-1 to 39-3 (470-472): recommended medicines list from International Medical Guide for Ships, third edition. Includes prescription/controlled medicines and associated medical indications; inventory references are extracted text candidates only. This material is a medical reference, not a basis for treatment advice.
- Pages 39-4 to 39-6 (473-475): recommended medical equipment, resuscitation, dressings, suturing, instruments, examination/monitoring, injection/infusion, nursing and immobilization equipment. Many code suffixes continue on following lines; exact code-item pairs need visual confirmation.
- Pages 39-7 to 39-17 (476-486): MFAG/WHO recommended medicines and equipment lists, inventory quantities, surgical instruments and medical stores. This section contains medicines including controlled substances and should be treated as regulated medical supply data; never infer a procurement authorization from catalogue inclusion. OCR shows code candidates primarily 390xxx/391xxx plus some 330401/03 and 650768.
- Text OCR contains split/merged digits, line-wrap continuation and ambiguous columns; no medical or radio/navigation candidate was promoted to production.
- No production CSV, app source, APK, deployment or public product data changed. Next sequential page is catalogue page 487 (printed 39-18).

## Completed text-only triage — IMPA Edition 5-451-500 — 2026-11-29
- Continued from catalogue page 487 through page 500 using the extracted master text only. The original 451-500 PDF was not present in the accessible PDF Library listing, so this is not visual verification.
- Pages 39-18 to 39-21 (catalogue pages 487-490): UK Merchant Shipping medical stores schedules for Categories A/B and continued medical medicine lists. These include prescription and controlled substances and are regulatory/medical reference lists, not general procurement guidance.
- Pages 39-22 to 39-24 (491-493): medical equipment tables, resuscitation, dressing/suturing, instruments, examination/monitoring, injection/perfusion/catheterization, general medical, immobilization, disinfection and first-aid kits. Candidate families include 392001–392076, but OCR contains split/merged digits and should not be merged without page images.
- Pages 39-25 to 39-30 (494-499): WHO medical chest and UK medical stores sets, then supplementary shipboard medicines and medical preparations. These are sensitive/regulated medical product listings; the catalogue's historic descriptions are not medical advice and do not establish legal purchasing permission.
- The extracted master text labels the last section at catalogue page 500 as printed 39-44 and then immediately begins the next source PDF (451-500 volume boundary appears merged in the text stream). The actual 451-500 PDF is 50 pages per inventory; last-page text shows tourniquets, trusses, urine bottles/test paper and medical publications. A continuation into 501-550 is also present in the master text but belongs to the next volume and was not counted as part of this 451-500 pass.
- OCR hazards: code digits split by spaces, continuation suffixes detached from descriptions, table columns merged, and page-boundary mixing. No OCR candidates promoted to production.
- The sequential text-only review of IMPA Edition 5-451-500 is complete. No production CSV, app source, APK, deployment or public product data changed. Next source volume is IMPA Edition 5-501-550, catalogue page 501, subject to checking whether its original PDF is available for visual review.

## Continued text-only triage — IMPA Edition 5-501-550 — 2026-11-29 (through catalogue page 535)
- The original 501-550 PDF was not found in the accessible PDF Library listing. Continued from the extracted master text only; no page-image verification is claimed.
- Pages 39-41 to 39-46 (catalogue pages 501-515): additional medical instruments/equipment and a reference table of elemental symbols/specific gravities; includes surgical scissors, digital/mercury sphygmomanometers, splint sets, sterilizers/autoclaves, basins, syringes/needles, medical instruments and a marine AED. OCR code-description alignment is not validated; the element-density table is reference data, not product inventory.
- Pages 45-1 to 45-5 (catalogue pages 517-521): petroleum products including gasoline, kerosene, diesel, cutting oils, penetrating oils, white spirit, rust preventives, hydraulic/refrigeration/machine oils, liquid paraffin, brake fluid, antifreeze, turpentine, fish oil, greases, gear/wire-rope/graphite/low-temperature/cup/bearing greases, asphalt compounds, coal tar, pitch, tallow and Ferryl anticorrosive products. Code families 4501xx–4504xx appear; exact variants and brand columns need visual verification.
- Pages 45-6 to 45-14 (catalogue pages 522-530): Ferryl rust removers and cleaners, molybdenum disulfide products, Molykote, tank compounds, anti-seize products (SAF-T-EZE and Loctite), CRC aerosols, Krylon industrial sprays, Tectyl/Biral/Weicon maintenance aerosols, lubricants, corrosion protection, zinc sprays, silicone grease/compounds and related technical products. Text includes many codes 4504xx–4508xx; OCR column alignment/merged values prevent safe production import.
- Page 45-15 (catalogue page 531): miscellaneous oil reference descriptions (colza/rape-seed, fish, linseed raw/boiled, storm oil); explanatory text, not an item code table.
- Pages 47 divider and 47 code index (catalogue pages 532-535): stationery chapter divider and code-index pages; index maps stationery item codes to chapter page numbers, not descriptions and must not be ingested as item rows.
- No production CSV, app source, APK, deployment or public product data changed. No OCR candidates promoted. Next sequential catalogue page is 536 (chapter 47 stationery products).

## Continued text-only triage — IMPA Edition 5-501-550 — 2026-11-29 (through catalogue page 550)
- Continued sequentially from page 536; original 501-550 PDF remains unavailable in Library, so all findings are from extracted master text only.
- Pages 47-1 to 47-4 (catalogue pages 537-540): stationery items including standard paper sizes, hard/spiral/pocket notebooks, report and memo pads, scratch/typewriting/airmail/sectioned paper, duplicate books, tracing/carbon paper, letter files, folders, trays, cabinets, envelopes and laminators. Code families 4701xx–4704xx; product descriptions/dimensions are present but OCR may merge suffix codes.
- Pages 47-5 to 47-8 (541-544): laminating pouches, plastic document holders/covers, clipboards, display books, letter cabinets/trays, padded/Kraft envelopes, mechanical pencils/leads, pencils, coloured/dermatograph pencils, sharpeners, pens, ink, stamp pads, blotters. Code families 4702xx–4705xx.
- Pages 47-9 to 47-14 (545-550): blotting paper, ballpoint and felt marker pens, sign pens, rubber stamps/stamp boxes, technical pens and nibs, erasers, correction fluids/tapes/paper, stationery scissors, paper knives, cutters, punches, reinforcing washers, mounted cutters, glues, staplers, staples, paper pins/push pins/map pins and related accessories. Code families 4706xx–4711xx.
- This is text-only triage; no source-page image verification or full row-by-row code transcription was performed. Split code suffixes and table-column associations require original PDF review.
- No production CSV, app source, APK, deployment or public product data changed. No candidates promoted. Next sequential catalogue page is 551 (chapter 47 stationery continues).

## Continued text-only triage — IMPA Edition 5-551-600 — 2026-11-29 (through catalogue page 580)
- The 551-600 original PDF was not found in the accessible PDF Library listing. All findings below are from extracted master text only; no page-image verification is claimed.
- Pages 47-15 to 47-19 (catalogue pages 551-555): stationery accessories and consumables: bulldog/fold-back/magnetic clips, binding string, rubber bands, tacks, paper fasteners, tape writers and cartridges, Dymo labels, cellophane/double-sided/Kraft/cloth/security/masking tapes, tags, index tabs, wrapping paper, string, bubble wrap and labels. Code families 4711xx–4714xx.
- Pages 47-20 to 47-24 (556-560): pasteboard boxes, desk calendars, folding/swivel chairs, desk mats, business-card holders, drawing sets/rules/squares/protractors, whiteboards/notice boards, magnetic holders, safes, security seals, overhead projectors and accessories. Code families 4715xx–4718xx.
- Pages 47-25 to 47-30 (561-566): OHP films/screens/markers, calculators and paper, digital/film cameras, typewriters, ribbons, photocopiers, filing cabinets and drawer accessories. Code families 4717xx–4726xx.
- Pages 47-30 to 47-36 (566-572): computer media and peripherals including floppy/MO/CD/DVD media and cases, USB memory, data forms, personal computers, printers/scanners/LCD projectors, cartridges, cables, hubs, MO/CD/ZIP drives and modem. Text contains many manufacturer/model-dependent ordering instructions; exact associations need image review.
- Pages 47-37 to 47-38 (573-574): file extension and computer terminology reference tables; not product rows.
- Page 49 divider/index (575): hardware chapter divider and index; not a product table.
- Pages 49-1 to 49-5 (576-580): ship hardware chapter begins with door hand determination, mortise latches/locks, indicator/cylinder/lever-tumbler locks and spare parts/material tables. Code families 4901xx, 4903xx; model/handing/part-number columns require image-level validation.
- No production CSV, app source, APK, deployment or public product data changed. No candidates promoted. Next sequential page is catalogue page 581 (printed 49-6).

## Continued text-only triage — IMPA Edition 5-551-600 — 2026-11-29 (through catalogue page 600)
- Continued sequentially from catalogue page 581 using extracted master text only; original PDF 551-600 is not available in Library for image inspection.
- Pages 49-6 to 49-8 (581-583): mortise/rim locks, indicator latches, steel-door locks, push latches/locks, cylinder cabinet locks, insert locks/bolts, drawer and cabinet lock sets. Code families 4901xx and 4902xx; lock handing (LH/RH), door/drawer use and model variants must be checked against original images.
- Pages 49-9 to 49-15 (584-590): butt/piano/spring hinges, padlocks and master keys, hasps/staples, flush/barrel bolts, door hooks/holders/cushions/silencers/closers, cabinet pulls/knobs/catches/keepers/turnbuckles, friction/ring latches, cupboard adjusters and coat hooks. Code families 4904xx–4909xx. Dimension tables and hand-specific variants are OCR-sensitive.
- Pages 49-16 to 49-20 (591-595): coat/hat/towel hooks, sash hangers, setting plates, mirror fasteners, bookcase sockets, leg/chair fasteners, drip pans, grab rails, soap/sponge/decanter/thermos/tumbler holders, net racks, ashtrays, curtain rails/fittings, card holders, storm/hand rail brackets and Schwepper mortise lock/latch/dead-lock/indicator-bolt products. Code families 4910xx–4919xx and 4921xx. Brand model/part references must not be conflated with IMPA codes.
- Pages 49-21 to 49-23 (596-598): Schwepper knob handles, cabinet locks/cylinders/roses, push locks, ball catches, cabinet stays, magnetic catches, hasps/staples, fixed-pin and rolled-pin hinges, waste buckets with fire rings and dog assemblies. Code families 4922xx–4934xx; tables have complex left/right and size variants.
- Page 51 divider/index (599): Brushes & Mats chapter divider and index only.
- Page 51-1 (600): flat paint brushes, flat varnish brushes, round paint brushes, Japanese angle brushes, radiator/dog-leg brushes and long-handle round angle brushes. Code families 5101xx.
- No production CSV, app source, APK, deployment or public product data changed. No OCR candidates promoted. Next sequential catalogue page is 601 (printed 51-2).

## Continued text-only triage — IMPA Edition 5-601-650 — 2026-11-29 (through catalogue page 610)
- Original PDF 601-650 was not found in the accessible PDF Library listing; this review uses the extracted master text only, not page-image verification.
- Pages 51-2 to 51-4 (601-603): flat pencil/stencil/round/oval/tar/cement/file brushes; paint rollers, spare and replaceable roller covers, mini/cushion rollers, extension poles, paint mittens, roller trays/buckets and paint pails. Code families 5101xx–5105xx.
- Pages 51-5 to 51-7 (604-606): coir/nylon/soft/wire/non-spark deck brushes, cabin brushes, handles/counter brushes, hand scrub/brass/wire/non-spark brushes, window brushes and condenser-tube brushes in steel/brass/nylon. Wire cup/wheel brushes and maximum/recommended RPM safety tables also appear. Code families 5106xx–5107xx. Rotational-speed safety limits are specification data and should be preserved exactly if later transcribed.
- Pages 51-8 to 51-10 (607-609): long/short brooms, manual floor sweepers, carpet cleaners, dusters, dish/tumbler/bottle/percolator/toilet brushes, yacht/spring-clamp/sponge mops, wringer buckets, floor wipers, rubber squeegees/refill blades, Vikan brush heads and floor scrubbers. Some extracted codes appear as 17xxxx rather than 51xxxx and require source verification.
- Page 51-11 (610): bath/shower safety mats, checkmats, coir and combination door mats, chamois leather, yellow dusters and cotton floor cloths. Code families 5110xx.
- No production CSV, app source, APK, deployment or public product data changed. No candidates promoted. Next sequential page is catalogue page 611 (printed 51-12).

## Continued text-only triage — IMPA Edition 5-601-650 — 2026-11-29 (through catalogue page 615)
- Continued sequentially through catalogue page 615 using extracted master text only; original PDF 601-650 not found in Library for image verification.
- Pages 51-12 to 51-14 (611-613): vinyl/EVA/PVC/rubber jointed door mats, lawn-step mats, deck rubber mats and connectors, corrugated plastic/rubber matting, palm and sisal matting, 3M Nomad and oil-trap floor mats, and plastic floor tiles. Code families 5110xx–5111xx. Sizes, roll lengths and sheet/connector units need careful QA.
- Page 51-15 (614): explanatory reference diagrams for load-line marking, compass card, radio frequency bands and lamp components; not a normal product table.
- Page 53 chapter divider/index (615): Lavatory Equipment chapter overview only.
- No production CSV, app source, APK, deployment or public product data changed. No OCR candidates promoted. Next sequential catalogue page is 616 (printed 53-1).

## Continued text-only triage — IMPA Edition 5-601-650 — 2026-11-29 (through catalogue page 625)
- Continued through pages 616-625 using the extracted master text only; original PDF 601-650 not found in Library for image verification.
- Pages 53-1 to 53-4 (616-619): faucet fitting threads and standards, self-closing/wall/long-shank/hose-end/sill/lavatory faucets, swivel-spout and aerator variants, mixing faucets, right-handle wall faucets and corner hand basins. Codes 5301xx and 5302xx; preserve thread sizes, connection type, pressure limits and maker/model data.
- Pages 53-5 to 53-6 (620-621): wall-hung hand basins (small/large), wash-down/siphon-jet/siphonic toilets, flush valves, inlet spuds, seats, traps, floor flanges and water supply sets. Includes a note that a specific flush valve model can be supplied for seawater use on request; verify exact model compatibility before procurement.
- Pages 53-9 to 53-11 (622-624): emergency drench showers/eyewashes/combination units, shower controls, soap trays, bathroom shelves, towel bars, mirrors, medicine cabinets and bathroom equipment. Some page numbering skips 53-7/53-8 in the OCR stream; retain source pagination caution.
- Page 53-12 (625): TOTO maker/model cross-reference table for faucets, basins, toilets, seats, fittings and flush valves. These are manufacturer model identifiers, not IMPA codes.
- Page 55 divider/index (626) begins Cleaning Material & Chemicals; not product rows.
- No production CSV, app source, APK, deployment or public product data changed. No candidates promoted. Next sequential catalogue page is 627 (printed 55-1).

## Continued text-only triage — IMPA Edition 5-601-650 — 2026-11-29 (through catalogue page 650)
- Original PDF 601-650 was not found in the accessible PDF Library listing. Continued from extracted master text only; no page-image verification is claimed.
- Pages 53-8 to 53-12 (627-628, 620-625 reviewed earlier): laundry sinks, wastes, shower heads, thermostatic/manual mixing valves, flush valves and associated parts. Seawater-compatible flush-valve variants are explicitly identified in the text (e.g. T-153NLR) but model/code mapping requires visual validation. Page order in OCR is nonsequential.
- Pages 55-1 to 55-8 (629-636): laundry soap/starch/bleach/softeners; galley and dishwashing detergents/rinse additives; hand/toilet soaps and cleaners; hand wipes, oven/toilet/glass cleaners, disinfectants/deodorizers, insecticides and rat-control items; metal/furniture/floor/carpet polishes and floor maintenance chemicals. Code families 5501xx–5506xx. Chemical hazard labels and product-specific warnings must be retained if any data is later transcribed.
- Pages 55-9 to 55-13 (637-641): floor strippers, cleaners, waxes, sealers and synthetic finishes; insecticides, disinfectants, hypochlorite solutions, smoke insecticides, quarantine sanitary inventory lists, sewage disinfectant tablets and activated microbial decomposers. Some items are hazardous or regulated chemicals; catalogue listing does not imply authorization for use or supply.
- Pages 55-14 to 55-20 (642-648): distilled water, acetone, activated alumina/carbon, ammonia, benzene/benzine, calcium salts/hypochlorite, caustic soda, soda ash, castor oil, alcohols, methanol, acids, peroxides, mercury, chromates, silica gel, sodium compounds, zinc chloride and related industrial chemicals. Hazard descriptors in source include flammable, corrosive, toxic, oxidizing and fire/explosion risks. Preserve these warnings if later transcribed; do not treat as ordinary low-risk stores.
- Pages 55-20 to 55-22 (648-650): marine chemical product categories including degreasers, air-intercooler cleaners, water-soluble/alkaline/electric-motor/carbon cleaners, tank cleaners, fuel-oil additives, emulsion breakers, rust/scale removers, cooling-water/boiler/evaporator treatments and oil-spill cleanup agents; pages 649-650 are manufacturer/brand comparison tables, not new IMPA item descriptions. Manufacturer brands are comparison references only.
- OCR hazards: code digits split by spaces, brand and maker columns merged, quantities/units misaligned, and hazardous chemical warning text can detach from item. No candidate code-description mapping promoted.
- No production CSV, app source, APK, deployment or public product data changed. Sequential text review of IMPA Edition 5-601-650 is complete through page 650. Next source volume begins catalogue page 651 (IMPA Edition 5-651-700); its PDF is present in Library and should be visually reviewed where possible before transcription.

## Continued text-only triage — IMPA Edition 5-651-700 — 2026-11-29 (through catalogue page 655)
- Original PDF 651-700 is not present in the accessible PDF Library listing despite its filename appearing in the extracted master text and private CSV. Therefore this pass is text-only; no image verification is claimed.
- Pages 59-23 to 59-26 (catalogue pages 651-654): spare needles and parts for pneumatic jet/needle/chisel scalers; Trelawny pneumatic needle scalers and heavy-duty low-vibration variants; needle supporters, pneumatic hand scalers and replacement tools; Rustibus 20 pneumatic needle/chisel scaler, accessories and vacuum system. Main IMPA equipment family 5904xx–5905xx; manufacturer part numbers (TQ/TP/CP series) are separate from IMPA codes.
- Page 59-27 (catalogue page 655): marine chemical comparison table continues with cooling-water, boiler-water and evaporator treatments; brands are manufacturer cross-references, not independent IMPA items.
- Important OCR note: this text stream places the beginning of 651-700 immediately after the final 601-650 page. Product descriptions and parts tables contain multi-column code/part-number data; no OCR candidates promoted to production.
- No production CSV, app source, APK, deployment or public product data changed. Next sequential source page is catalogue page 656, beginning Pneumatic & Electrical Tools chapter.

## Continued text-only triage — IMPA Edition 5-651-700 — 2026-11-29 (through catalogue page 700)
- Original PDF 651-700 was not found in the accessible PDF Library listing. All findings are from extracted master text only, not page-image verification. The volume boundary is merged with the next 701-750 source in the extracted text.
- Pages 59-1 to 59-4 (660-663): pneumatic impact wrenches and sockets; pneumatic angle grinders, rubber pads, Rustibus angle de-scalers and Magno rollers; pneumatic die/straight grinders and derusting brushes. Codes 5901xx, 5903xx.
- Pages 59-5 to 59-10 (664-669): pneumatic hand/heavy-duty rotary drills, chipping/scaling hammers, manufacturer comparison tables, deck scalers (pneumatic, engine and electric), replacement heads and Trelawny multi-head deck scaler SF-11. Codes 5903xx–5904xx. Manufacturer/model tables are not separate IMPA codes.
- Pages 59-11 to 59-15 (670-674): replacement cutter heads, large-area Trelawny TFP200 deck de-scalers, Rustibus 2000/1200/400 electric/diesel/pneumatic scaling machines and chain drums; Rustbit 500 electric chain impact scaler and electric power edgers. Notable catalogue electrical variants include Rustibus 2000 AC 220/440 V and Rustibus 1200/400 AC 220/440 V; validate original source before procurement.
- Pages 59-16 to 59-20 (675-679): electric/air scaling machines, Trelawny accessories and replacement heads, pneumatic auto files, long-handle scrapers, long-reach scalers and attachments, pneumatic jet chisels. Code families 5904xx–5905xx.
- Pages 59-21 to 59-22 (680-681): spare needles/supporters and full parts lists for JC-16/JT-20/JEX-24/JEX-66 pneumatic jet chisels; force and pressure conversion tables. Parts manufacturer IDs (TP/TQ/TA) must remain separate from IMPA item codes.
- Pages 59-27 to 59-30 (682-685): pneumatic flux chippers, peening preparation tools, belt/orbital sanders, pneumatic needle scalers, pneumatic chisel hammers and scalers, spare chisels, heavy-duty Trelawny VL200/VL303 tools and pneumatic pipe scalers. Codes 5905xx–5906xx.
- Pages 59-31 to 59-35 (686-690): pneumatic hacksaws and spare blades, explosion-proof air saws, neoprene rubber buckets, air motors, air winches, portable pneumatic sand blasters and abrasive-recycle units. Includes hazardous-area equipment; use specifications and ATEX notes carefully.
- Pages 59-36 to 59-45 (691-700): additional sand-blasting equipment, tank-cleaning machines, tank-cleaning hoses/accessories/saddles/hoists/reels, Butterworth K/SK/SSK tank washers, industrial pneumatic/electric vacuum cleaners and the start of high-pressure cleaners. Codes include 5906xx and 5921xx. Page 700 begins high-pressure cleaner series including electric AC 220/440 V, diesel and petrol variants.
- No production CSV, app source, APK, deployment or public product data changed. No candidates promoted. Text review of volume 651-700 is complete through page 700. Next sequential source is IMPA Edition 5-701-750, catalogue page 701 (printed 59-46); source PDF is not available in the accessible Library listing, so continue text-only unless the PDF becomes accessible.

## Continued text-only triage — IMPA Edition 5-701-750 — 2026-11-29 (through catalogue page 705)
- The original 701-750 PDF was not found in the accessible PDF Library listing. Continued using extracted master text only; no page-image verification is claimed.
- Page 59-46 (701): electric and diesel high-pressure cleaners (500/750/1,000 bar) and the start of hold-cleaning guns. Hold-cleaning gun references include Hydraflex 590742; associated accessories and couplings need image-level verification.
- Pages 59-47 to 59-48 (702-703): Rustibus RCJ-3000, Maxi-Gun and other hold-cleaning guns; compressed-air filters, lubricators, regulators, FRL combinations and portable air filter-lubricator Air-Pro. Code families 5907xx/5908xx.
- Page 59-49 (704): air distributors, tank-style air manifolds, cordless drill drivers and start of electric hand tools. Codes 590891, 590901/590905 and manufacturer/model details.
- Page 59-50 (705): cordless impact wrenches, portable electric drills and electric angle grinders with 110/220 V variants. Code families 5909xx and 5910xx. Model/specification tables are text-extracted and not visually validated.
- No production CSV, app source, APK, deployment or public product data changed. No candidates promoted. Next sequential catalogue page is 706 (printed 59-51).

## Continued text-only triage — IMPA Edition 5-701-750 — 2026-11-29 (through catalogue page 710)
- Original PDF 701-750 is not available in the accessible PDF Library listing; this review is extracted master text only.
- Pages 59-51 to 59-55 (706-710): electric straight/bench/die grinders and accessories; electric nibblers and punches/dies; electric sheet/orbital sanders, shears, planers, circular saws, rod cutters, jig saws, spare blades/wheels and electric blowers. Code families 5910xx–5911xx. These tables list 110 V and 220 V single-phase variants and must preserve voltage/phase when transcribed.
- Manufacturer-specific comparison references are separate from IMPA item codes; replacement pads, nuts, blades and dies often require the exact manufacturer/model to ensure fit.
- No production CSV, app source, APK, deployment or public product data changed. No candidates promoted. Next sequential catalogue page is 711 (printed 59-56).

## Continued text-only triage — IMPA Edition 5-701-750 — 2026-11-29 (through catalogue page 750)
- Original PDF 701-750 is not present in the accessible PDF Library listing. Continued from extracted master text only; no page-image verification is claimed.
- Pages 59-56 to 59-59 (711-714): electric drill presses, electric jet chisels and spare needles; comparison tables for electric drills, angle/bench/straight/die grinders, sheet sanders, nibblers, hand shears, planers, circular saws, rod cutters, jig saws and blowers. Manufacturer model comparison data is separate from IMPA codes.
- Pages 59-60 to 59-65 (715-720): electric and pneumatic chain hoists; portable electric fans, ventilation tubes and explosion-proof ventilation ducts; portable air movers, jet fan/venturi air movers, deck-mount blowers, electric/pneumatic/water-driven gas-freeing fans, Jetfan series and ventilation equipment. Preserve hazardous-area ratings and drive medium.
- Pages 59-66 to 59-67 (721-722): Jetfan 70/125, electric blowers/exhausters and intrinsically safe models; pneumatic diaphragm pump families and component/material compatibility tables. Material options include aluminum, cast iron, stainless steel, Hastelloy, PTFE, Viton, Buna-N, etc.; ensure fluid compatibility and suffix selection are not lost.
- Pages 59-68 to 59-72 (723-727): continued Wilden/Versa-Matic air-operated double-diaphragm pumps, metal and plastic pump ranges, high-pressure double-diaphragm pumps. These tables are dense model/port/material/seal matrices and should not be imported from OCR without visual verification.
- Pages 59-73 to 59-80 (728-735): electric and pneumatic sump pumps, sludge/trash pumps, portable battery pumps, pneumatic drum/piston pumps, vacuum/suction-pressure systems, mucking pumps, steam ejectors, air-operated wash pumps, internal gear pumps and end-suction centrifugal pumps. Page 735 is a cross-reference comparison of diaphragm-pump manufacturers (Yamada, Wilden, ARO, Warren Rupp), not independent IMPA descriptions.
- Pages 59-81 to 59-82 (736-737): diaphragm pump series/model nomenclature and conversion tables; reference data, not standalone product tables.
- Pages 61 divider and chapter index (738-739): Hand Tools chapter and index only.
- Pages 61-1 to 61-11 (740-750): socket wrench sets and sockets in 1/4", 3/8", 1/2", 3/4" and 1" square drives; 6-point/12-point sockets, deep sockets, ratchet handles, nut spinner handles, sliding T handles, cross bars, speeder handles, extension bars, universal joints, adapters, driver sockets, stud removers and power wrenches; then double open-end wrench sets and 12-point double-offset wrench sets begin. Code families 6101xx. Preserve square-drive size, opening size, point count and measurement standard (metric/American/British Standard).
- OCR risks: codes with embedded spaces, split suffixes, model identifiers and maker part numbers mixed with IMPA codes. No candidates promoted to production.
- No production CSV, app source, APK, deployment or public product data changed. Sequential text review of IMPA Edition 5-701-750 is complete through page 750. Next source volume begins catalogue page 751 (IMPA Edition 5-751-800); original PDF availability must be checked before claiming visual verification.

## Continued text-only triage — IMPA Edition 5-751-800 — 2026-11-29 (through catalogue page 775)
- The original 751-800 PDF was not found in the accessible PDF Library listing. Continued from extracted master text only; no page-image verification is claimed.
- Pages 61-12 to 61-16 (751-755): double-open-end wrench sets, single-open-end and 12-point wrenches, 12-point double-end/offset and open-box combination wrench sets, ratcheting combination wrenches and T-type/flex/socket wrenches. Code families 6105xx–6109xx.
- Pages 61-17 to 61-21 (756-760): Y-type wrenches, offset/spud-end wrenches, single/double-head ratchet wrenches, striking/slogging wrenches, adjustable hook spanners, hook spanners, Allen/hex keys and sets, straight/45°/S-type pipe wrenches, motor/chain pipe wrenches, adjustable wrenches and internal pipe wrenches. Code families 6109xx–6113xx.
- Pages 61-22 to 61-24 (761-763): torque tools (beam, dial, preset, ratchet and torque drivers), bolt tension measuring machines; adjustable/combination, bent-nose, long-nose, plier-wrenches, plastic-pipe gripping pliers, water-pump/channel-lock pliers and vise-grip pliers. Code families 6114xx–6116xx.
- Pages 61-25 to 61-29 (764-768): side-cutting, combination, round-nose, bent-nose, duckbill and flat-nose pliers; insulated tools up to 1,000 V conforming to IEC 60900/DIN EN 60900; diagonal cutters, cable-shoe crimpers, hydraulic cable-shoe pliers, wire strippers and electrician pliers. Code families 6116xx–6117xx.
- Pages 61-30 to 61-31 (769-770): sheet-metal snips, tweezers, external/internal stop-ring pliers, cloth scissors, electrician/heavy-duty knives and bolt cutters (straight edge, insulated and non-insulated). Code families 6117xx–6118xx.
- Pages 61-32 to 61-35 (771-774): angle-edge bolt cutters, wire-rope cutters, cable cutters, hydraulic cable cutters, portable midget cutters, rod cutters, bench shears, gasket/washer cutters, packing hooks, chain-type/single-wheel pipe cutters, copper/brass tube cutters, tube flaring/expanders. Code families 6118xx–6120xx.
- Pages 61-35 to 61-36 (774-775): wood-handle heavy-duty/general-purpose screwdrivers and plastic-handle heavy-duty screwdrivers, including insulated 1,000 V variants. Code families 6122xx.
- Important caution: OCR split code digits and may merge left/right code columns and metric/Whitworth bolt-size references. Insulation ratings and tool standards must be retained exactly. No candidates promoted to production.
- No production CSV, app source, APK, deployment or public product data changed. Next sequential catalogue page is 776 (printed 61-37).

## Continued text-only triage — IMPA Edition 5-751-800 and 801-850 — 2026-11-29 (through catalogue page 825)
- Original PDFs 751-800 and 801-850 are not present in the accessible PDF Library listing. Continued from extracted master text only; no page-image verification is claimed.
- Pages 61-37 to 61-41 (776-780): stubby/ratchet screwdrivers, hexagon nut drivers, flexible-blade nut drivers, offset/precision/watchmaker/impact/spark-testing/automatic screwdrivers, detachable/Pozidriv/long-blade sets; then ball-pein, sledge, cross-pein, claw, chipping, testing, combination, copper/lead/brass/aluminium/rubber/plastic/wood hammers and spare handles/tips. Code families 6123xx–6126xx.
- Pages 61-42 to 61-46 (781-785): glass cutters (straight/circular/gauge-glass), carpenters' pincers, nail puller/crowbars, cold/cape/concrete/cross-cut/hot/caulking chisels and round-hole punches. Code families 6126xx–6130xx.
- Pages 61-47 to 61-51 (786-790): punching dies/sets, center punches and sets, pin/rivet punches, chisel/punch sets, letter/figure sets and stencils, cast iron/steel anvils, blacksmith tongs, bearing/deck/angle/yacht/hand scrapers, hand saws and files, magnets. Code families 6130xx–6134xx.
- Pages 61-52 to 61-56 (791-795): hacksaw frames/blades, machine saw blades, pin vises/hand drills/breast drills/ratchet braces, ship-head and machine auger bits, Japanese gimlets, bench planes/wood gouges/trowels/putty knives, shovels, electrician tool belts/bags, pipe benders and hydraulic pipe benders. Code families 6134xx–6137xx.
- Pages 61-57 to 61-61 (796-800): pipe vises, clamp-base/parallel bench/milling vises, swivel bases and jaw pads, handy tool sets, steel/plastic tool boxes and parts cabinets, master tools/parts lockers, shelves and work benches; drum opening spanners and drum cocks. Code families 6137xx–6140xx.
- Pages 61-62 to 61-66 (801-805): rotary/plastic/wing drum pumps; drum hooks/lifting clamps; steel plate/structure clamps; hose bands and stainless banding tools; Straub pipe couplings and repair clamps with EPDM/NBR sleeves; grinding/lapping/nozzle pastes; flat/half-round/round files and abrasives. Code families 6140xx–6143xx. Keep material compatibility and hose OD in the item specs.
- Pages 61-67 to 61-71 (806-810): square/triangle/needle/double-saw files and handles, mounted grinding wheels, hand grinders, abrasive discs, emery cloth/tape, sandpaper, carborundum oil stones, abrasive wheels and wheel-shape/speed specification tables. Code families 6143xx–6146xx. Grinding-wheel speed is a safety-critical specification; never infer max RPM from OCR.
- Pages 61-72 to 61-76 (811-815): abrasive-wheel shape/speed tables and resin-bonded offset/cut-off wheels; portable hand winches; non-geared/ratchet/spur-gear/link-chain hoists and beam trolleys; non-sparking chain hoists; gear/wheel/bearing pullers. Code families 6148xx–6153xx. Preserve load capacity, chain lift, beam fit, proof-test and spark-safe material specs.
- Pages 61-77 to 61-80 (816-819): hydraulic bearing pullers, 700 kgf/cm2 hydraulic hoses/pumps, portable hydraulic jacks (spring and hydraulic return), hydraulic nut splitters, flange jacks, plumber's snake wire pipe cleaners and kinetic rim guns for clearing clogged pipes. Code families 6150xx–6152xx.
- Pages 61-81 to 61-86 (820-825): hand/pneumatic riveters and blind rivets; non-sparking hand tools for tankers/LPG/LNG including aluminum-bronze and beryllium-copper wrenches, socket sets, adjustable/pipe wrenches, hammers, chisels and concrete chisels. Code families 6152xx–6158xx. Preserve alloy and non-sparking designation exactly; beryllium copper is a distinct material family.
- OCR hazards: code digit spacing, left/right column continuation, metric/Whitworth size alignment, material columns, and safety-critical pressure/RPM/load values. No candidates promoted to production.
- No production CSV, app source, APK, deployment or public product data changed. Next sequential catalogue page is 826 (printed 61-87).

## Continued text-only triage — IMPA Edition 5-751-800 / 801-850 / 851-900 — 2026-11-29 (through catalogue page 860)
- Original PDFs 751-800, 801-850 and 851-900 were not found in the accessible PDF Library listing. Continued from extracted master text only; no page-image verification is claimed.
- Pages 61-87 to 61-91 (826-830): non-sparking slip-joint/side-cutting/radio/diagonal pliers, hand/deck/angle scrapers, drum-opening spanners, water-pump pliers, non-sparking screwdrivers, valve wheel wrenches, square/round shovels, putty knives, heavy-duty knives; then Bahco adjustable/pipe wrenches, pliers, cutters and screwdrivers. Preserve alloy designation (aluminium bronze vs beryllium copper) and non-sparking property.
- Pages 61-92 to 61-96 (831-835): Bahco screwdriver blades, straight/chain/strap/universal/corner pipe wrenches, basin wrenches, hex wrenches, pipe threaders/dies, heavy-duty pipe/tube cutters, bolt cutters, flaring tools and tube benders. Codes 6163xx–6167xx; manufacturer type numbers are cross-references, not IMPA codes.
- Pages 61-97 to 61-101 (836-840): CO2 leak-detection sprays and dye-penetrant kits, aluminium extension/straight/step ladders, platform trucks, wheelbarrows, hand trucks, cylinder/drum carriers, hydraulic pallet trucks, roller conveyors, mesh box pallets and marine universal joints. Code families 6170xx–6172xx.
- Pages 61-101 to 61-106 (840-845): air-operated grease pumps and accessories, lubrication piston pumps, grease piston pumps/lubricators, high-pressure grease bucket pumps, oil bucket pumps and air-operated oil lubricators; model families include Ingersoll-Rand LM series and Yamada SKR/DSR/SGR series. Preserve pump ratio, output pressure, air consumption, container size, hose pressure rating and grease NLGI grade.
- Pages 61-107 to 61-111 (846-850): grease-gun couplers/adaptors/extension hoses, grease nipples and MacGregor hatch nipples, Stauffer grease/oil cups, flexible grease extension hoses, hand/air grease guns, oil syringes, metallic/plastic oilers, oil jugs, funnels and jerry cans. Several manufacturer PINs appear alongside IMPA codes and must remain distinct.
- Pages 61-112 and 63 divider/index (851-852): engine stores guide illustration and cutting tools chapter index; not product rows.
- Pages 63-1 to 63-3 (853-855): HSS straight-shank twist drills, metric drill sets, Morse taper drills, long twist drills. Code family 6301xx.
- Pages 63-4 to 63-8 (856-860): Morse taper drills, center drills (A/B/C/R types), hand reamers (straight/helical), step drills, Morse taper reamers, adjustable reamer sets, metric coarse/fine hand taps (carbon steel/HSS). Code families 6304xx–6312xx. Preserve diameter, flute/overall length, Morse taper, material and thread pitch.
- OCR hazards: code digits split by spaces, dense drill diameter tables, adjacent carbon-steel/HSS columns, manufacturer model and part numbers. No OCR candidates promoted to production.
- No production CSV, app source, APK, deployment or public product data changed. Next sequential catalogue page is 861 (printed 63-9).

## Continued text-only triage — IMPA Edition 5-851-900 — 2026-11-29 (through catalogue page 873)
- Original PDF 851-900 is not available in the accessible PDF Library listing. Continued from extracted master text only; no page-image verification is claimed.
- Pages 63-9 to 63-13 (861-865): metric fine, Whitworth coarse and Unified coarse hand taps; straight-pipe (G/PF) and taper-pipe (Rc/PT) taps; American pipe thread taps; round adjustable dies for metric coarse/fine, Whitworth, BSP/PF/PT and NPT/NPS threads. Code families 6311xx–6317xx. Thread form, standard, nominal size, pitch, material (carbon steel/HSS), and tap-set quantity must remain distinct.
- Pages 63-14 to 63-16 (866-868): Whitworth and straight/taper pipe-thread dies, American pipe-thread dies, metric coarse hex rethreading dies, Whitworth rethreading dies, pipe-thread rethreading dies and screw-plate/thread-cutting sets. Code families 6319xx–6322xx. OCR columns include nominal thread, TPI/pitch, OD and die thickness; don't normalize without image QA.
- Page 63-17 (869): screw plate sets for unified coarse, Whitworth coarse and straight-pipe threading; single-tap or three-tap configurations. Code families 6322xx.
- Pages 63-18 to 63-20 (870-872): tap wrenches (straight/T-type), round die stocks, lathe dogs, keyed/keyless drill chucks, drill sleeves, Morse taper sockets, drill chuck arbors, drift keys, live/lathe/rolling/bevel centers. Code families 6323xx–6334xx.
- Page 63-21 (873): screw extractors and extractor sets, carbide rotary burrs (cylindrical, ball, tree, cone, flame and related shapes). Rotary burr text recommends portable grinders at 10,000 RPM or more; preserve RPM/tool compatibility notes. Code families 6324xx–6325xx.
- No production CSV, app source, APK, deployment or public product data changed. No candidates promoted. Next sequential page is 874 (printed 63-22).

## Continued text-only triage — IMPA Edition 5-851-900 — 2026-11-29 (through catalogue page 900)
- Original PDF 851-900 is not available in the accessible PDF Library listing. Continued from extracted master text only; no page-image verification is claimed.
- Pages 63-22 to 63-26 (874-878): HSS square/rectangular/round tool bits, plate cutting-off bits, single-point carbide tipped turning tools, carbide insert types and geometries, carbide throw-away inserts and specifications (shape, basic size, inscribed circle, clearance angle, corner height, thickness, hole and chip-breaker). Code families 6326xx–6329xx.
- Pages 63-27 to 63-31 (879-883): HSS welded tool bits (right/left/straight), pointed/knife/bent/finishing/parting/spring tools, boring/threading tools, spring threading tools, tool-bit holders, 3-way insertion holders, plain boring bars. Code families 6330xx–6332xx.
- Pages 63-32 to 63-33 (884-885): knurling holders and knurls, thread restorers/file type, valve-seat cutters, HSS hole saws and hole saw arbors. Code families 6332xx–6335xx.
- Pages 63-34 to 63-39 (886-889): cutting tools chapter code-index pages; index only, not product rows. Do not ingest index page numbers as item descriptions.
- Pages 65-1 to 65-4 (890-893): outside/inside/spring/transfer calipers, one-side calipers, steel compasses/dividers, outside/inside micrometers, tubular/jointed inside micrometers, internal-groove micrometers, depth micrometers, rope gauges, vernier/digital calipers and vernier depth gauges. Code families 6501xx–6505xx.
- Pages 65-5 to 65-7 (894-896): thickness/feeler gauges, screw-pitch/thread gauges, ACME screw-thread gauges, center gauges, wire gauges, drill gauges, measuring cups/glass cylinders, precision balances and spring balances. Code families 6505xx–6507xx. Note OCR code anomalies in volume tables and measurement intervals.
- Pages 65-8 to 65-11 (897-900): stainless/linen/steel measuring tapes, folding rules, convex tape rules, oil gauging/dipping tapes, palm tally counters, water/gasoline/oil finding pastes, steel straight edges, carpenter's/precision try squares, surface plates, combination square sets, V-blocks, pocket levels. Code families 6508xx–6511xx. Preserve material, graduation, range, tolerance and dimensions.
- OCR hazards: code digits split by spaces, adjacent range/measurement columns, units and tolerance misaligned. No candidate mappings promoted to production.
- No production CSV, app source, APK, deployment or public product data changed. Next sequential catalogue page is 901 (printed 65-12).

## Continued text-only triage — IMPA Edition 5-901-950 — 2026-11-29 (through catalogue page 915)
- Original PDF 901-950 was not found in the accessible PDF Library listing. Continued from extracted master text only; no page-image verification is claimed.
- Pages 65-12 to 65-15 (901-904): hand/digital tachometers and contact adaptors; electronic stethoscopes and binaural sound scopes; seawater hydrometers, salinity refractometers, API/light-oil hydrometers; tank sampling bottles and bottom samplers; salinometers and salinometer pots; pH paper/meters and digital pH meters. Code families 6513xx–6514xx.
- Pages 65-16 to 65-20 (905-909): standard dial gauges and bore/cylinder gauges; dial gauge stands and magnetic bases; Bourdon pressure, compound and vacuum gauges; ammonia/refrigerant gauges; glycerine-filled/vibration-resistant pressure gauges with SIKA model tables and mounting/connection variants. Code families 6514xx–6532xx. Preserve pressure range, vacuum range, fluid compatibility, case type, fitting thread, connection position, dial diameter and temperature/vibration class.
- Pages 65-21 to 65-23 (910-912): pressure gauge test units, pressure calibration systems and dead-weight testers; hydraulic and pneumatic calibrators up to 700 bar, digital/analogue models, SIKA PM40/PM700/PC700+ families. Code families 6533xx and 6515xx. Critical: calibrator medium (hydraulic oil vs pneumatic air), pressure range, accuracy, connection and hazardous-area approval must not be mixed.
- Pages 65-24 to 65-26 (913-915): maximum-minimum thermometers, seawater/cabin/refrigerator/meat/test thermometers, tank thermometers with sampler, digital thermometers and thermosensor probes for bearings, engine blocks, liquids, pipes, cables, rotating surfaces and molten non-ferrous metals. Code families 6517xx.
- OCR hazards: code digits split by spaces, manufacturer model strings mixed with IMPA codes, mounting diagrams and connection tables. No candidates promoted to production.
- No production CSV, app source, APK, deployment or public product data changed. Next sequential catalogue page is 916 (printed 65-27).

## Continued text-only triage — IMPA Edition 5-901-950 — 2026-11-29 (through catalogue page 940)
- Original PDF 901-950 was not found in the accessible PDF Library listing. Continued from extracted master text only; no page-image verification is claimed.
- Pages 65-27 to 65-29 (916-918): handheld infrared thermometers, infrared coating tape/spray for polished surfaces, spot/general-purpose IR instruments, high-performance IR pyrometers, Pt1000 and NiCr-Ni temperature sensors and probes (standard, spike, surface, air/gas, Inconel, fast-response, pipe-clamp, high-temp wire and foundry types). Code families 6517xx–6518xx. Preserve temperature range, emissivity, optical ratio, sensor type, probe geometry and material.
- Pages 65-30 to 65-34 (919-923): SIKA SolarTemp/DiTemp industrial digital thermometers and detailed ordering-code matrices for series 801-840, 901-906 and 910-930; SIKA industrial glass thermometers (straight/90°), mounting/casing variants, ranges and replacement capillaries. Code families 6518xx and 6519xx–6520xx. Ordering strings encode stem length, thread type/size, material, tube diameter, cable length and mounting; do not treat them as free-text codes.
- Pages 65-35 to 65-36 (924-925): SIKA straight/90° industrial thermometers, glass replacement inserts/capillaries and variants. Code families 6520xx–6523xx.
- Pages 65-37 to 65-39 (926-928): nitrogen-filled remote-reading exhaust-gas thermometers (80/100 mm casing, bottom/rear/wall/surface/U-clamp mounting), capillary line length options, stainless immersion tubes; SIKA models and part numbers. Code families 6534xx–6535xx. Preserve capillary length (1/3/5 m), casing diameter, connection size, immersion length and mounting.
- Pages 65-40 to 65-41 (929-930): temperature calibrators (ScanSense TC600M and other models) and mercury-actuated dial thermometers, remote-reading and engine stem types. Code families 6525xx and 6526xx. Calibration range, stability, heating block diameter/depth and power supply must remain distinct.
- Pages 65-42 to 65-44 (931-933): temperature sensors for exhaust gas, cooling water, oil/water; thermocouple and resistance sensors, element type (Pt100/Pt1000/Fe-CuNi/NiCr-Ni), immersion length, process thread, cable length, head form/transmitter and approvals. Code families 6525xx and SIKA order-code variants.
- Pages 65-45 to 65-46 (934-935): engine indicators, peak pressure indicators, planimeters for engine indicator diagrams, indicator paper and cords, crankshaft distortion dial gauges, Sigma meters. Code families 6526xx. Preserve speed, pressure range, diagram/paper type and measurement graduations.
- OCR hazards: product tables include long composite manufacturer ordering codes and IMPA codes side-by-side; split characters and mounting diagrams can corrupt critical dimensions. No candidates promoted to production.
- No production CSV, app source, APK, deployment or public product data changed. Next sequential catalogue page is 936 (inspection mirrors/engine inspection tools).

## Continued text-only triage — IMPA Edition 5-901-950 — 2026-11-29 (through catalogue page 950)
- Original PDF 901-950 was not found in the accessible PDF Library listing. Continued from extracted master text only; no page-image verification is claimed.
- Page 65-52 (941): sound level meter, model 1051 (code 652901) with 30-130 dB range, A/C/flat weighting and IEC/JIS reference; rest of page is kgf-to-newton conversion table, not product rows.
- Page 67 divider/index (942): Metal Sheets, Bars, etc. chapter overview and index only.
- Pages 67-1 to 67-3 (943-945): cold-finished steel rounds, hexagons and squares; hot-rolled rounds, hexagons, half-rounds, squares, flats, I-beams and channels. Code families 6701xx–6705xx. Preserve diameter/across-flats, width/depth/thickness, kg per metre and standard lengths.
- Pages 67-4 to 67-5 (946-947): hot-rolled equal/unequal angles, hot-rolled steel plates (galvanized/ungalvanized), checker plates and expanded/diamond mesh plates. Code families 6706xx–6708xx. Plate dimensions, thickness, sheet sizes and mesh SW/LW are order-critical.
- Pages 67-6 to 67-7 (948-949): SK3/SK5 carbon tool-steel rounds, galvanized/ungalvanized iron wire, steel piano wire, hot-rolled stainless steel rounds/hexagons (SUS430/SUS304), stainless steel plates. Code families 6709xx–6716xx. Preserve alloy grade and wire/round dimensions.
- Page 67-8 (950): copper rounds, copper sheets and copper wire; code families 6718xx and 6719xx. Copper sheet size/thickness and round diameter/length determine ordering.
- No production CSV, app source, APK, deployment or public product data changed. No candidates promoted. Next sequential catalogue page is 951 (next volume).

## Continued text-only triage — IMPA Edition 5-951-1000 — 2026-11-29 (complete through catalogue page 1000)
- Original PDF 951-1000 was not found in the accessible PDF Library listing. Continued from extracted master text only; no page-image verification is claimed.
- Pages 67-9 to 67-12 (951-954): brass rounds, squares, hexagons, plates, shims and wire; naval brass and high-tension brass rounds; bronze castings and phosphor bronze wire; aluminium rounds/squares/hexagons/plates; lead plates/wire. Code families 6721xx–6733xx. Preserve alloy/composition, solid vs hollow casting, dimensions and standard stock length.
- Pages 67-13 to 67-17 (955-959): zinc plates, zinc casting rounds, zinc anodes and replacement elements, adhesive anticorrosive zinc tapes, zinc anodes for ballast tanks, ship hulls and drilling rigs; aluminium anodes for ballast tanks, hulls/stern parts and drilling rigs; soft magnetic iron bars/plates and magnetic-property classes. Code families 6733xx–6736xx. Critical: anode type, alloy, geometry, core diameter, life, installation (bolt-on/weld-on), welding-bar orientation and application area must be preserved.
- Pages 67-18 to 67-21 (960-963): plain steel gratings, FRP/polyester/epoxy gratings, mesh/wire gauze, alloy reference tables, DURAGRID phenolic fiberglass grating and installation/performance specifications. Code families 6738xx–6739xx. FRP fire/spark/chemical-resistance claims are product-specific; retain exact manufacturer approvals and panel dimensions.
- Page 69 divider (964): Screws & Nuts chapter overview; not item rows.
- Pages 69-1 to 69-4 (965-968): thread standards and reference tables for metric, Whitworth, unified, pipe, gas and hose-coupling threads; bolt/spanner across-flats tables. Reference material, not item rows.
- Page 69-5 to 69-6 (969-970): diagrams/identification guide for bolt, screw, nut, washer, circlip, key/pin, hook/eye and U-bolt types. Reference illustrations only.
- Pages 69-7 to 69-17 (971-981): steel and stainless steel hex bolts, bolt-with-nut sets, brass bolts and sets, socket-head/flat-head/button-head screws, carriage bolts, studs and threaded rods, eye bolts/nuts, wing bolts, ship's steel pipe U-bolts, hex nuts and wing nuts. Code families 6901xx–6951xx. This is a very dense table; OCR splits code digits and merges adjacent bolt-only/bolt-with-nut columns. Preserve material, strength class, diameter, pitch, length, head style, thread standard and whether nut included.
- Pages 69-18 to 69-22 (982-986): hexagon socket/flat/button head screws, carriage bolts, studs, eye bolts, dog bolts, wing bolts, ship pipe U-bolts, hex/wing/eye nuts, helicoil inserts and installation tools. Code families 6905xx–6967xx. Some components (e.g. seats/nuts) are ordered separately; never infer they are included in a set.
- Pages 69-23 to 69-25 (987-989): machine screws (slotted and cross-recessed), tapping/sheet-metal screws, wood screws and plain/single-flapped/double-flapped washers. Code families 6940xx–6950xx.
- Pages 69-26 to 69-30 (990-994): spring lock washers, Super Lock washers, C/E-type steel retaining rings and circlip kits, machine keys, dowel-pin kits, taper pins, split pins, cold-headed rivets, spring pins, toggle pins, brass cup/screw/eye hooks and gate hooks/eyes. Code families 6952xx–6968xx.
- Pages 71 divider (995): Pipes & Tubes chapter overview; not product rows.
- Pages 71-1 to 71-5 (996-1000): galvanized/ungalvanized carbon steel ordinary piping; carbon steel pressure pipes (ERW/seamless, schedules 40/80/160); high-pressure steel pipes; high-temperature steel pipes; low-temperature steel pipes; carbon-steel precision hydraulic-line tubes (OST-1/OST-2 classes). Code families 7101xx–7107xx. Preserve JIS/ASTM/BS/DIN standard, ERW vs seamless, schedule, nominal size, OD, wall thickness, test pressure, temperature class, length and working pressure.
- OCR hazards: code digits split by spaces, bolt-only vs bolt-with-nut columns, thread pitch/standard, metal grades, pressure/schedule columns and table row wrapping. No candidates promoted to production.
- No production CSV, app source, APK, deployment or public product data changed. Sequential text review of IMPA Edition 5-951-1000 is complete through page 1000. The current master-text artifact ends at catalogue page 1000; next review needs source text/PDF for Edition 5-1001-1050 (or remaining volume sequence) and visual verification where source PDFs can be obtained.

## Visual source verification — IMPA Edition 5-701-750 PDF — 2026-11-29
- Retrieved and inspected all 50 original PDF page images for the 701-750 volume (pages 1-50), completing a sequential image pass from first to last page. Printed catalogue sequence starts at 73-1 and reaches 73-40.
- Visual subject coverage: malleable cast-iron fittings; steel butt-weld and threaded high-pressure fittings; brass threaded/flared/flareless tube fittings; stainless-steel flareless fittings and accessories; Ermeto high-pressure couplings; cast-iron, carbon-steel and stainless-steel flanges (DIN/JIS/ANSI); 21 MPa square hydraulic flanges; flexible pipe couplings and their construction/installation/ordering specifications.
- Visually inspected original tables, diagrams, dimensions and code columns. This is a page-image review, not yet complete row-by-row structured transcription or independent double-entry QA; do not mark every code-description association as fully verified until that work is completed.
- Key safety/selection fields seen in original pages include fitting material, thread standard, pressure class/rating, tube OD, nominal size, flange standard, PN/Class, bolt circle/hole count, gasket material, temperature range and coupling deflection/expansion.
- This supersedes the earlier note that 701-750 PDF was unavailable: the original 50-page PDF has now been retrieved from the Library and inspected. No production CSV, app source, APK, deployment or public product data changed. No candidates promoted.
- Next source volume after 701-750 is 751-800; the master extracted text review for that volume is already complete through catalogue page 800, but original PDF image review remains outstanding.

## Source-volume identification correction — 2026-11-29
- The 50-page PDF inspected in the immediately preceding image-review pass is definitively named **IMPA Edition 5-1001-1050.pdf** (Library file id file_00000000c2e481f495f139ba1077db18), not 701-750. Its printed pages run 73-1 to 73-40, which corresponds to catalogue pages 1001-1050. All 50 pages of that 1001-1050 PDF were visually inspected.
- Correct the preceding heading "Visual source verification — IMPA Edition 5-701-750 PDF": it was mislabeled. The page-image review belongs to **1001-1050**. Do not treat it as visual verification of 701-750.
- The 701-750 volume remains text-only review from the extracted master text; its original PDF has not yet been located in the accessible Library.
- Visual subject coverage of the actual 1001-1050 volume: malleable cast-iron fittings; steel butt-weld and threaded high-pressure fittings; brass threaded/flared/flareless tube fittings; stainless-steel flareless fittings/accessories; Ermeto high-pressure couplings; cast-iron/carbon-steel/stainless-steel flanges (DIN/JIS/ANSI); hydraulic square flanges; flexible pipe couplings.
- No production CSV, app source, APK, deployment or public product data changed. This correction supersedes the mislabeled 701-750 visual-review entry.

## Continued text-only triage — IMPA Edition 5-1051-1100 — 2026-11-29 (complete through catalogue page 1100)
- Original PDF 1051-1100 was not found in the accessible PDF Library listing. Continued from extracted master text only; no page-image verification is claimed.
- Pages 73-41 to 73-46 (1051-1056): flexible pipe couplings, ductile cast-iron and cast-steel couplings, slide/sleeve expansion joints, anti-corrosive coated couplings, sleeve-type expansion joints and JIS rubber expansion joints; rubber bellow expansion joints with DIN flanges, gaskets and temperature/pressure limits; British/American pipe-thread standards and conversion tables. Code families 7349xx–7351xx. Preserve middle-ring length, nominal pipe OD, follower dimensions, test pressure, sleeve/body material, expansion/contraction, pressure/temperature limits and elastomer compound.
- Pages 75 divider and index (1057-1064): Valves & Cocks chapter divider, application tables, JIS F valve-number/code cross-reference index pages. These are selection/index reference material, not individual product rows.
- Pages 75-1 to 75-4 (1065-1068): JIS valve application tables by service (steam, feedwater, seawater, bilge/ballast, fuel/lube/cargo oil, compressed/control air), pressure/temperature/nominal diameter and valve type; globe/angle/gate/swing-check/cock classes. The JIS F No. cross-reference maps to item codes. Do not treat index page numbers as codes.
- Pages 75-5 to 75-10 (1069-1074): marine cast iron and cast steel globe/angle valves (5/10/16/20/40 kgf/cm2); marine bronze union-bonnet globe/angle valves (5/16/20 kgf/cm2); forged steel globe/angle valves (20/40 kgf/cm2); screw/union end valves, pressure gauge valves and stop valves. Code families 7501xx–7507xx. Pressure class, fluid, steam temperature, valve material, JIS F No., connection type (screw/union/socket-weld/flange), nominal size and flange dimensions are selection-critical.
- Pages 75-11 to 75-14 (1075-1078): cast-iron/cast-steel/bronze gate valves (5/10/16 kgf/cm2), rising-stem gate valves, screw-down check valves, union-bonnet check valves, lift-check valves and air valves. Code families 7508xx–7514xx. Preserve guide type (stem/piston), globe/angle pattern, pressure class and connection.
- Pages 75-15 to 75-18 (1079-1082): pressure-gauge valves (100 kgf/cm2), brass stop valves with bite joints, cast-iron and cast-steel gate valves (JIS F-7363/64/66/69), bronze rising-stem gate valves (F-7367/68), with pressure/inspection tables. Code families 7507xx–7509xx.
- Pages 75-19 to 75-23 (1083-1087): screw-down check valves (globe/angle) in bronze, cast iron and cast steel at 5/10/16/20 kgf/cm2; lift-check valves; stem/piston guide types. Code families 7510xx–7514xx.
- Pages 75-24 to 75-28 (1088-1092): union-bonnet screw-down checks; lift-check valves in bronze/cast iron; swing-check valves; marine cocks and flanged cocks; bronze 16 kgf/cm2 cocks and pressure-gauge cocks. Code families 7512xx–7516xx.
- Pages 75-29 to 75-32 (1093-1096): marine bronze cocks with lock; hose valves in bronze and cast iron, Nakajima coupling type and ANSI/NFPA 1963 fire-hose threads; sizes 15-65 mm and 1-1/2"/2-1/2" with pressure classes. Code families 7516xx–7517xx. Preserve coupling standard, globe/angle pattern, size, pressure and connection thread.
- Pages 75-33 to 75-36 (1097-1100): emergency shut-off valves for fuel/lube oil tanks (pneumatic control or wire-rope pull; cast iron; globe/angle; JIS and DIN PN16), Niikura ESG/ESA model families; bronze screwed globe/angle/gate valves JIS B-2011, 5/10 kgf/cm2. Catalogue references 8745xx and 7518xx; note manufacturer models and IMPA codes are distinct.
- OCR hazards: code digits split by spaces, pressure-class matrices, JIS F references, maker models, threaded connection standards and dimensions merged. No OCR candidates promoted to production.
- No production CSV, app source, APK, deployment or public product data changed. Sequential text review of IMPA Edition 5-1051-1100 is complete through page 1100. Next volume is IMPA Edition 5-1101-1150, catalogue page 1101.

## Continued text-only triage — IMPA Edition 5-1101-1150 — 2026-11-29 (through catalogue page 1122)
- Original PDF 1101-1150 is not present in the accessible PDF Library listing. Continued from extracted master text only; no page-image verification is claimed.
- Pages 75-37 to 75-41 (1101-1105): bronze screwed gate/globe/angle valves at 5/10 kgf/cm2 and 100/125/150 PSI; brass pee/air/drain/three-way cocks, bronze union valves and brass needle valves (straight/angle, ring-joint nut, male/female, hose ends). Code families 7518xx–7521xx. Preserve pressure rating, PT/PF thread standard, nominal size, tube OD, port style and connection.
- Pages 75-42 to 75-43 (1106-1107): brass threaded needle valves (up to 60 kgf/cm2 at 80°C) and butterfly valve technical specifications, materials and actuator types (lever, worm gear, center handle, pneumatic and motorized). Code families 7521xx–7522xx. Critical: seat elastomer (NBR vs EPDM), body/disc material, pressure/temp range and flange standard; source warns EPDM must not be used in oil or oil-containing fluids.
- Pages 75-44 to 75-45 (1108-1109): wafer and double-flanged large-diameter butterfly valves (Tomoe 700G/700E), sizes 40-1350 mm, JIS/ANSI/DIN/BS flange standards, bolt dimensions, actuator options and material tables. Code families 7522xx. Model/manufacturer references remain separate from IMPA codes.
- Pages 75-46 to 75-47 (1110-1111): diaphragm valves (handwheel, piston operated reverse/direct/double acting, straight-way type) with body/diaphragm material and pressure/temperature ranges; small bronze screwed globe/angle valves B-2011, 5/10 kgf/cm2. Code family 7524xx. Preserve diaphragm material (rubber/PTFE), body lining, actuator fail position and process fluid compatibility.
- Pages 75-48 to 75-50 (1112-1114): bronze and cast-iron pipeline Y-strainers, screwed/flanged 16/10 kgf/cm2, bronze V-strainers, marine can-water filters and stainless filter elements; DIN cast-iron single strainers PN10/16, basket/perforated plate/woven-wire options and flow-rate/screen-area tables. Code families 7524xx, 8720xx. Preserve mesh/perforation, material, pressure, flow rate, flange standard and basket removal clearance.
- Page 75-51 (1115): DIN cast-iron mud boxes, basket type, straight/angle, suction line pump protection; dimensions, basket material, cover seal and body test pressure; codes 872065–872086. Steam traps section begins.
- Pages 75-52 to 75-53 (1116-1117): thermodynamic steam traps, free-float and micro-disk traps, cast/malleable iron, screwed/flanged; 16 kgf/cm2 max working pressure, 0.3 kgf/cm2 minimum, 220°C max temp; flapper-type flow indicators. Code families 7524xx–7525xx.
- Pages 75-54 to 75-56 (1118-1120): gear/Roots oil flowmeters for fuel/diesel/kerosene/light/heavy oil, ±0.5% accuracy, transmitter options; paddle-type and piston-type liquid flow switches (SIKA), with pressure/temperature/contact rating and pipe-size ranges. Code families 7525xx. Preserve viscosity, flow range, accuracy, medium, electrical contact ratings and installation direction.
- Pages 75-57 to 75-58 (1121-1122): engine indicator cocks for Sulzer/Man/B&W and sleeve-packing replacement instruments; engine-maker/type and cylinder connection determine compatibility. Code family 7526xx. Spare parts and refrigerant control chapter begin at end of page 1122.
- OCR hazards: code digit spacing, model/manufacturer strings, thread standards, material and elastomer columns, PN/PSI/kgf/cm2 units and dimensions. No candidates promoted to production.
- No production CSV, app source, APK, deployment or public product data changed. Next sequential catalogue page is 1123 (refrigerant automatic controls).
