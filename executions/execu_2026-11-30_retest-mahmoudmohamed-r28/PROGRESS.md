# Retest round 28 — 30 Nov 2026 (Mahmoud Mohamed, 20 RFT tickets)

User approved: all 20, NDC-Staging owner, data writes OK.
Session: scratchpad fx-o.json (one owner sign-in, covers CRM + Desk). Scripts: scripts/fx.js (API), fxui.js (browser), lib.js.
Data: CRM module QA RT28 FX (made.json), Desk module QA RT28 FX Desk (made-desk.json), Desk Tickets fields/rule/tickets/bp in made-desk.json `tk`. Ledger: ledger.md.
Ticket texts: out/tickets.txt.

## Results so far (API)
| Ticket | Result | Proof |
|---|---|---|
| 3218 | PASS (API) | usage lists formula_fields fx_k4; DELETE 409 FIELD_IN_USE_BY_WORKFLOW naming the formula; CRM+Desk. UI warning not checked yet |
| 3219 | PASS | expression *2→*3: 8→12 within 20 s; new formula x5 = 20 on existing record; CRM+Desk |
| 3220 | PASS | lookup → "QA RT28 Acc", user → "ndc-staging-owner", Desk department → "Customer Support" |
| 3221 | PASS | msel "A; C" len 4, MSL "QA RT28 Acc", address "1 Nile St, Cairo, Egypt", location "30.04, 31.23"; CRM+Desk |
| 3222 | PASS (API) | number+upper(text) refused 400 RETURN_KIND_MISMATCH; date formula qa_num+1 → empty. Builder return-type control: UI TODO |
| 3223 | PASS | created_at "30 Nov 2026 09:40", created_by name on create |
| 3224 | PASS | text(dt) "30 Nov 2026 23:30" (Cairo); text(date) still "2026-11-30" |
| 3225 | PASS | min(4, blank)=4, avg=3 |
| 3273 | DECISION/PARTIAL | text no longer joined: pick/date/dt/auto/email/text + 1 → empty (blank). But save still accepted (201), date+1 no days added. Blank inputs give 1. |
| 3274 | PASS | default user → "set", isblank false, len 17; picked user same |
| 3217 | PASS | CRM WF 1→7 fx 14; CRM BP Closed 7 → 14; Desk WF 14; Desk Tickets BP On Hold, High, formula true. (Desk custom-module blueprint didn't attach: no state; not in scope) |
| 3227 | FAIL (API, formula part) | PUT allowed_values Blue→Navy: formula still `qa_pick = "Blue"`, Navy record → false, no warning. Zoho same (comment 24 Nov). UI rename + two-tab save + aria TODO |
| 3228 | PASS (API) | rule with fx_rt28_hi saves 201; direct switch ON briefly (restored OFF): Medium ticket #7746 assigned by QA RT28 rule, Low #7747 not. Note: a just-created formula is refused (unknown_field) for ~1 min; criteria-fields lists it after. Active rule "test" (CS, priority=high, order 0) catches High tickets first (#7742) |

## TODO
UI: 3216, 3222 builder, 3226, 3227 UI, 3275, 3228 picker, 3182. API: 3276 import, 3136 (check NDC-3202 first), 3051.

## Update 09:40 UTC (testing done except 3182)
| Ticket | Result | Proof |
|---|---|---|
| 3136 | PASS | NDC-3202 no longer blocks (SLA applied 08:12). Status QA RT28 Dist type change: Closed → closed_at set on A+B, workload 7→5, SLA resolution met / first response cancelled; On Hold → paused at once, closed_at cleared, workload 7; Open → resumes (3600→3566). Control ticket moved by hand Closed→On Hold→Open behaves the same (first response back to 3600 on hold). Tickets need channel phone (teammate "test blueprint" governs CS web tickets) |
| 3216 | PASS | typed `concat(qa_text, " ", "High value")` kept; saved field expression identical, return_kind string |
| 3222 | PASS | builder has RETURN TYPE (Not set/Text/Number/True-false/Date), saved return_kind; API mismatch refused 400 |
| 3226 | PASS | empty: inline "A formula field needs an expression before the layout can be saved." (Save with empty saves nothing, no toast); two broken → "Cannot save. Fix these formulas first: Formula 2: Missing a closing ")".; Formula: Unexpected character '#' at position 7."; concat(,"a") → "Missing argument before ',' at position 7." |
| 3227 | PARTIAL | aria-describedby=formula-expression-error ✓; stale layout save → 409 LAYOUT_VERSION_CONFLICT ✓; pick rename (UI Navy→Teal): stored values migrated, formula still "Navy", old record stale true, new Teal false, no warning ✗ (Zoho same) |
| 3275 | PASS | CRM edit edge record → "Record updated successfully", PATCH 200 (form still sends in_rollup_summary, server ignores). Desk PATCH 200 saved but took ~40 s → toast "Request timed out after 30s" (observation, ~600 formula fields). in_url restored |
| 3276 | FAIL | API + UI import into QA FX Matrix: In Lookup "No matching record" for Anyware Software and QA RT28 Acc (both exist); 0 rows importable |
| 3228 | PASS (UI too) | editor shows condition "QA RT28 fx_rt28_med is Yes", picker offers fx_rt28_hi/dept/med |
| 3051 | PASS | API BACKUP_EXPIRED; page /settings/data/backup shows "Backup expired … Expired", no Restore |
| 3182 | NOT REPRODUCIBLE on staging | no orphan items on staging-crm (41 WF, 12 AR, 10 actions, 19 AP, 6 RP all point to existing modules); module a26a20be 404. Ticket env = ndc-crm.anyware.software → needs user decision |
Session: owner signed in twice (second after connection drop at ~09:25).

## CLOSED 30 Nov 2026
Plane posted (Gate 2 approved): 16 → Done, 4 → Bug (3182 prod, 3273, 3276, 3227), each with comment + annotated image; read back 20/20 OK (out/posted.json, plane-verify.js).
Cleanup done and verified zero (verify0.js crm/desk). Status QA RT28 Dist needed removal from the Tickets Status field allowed_values (PUT /desk/ticket-statuses alone does not remove it). Left: unsubmitted import session in QA FX Matrix (nothing imported). Session file + prod creds deleted.
