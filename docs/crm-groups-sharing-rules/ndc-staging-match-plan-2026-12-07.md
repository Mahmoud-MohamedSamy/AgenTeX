# NDC: what NDC-Staging needs to match NDC's Zoho behaviour (7 Dec 2026)

Sources (all read-only):
- NDC Zoho CRM: 29 Nov 2026 capture (`executions/execu_2026-11-29_ndc-zoho-area-access/out/settings.json`, `rules.json`): roles, peer sharing, data sharing, 21 rules.
- NDC TAVI production: 29 Nov 2026 capture (`out/prod/*.json`), 392 users, 59 org units, 29 profiles. A fresh read was not possible: the production sign-in file from that session is gone.
- NDC-Staging trials HR-21..HR-23, 6 Dec (`executions/execu_2026-12-06_crm-sharing-rules/results.tsv`).

## Zoho peers
- "Share data with peers" is ON for 48 of 52 roles. OFF only for Assistant PM, ElMinia Branch Manager, Qina Branch Manager and Auditor.
- So in Zoho, people in the same role see each other's records: all 62 people in Dubai Staff, all 12 in Tahrir Staff, and so on.
- TAVI has no peer switch. Equal profiles in one unit never see each other; a higher profile sees a lower one only one way.
- 28 production units have 2+ users and peers ON in Zoho.

## Production setup (29 Nov)
- The org-unit tree copies the Zoho role tree: Organization > CEO > NDC Sales Manager > Assistant SM > SM <area> > <branch> Branch Manager > <branch> Staff. Tahrir Staff sits directly under SM Cairo, as in Zoho.
- Ranks: Area Manager*, Branch Manager, NDC Sales Manager, NDC Finance Manager and others are all 450. NDC Sales Manager Assistants is 250, under Supervisor. Staff profiles are 90. Area Managers sit under Manager (500), so they cannot be raised above 500 without moving their parent profile.
- These ranks reproduce the HR-21 failure: an Area Manager cannot see a Branch Manager, and an Assistant cannot see an Area Manager.
- Profiles used at more than one level (rank cannot separate these):
  - Branch Manager profile in the SM Cairo and SM Upper Egypt units: 2 users. In Zoho they see the branch managers below them; in TAVI they would not.
  - Branch Manager profile in the Dubai Staff unit: 2 users. Dubai Branch Manager users (same profile) would not see them; Zoho shows them.
  - Area Manager Upper Egypt profile in the Qina Staff unit: 1 user. The Qina Branch Manager (lower rank) would not see them; Zoho shows them.
  - NDC Sales Manager profile in the Assistant SM unit: 2 users. They sit with 9 Assistants, 7 Administrators, 2 CRM Admins, 2 Sales Staff and 1 Standard user. Zoho peers ON, so all see each other.
  - NDC Finance Manager profile in the Saudi Arabia Branch Manager unit: 1 user.
  - 12 users have no org unit.
- view_all on Administrator, CRM Admin, NDC Sales Manager and NDC Sales Manager Assistants: these profiles see every record in every module, wider than Zoho, where the NDC Sales Manager role sees its own subtree plus rules.

## Zoho rules to recreate (Agency 15, Tasks 6)
Agency:
- NDC Project Manager → SM Delta, NDC Sales Manager and SM Upper Egypt.
- Assistant SM (+subs) → Technical Support.
- NDC Sales Manager (+subs) → group "sales manager access".
- Menoufia BM (+subs) → Menoufia Staff.
- NDC Project Manager (+subs) → Technical Support Manager.
- NDC Sales Manager → Dubai Staff.
- Dubai, Tahrir, Mansoura and Alexandria BM (+subs) → their Staff (+subs).
- SM Saudi Arabia (+subs) → Saudi Arabia staff (+subs).
- Sohag BM → Sohag Staff (+subs).
- Group Cairo → group Cairo.

Tasks:
- NDC Sales Manager (+subs) → SM Delta, SM Upper Egypt, Assistant SM and NDC Operation Manager.
- NDC Project Manager (+subs) → Technical Support Manager (superiors not allowed).
- Auditor → group "UAE audit share" (inactive).

Groups: Wael, Bani, sales manager access, Cairo, UAE audit share. Their members were not captured; a read is needed.

## Changes for NDC-Staging
1. **Profile ranks and parents.** Proven on staging in HR-23.
   - NDC Sales Manager 650.
   - NDC Sales Manager Assistants 600, with parent moved to NDC Sales Manager (permissions unchanged).
   - Area Manager ×5 550.
   - Branch Manager 500.
   - NDC Finance Manager 450.
   - Staff 100.
2. **Peer sharing.** One owner-based rule per peer-ON unit, from the unit to itself, Read/Write. Up to 28 units, per private module. The real fix is a peer switch per org unit (NDC-2417 item 5). Check TAVI's per-module rule limit first.
3. **Module levels as in Zoho.** Agency → Private (today public on staging and production). Tasks is already Private. Zoho also keeps Leads, Accounts, Contacts, Deals, Events, Calls, Visits, Cases, Daily Move and Visa Form Private (see NDC-3500 for the legacy setting).
4. **The 21 Zoho rules and 5 groups**, recreated as TAVI groups and rules.
5. **Users at the wrong level** (production data): the 8 users above plus the 12 without a unit need a profile or unit change, or an accepted difference.
6. **Decision:** whether view_all stays on NDC Sales Manager and Assistants.
7. **Production only:** map Agency owners from Zoho; 20,927 of 20,933 are owned by the tenant Owner.

## Applied on NDC-Staging (7 Dec 2026)
- Item 1 done: NDC Sales Manager 650, Assistants 600 under NDC Sales Manager (permissions unchanged), Area Manager x5 550, Branch Manager 500, NDC Finance Manager 450.
- Item 3 done: Agency public -> Private (hierarchy); Tasks already Private.
- Item 4: group "Cairo" created (SM Cairo, Tahrir Branch Manager, ElHady Branch Manager, Tahrir Staff, ElHady Staff, each with sub-units). 14 of 15 Agency rules and 5 of 6 Tasks rules created. Skipped: "NDC Sales Manager (+subs) -> group sales manager access" and the inactive Tasks "Auditor -> group UAE audit share" (members not captured). Zoho read_write_delete = TAVI read_write_delete (rules do not take full_access).
- Item 2 partly: TAVI allows at most 25 ACTIVE sharing rules per module (409 SHARING_RULE_LIMIT, same cap as Zoho). Agency got 11 of 28 peer rules, Tasks 20 of 28. Missing on Agency: Finance Staff, Technical Support, GDS Support Staff, Complaint Staff, NDC Staff, Saudi Arabia staff, Dubai Staff, ElHady Staff, Alexandria Staff, Qina Staff, Sohag Staff, Menoufia Staff, Mansoura Staff, Zagazig Staff, ElMinia Staff, Tahrir Staff, Bani Suef Staff. Missing on Tasks: Qina, Sohag, Menoufia, Mansoura, Zagazig, ElMinia, Tahrir, Bani Suef Staff. Peers cannot be done with rules; a peer switch per org unit is needed.
- Staging has no users in the NDC org units, so none of this changes who sees what for real staging users yet.
- Revert data: out/ndc-applied.json (old ranks and parents, rule ids, group id), baseline/*-2026-12-07.json, ledger.md lines "NDC apply".
