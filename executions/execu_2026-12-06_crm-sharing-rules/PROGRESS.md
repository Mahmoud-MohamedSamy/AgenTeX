# CRM Sharing Rules full cycle + hierarchy regression — 6 Dec 2026 (NDC-Staging)
User choices: fresh full cycle; NDC-Staging vs Zoho; missing list + spec + run, NOTHING to Plane; may change test users' profiles/org units/hierarchy mode, restore after.
- Front end byte-identical to 2 Dec (index-CukL_BZn.js). Backend changed: single-row criteria with pattern "1" now refused (needs null).
- Spec: docs/crm-groups-sharing-rules/spec-crm-groups-sharing-rules.md + Group HR (HR-01..HR-20).
- Accounts: ADM owner, M 1515 Manager@HR, S Samy User (baseline CRM OU = Organization root!), X1 QA Team 1, X2 Test User 1, X3 Customer Experience Specialists 2 (desk accounts, CRM profile ADDED for this run).
- Helpers: out/lib.js (tokens in session scratchpad sr1206), out/run.js, out/rules.js, out/matrix.js. state out/state.json, ledger.md, results.tsv.

## RESTORE AT END (baseline/users-crm-2026-12-06.json, users-desk-…)
- S: CRM org unit back to Organization (a9de6b1e), profile User.
- X1, X2, X3: remove CRM profile + CRM membership (DELETE /iam/users/{id}/profiles/{pid}, /memberships/{app}); check Desk placement unchanged.
- Hierarchy pref = role (now v42, baseline v36 — moved only by our 6 writes).
- Delete QA SR HR leads + task (ledger). Leads level hierarchy, rules: only the foreign rule "test".

## Done
- HR-01..HR-18, HR-20 (results.tsv). Reporting switch 500 seen once (10:33), not reproduced x2.
## Next
- A–L + E2E rerun, missing-list update, Zoho check, report, cleanup, HR-19 diff.

## CLOSED 6 Dec 2026
All rows run: 116 Pass, 6 Fail, 14 Info, 2 Blocked, 1 Not rerun. Missing list + findings: docs/crm-groups-sharing-rules/missing-list-2026-12-06.md. Restore DONE (users equal baseline CRM+Desk, QA CRM access removed, records/rules/groups deleted, HR-19 diff Pass, pref role v42). Nothing filed in Plane. Open: user decision on hierarchy across child org units (rank + tree).
