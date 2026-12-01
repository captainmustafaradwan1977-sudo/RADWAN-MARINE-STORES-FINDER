# RADWAN — IMPA Edition 5-401-450 source-review checkpoint

Date: 2026-11-30  
Repository: `captainmustafaradwan1977-sudo/RADWAN-MARINE-STORES-FINDER`  
Source: user-provided `IMPA Edition 5-401-450.pdf` (50 PDF pages)

## Source review completed

All 50 PDF pages were reopened and visually surveyed in sequence. Logical catalogue pages 401–450 map to PDF pages 1–50. The printed book page labels span 35-7 through 37-34; those printed labels are not the logical 401–450 numbering.

Topic coverage:
- Catalogue pp.401–412: hoses, hose nozzles, air-hose couplings, quick-connect and high/ultra-high-pressure couplings, cam-and-groove couplings, adaptors, accessories and conversion tables.
- pp.413–416: Nautical Equipment divider and code index.
- pp.417–434: bells/horns, handheld and GMDSS radios, communication equipment, ship-borne telephones, clocks, stopwatches, navigation calculators, planimeters, chart plotters, clinometers, meteorological instruments, sounding equipment, sextants/binoculars, navigation lights, searchlights, camera monitoring and day signals.
- pp.435–442: British, American, Japanese, NIMA, ITU and IMO publications, sailing directions, charts/reference tables and regulations.
- pp.443–449: marine stores guide, chart catalogues/charts, marine forms, chart-room instruments, magnifiers, merchant flags, signal flags and flag-handling accessories, window wipers and clear-view screens.
- p.450: GMDSS/Inmarsat explanatory reference material; no product-code table.

## Review quality and unresolved items

- Source identity and complete page range verified.
- Index pages and explanatory pages are distinguished from product tables.
- Several dense or ambiguous table layouts require a second pass before data normalization, notably the nationality-by-size merchant flag matrices, illuminated magnifier electrical variants, and portions of navigation/flashing lamp tables.
- Some source descriptions and reference tables contain historical editions/years; do not silently update or modernize them.
- No production catalogue data was imported or changed in this source-review task.
- No ISSA content was added.

## Public-repository data protection

The project README explicitly states that licensed IMPA book text and a redistributed catalogue database must not be committed to this public repository. The detailed working transcriptions that were briefly committed as temporary ledger files have therefore been removed from the public branch. Only this non-substitutive progress summary is retained; it does not reproduce the catalogue's item descriptions or tables.

Keep detailed source-derived catalogue data in private, authorized storage or on the user's device. The public application should continue to accept a private CSV import locally and visibly distinguish visually verified rows from unverified OCR candidates.

## Next controlled engineering steps

1. Reconcile this source's page inventory against the existing full-page inventory without replacing earlier reviewed ranges.
2. Keep uncertain rows in a private pending-review queue; verify them against the exact page image before approval.
3. Build/validate a private staging CSV using the app's documented schema; do not commit licensed catalogue descriptions to the public repository.
4. Run code-format, duplicate, required-field, source-page and verification-status checks on the private staging data.
5. Test private CSV import, search by code/description, requisition line selection, export and archive restore without exposing the private data publicly.
6. Run unit tests, GitHub Pages build and Android APK build. Record exact workflow outcomes; do not claim physical-device validation without testing on a device.

## Current repository scope

The app is a bilingual PWA with local IndexedDB catalogue storage, offline shell caching, requisition workflows and CSV archive/history support. The public repository intentionally contains the app shell and tests, not the licensed IMPA catalogue database.


## Second-pass visual quality check — 2026-11-30 19:33Z
- Reopened the original PDF pages 45–47 (catalogue pp.445–447) at full page-image resolution; the magnifier voltage table is now visually legible and its six code/voltage cells can be transcribed without OCR inference.
- Reconfirmed the illuminated magnifier table's distinction between flexible-arm and fixed models, the common 130 mm lens, ×3 magnification and 90 mm focus length. The earlier concern about code/voltage column alignment is cleared by the page image.
- Reopened merchant-flag nationality matrix across both page spreads. It is a three-size matrix (3'×4', 4'×6', 6'×8') with abbreviated continuation digits, blank cells and special markers. OCR line order alone is unsafe; each country row must be reconstructed from the visual column positions. Keep the matrix in the private pending-review queue until each row is manually checked; do not generate missing size variants.
- The International Code of Signals page is an explanatory illustration, not an additional IMPA item-code table.
- This second pass does not add source-derived catalogue descriptions or code tables to the public repository. No production data imported.

