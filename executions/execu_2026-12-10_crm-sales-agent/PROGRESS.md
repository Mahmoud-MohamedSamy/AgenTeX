# CRM Sales Agent — explore, spec, run (10 Dec 2026, NDC-Staging)
User choices: compare with Zoho CRM Zia Agents; explore + spec + run; NOTHING to Plane.
Writes approved: QA Sales Agent (create/deploy/pause/resume), QA leads (own test mailboxes only), one QA lead assignment rule, per-person access overrides + cover opt-outs — ALL reverted at end (agent deleted).
Email sending broken on staging (sendability: provider_refused_sender, no zoid) -> send cases Blocked.
User's idea (task overdue 1 day -> agent sends as Fathy from his address) != build (cover = unanswered lead email after N h, agent's own mailbox) -> test as built, user version = Group Z.
## Baseline (before any write)
- /agents/sales/status: enabled true, agent_id null, deployed false. Agents: Tia + QA RT Help AI assistant (not ours).
- 10 CRM users; profile "Sales Agent" exists. No PRD in Plane.
## Ledger -> ledger.md

## Run 10 Dec (first pass) — 59 rows: 40 Pass, 3 Fail, 4 Finding, 10 Blocked, 1 Info, 1 Not run
- Fails: D8 agent never picks up a lead it owns; B6 page not refreshed after Create; G-OWN raw owner id on lead page.
- Findings: B15 lost update, B5 silent clamp, A16 empty access body 200, J5c cover/me without enabled -> opt-out.
- Blocked: mail (sendability), covering "not available in this workspace yet", import+rule assigns no one (also for people).
- Missing list: docs/crm-sales-agent/missing-list-2026-12-10.md. Spec: docs/crm-sales-agent/spec-crm-sales-agent.md.
## LEFT ON TENANT (cleanup pending user's word)
- Agent 801e38b5 QA SA Sales Agent, deployed v3, Active, can receive leads, sender none.
- Rule 1f0cacc8 "QA SA rule agent" (active, first name StartsWith "QA SA" -> agent).
- Leads: f8c85b70 (owner agent), 7e4ad081 (owner agent), 062050f0 (no owner), ctl1 lead (no owner), 09a789c4 (owner).
- Access overrides: none left. Samy cover/me: back to opted_out false. Draft = deployed (no undeployed changes).

## 10 Dec — full run closed
All spec rows run: 104 result rows — 65 Pass, 4 Fail (D8, D8b, B6, G-OWN), 7 Finding (B5, A16, B15, J5c, B16, B18b, K4), 18 Blocked (mail, covering, D8 chain), 7 Gap (Z1–Z6, Z8), 3 Info.
Draft report artifact: https://claude.ai/artifact/XKjqZL3i5x4deekRA3foSC (report/index.html, built by report/build.js from results.tsv).
Still on tenant (waiting on user): agent 801e38b5 (deployed v8, restored after K4/K5), rule 1f0cacc8, 6 QA SA leads, task c76f2815. KB test doc deleted (in Recycle Bin). Nothing in Plane.
