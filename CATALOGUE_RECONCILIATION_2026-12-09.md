# Catalogue reconciliation update — 2026-12-09

This note supersedes older unverified assumptions about the row count in the current visually verified CSV. It does not modify or distribute the private IMPA data.

## Direct file inspection in the active work session
- `RADWAN_IMPA_VISUALLY_VERIFIED_PIPE_SAMPLE.csv`: 163 rows, 163 unique six-digit codes, all status `VISUALLY_VERIFIED`, zero duplicate codes. Source file field points to `IMPA Edition 5-1001-1050.pdf`; printed pages 73-2 onward.
- `RADWAN_IMPA_PRIVATE_CATALOGUE_IMPORT.csv`: 24,312 rows, 24,312 unique six-digit strings, no verification-status column. This is an OCR-derived candidate file and includes false positives; it is not a trusted catalogue.
- `RADWAN_IMPA_COMPLETE_IMPORT.csv`: 31,963 code-hit rows and 25,197 distinct strings, with repeated hits and contexts from numeric tables; not a product catalogue.
- A combined private import was prepared locally: 24,475 rows total = 24,312 OCR candidates + 163 visually verified rows; 24,440 distinct codes; 35 codes overlap across the two sources. Different descriptions/specifications are retained as separate records. This combined CSV is private and is not committed to this public repository.
- Important correction: older continuation notes reported a 1,757-row cumulative visually verified dataset. The currently recovered file is only 163 rows. The 1,757-row file has not yet been recovered and verified in this active session. Do not claim that 1,757 records are present in the current file or application.

## Application code quality fix
- Previous normalizer logic downgraded an exact duplicate record to unverified whenever any overlapping OCR candidate row existed, even if an independently visually verified row for the same code and description was also present.
- Fixed in commit `e8f0639a49309d343a7c48c97ef3ec4b409c33be`: an exact duplicate remains visually verified if at least one source row carries a visual verification status. Distinct descriptions sharing a code remain distinct records, and an unverified alternate description remains unverified.
- Added regression coverage; latest workflow commit `401b1a664bd0c28a0ed8300ebad4aa33d6c02b2b` passed core regression tests and GitHub Pages deployment.
- Android debug APK workflow for the same commit was still running when this note was written. Do not claim a new APK until artifact upload is confirmed.

## Safe next steps
1. Recover the older 1,757-row visually verified CSV from Library using a new exact retrieval route; compare SHA256 and row content before replacing anything.
2. Keep the 24,312 OCR strings marked unverified; review page groups and reject index/table numeric false positives.
3. Reconcile the 35 cross-source overlapping codes by exact description/specification, not code alone.
4. Keep private catalogue files out of this public repository.
5. When import is tested, explicitly confirm that verified rows retain status after exact duplicate merging, unverified alternates remain flagged, and requisitions/PDF/CSV/offline workflows still work.
