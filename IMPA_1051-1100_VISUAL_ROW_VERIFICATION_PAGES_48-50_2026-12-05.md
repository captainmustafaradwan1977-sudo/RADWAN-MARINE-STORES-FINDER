# IMPA 1051–1100 — row-level visual verification, PDF pages 48–50
Date: 2026-12-05

## Source inspection
- Exact source: user-provided IMPA Edition 5-1051-1100.pdf.
- Rendered source images inspected at full page resolution: PDF pages 48, 49 and 50; printed catalogue folios 75-34, 75-35 and 75-36.
- Code, product family, variant, nominal size and listed dimensions were transcribed from the corresponding table rows.

## Verified staging output
- File: RADWAN_IMPA_1051-1100_VISUALLY_VERIFIED_ROWS_PAGES_48-50.csv
- 115 distinct code rows.
- 40 emergency shut-off valve rows: 874501–874510 (globe, pneumatic control), 874511–874520 (globe, wire-rope pull), 874521–874530 (angle, pneumatic control), 874531–874540 (angle, wire-rope pull). JIS 5 kgf/cm² flanged end; Niikura Corporation.
- 48 DIN quick-closing valve rows: 12 each for mechanical straight, mechanical angle, hydraulic/pneumatic straight, hydraulic/pneumatic angle. DN 15–200. Large-size codes are 874641–874648 as printed in the tables. Ductile cast iron; DIN flanged; Econosto.
- 27 bronze screwed B-2011 valve rows: 10 globe rows at 5 kgf/cm², 6 globe rows at 10 kgf/cm², and 11 angle rows at 10 kgf/cm². Nominal sizes and connection/dimension details are included as tabled.

## Verification status meaning
- The code-to-row association, variant and nominal size were checked visually against the page image for every row in this 115-row file.
- Dimensions and weights transcribed into the CSV were read from the same table rows.
- These rows may be marked VISUALLY_VERIFIED_ROW in the staging dataset, but this is not a claim of independent engineering approval or manufacturer confirmation.
- The CSV is a private staging artifact. It has not been imported into the production app catalogue or public repository.

## Important data separation
- Do not merge the four DIN operation/pattern groups, even where dimensions overlap.
- Preserve the JIS 5 kgf/cm² flanged description for emergency shut-off valves separately from DIN PN16 quick-closing valves.
- Preserve B-2011 material, globe/angle pattern, pressure class, nominal size, thread and face-to-face dimensions separately.
- The PDF page number and printed folio are both retained in the CSV.

## Next step
Continue row-level visual verification from PDF page 44 backwards/forwards through the remaining product pages as appropriate, beginning with the 7517xx marine cock and hose-valve families around printed folios 75-30 to 75-33. Do not re-review pages 48–50 unless a later discrepancy is found.