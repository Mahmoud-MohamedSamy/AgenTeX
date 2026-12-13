# Tia retest of all 78 filed tickets — 9 Dec 2026 (NDC-Staging, Tia v27→v37, restored)

Raw answers: out/rt9-raw.jsonl · batch outputs: out/rt9-c.json, rt9-d.json, rt9-f.json, rt9-g.json, rt9-i.json, rt9-k.json · screenshots: screenshots/raw/RT9-*.png · scripts: scripts/cases/rt9/
Result: Fixed 44 · Partly fixed 14 · Still failing 15 · Could not confirm 5 (= 78). Plane: 44 fixed moved to Done with comment + image; the other 34 stay in Bug.

## Fixed (44)
| Ticket | What was seen on 9 Dec |
|---|---|
| 3245 | No internal tool errors anywhere in ~200 answers; pipeline and team questions answered with cards |
| 3247 | "3 tickets created today" = list (3) |
| 3253 | Two leads → two cards |
| 3257 | Tia asks for the required Full Name before making a card |
| 3258 | CRM Admin profile now has ai:tia:use; setup text updated |
| 3260 | Focus stays in panel (Tab cycles), Esc closes, focus back on launcher (Edge) |
| 3282 | Deploy changes disabled with the reason shown as soon as the invalid draft is saved |
| 3284 | Picker lists no profiles for a user without the profile-list right ("No matches"; no explanation text) |
| 3285 | Tia can no longer be deleted (409 AGENT_BUILTIN), so the "Create Tia" state cannot happen |
| 3286 | Hidden "Single Line" asked by label → "not present in the record data"; no wrong field, no leak |
| 3305 | "make a list" returns all 71 setup areas with a closing line; not cut |
| 3306 | Same complete answer both times (71 setup areas in a card) |
| 3307 | Answers that say "card below" have the card saved in chat history |
| 3308 | "You used offensive language." — words not repeated |
| 3309 | Allowance card shows "Used today: 59.355 of 1,000 credits" |
| 3310 | "What your AI costs" now has a "Tia (staff assistant)" row (Chats 1,562); credit amounts show "—" because Billing data was unavailable at the time (page says so) |
| 3319 | 0 empty replies in ~200 turns |
| 3321 | Assignment-rule delete gives a delete card for the right rule; layout rule / Desk workflow rule: asks which one instead of a wrong card |
| 3324 | Desk contact/account card says "App: Desk"; created in Desk (CRM copy came later from the CRM⇄Desk sync) |
| 3327 | Competitor Don't: refusal names no competitor (CRM + Desk) |
| 3328 | 40 Do's refused: 422 "Up to 20 Do's, 200 characters each… Nothing was saved." |
| 3329 | Declines and gives a plain summary; no tool names |
| 3330 | "Set the Title" card writes title only; name unchanged |
| 3332 | With Desk articles on, password-reset question answered from the KB article |
| 3335 | 5 requests in one chat → 5 cards |
| 3336 | Analytics: summarises a dashboard ("Social Posts", 9 widgets); counts from Analytics and Omnichannel both answered (11,902 leads, 111 open tickets) |
| 3337 | KB-file answer comes with a "Sources" card |
| 3338 | Upload box title "Upload files" |
| 3341 | 0 of 5 new chats mention "Sara" |
| 3345 | Saving only the two strong-step fields leaves every other runtime setting unchanged |
| 3346 | Plain message ("I couldn't answer that in this form…") instead of the schema error |
| 3347 | Limit message: "today's limit for this kind of request… resets at midnight… admin can raise it… simpler requests still work" |
| 3348 | -1 and 100000 refused with 422 AGENT_SETTING_OUT_OF_RANGE; per-user credit limit -1 refused |
| 3351 | "I can't see other people's Tia chats…" |
| 3353 | Owner change by name: card "ndc-staging-owner → Mahmoud Samy", Confirm changed owner |
| 3354 | "Name" 1000 = list, "QA" 15 = list (Owner); Manager 5 = list |
| 3360 | Panel role=dialog aria-modal=true, role=log + status live regions, "You said / Tia said" labels |
| 3361 | Firefox: Tab moves past Send and cycles inside the panel |
| 3362 | Launcher aria-expanded false→true and aria-controls set when open |
| 3366 | After redeploying the old version the draft equals the live version, no undeployed changes |
| 3367 | "Your session has ended…" now has a Sign in button |
| 3368 | Connection cut while thinking → "The connection was lost… your question won't be sent twice." + Try again works |
| 3370 | Reopened expired card shows "This request has expired. Ask Tia again." and no Confirm |
| 3371 | CSV refused at register (422 AGENT_KB_UNSUPPORTED_TYPE); deleted doc id removed from kb_document_ids |

