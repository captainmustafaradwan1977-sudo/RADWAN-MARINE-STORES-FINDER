# Follow-up — 2026-12-15 05:50 UTC

- Added 24,534-row synthetic CSV parser/normalizer stress test in commit `ef2775ffe50b1de40b31f660593b83ad5abcd482`.
- First CI attempt failed because the test fixture joined rows with a literal backslash-n, producing duplicate header names. Fixed newline in `e825dbc84d55fe27969bfa049d7a04ea7a15d887`.
- Second CI attempt reached the normalizer and failed only because the test asserted a nonexistent `invalidCount` property; the actual API returns `invalid`. Fixed assertion in `f7705dcd4d36f85cd48a063a84103f9399cf5a36`.
- Latest Android run `49474148838` and Pages run `49474148931` for `f7705dcd...` were queued at 05:50 UTC. Recheck before claiming success.
- Stress test is synthetic, intended to test row-count handling and metadata mapping; not actual private CSV import nor a device performance test.
- Current built-in dataset still 222 visually checked records (163 VISUALLY_VERIFIED + 59 VISUALLY_CHECKED_AGAINST_SOURCE_PAGE). Private 24,534-row import file remains outside public repo; 24,312 candidate rows are unverified.
- Last previously successful debug APK and Pages deployment remain `5616572...` (runs 48964778692 and 48964778705). No signed release or physical device test yet.
- Signed release workflow requires user to create permanent keystore locally and add four GitHub Actions secrets. Never ask for secrets in chat.
