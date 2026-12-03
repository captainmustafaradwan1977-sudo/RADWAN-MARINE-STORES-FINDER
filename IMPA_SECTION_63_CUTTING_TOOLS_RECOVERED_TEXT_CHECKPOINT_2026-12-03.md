# IMPA Edition 5 — section 63 cutting tools: recovered-text checkpoint
Date: 2026-12-03

## Scope and source boundary
The recovered master text transitions after the 61-series lubrication-pump pages to a source segment labelled "IMPA Edition 5-851-900". It begins section 63, Cutting Tools. Sampled printed pages 63-1 and 63-10, plus the section index. OCR/text only; original page images were not inspected. This is a partial checkpoint, not a complete review of section 63.

## Section 63 index categories observed
- Drills (pages 63-1 to 63-5)
- Reamers (63-5 to 63-7)
- Taps and dies (63-7 to 63-18)
- Lathe-machine attachments (63-18)
- Drill-machine attachments (63-18 to 63-20)
- Screw extractors (63-20 to 63-21)
- Carbide rotary burs (63-21)
- Tool bits/carbide tips (63-22 to 63-31)
- Tool-bit holders (63-31 to 63-32)
- Thread restorers, file type (63-32)
- Valve-seat cutters (63-32 to 63-33)
- Hole saws (63-33 to 63-34)

## Sampled products and attributes
- Straight-shank HSS twist drills: metric and imperial diameter families, flute length, overall length, material and ordering-code families.
- Hand taps: Whitworth coarse and Unified coarse, supplied as three-piece sets; carbon-steel or high-speed-steel variants.
- Straight pipe taps for straight pipe threads, with G/ISO or PF thread families indicated.
- Thread data includes nominal designation, diameter, threads per inch or pitch, flute length and overall length.

## Data model requirements
1. Keep drill diameter, flute length and overall length as separate fields; distinguish metric and imperial diameter systems.
2. Tap records must preserve thread system (Whitworth, Unified, metric, G/ISO, PF), nominal designation, pitch/TPI, material, hand/machine use and set composition.
3. Preserve carbon steel vs HSS as material grades; do not merge them into one generic "steel" value.
4. Include thread tolerance/class and standard only when supported by the source or manufacturer documentation.
5. For pipe taps, preserve exact thread family and taper/parallel form; do not treat G, PF and NPT as interchangeable.

## Safety and data-quality controls
- Drill/tap selection depends on workpiece material, hole size, thread system, pitch and tolerance. Do not generate drill-size recommendations from OCR alone.
- Verify tap drill sizes and thread standards from authoritative current engineering tables before using in procurement or machining instructions.
- OCR may corrupt diameter, TPI/pitch, code digits and length columns. No ordering code or numeric dimension is visually verified.
- No production CSV, catalogue database or app data was modified; no candidate is visually verified.
- Licensed catalogue text and row-level product data remain outside the public repository; this report contains category-level summaries only.