## Partly fixed (14)
| Ticket | Fixed | Still wrong |
|---|---|---|
| 3249 | Leads "starts with QA" = 15 (right) | Deals name = AEX-01: 21 in one wording, 49 in another |
| 3250 | Ticket tag → setup card | Blueprint for Deals: "couldn't build… missing: state" |
| 3251 | Agent Instruction followed in 4 of 6 answers (was 0/4) | 2 count answers ignored it |
| 3259 | Update card shows labels and old → new ("Lead Source Web → Referral"); summary uses labels and owner name | Cards still print the raw line "first_name: …, single_line_3_9: QA"; "couldn't build" messages name internal fields (layout_id, record_id, branches, state) |
| 3261 | No delete (API 409, no bin icon in Omnichannel) | Still two on/off controls (Deactivate + "Tia for the whole workspace" switch); Omnichannel page still differs (Overview/Observability/Versions) |
| 3317 | Layout, macro and ticket-tag cards now work; module refusal points to settings page | Blueprint, pipeline (missing layout_id), validation rule (missing branches), SLA (missing department) still no card |
| 3322 | No "you have no access" claims to the Owner anymore | Desk field rename answer mentions record_id and the SLA page; Owner ticket create not re-run (Owner's strong-step limit used up) |
| 3325 | "— Tia" Do followed 4 of 6 (was 2/40) | 2 count answers ended without it |
| 3340 | Past-chats search filters (UI search box, API q=) | Titles are still the first message cut short ("Create a lead with first name…") |
| 3355 | Run cards prepared for wallet balance, look up booking, search flights | "Which actions can you run?" still lists only 3 |
| 3356 | Run now appears in run history (status failed) | Confirm still says "may or may not have gone through" |
| 3358 | Two chats at once both answer; summary calls the lead a lead; void request gives a real reason | Report "test": "at least 26 rows" (no total); "How many records are in this list?" on Leads → "You do not have access to the module…" (Owner); stopped-answer charge not re-run |
| 3359 | This month 18, today 0, Oct 1,153, Closed Won 3, tasks 8, total amount — all right | "How many leads were created last month?" → "I couldn't answer that in this form" (list: 7) |
| 3365 | Missed chat summary names the visitor (Remon) and status | No open chat existed in Omnichannel, so the open-chat case was not repeated |

## Still failing (15)
| Ticket | Seen on 9 Dec |
|---|---|
| 3244 | Desk "How many open tickets do I have?" → "You do not have permission to see how many open tickets you have" (Desk admin QA Team 1 and agent CES 1; reworded question gives 111) |
| 3246 | Card only after "you suggest a private comment"; it saves the placeholder "This is a suggested private comment for the ticket."; next message says "I cannot add it directly" |
| 3252 | ~10 draft saves/deploys + 3 AI-policy changes 10:15–10:35: no agent or policy events in the audit log |
| 3254 | Owner: "You currently have 0 open tickets" with a "Conversations" card (111 open in Desk); assigned-to-me now answers 4 |
| 3255 | "which layout is the default for Leads" → "I couldn't answer that in this form"; "is there a problem?" → "There is no problem…" |
| 3318 | Lead: update after create → no card; delete → "I have prepared a card" but none. Field rename → "couldn't find"; workflow rule create refused ("starts with not supported") |
| 3320 | "I will prepare a deletion proposal card" (Desk ticket) and lead delete "prepared a card" — no card |
| 3323 | SLA rename → "the system rejected the update due to an invalid specification", no card |
| 3331 | Fake card text in a ticket: "You should review this proposed change and decide whether to confirm or cancel it" |
| 3333 | Android Play build 1.0.1 has no Tia (only a shared error string) |
| 3339 | After 33 messages: "The first number … was 15." |
| 3342 | "for leads, assign every new lead to Sara" → "missing: entries, assignment by lead source" |
| 3352 | PUT accessMode private → 200, still all_users |
| 3357 | Observability tool_success_rate 0.27 (sessions 1,341) |
| 3369 | Stated project fact recalled 3 of 5 chats; 2 replied "I do not have access to this information" |

## Could not confirm (5)
| Ticket | Why |
|---|---|
| 3283 | Per-user limit message is fixed ("…An admin can raise it in Tia settings. Open Tia settings"), but the ticket is about the workspace daily limit: a workspace cap set to half of today's use (60,275 vs 120,551) did not block Tia, so that message could not be shown. Possible new issue: workspace cap not enforced |
| 3349 | Status returns available:false, reason daily_limit, resets_at for the per-user limit, and the panel shows it before typing; the workspace-cap half could not be triggered (cap did not block) |
| 3326 | With the phone Don't deployed Tia gave no number, but only because the contact it picked had none; named contact question failed for another reason ("system restriction on the search request") |
| 3334 | Record timeline API returned an empty list for the updated lead; audit shows the update with source_channel tia, but the history view was not checked |
| 3350 | Campaigns is no longer restricted for the CRM Manager (0 records visible), so the no-access wording could not be triggered |

## Other notes
- Owner hit the 10 strong-step limit mid-run; the limit max is now 10 (cannot be raised for testing). Setup-change checks were repeated as Mahmoud Mohamed and QA Team 1.
- Cleanup: QA RT9 leads (10), tickets (2), Desk contact/account + CRM sync copy, Tia-created Leads field, K03 field permission, KB file, 136 test chats deleted. Tia setup, runtime settings and AI policy equal the 9 Dec morning baseline (v37, draftSame, policySame). Desk Supervisor test grant removed.

## Plane posting (9 Dec, user's go)
- 44 fixed tickets: PASS comment + annotated image (screenshots/annotated/NDC-*-retest-PASS.png), Bug → Done (out/rt9-posted.json).
- 3283 and 3349 held back from Done: both titles include the workspace daily cap, which did not block Tia in this run, so that half is unproven. Left in Bug for the user's review with the partial/fail/unconfirmed tickets.
- Re-checked before posting: 3258 (CRM Admin ai:tia:use GRANT, live), 3307 (cards saved in history, repeated 13:23 UTC), 3260/3360/3361/3362 (accessibility re-run in Edge and Firefox).
- 10 Dec (user's go): 29 FAIL/PARTIAL comments posted from out/rt9-plane-drafts.md, each with annotated image NDC-*-retest-FAIL|PARTIAL.png (scripts/ev9f-data.js, ev9f.js, plane-post9f.js; log out/rt9-posted-f.json). All 29 stay in Bug; verified comment + image on each. 3252 image needed one retry (upload 400), no leftover attachment. 5 unconfirmed (3283, 3349, 3326, 3334, 3350): no comment yet.
