# Bug drafts — Help widget assignment run (6–7 Dec 2026)

**Desk:** D1 (Help Widget 503 on first request, High), D11 (direct rule sometimes not applied, High, 7 of 51 missed, seen again 8 Dec), D6 (department ticket count not lowered on delete, Low, reproduced 8 Dec), D14 (API tickets not counted, department deleted without transfer, Low, new 8 Dec). Not reproduced 8 Dec: D4. Withdrawn: D2, HW-F1.
**Side findings from T-16 (7 Dec), reproduced 8 Dec:** D12 (AI policy save answers 503 but saves, Medium), D13 (department update without display_in_help_center turns it private, Low).
**Omnichannel:** D9 (widget chats never become Desk tickets, High), D10 (JWT visitor email dropped, Medium), D3 (operator profile does not make an operator, Medium), D7 (Last attendee falls back, Medium), D8 (no one-by-one hand-off, Medium), D5 (missed chat logged as resolved by an operator, Low).

NOT FILED. Plane fields proposed for all: state Bug · module Desk · Sprint 19 · assignees MahmoudMohamed + Hegazy + mfathy.

## D1 · High (proposed) · Help Widget | Widget answers "This is not available right now" on the first request and works 20–25 seconds later
**Summary:** The Help widget often fails its first request with an error and works when the visitor tries again 20–25 seconds later. Seen on visitor sign-in (JWT) and on visitor replies to their tickets.
**Steps to reproduce:** 1. Open Wonder Travel's Test Help Widget on a test page as a signed-in (JWT) visitor after the widget has been idle for a few minutes. 2. Sign in, or open My tickets and reply to a ticket. 3. If it fails, try again after 20–25 seconds.
**Expected result:** The request works the first time.
**Actual result:** The first request fails with 503 HELP_CENTER_UNAVAILABLE (reason "desk") and the visitor sees "This is not available right now". The same request works 20–25 seconds later. Seen at 15:2x (JWT sign-in) and 15:38, 15:41, 15:43 UTC on 6 Dec (visitor replies on #7875, #7876).
**Environment:** NDC-Staging (Wonder Travel), staging-crm.taviportal.com public Help Center API, 6 Dec 2026.
**Evidence:** API responses only (no screenshot yet). Capture the widget error screen before filing.

## D2 · WITHDRAWN 7 Dec (matches Zoho) · Assignment Rules | Skill-based round robin leaves tickets that have no skill unassigned
**Summary:** Under a skill-based round-robin rule, a ticket with a skill goes to an agent who has it, but a ticket with no skill stays Unassigned. It is not put in the backlog and its History shows nothing.
**Steps to reproduce:** 1. Skills: create skill "QA Refund" with criteria Subject contains "refund", agent A3 only. 2. Round robin rule in the department, type Skill based, agents A1, A2, A3. 3. Submit "QA refund 1" and "QA plain 1" from the Help widget (or create in Desk). 4. Open both tickets and their History.
**Expected result:** The refund ticket goes to A3. The plain ticket goes to any eligible agent in the department (requirement RR-9), or at least waits in the backlog with a History line.
**Actual result:** The refund ticket goes to A3 (#7911, #7913). Plain tickets stay Unassigned, not in backlog, with no History entry (#7912, #7914, #7915).
**Environment:** NDC-Staging, Desk, 6 Dec 2026.
**Zoho check 7 Dec (qaanywarehw):** same behaviour. Under a Skill Based round robin, ticket #113 with skill "QA HWA SkillX" went to the agent; #114 and #115 without a skill stayed unassigned. TAVI matches Zoho (NDC-2931/2932), so this is not filed. Requirement RR-9 in the requirements doc is out of date.

## D3 · Medium · Omnichannel | A user given the operator profile in user management does not become a chat operator, and Omnichannel will not add them
**Summary:** Giving a Desk user the Omnichannel Associate (operator) profile in user management does not make them an operator. Adding the same user from Omnichannel → Operators then fails because they are "already active".
**Steps to reproduce:** 1. As the owner, open user management and give QA Team 1 the Omnichannel profile Associate. 2. Sign in as QA Team 1 and open Omnichannel. 3. As an Omnichannel admin, add QA Team 1 to a department, or open Operators → Add and add QA Team 1.
**Expected result:** QA Team 1 is an operator: listed under Operators, can be added to departments and receives chats.
**Actual result:** QA Team 1's Omnichannel profile shows is_operator false and Omnichannel returns 404 for them as an operator. Adding them to a department is ignored (the department's operator list stays empty). Operators → Add fails with 409 iam.invite.already_active_in_app. Same for Mahmoud Mohamed and Dev Team 2.
**Environment:** NDC-Staging, Omnichannel + user management, 6–7 Dec 2026.
**Evidence:** API responses in the run folder (out/). The profiles were removed again after the test.

## D4 · NOT REPRODUCED 8 Dec (withdraw) · Desk Search | Global search shows "Something went wrong while searching" on desk.taviportal.com
**Summary:** Global search on desk.taviportal.com fails with an error instead of showing results.
**Steps to reproduce:** 1. Sign in to desk.taviportal.com as the owner. 2. Press Ctrl+K. 3. Type a ticket subject, e.g. "QA HWA X-01 ticket".
**Expected result:** Matching tickets are listed.
**Actual result:** "Something went wrong while searching." with a Try again link.
**Environment:** desk.taviportal.com (tenant Tavi support), 6 Dec 2026 ~17:25 UTC, owner account.
**Evidence:** evidence/X/x1-12a-search.png.
**Retest 8 Dec (09:58 UTC):** owner signed in to desk.taviportal.com, Ctrl+K, searched "QA HWA X-01", "ticket", "Wonder" and "support": all four listed results (Desk and CRM groups), no error. Not reproduced; seen only once on 6 Dec. Evidence: evidence/RT8/d4-*.png.

## D5 · Low · Omnichannel | A missed chat is logged as "Resolved by an operator reply" after the AI bot's message
**Summary:** When no operator was available the chat was marked missed. The AI bot then sent a clarifying message, and the chat was logged as "Missed conversation resolved — Resolved by an operator reply" and went back to Open, although no operator replied.
**Steps to reproduce:** 1. With no operator available, start a chat from the in-app Help widget in the NDC-Staging app. 2. Ask for a person. 3. In desk.taviportal.com Omnichannel, open the chat and its event log.
**Expected result:** The chat stays missed until a real operator replies; a bot message is not counted as an operator reply.
**Actual result:** After "Conversation missed — No operator was available", the AI bot message "Could you please clarify your request…" follows and the chat is logged as resolved by an operator reply and shown as Open.
**Environment:** desk.taviportal.com Omnichannel (brand Tavi support), chat C-141, 6 Dec 2026 17:23–17:24.
**Evidence:** evidence/X/x1-13-omni-chat.png (missed, then AI message, status Open); event log entry from the API.

## D6 · Low · Departments | A department's ticket count does not go down when its tickets are deleted, so it cannot be deleted without a transfer
**Summary:** After all tickets of a department are deleted and purged, the department still reports them, and deleting it asks for a department to transfer them to.
**Steps to reproduce:** 1. Create a department and some tickets in it. 2. Delete all its tickets and purge them from the Recycle Bin. 3. Delete the department.
**Expected result:** The department has 0 tickets and is deleted without asking for a transfer.
**Actual result:** "This department still has 67 tickets. Choose an active department to transfer them to." although it has no live tickets. The count moved to the transfer department (QA AS6 Dept B went from 0 to 68).
**Environment:** NDC-Staging, Desk settings → Departments, 6 Dec 2026.
**Evidence:** run ledger, cleanup lines of 6 Dec 16:37–16:41.
**Retest 8 Dec (10:20 UTC): reproduced with a ticket created from the Desk screen.** New department "QA HWA RT8d Dept"; one ticket created in it from Tickets → New ticket. Deleting the department: "This department still has 1 ticket" (correct). Ticket deleted, then purged from the Recycle Bin: deleting the department still answers "This department still has 1 ticket. Choose an active department to transfer them to." It could only be deleted with a transfer, and the target department's count went 0 → 1. (A first retest with tickets created by API did not show this, because API tickets are not counted at all: see D14.)

## D7 · Medium · Omnichannel | Chat routing rule "Last attendee" does not send a returning visitor to the operator who served them last
**Summary:** A chat routing rule with target Last attendee matches a returning visitor's chat, but the chat is not given to their last operator. It falls back to the department routing although that operator is online and has room for more chats.
**Steps to reproduce:** 1. Omnichannel → Settings → Chat routing → Add Chat Routing Rule "QA Last": visitor question starts with "QA HWA LAST", Route to Last attendee. 2. Operators QA Team 1 and Dev Team 2 online with the console open (department routing Least busy). 3. A signed-in visitor chats from the Help widget, Dev Team 2 answers and closes the chat. 4. The same visitor starts a new chat "QA HWA LAST 2" while Dev Team 2 is online with 1 of 2 chats.
**Expected result:** The new chat goes to Dev Team 2 (the last attendee), as in Zoho's "Last chat attendee".
**Actual result:** The chat went to QA Team 1. The audit shows chat_routing_fallback for the rule: the rule matched but the last attendee was not used (chat 84fbe668, visitor 20c89e95, earlier chats bdfb5ff1 and ef0b192c by Dev Team 2).
**Environment:** NDC-Staging Omnichannel, QA brand, chats from a JWT-signed Help widget visitor, 7 Dec 2026 08:10–08:18 UTC.
**Evidence:** out/laneB-c05-audit.json (chat audit lines). Screenshot of the chat's routing line to add before filing.

## D8 · Medium (confirm first) · Omnichannel | An unanswered chat offer is not passed to the next operator; the chat is missed
**Summary:** When the offered operators do not pick up a chat, it is not passed on to another operator. The offer goes to all routed operators at once and, when the queue wait runs out, the chat is marked Missed. Zoho's "Route one by one" offers the chat to one operator at a time and moves to the next one if it is not picked up.
**Steps to reproduce:** 1. Brand chat settings → Chat assignment "Operators pick or ignore", queue wait 30 s. 2. Two operators online with consoles open. 3. Visitor starts a chat from the Help widget; nobody clicks Pick.
**Expected result:** With one-by-one routing, the chat is offered to the first operator, then after a timeout to the next, before it is missed.
**Actual result:** Chat a96eac40 was offered to both consoles at 08:31:44; nobody picked; Missed at 08:32:15, reason queue_wait_expired. No setting for an accept timeout that passes the chat to the next operator was found (brand chat settings, chat routing rule form, smart routing).
**Environment:** NDC-Staging Omnichannel, QA brand, 7 Dec 2026.
**Note before filing:** re-run with a routing rule whose type is "Route one by one" to rule out a test setup gap; if it still offers to everyone at once, file as a gap against Zoho.

## D9 · High (proposed) · Omnichannel | Help widget chats do not become Desk tickets although automatic tickets is on (missed and answered chats)
**Summary:** With the Desk integration set to create tickets automatically for missed chats, a missed chat from a signed-in Help widget visitor creates no ticket, and nothing about it appears in Conversions (not created, not failed, not skipped).
**Steps to reproduce:** 1. Omnichannel → Settings → Desk integration: Automatic tickets for "Missed chats"; map the chat department to a Desk department. 2. Make sure no operator is available. 3. A signed-in (JWT) visitor starts a chat from the Help widget and writes a message. 4. Wait for the chat to be missed, then check Desk tickets and Omnichannel → Conversions.
**Expected result:** A Desk ticket is created from the missed chat in the mapped department (and Desk assignment rules then assign it). If the ticket cannot be created, Conversions lists it as skipped or failed with the reason.
**Actual result:** Chat 8cea2a75 was missed (no_operator_available, 08:39:47) and closed later; no ticket was created and Conversions shows no entry for it (skipped count 0).
**Environment:** NDC-Staging Omnichannel, QA brand, QA HWA Chat Dept → Desk QA HWA Dept C, 7 Dec 2026 08:38–08:45 UTC.
**Also with answered chats (C-18):** Automatic tickets = "Chats a person answered" (on chat end): chat dd41e1fe answered by QA Team 1 and closed → no ticket and no Conversions entry either.
**Evidence:** out/laneB-c17-conversions.json, out/laneB-c18-desk-integration.json. Possible cause: the JWT visitor reaches Omnichannel without an email (C-14), but then a "Skipped — no email or phone" entry would be expected.

## D10 · Medium · Omnichannel | A signed-in Help widget visitor reaches the chat without their email, so the operator sees no contact
**Summary:** When a visitor signed in to the Help widget by the website (JWT) starts a chat, the email from the sign-in is not kept on the Omnichannel visitor. The operator sees no contact, the chat cannot be linked to a CRM contact, and owner-based routing and chat-to-ticket have nothing to work with.
**Steps to reproduce:** 1. Use a Help widget in JWT mode on a test page; sign the visitor in with a token that has name and email. 2. Start a chat from the widget. 3. In Omnichannel open the chat and the visitor's details.
**Expected result:** The visitor shows the name and email from the sign-in and is linked to the matching contact.
**Actual result:** The visitor is the same record across chats, but has no email; the operator sees no contact ("Not in CRM yet — No email or phone on this visitor").
**Environment:** NDC-Staging Omnichannel, QA widget in JWT mode, 7 Dec 2026.
**Evidence:** out/laneB-c14-visitor.json. Likely cause of D9 (chats not becoming tickets) and of C-06 (contact-owner routing falls back).

## Still to confirm (not drafted)
- Mahmoud Mohamed cannot sign in to staging-omnichannel in the browser (stays on the Sign in page) although API sign-in works (evidence/B/u2-mm.png).

## Not drafted
- Both assignment master switches were off on NDC-Staging: a setting, not a bug (put back to off).
- HW-F1 withdrawn: the department form now says routing is decided by assignment rules.
- Agent threshold counts this department only (our 19 Nov note said all departments): behaviour changed; not a bug unless Zoho differs.
- Creating a team by API with member_user_ids adds no members: the API field is "sources", so a test-script mistake, not checked in the UI.

## D11 · High (proposed) · Assignment Rules | A matching direct rule is sometimes not applied: the new ticket is created unassigned
**Summary:** With an active direct rule (Subject contains X → agent), most matching tickets are assigned at creation, but now and then one is created with no owner and no rule entry in History. It happened to 5 of 31 matching tickets in one session, for both Help widget UI tickets and plain API widget tickets.
**Steps to reproduce:** 1. Settings → Automation → Assignment Rules: turn Direct rules on. 2. Create a direct rule in department Tech: Subject contains "QA LAG" → a Tech agent. 3. Submit 8 or more tickets "QA LAG 1…8" through the Help widget, about 20–30 seconds apart. 4. Open each ticket's owner and History.
**Expected result:** Every matching ticket is assigned to the agent when it is created.
**Actual result:** Most are assigned at creation (History "ticket.created" with the owner set). Some are created with owner empty and no assignment entry: #7973 (+122 s after the rule was made; #7970–#7972 and #7974–#7977 were assigned), #7954 and #7958 (guided-help tickets from the widget UI; #7955–#7957 sent between them were assigned). Request body, widget session and subject were ruled out: the same request replayed later was assigned.
Signed-in Help Center visitor (T-01, 7 Dec ~14:00): #7978 and #7980 unassigned, #7979 assigned, same rule. Total 5 of 31 matching tickets missed on 7 Dec.
Retest 8 Dec (quieter staging, done by hand in the widget by the tester, signed in): rule "QA LAG" (Tech, on create, no conditions → one agent) created 08:30:47 UTC; 8 tickets "QA LAG 1…8" sent 08:35:54–08:38:38, about 20 s apart. #7985–#7991 were assigned at creation; #7984 (the first, 5 minutes after the rule was made) was created with no owner and has no assignment entry in History. #7984 was the only one sent with Category and Priority filled in, so this was tested next.
Category test 8 Dec (same rule, test user 1 signed in, widget screen, 09:35–09:43 UTC): 12 tickets "QA HWA CAT 1…12", odd ones with Category "general" + Priority "low", even ones without, about 30 s apart. 11 were assigned at creation, including all 6 with Category and Priority. #7999 ("CAT 8", without Category or Priority) was created unassigned with no assignment entry. So the form fields are not the cause. Note: #7999 and #7984 were each the first ticket after the widget was opened and signed in again; #7992 was also a first ticket and was assigned, so this is not a rule either. Running total 7 of 51 matching tickets missed (7–8 Dec).
**Environment:** NDC-Staging (Wonder Travel), Desk + Help widget, 7 Dec 2026, 12:49–14:05 UTC, and 8 Dec 2026, 08:30–08:39 UTC. On 7 Dec staging was slow and had network errors during this time.
**Evidence:** Ticket activity via API (tickets deleted after the test); screenshots evidence/T15/. Seen again on 8 Dec on a quieter staging, so no longer only a slow-staging effect.

## D12 · Medium · AI Settings | Saving the company AI policy answers "AI policy store temporarily unavailable" (503), but the change is saved
**Summary:** Turning on AI agents in the company AI policy returned an error, yet the new policy was stored. An admin who sees the error will think nothing changed and try again; the retry then sends an old version number.
**Steps to reproduce:** 1. As the Wonder Travel owner, read the company AI policy (GET /ai/policy) and note its version. 2. Save it with features → agents → enabled = true and expected_version = that version (PUT /ai/policy). 3. Read the policy again.
**Expected result:** The save answers success with the new version. If it really fails, nothing is changed.
**Actual result:** The save answered 503 AI_POLICY_STORE_UNAVAILABLE "AI policy store temporarily unavailable". Reading again showed the change saved: agents enabled, version 46 → 47. Turning it back off later went through (version 48).
**Environment:** NDC-Staging (Wonder Travel), 7 Dec 2026 15:10 UTC.
**Evidence:** ledger.md 2026-12-07T15:10:21; out/t16-ai-policy-baseline.json (version 46). Seen once.
**Retest 8 Dec (09:50 UTC): reproduced.** Turning agents on answered 503 AI_POLICY_STORE_UNAVAILABLE again, and the policy was saved (version 48 → 49, agents on). Turning it back off answered 200 (version 50). Seen 2 of 2 times when switching agents on. Policy back to its saved settings.
**Before filing (optional):** save once from the AI settings screen to see whether the screen shows the error too.

## D13 · Low · Departments | Updating a department without "display in Help Center" makes it private, even though visibility "public" is sent
**Summary:** Updating a Desk department through the API with its full current settings, including visibility "public", but without the display_in_help_center field, changes the department to private. Its articles and Help Center entries are then hidden from visitors without any warning.
**Steps to reproduce:** 1. Read a public department (GET /desk/departments/{id}): visibility "public". 2. Send PATCH /desk/departments/{id} with its current name, description, visibility "public", routing, agents and other settings, plus one change (live_chat_widget_id), and leave out display_in_help_center. 3. Read the department again.
**Expected result:** Only the changed field is updated; visibility stays "public" as sent.
**Actual result:** The update answered 200, and visibility became "private". Sending display_in_help_center: true made it public again.
**Environment:** NDC-Staging (Wonder Travel), department Tech, 7 Dec 2026 14:11 UTC. Restored at 14:15; the department was private for about 4 minutes.
**Evidence:** ledger.md 2026-12-07T14:11:15 and 14:15:43; scripts/o16g.js (the request); out/t16-tech-before.json (department before the change).
**Retest 8 Dec (09:52 UTC): reproduced** on a throwaway department "QA HWA RT8b Dept": made public, then PATCH with its full current settings including visibility "public" and without display_in_help_center → 200 and visibility "private". Also: a PATCH without name answers 400 "Department name is required", so a partial update is not possible; only a full update works, and that one turns the department private.
**Before filing (optional):** check whether saving the department form in the UI hits the same problem; if the form always sends the field, this affects only API callers.

## D14 · Low · Departments | Tickets created through the API are not counted for the department, so a department that still has them is deleted without a transfer
**Summary:** Tickets created through the Desk tickets API (not the Desk screen) are not counted for their department. A department that has only such tickets is deleted at once with no transfer question, and the tickets keep pointing at the deleted department, while the Desk ticket view shows them under Customer Support. Tickets created from the Desk screen are counted correctly for this check (retest 8 Dec 10:20). Separately, the department's ticket_count read through the API stays 0 even with a Desk-screen ticket open.
**Steps to reproduce:** 1. Create a department with no agents. 2. Create an open ticket in it (Desk tickets module, department = the new department). 3. Check the department: ticket count. 4. Delete the department. 5. Open the ticket.
**Expected result:** The department shows 1 ticket, and deleting it asks for a department to move the ticket to (as it does for agents: "This department still has 1 agent. Choose an active department to transfer them to.").
**Actual result:** Ticket count stayed 0 after 5, 15 and 30 seconds. DELETE answered 200 without a transfer. The ticket record still holds the deleted department's id; the Desk ticket view returns department Customer Support. Seen twice (3 tickets in "QA HWA RT8b Dept", 1 ticket in "QA HWA RT8c Dept").
**Environment:** NDC-Staging (Wonder Travel), 8 Dec 2026 09:52–09:56 UTC, owner account, API.
**Evidence:** out/r8b.json, scripts/r8c.js output in ledger.md (8 Dec D6 retest c). Data deleted and purged.
**Retest from the Desk screen (8 Dec 10:20 UTC):** the delete was blocked correctly ("still has 1 ticket"), so this affects tickets created by API (integrations, imports, scripts) only.
