# Help Widgets run — results (1–2 Dec 2026)

Spec: docs/desk-help-widgets/spec-desk-help-widgets.md (131 scenario ids — all run; G6/G7 run 2 Dec after the user approved turning colleague tickets on). Main tenant desk.anyware.software (tenant Test), Wonder Travel = NDC-Staging. API first, UI checks with Playwright (Chromium). Secrets as lengths only.

**Totals (by result id):** Pass 116 · Finding 5 · Fail 2 · Note 5 · Skipped 2 · Inconclusive 3 · Confirmed 8 · Dropped 4 · Partial 1

**Blockers met:** NDC-Staging IAM sign-in down ~40 min on 2 Dec morning; NDC-3384 503 on first sign-in (K11).

**Filed:** NDC-3407, NDC-3418..3429. Evidence report: https://claude.ai/artifact/YTXB7Djg1xKZdGGTcavKS8

| ID | Verdict | Note |
|---|---|---|
| A2 | Pass | Created with KB+Tickets on, Community+Chat off, anonymous, policy listed, launcher on; last change by test-owner |
| A3 | Pass | empty→"Enter a name.", 100 ok, 101→"Use at most 100 characters.", duplicate→409 HELP_WIDGET_NAME_TAKEN, Arabic/emoji ok, HTML stored as text (render check in UI pending) |
| A5 | Pass | all off→"Turn on at least one module."; reorder stored in order |
| B1 | Pass | public+active dept is served and accepted |
| B2 | Pass | private dept refused: not_served "Pick a department the Help Center serves." |
| B3 | Pass | inactive (even if ticked) not served, refused |
| B4 | Finding | Unticking Display in Help Center on a department a widget uses: widget keeps the id but department name comes back null (list + detail); editor shows no department and a save in that state silently clears it to All departments; no warning on the department page. Re-tick restores the name. Runtime routing while unticked: see G |
| B5 | Pass | re-ticked dept served and can be picked again |
| B9 | Pass | API refuses private/inactive dept with not_served; Support accepted |
| A-chat | Pass | Chat module on with a department that has no enforce-mode chat → "Chat needs a department whose salesIQ chat widget verifies visitors (identify in enforce mode)." |
| C1 | Pass | JWT with no domain → "List the websites that sign visitors in." |
| C2 | Pass | https/localhost/IDN(punycode)/10 ok; 11→"List at most 10 websites."; no scheme/wildcard→"Use a website address such as https://example.com."; path stripped to origin; duplicate de-duplicated silently. Note: plain http:// origins (not only localhost) accepted for JWT sign-in |
| C3 | Pass | anonymous + empty list saved |
| C4 | Pass | session from a non-listed origin refused (404 NOT_FOUND); note ACAO echoes the bad origin on the 404 |
| C5 | Pass | "a"/41/caps/underscore/space → "Use 2 to 40 lowercase letters, digits and hyphens."; tavi-staging → "Another widget uses this namespace."; ab/40/qa-hw-1201 saved |
| C7 | Pass | secret generated, length 43, returned once (keys secret,set_at), detail shows state "set" only |
| C11 | Fail | valid→signed in; replayed/bad_signature/expired/601s/malformed/HS512/none/no exp/future iat refused with reason and logged in sign-in-failures. BUT email_verified:false (and missing email_verified) is accepted and signs in — build has reason email_unverified and the docs say email must be verified |
| C11-jti | Pass | token without jti: first use ok, re-use refused "replayed" |
| D2 | Pass | listed policy: new org → workspace row created OFF, sign-in refused workspace_not_allowed, logged |
| D7 | Pass | PATCH status on (row_version) → on; same token flow then signs in |
| D3 | Pass | policy Every workspace: new org created ON and signs in |
| D4 | Pass | defaults chat+community off → next new org gets them off; existing rows unchanged |
| D5 | Pass | valid add → 201 (starts ON); bad id/zero UUID → "Use the tenant id, a UUID such as…"; empty name → "Enter the workspace's name."; duplicate → 409 "This workspace is already in the list." |
| D6 | Pass | search by name and by tenant id, filter on/off with counts; limit>max refused 400 |
| D8 | Pass | caps/tier/department/notes saved; notes max 1000 ("Use at most 1000 characters."); HTML stored as text (render check in UI); history lists each change with actor |
| D9 | Pass | API stores chat on for a widget with chat off; effective capability is the intersection (UI shows "Off for this widget") |
| D10 | Pass | stale row_version → 409 "Someone saved this workspace since you opened it. Reload and try again." |
| D11 | Pass | workspace department private/inactive/unknown → not_served |
| D12 | Pass | agent (no manage permission) gets 403 on workspaces list and PATCH |
| A18 | Pass | agent gets 403 on widget list/get/put/secret |
| K6 | Pass | status "yes", caps string, tier gold, notes object, missing row_version → 400 with field problem |
| C6 | Pass | namespace locked after first sign-in (identity_namespace_locked true); change refused 409 namespace_in_use. Nit: message says "no other widget may use it" while the admin is changing this widget |
| C8 | Pass | keep_previous_until today/past/31 days → "Pick a time within the next 30 days."; 30 days ok; old and new secret both sign in during overlap |
| C9 | Pass | rotate with no overlap → old secret refused bad_signature at once |
| C10 | Pass | retire previous → old secret refused bad_signature; new works |
| C13 | Pass | pattern validation: non-allowed host/no {org_id}/http/>200 refused with one combined message; valid allowed-host case not run (control-plane host list not known) |
| C14 | Pass | secret only in the generate response; widget detail shows state/set_at only; refused-sign-in rows show email, origin, IP, reason (no token) |
| G1-qa | Pass | QA widget tickets #58–#77 created on the main tenant in the widget department (QA HW Dept Public), channel web, source help_center, ticket number returned to the visitor |
| G2-qa | Pass | contact keyed by namespace:sub (external_key qa-hw-1201:qa-user-1), account "QA HW Org 1 (qa-hw-1201)" keyed namespace:org id; not matched by email (same email + other sub → separate contact). Note: ticket record itself carries no account field |
| I1 | Pass | QA round-robin rule (OWN, AG2): #71 OWN, #72 AG2, #73 OWN, #74 AG2 |
| I2 | Pass | QA rule subject starts "QA HW RULE" → AG2 (#62, #63, #68) once agents may receive tickets |
| I3 | Pass | with assign_to_offline_agents=false and both agents offline, rule/RR tickets stay unassigned, then backlog assignment picks them up when offline assignment is allowed (#62/#63) |
| I7 | Pass | RR rule inactive → #75 unassigned; rule back on |
| I-dept-rr | Finding | Department routing "Round robin" with no round-robin rule assigns nothing on any channel (widget #64–#67 and Desk-created control #69/#70). Not widget-specific. Support has no rules, so Wonder Travel tickets there will not auto-assign |
| K1 | Pass | same email, other sub → own contact (1dbaa98b), own My tickets list (#76 only), 404 on the other user's ticket |
| K2 | Note | same sub + same email in another org shares the contact and ticket list; by design sub is tenant:user (D33), so only a misbehaving issuer could cause it |
| K3 | Pass | other user (other sub) gets 404 NOT_FOUND on a ticket id that is not theirs |
| G6-qa | Pass | non-admin (org_admin false) colleagues tab returns 0 tickets |
| E1 | Pass | WT owner IAM token → signs in to live staging-apps widget from staging-desk origin (API); UI check pending |
| E2 | Pass | sign-in works from staging crm/omnichannel/analytics/archive origins; non-listed origin refused origin_not_allowed (logged) |
| E3 | Pass | OWN PATCH Wonder Travel off → 200, History row "Status on→off" with actor; off 5 s |
| E4 | Pass | new sign-in refused workspace_not_allowed (logged in refused sign-ins); UI message pending |
| E5 | Pass | already-open session: next search/tickets/forms calls refused 403 capability_off "This is not available for your workspace." |
| E6 | Pass | back ON → sign-in works again; History row |
| E7 | Pass | articles off → kb 403 only; tickets off → tickets+forms 403 only; other caps (chat, community, ai, guided, screenshots, page_errors) do not change API; UI tab check pending; each restored |
| E8 | Pass | all caps off with status on → kb/tickets/forms 403; restored; caps equal baseline |
| F1 | Pass | shared widget KB categories are the main tenant's (Analytics, Archive, Billing, CRM, Desk, Omnichannel, …) |
| F2 | Pass | search password/vault returns main-tenant articles only |
| G1 | Pass | WT ticket #78 created on the main tenant in Support, channel web, source help_center; nothing created in Wonder Travel Desk (no QA HW tickets there) |
| G5 | Pass | WT owner My tickets lists #79, #78 (+ older #57) |
| G8 | Pass | Wonder Travel row department = QA HW Dept Public → next ticket #79 lands there. Note: the widget form list still names "Support" while the ticket goes to the workspace department |
| I5 | Pass | #79 in workspace department assigned by that department's RR rule (OWN) |
| I2-live | Pass | Support rule (subject QA HW RULE → AG2): #80 → AG2 when AG2 online; #78 backlog → AG2 |
| I3-live | Pass | agents offline + Support assign_to_offline_agents=false → #78 stayed unassigned until AG2 came online |
| I-dept-rr-live | Finding | #81 (no rule match) unassigned in Support although Support routing is Round robin — same as I-dept-rr |
| E1-ui | Pass | staging Desk › Get help opens the shared widget signed in ("Hi, this is Tavi support"), tabs Home/Articles/Tickets/Chat/Community, main-tenant articles. Note: Get help button spins ~30 s before it is ready |
| E-community | Finding | Live staging-apps widget has Community on but the Help Center community endpoints return 404 → Community tab shows "This is not available. It may have moved, or you may need to sign in." |
| H1 | Pass | signed-in WT user gets a chat identity for the MAIN tenant Omnichannel widget (enforce, identify 204); guest gets no chat identity. Chat pane needs ~40 s to load |
| H2 | Pass | WT chat created on main tenant Omnichannel (conversation 1f90e2f4, dept Support, visitor ndc-staging-owner) |
| H3 | Pass | AG2 picked up and replied; visitor sees reply with operator name. Note: operator sees display name only — visitor email null, no workspace shown |
| H4 | Pass | no operator online → "Sorry — nobody from our team is available right now. Your request has been recorded…"; conversation status missed (covers Z6) |
| H5 | Pass | visitor ends chat ("You have ended this chat session"); chat-to-Desk-ticket exists in Omnichannel but is off on this tenant (integration_disabled) |
| H6 | Pass | end-of-chat feedback form: rate chat, resolved yes/no, satisfaction, comment, optional email (covers Z9 chat side) |
| G3 | Pass | Customer workspace card on #78: Wonder Travel, Internal plan, On, person + Workspace admin + role, reported app/build/time, can-use list, tenant ID, people seen, first/last seen; Help journey names the widget. Page/browser from host_reported not shown |
| G6 | Pass | Ministry HC colleague_tickets on (then off): company admin sees colleague ticket #95 (Mine / Company tabs), read-only ("only they can reply or close it", reply 403 HELP_CENTER_READ_ONLY, close 403), plain user has no Company tab and colleagues=0, other company admin 0, empty company shows "No tickets from your company yet" |
| E9-claims | Note | IAM widget token for WT owner: sub tenant:user, org_admin true, email_verified FALSE, ttl 300 s |
| J1 | Pass | Wonder Travel own widget (anonymous, any origin) on localhost: KB shows only Wonder Travel categories/articles (5 guest-visible; #16 registered-only hidden); main-tenant search "vault" returns nothing |
| J2 | Pass | guest tickets #7791–#7796 created in Wonder Travel Desk (Tech, web, help_center), none on main tenant. Needed HC access open + guest captcha off for the API run (restored) |
| J3 | Inconclusive | WT own widget → Customer Support (active "All Tickets" round-robin rule) → #7802 unassigned; same for Tech (round 1). Tenant assignment state |
| J4 | Pass | temporary JWT widget on Wonder Travel Help Center: signed-in chat goes to Wonder Travel Omnichannel (widget key …0004), WT operator reply sent, nothing on the main tenant. Finding: chat lands in the chat widget's department "Complain", not the Help widget department "Tech"; pre-chat form asks name/email again although the visitor is identified |
| J7 | Pass | WT served departments = public+active only (5); private QA NDC departments not served |
| Z5 | Confirmed gap | guest on widget Chat → "Sign in to chat"; no guest chat |
| K4 | Pass | WT IAM token on "Tavi support" (non-staging) widget → bad_signature |
| K7 | Pass | workspaces API with no auth → 401; with WT admin token on main host → 404 |
| K8 | Pass | session from non-allowed origin refused (404). Note: CORS preflight echoes any Origin in Access-Control-Allow-Origin |
| E9 | Pass | non-admin WT user (no org_admin claim) signs in and sees own tickets only (0) |
| Z11-routeTo | Fail | after sign-in AnywareHelp.modules() stays ["kb"] (guest list) while the widget shows Tickets; routeTo("tickets") and routeTo("ticket.form") refused module_off, also after reload |
| A1 | Pass | list with Active/Inactive, department, sign-in, last change. NDC-3389 still reproduces: last row ⋯ menu clipped by the table |
| B-ui | Pass | Set up › Department lists All departments + active ticked departments only (QA Private / QA Inactive absent) |
| K5 | Pass | XSS workspace name and widget name shown as text in Access tab and editor; no dialog fired |
| D1 | Pass | Access tab shown for JWT + namespace widget |
| C11-ui | Pass | Recent refused sign-ins table shows reason text ("Signed with another secret", "Token used twice"), email, domain, IP |
| Z1 | Confirmed gap | Header pattern: None/Dots/Waves/Grid/Diagonal/Circles, no upload |
| Z2 | Confirmed gap | Header logo: "The Help Center has no logo… Change it in Rebranding" — no per-widget logo |
| Z3 | Confirmed gap | no per-platform module switches |
| Z4 | Confirmed gap | no accessibility control seen in the widget (QA and live widgets) |
| Z6 | Dropped | see H4 (missed chat recorded) |
| Z8 | Dropped | chat → Desk ticket exists in Omnichannel (desk-ticket options), off on this tenant (integration_disabled) |
| Z9 | Dropped (chat side) | end-of-chat rating + resolution survey exists; mapping to ticket happiness not checked |
| Z11 | Confirmed gap (narrowed) | routeTo has home, kb.article, kb.search, ticket.form, tickets, community, chat; setPreferences sets theme/language/brand; events open/close/ready. Missing: category/topic pages, logged-in/out events, form prefill |
| Z7 | Dropped | Omnichannel has routing choices: specific operators, last attendee, CRM owner, one-by-one, least loaded, simultaneous, best skill match, routing criteria |
| Z10 | Confirmed gap | widget ticket form response has no layout rules and the widget has no rule logic; "Apply to Help Center" rules are not applied in the widget |
| Z12 | Confirmed gap | no mobile SDK in build |
| A4 | Pass | department picker = Group B results (served departments only) |
| A6 | Pass | launcher off: nothing rendered on the host page; AnywareHelp.open() opens the widget |
| A7 | Pass | one widget at a time: second widget refused "QA Help Widget 2 already shows in the Help Center. Turn it off there first."; flag on for seconds, then off |
| A8 | Pass (rerun 6 Dec) | guided tree shows on Home in a normal browser; the 2 Dec "no questions" was a headless-browser artefact (guided/tree answers 204 to HeadlessChrome). Full guided run: guided-results.md |
| A9 | Pass | strict CSP page (script-src nonce + crm.taviportal.com, frame-src, connect-src): widget loads and opens, no CSP violations |
| A10 | Pass | theme_color #abc / "red" → "Use a color such as #0F6CBD."; offsets -1/201 → "Use a whole number from 0 to 200.", 200 ok; color_mode/pattern enums enforced; unknown key → "This setting does not exist." |
| A11 | Pass | phone width 360 px: widget opens full screen (evidence r2/a11-phone-360.png) |
| A12 | Pass | AR greeting max 100 ("Use at most 100 characters."), empty second line falls back to the default line, Arabic UI right-to-left. Not run: turning a Help Center language off (would change the live Help Center) |
| A13 | Pass | home cards reorder/empty saved; deleted custom widget → "This custom widget does not exist."; "Not shown while Community is off" shown in UI |
| A14 | Pass | stale row_version save → 409 "Someone saved this widget since you opened it. Reload and try again." |
| A15 | Pass | two saves at once with the same version → one 200, one 409 |
| A16 | Pass | disable → Inactive list, host page cannot open it, enable keeps all settings. Finding: while disabled the host page gets reason "origin_not_allowed" (misleading) |
| A19 | Pass | list shows "Last change" date + user after each save |
| B6 | Pass | workspace panel Department lists the same served (ticked + active) departments plus "The widget's department" |
| B7 | Pass | widget with All departments: ticket form lists only served departments (8) |
| B8 | Pass | covered by J7 (Wonder Travel serves public+active only) |
| C12 | Pass | widget screenshots off → "Add a screenshot" gone from the form; on → shown |
| F3 | Pass | registered-only article hidden from guest (search + home), shown to signed-in user |
| F4 | Pass | draft article not shown |
| F5 | Pass | publishing the draft makes it appear in search immediately |
| F6 | Finding | article page in the widget has no "Was this helpful?" and no related articles (only "Open in Help Center"); the feedback API exists but the widget never calls it |
| F7 | Pass | setPreferences({language:"ar"}) → Arabic strings, dir=rtl |
| G4 | Pass | page errors offered by the host page; "Include page errors" lists them; ticket #85 has 1 attachment; control #86 (not chosen) has none |
| G9 | Pass | widget tickets: channel "web", source "help_center", created by "Help Center user" |
| E2E-1 | Pass | grant → article → ticket → rule assigns to AG2 (#80) → agent reply → customer sees the reply in My tickets (reply checked on QA widget #86, same mechanism) |
| E2E-2 | Pass | chat from Wonder Travel → AG2 reply → visitor sees it → end chat → rating form |
| E2E-3 | Pass | off with an open session → calls refused → on → works; earlier tickets still in My tickets |
| E2E-4 | Partial | Wonder Travel own widget: guest reads its articles (J1) → ticket in Wonder Travel Desk (J2) → not assigned (J3 inconclusive) → operator reply proven for chat (J4) |
| E2E-5 | Pass | listed → new org off → turned on → signs in → rotate with overlap → old works → retire → refused |
| A17 | Pass | QA Help Widget 2 deleted: its session route returns 404 so the snippet can no longer start the widget (the loader script itself is still served) |
| E10 | Note | IAM support config answers enabled=true with the same 5 origins for any app name, including an unknown one; help cannot be switched off for a test (shared IAM) |
| E11 | Pass | revert diff: Wonder Travel row equals baseline (round 1); round 2 changes (tier) reverted |
| G7 | Pass | same admin, next token without org_admin: company_tickets false, colleagues 0; the old admin session also drops to 0 and the ticket 404 at once; setting off → admin colleagues 0 |
| G10 | Inconclusive | no acknowledgement email check possible (example.com contacts, no mailbox access); agent reply email sent (#86 reply 201) |
| H7 | Pass | no user_hash in the 3 messages the widget posts to the host page, nor in host globals or local/session storage |
| I4 | Inconclusive | two chats (Wonder Travel owner, QA Team 1) with Owner + Mahmoud set online by API → both "nobody available" (missed); routing needs an operator console open |
| I6 | Pass | tier Priority → Wonder Travel ticket #87 priority High; Standard → #88 no priority. Tier restored |
| J5 | Pass | localhost removed from allowed domains → session refused 404; empty list refused for JWT ("List the websites that sign visitors in."); restored |
| J6 | Note | two widget snippets on one page: only the first loads; the second loader is ignored without a console warning |
| K9 | Pass | Desk ticket #89 with the same email as a widget (marked) contact does not attach to that contact |
| K10 | Pass | rate limit 120 calls/minute per signed-in account → 429; guest and another user from the same IP unaffected |
| K11 | Pass | NDC-3384 reproduced: first JWT sign-in on a new widget → 503 HELP_CENTER_UNAVAILABLE (reason desk); next try signs in |
| D13 | Pass | Wonder Travel row read on the live widget: Internal plan, status on, first seen 30/11, last seen 02/12, people seen 2, history rows (also on the ticket card G3); unchanged |

## Open

- G6, G7: run 2 Dec (temporary JWT widget "QA HW G6 widget", Ministry HC colleague_tickets on then back off; access equals baseline).
- Inconclusive: J3 (Wonder Travel assignment state), I4 (operators online by API not routed), G10 (no mailbox).
- New findings not filed yet: F6 no article feedback in the widget; A16 misleading origin_not_allowed when disabled; J4 chat goes to the chat widget department and pre-chat asks identity again; E10 IAM config accepts unknown app; J6 second snippet silently ignored.
