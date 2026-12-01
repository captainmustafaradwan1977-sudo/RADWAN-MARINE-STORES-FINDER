# IMPA Edition 5 — supplementary medical catalogue checkpoint: historical medicines and clinical accessories
Date: 2026-12-01

## Scope and evidence
Sampled recovered-text excerpts around printed pages 39-42 to 39-45 and transition into section 39-43 of the next source segment. OCR/text only; original page images were not inspected. The extraction contains historical medicine descriptions, first-aid accessories and clinical instruments.

## Categories identified
- Historical medicine listings include mouthwash/gargle, nasal preparations, saline infusion, antibiotics (including tetracycline/penicillin families) and sedative/controlled-substance entries.
- Medical accessories: tourniquets, test tubes and stands, urine bottles/reagent strips, stomach tubes, catheter sets, enema equipment, eye-care accessories and dispensing envelopes.
- Clinical/surgical instruments: forceps, hemostatic clamps, surgical gloves, gauze masks, hot-water bottles and ice bags.
- Additional medical equipment in the following source segment includes temperature charts, clinical/digital thermometers, tongue depressors, sutures, sterilizers, crutches and related patient-care items.
- Historical medical publications are listed for vessels without a doctor onboard, including the International Medical Guide for Ships and national merchant-shipping medical guides.

## Data model requirements
1. Separate medicine records from medical devices, instruments, dressings, PPE and publications.
2. Medicine fields: active ingredient, strength, formulation, route, package, expiry/storage, prescription/controlled status, jurisdiction and approved indication from current authoritative product information.
3. Device fields: material, size/dimensions, sterile status, reusable/disposable, packaging and compatibility with clinical procedure.
4. Vessel medical stores: flag/jurisdiction, vessel category, crew count, voyage profile, current governing regulation, medical guide edition and stock/expiry tracking.
5. Keep historical catalogue descriptions separate from current clinical indications, dose recommendations and procurement approvals.

## Safety and data-quality controls
- Historical catalogue statements describing indications or dosage are not medical advice and must not be copied into the app as treatment instructions.
- Do not use the old medicine schedule to establish current onboard stock or substitute medicines. Verify current flag-state rules and obtain advice from a qualified maritime medical professional/pharmacist.
- Controlled medicines and antibiotics require jurisdiction-specific procurement, storage, documentation and dispensing controls.
- OCR may corrupt medicine names, strengths, quantities, code digits and units. No code, drug strength or indication is visually verified.
- No production CSV, catalogue database or app data was modified. No candidate is visually verified.
- Licensed catalogue and third-party medical-guide text remains outside the public repository; this report contains category-level summaries only.
