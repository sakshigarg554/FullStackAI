# CLAUDE.md

Demo repo for "AI-Readable Specs, Contracts & Decisions". Online current-account opening for a retail
bank (OCA-1). Node 22, TypeScript run with `tsx`, vitest. No database, no server.

- The business brief is `brief/OCA-1-brief.md`. Never edit anything in `brief/`.
- Work on one task card at a time. Run `npm run task -- <id>` first; change only the files in its `scope:`.
- Before you finish: `npm test` and `npm run scope` must pass.
- Fraud, compliance, PEP and KYC-review outcomes are human decisions. Send them to the matching
  `PENDING_*` status; never pick a default.
- If the brief doesn't answer a question, stop and ask. Don't guess.
- Amounts are integers in paise. Imports use `.js` suffixes.
