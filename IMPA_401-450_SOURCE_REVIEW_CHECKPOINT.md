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
