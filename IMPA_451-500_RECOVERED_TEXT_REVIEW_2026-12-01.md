# IMPA Edition 5 — recovered-text continuation beyond pp.401–450
Date: 2026-12-01

## Scope
Continued sequential inspection of the user's existing Library text extraction `radwan_marine_impa_master_text_ALL_edition5.txt`. The extraction transitions from source file `IMPA Edition 5-401-450.pdf` to `IMPA Edition 5-451-500.pdf`; therefore the continuation below concerns the next catalogue segment, not additional pages of the 401–450 PDF.

## Segment inspected
The recovered text includes catalogue pages approximately 460–498 of the 451–500 source segment:
- Navigation and radio-navigation equipment: radar plotting aids, Loran-C and Decca navigators, direction-finding apparatus, echo-sounding equipment, weather-facsimile receivers, personal locating beacons and man-overboard locating equipment.
- Medical section: shipboard medicine lists and recommended medical inventory, including medicines, dressings, medical instruments and equipment.
- The medical pages contain OCR-sensitive multi-column tables, continuation codes and dosage/pack-size columns. These are catalogue references, not medical advice or a recommendation to administer medicines.

## Data-quality controls
1. Keep this segment separate from the earlier pp.401–450 triage dataset.
2. Do not treat OCR text as visual verification. No code in this segment has been promoted to a visually verified state.
3. For navigation equipment, preserve specification blocks separately from purchasable product rows; some pages provide reference specifications and require further supplier information rather than a fixed stock item.
4. For medical lists, preserve the catalogue's item code, item name, form/strength, pack/quantity and source-page references as separate fields if later structured; do not merge continuation rows or infer missing digits.
5. Apply stricter manual image review to multi-column medical tables and code continuations.
6. Do not add licensed catalogue text or the extracted full catalogue to the public repository.

## Limitations
Only the recovered text was available in this pass; source page images were not inspected. This is a segment-level classification and quality-control note, not a complete extraction or exhaustive row audit. Existing private datasets and all earlier checkpoints remain unchanged.

## Next steps
- Continue reading the recovered extraction sequentially toward the end of the 451–500 segment.
- Keep marine navigation electronics, medical equipment, medicines and publications in separate data categories.
- Require source-image comparison before any production import is marked visually verified.
