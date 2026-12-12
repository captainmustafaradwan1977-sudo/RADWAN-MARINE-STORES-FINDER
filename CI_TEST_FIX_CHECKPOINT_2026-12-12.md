# CI follow-up — 2026-12-12

- Commit `9d0a515a4140c90ecbe54f0d52cfafbc10778e32` introduced new catalogue normalization tests.
- Android run `48964500121` and Pages run `48964500123` failed at regression-test step. Logs showed 73/75 passing; only two new tests failed because the test helper searched for a literal backslash-n boundary instead of a newline when extracting the normalizer.
- Fixed the test helper in `tests/core.test.cjs` commit `5616572eedba39c0c526ecdc88bb4bf4d7b432e5`. No runtime app source was changed by this correction.
- Rebuild run `48964778692` and Pages run `48964778705` are now in progress for the corrected test commit. Recheck before declaring pass/fail.
- The runtime code retains exact code+normalized full-description merge. Different specifications remain separate even if the IMPA code and source page match.
- No private IMPA data was committed. No device-side import or physical acceptance test has occurred.
