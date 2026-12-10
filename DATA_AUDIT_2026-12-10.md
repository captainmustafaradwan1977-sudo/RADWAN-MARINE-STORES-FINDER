# Data audit — 2026-12-10

This audit is based on direct inspection of the four mounted CSV files in the active work session. It is not a catalogue completeness claim.

## Direct counts
- `RADWAN_IMPA_VISUALLY_VERIFIED_PIPE_SAMPLE.csv`: 163 rows; 163 unique IMPA codes; status value only `VISUALLY_VERIFIED`.
- `RADWAN_IMPA_PRIVATE_CATALOGUE_IMPORT.csv`: 24,312 rows; 24,312 unique six-digit candidates; no verification_status column. Treat every row as unverified OCR candidate.
- `RADWAN_IMPA_COMPLETE_IMPORT.csv`: 31,963 code-hit rows; 25,197 distinct codes. This is a code-hit extraction, not a product catalogue.
- `RADWAN_PRIVATE_CATALOGUE_IMPORT_2026-12-09.csv`: 24,475 rows; 24,440 distinct codes; status counts 24,312 UNVERIFIED_CANDIDATE and 163 VISUALLY_VERIFIED; 35 codes overlap between verified and candidate files; zero exact duplicate code+context pairs.
- Combined file SHA-256: `28dd65a990eead70c6394976eb42751cc92ea3a58c3ffba08294de7c30d428e1`.

## Historical 1,757-row dataset
Older Library checkpoints `RADWAN_CONTINUATION_NOTE_2026-11-28_1327.txt` and `...1427.txt` document a cumulative verified file with 1,757 unique visually verified rows through printed page 73-39 of source PDF 1001-1050. The current mounted file with the same base filename contains only 163 rows and covers the early pages 73-2 onward. Do not overwrite either file; the 1,757-row historical bytes remain unrecovered. The 163-row file is a smaller sample, not proof that the historic 1,757 was false.

## Product/application implications
- Current public built-in dataset remains 222 rows, a starter subset.
- Do not commit the private combined CSV or licensed catalogue content to this public repository.
- OCR candidates remain unverified; candidate counts are not product counts.
- The combined CSV is a private staging/import artifact only. Before importing into a device, validate import confirmation, provenance fields, exact duplicate merge semantics, verified/candidate status, offline launch, requisition save/restore, CSV and PDF output.
- Android artifact from workflow run 48303203895 is a debug APK. No physical-device acceptance is established.

## Resume without losing work
1. Recover the historical 1,757-row file bytes from its original working path or Library; compare its SHA-256 and contents with the 163-row sample.
2. Reconcile the 163 sample, historical 1,757 file, and 222 built-in records by exact code+description+variant, not code alone.
3. Keep OCR queues as separate review states.
4. Only append new visually checked records from source page images, with source PDF page, printed folio, item description, size/specification and unit.
