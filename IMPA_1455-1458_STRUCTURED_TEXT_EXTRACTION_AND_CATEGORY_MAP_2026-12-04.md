# Structured text extraction — IMPA catalogue pages 1455–1458 — 2026-12-04

## Scope and status
Source: `radwan_marine_impa_master_text_ALL_edition5.txt`, explicit page markers for `IMPA Edition 5-1451-1476.pdf`.
Status: OCR/text extraction and category mapping only. Not visually verified. No production app database changes.

## Page 1455 — cheese, dairy, staple provisions and beverages section begins
Recovered product codes and descriptions:
- 008637 — Cheese Jarlsberg, 22 lb
- 008639 — Cheese Maribo, approx. 14 kg, Danish
- 008643 — Cheese Provolone, 12 lb
- 008645 — Cheese Ricotta, 4 lb
- 008649 — Assorted cheese spread, 125 g × 36 cups, Danish
- 008651 — Kavli bacon cheese, 150 g × 16
- 008653 — Kavli crab cheese, 125 g × 18
- 008655 — Kavli ham cheese, 150 g × 16
- 008657 — Kavli plain cheese, 150 g × 16
- 008659 — Kavli mushroom cheese, 150 g × 16
- 008661 — Kavli shrimp cheese, 150 g × 16
- 008671 — Evaporated milk, 7.5% butterfat, 410 g × 48 tins
- 008672 — Evaporated milk, 9% butterfat, 14.5 oz × 48 tins (OCR size string needs confirmation)
- 008673 — Condensed milk, 8% butterfat, 14 oz × 48 tins
- 008674 — Condensed milk, 8% butterfat, 14 oz × 45 tins (pack count needs confirmation)
- 008681 — Full-cream milk powder, 28% butterfat, 2 kg × 6 tins
- 008683 — Skimmed milk powder, 25 kg bag, Dutch/New Zealand
- 008691 — Whipping cream “Avoset”, OCR pack size “10T × 12 tin” (verify)
- 008801 — White long-grain rice, 25 kg bag
- 008806 — Wheat flour, 25 kg bag, Australia
- 008811 — Granulated sugar, 50 kg bag

The remainder of page 1455 begins beverage categories. Alcoholic beverage entries are present in the source catalogue; this checkpoint records their presence/category coverage only and does not convert them into purchase recommendations or app search suggestions.

## Page 1456 — beverage category continuation
Recovered category coverage:
- Whisky: codes 100501–100571 (individual products and pack sizes in the source)
- Wine / brandy / sherry: codes 100901–100996
- Spirits and liqueur: starts at 101101
This section is not part of the general marine equipment/product catalogue. Keep separate from ordinary ship stores search, subject to the app owner's compliance requirements.

## Page 1457 — beverages, non-alcoholic drinks, tobacco section
Recovered category coverage:
- Japanese spirits/liqueurs continue through codes 101351–101355.
- Soft drinks and mixers: codes 101501–101597 (cola, fruitade, lemonade, orangeade, lemon/lime drinks, mineral/soda/tonic water, isotonic drinks).
- Cigarettes and tobacco category begins at 101701.
For privacy/safety of product catalog functionality, no purchase-facing item recommendations are generated from alcohol or tobacco catalogue categories.

## Page 1458 — tobacco and Japanese tobacco section
Recovered category coverage:
- Cigars and tobacco: codes 101782–101797.
- Japanese cigarettes/tobacco: codes 101902–101931.
Do not expose these as purchase recommendations or active ordering suggestions in the app.

## Reconciliation with prior private import
- The earlier 180-row count remains a count of extracted private-import rows, not verified products.
- The private import contains rows for pages 1455–1458; text coverage now identifies additional dairy/staple provisions and beverage category boundaries.
- Do not infer that missing item rows are absent from the catalogue; OCR extraction and candidate import coverage differ.
- Pages 1459–1476 remain reference/index/end matter and should not be imported as product records.

## Data-quality warnings
1. Several pack sizes and units are OCR-corrupted (e.g. 14-1/2 oz, Avoset cream pack, unit tokens rendered `CfT` or `CIT`). Keep raw OCR strings and mark for visual confirmation.
2. The text shows a likely sequence/row-layout break at the end of page 1454 around code 008401/008403. Confirm page images before using the reconstructed rows.
3. This report is not visual verification, does not authorize final product-code status, and does not change the app database.

## Resume point
Text extraction coverage of the product pages 1451–1458 is now mapped at category and item-text level. Next: reconcile all 1451–1458 rows against the private candidate CSV and mark missing/corrupted entries, then verify against the PDF images when available. No need to repeat earlier page ranges.