## Private candidate-import reconciliation — 2026-12-01
A structural audit was run against the user's private working import file (kept outside this public repository; no catalogue descriptions or code rows were copied here).
- The complete private CSV contains 24,312 rows and 24,312 unique IMPA code strings. Every code matches six digits; no blank contexts, source-file fields or page-estimate fields were found. This is a structural validation only, not visual verification of the source.
- 1,289 private-import rows are associated with IMPA Edition 5-401-450.pdf (including rows with multiple source-file labels); all 1,289 codes are unique within this range.
- Triage by the first catalogue_page_estimate value: 683 rows point to item-page candidates (pp.401–412 or 417–449), 543 rows point to the section/index/reference span (pp.413–416), and 63 rows point first to another page and are cross-reference cases. These are queue classifications only, not approvals.
- The separate final page 450 has no candidate row in this private import; this is consistent with the checkpoint's treatment of p.450 as an explanatory GMDSS/Inmarsat reference page, not proof that every possible code has been captured.
- Created a separate private review CSV named RADWAN_IMPA_401-450_REVIEW_TRIAGE_PRIVATE.csv with the 1,289 rows, their original context/source/page references, a primary-page triage label, and verification_status=UNVERIFIED_CANDIDATE. The original source CSV was not modified. This private file is not committed to the public repository.
- The source PDF itself is not currently present among the files accessible in this working turn, so this reconciliation does not perform a new visual review. Preserve the earlier visual review record for pp.445–447 and the pending merchant-flag matrix; do not promote the 683 item-page candidates or 543 index/reference rows to visually verified.

### Primary-page candidate distribution (private triage; not verified)
The private triage CSV groups each record by the first numeric page in `catalogue_page_estimate`. Counts below describe candidate records, not confirmed product-code counts. Multi-page source references are retained in the private CSV.
| Logical page | Candidate rows | Logical page | Candidate rows | Logical page | Candidate rows |
|---:|---:|---:|---:|---:|---:|
| 401 | 0 | 418 | 3 | 435 | 11 |
| 402 | 4 | 419 | 1 | 436 | 24 |
| 403 | 8 | 420 | 2 | 437 | 39 |
| 404 | 36 | 421 | 2 | 438 | 43 |
| 405 | 14 | 422 | 6 | 439 | 43 |
| 406 | 4 | 423 | 4 | 440 | 25 |
| 407 | 2 | 424 | 4 | 441 | 36 |
| 408 | 17 | 425 | 5 | 442 | 43 |
| 409 | 27 | 426 | 3 | 443 | 15 |
| 410 | 18 | 427 | 6 | 444 | 9 |
| 411 | 0 | 428 | 4 | 445 | 26 |
| 412 | 0 | 429 | 5 | 446 | 109 |
| 413 | 0 | 430 | 2 | 447 | 23 |
| 414 | 161 | 431 | 8 | 448 | 15 |
| 415 | 228 | 432 | 12 | 449 | 3 |
| 416 | 154 | 433 | 15 | 450 | 0 |
| 417 | 5 | 434 | 2 |  |  |

Interpretation:
- Pages 401, 411, 412 and 450 have no record whose first page estimate is that page. This is a coverage gap in the private candidate extract, not proof the book page has no IMPA items.
- Pages 414–416 contain 543 primary-page references and are an index/section-reference review group, not automatically item rows.
- Page 446 is a high-density 109-row candidate cluster and should receive a careful table/column visual pass before any approval.
- Candidate page distribution is a triage aid only. Keep all statuses `UNVERIFIED_CANDIDATE` until the exact source-page image is inspected.
