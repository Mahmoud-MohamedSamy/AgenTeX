# Help Widgets — Plane texts (all filed: NDC-3418..3429, NDC-3437..3443, NDC-3449..3450; screenshot bug NDC-3407)

**FILED 2 Dec 2026** (state Bug, Sprint 18, Desk, assignees MahmoudMohamed + Hegazy + mfathy): 1→NDC-3418, 2→NDC-3419, 3→NDC-3420, 4→NDC-3421, 5→NDC-3422, 6→NDC-3423, 7→NDC-3424, 8→NDC-3425, 9→NDC-3426, 10→NDC-3427, 11→NDC-3428, 12→NDC-3429. Screenshot bug → NDC-3407.

Run 1–2 Dec 2026. Same format as NDC-3407 (compact labeled paragraphs). Already filed: NDC-3407 (Add Screenshot does nothing). Suggested for all: State Bug · Module Desk · Sprint 18 · Assignees: to confirm.

---

## 1. Help Widget | Widget sign-in accepts a token whose email is not verified
**Priority:** High

<p><strong>Summary:</strong> A help widget that signs visitors in with JWT accepts a token with email_verified set to false, or with no email_verified claim at all. The visitor is signed in, and a Desk account and contact are created.</p>
<p><strong>Steps to reproduce:</strong> 1. Use a widget with "Your site signs them in (JWT)" and a workspace that can use help. 2. Sign a valid token with the widget secret, with email_verified false (or without the claim). 3. Open the widget with that token.</p>
<p><strong>Expected result:</strong> Sign-in is refused with the reason "email not verified", and the attempt shows in Recent refused sign-ins. The widget docs and NDC-1995 Story 4 say the email must be verified.</p>
<p><strong>Actual result:</strong> The visitor is signed in. Nothing appears in Recent refused sign-ins.</p>
<p><strong>Notes for the team:</strong> The tokens the staging apps get from IAM (POST /iam/support/widget-token) carry email_verified false for the NDC-Staging owner. If the widget check is turned on before IAM is fixed, every staging user loses Help.</p>
<p><strong>Environment:</strong> desk.anyware.software (QA widget and "Tavi support (staging apps)"), staging-crm / staging-desk, 2 December 2026.</p>

---

## 2. Help Widget | AnywareHelp.routeTo('tickets') and routeTo('ticket.form') refuse after the visitor signs in
**Priority:** Medium

<p><strong>Summary:</strong> After a visitor signs in, the widget shows the Tickets tab, but the JavaScript API still reports only Knowledge Base as available. Opening My tickets or the ticket form from code is refused.</p>
<p><strong>Steps to reproduce:</strong> 1. Put a JWT widget with Tickets on, on a page. 2. Call AnywareHelp.login(...) and then AnywareHelp.open(). 3. Call AnywareHelp.modules(). 4. Call AnywareHelp.routeTo('tickets') and AnywareHelp.routeTo('ticket.form').</p>
<p><strong>Expected result:</strong> modules() lists the modules the signed-in visitor has, and both routeTo calls open the right page.</p>
<p><strong>Actual result:</strong> modules() returns ["kb"]. Both routeTo calls fail with reason "module_off", also after a page reload. The Tickets tab is visible in the widget at the same time.</p>
<p><strong>Notes for the team:</strong> Same cause as NDC-3407: the loader keeps the signed-out settings after sign-in. An app button such as "Report a problem" that routes to the ticket form will not work.</p>
<p><strong>Environment:</strong> desk.anyware.software QA widget on http://localhost:8787, Chromium, 2 December 2026.</p>

---

## 3. Help Widget | Unticking "Display in Help Center" on a department silently removes it from widgets that use it
**Priority:** Medium

<p><strong>Summary:</strong> When "Display in Help Center" is unticked on a department that a help widget is limited to, the widget shows no department. Saving the widget then changes it to "All departments" without any warning.</p>
<p><strong>Steps to reproduce:</strong> 1. Create a widget limited to department A. 2. Open department A in Settings and untick Display in Help Center. Save. 3. Open the widget list and the widget's Set up tab. 4. Save the widget.</p>
<p><strong>Expected result:</strong> The department page warns that widget X uses this department, or the widget keeps showing its department marked as "not shown in the Help Center". The widget never changes scope on its own.</p>
<p><strong>Actual result:</strong> The widget list shows an empty department. The editor shows no department, and saving stores "All departments". Ticking the department again brings it back only if the widget was not saved in between.</p>
<p><strong>Environment:</strong> desk.anyware.software, 2 December 2026, admin account.</p>

---

## 4. Help Widget | Community tab shows "This is not available" because the Help Center has no community
**Priority:** Medium

<p><strong>Summary:</strong> The "Tavi support (staging apps)" widget has the Community module on, but the Help Center's community is turned off. Every user who opens Community in the Help menu gets an error page.</p>
<p><strong>Steps to reproduce:</strong> 1. Sign in to any staging app. 2. Open Get help. 3. Click the Community tab.</p>
<p><strong>Expected result:</strong> The widget editor does not let Community be turned on while the Help Center has no community (as it already does for Chat), or the widget hides the tab.</p>
<p><strong>Actual result:</strong> "This is not available. It may have moved, or you may need to sign in." Two community requests return 404 each time the widget opens.</p>
<p><strong>Environment:</strong> staging-desk / staging-crm, widget "Tavi support (staging apps)" on desk.anyware.software, Chromium, 2 December 2026.</p>

---

## 5. Help Widget | Operators see only a display name for chats from the Help widget — no email, no workspace
**Priority:** Medium

<p><strong>Summary:</strong> When a signed-in customer starts a chat from the Help widget, the operator in Omnichannel sees only the person's display name. The email is empty and nothing says which customer workspace the chat comes from.</p>
<p><strong>Steps to reproduce:</strong> 1. As a Wonder Travel user in staging Desk, open Get help and start a chat. 2. As a Tavi support operator, open the conversation in Omnichannel and the visitor's details.</p>
<p><strong>Expected result:</strong> The operator sees the visitor's email and workspace (name, plan, tenant), as Desk tickets from the widget already show in the Customer workspace card.</p>
<p><strong>Actual result:</strong> The visitor shows as "ndc-staging-owner" only. Email is empty and there is no workspace information.</p>
<p><strong>Environment:</strong> staging-desk Help menu, Omnichannel on the Tavi support tenant (desk.anyware.software), 2 December 2026.</p>

---

## 6. Help Widget | Ticket form names the widget's department while the ticket goes to the workspace's department
**Priority:** Low

<p><strong>Summary:</strong> When a workspace has its own department set in the widget's Access tab, its tickets go to that department, but the ticket form still names the widget's department.</p>
<p><strong>Steps to reproduce:</strong> 1. In the widget's Access tab, open a workspace and set Department to department B. 2. As a user of that workspace, open Submit a ticket and submit.</p>
<p><strong>Expected result:</strong> The form names department B, where the ticket will go.</p>
<p><strong>Actual result:</strong> The form shows "Support" (the widget's department). The ticket is created in department B.</p>
<p><strong>Environment:</strong> "Tavi support (staging apps)" on desk.anyware.software with Wonder Travel, 2 December 2026.</p>

---

## 7. Help Widget | Allowed domains accept plain http:// websites for JWT sign-in
**Priority:** Low

<p><strong>Summary:</strong> The Allowed domains list of a JWT widget accepts plain http:// websites, not only https.</p>
<p><strong>Steps to reproduce:</strong> 1. Open a widget's Security tab with "Your site signs them in (JWT)". 2. Add http://qa.example.com as an allowed domain. 3. Save.</p>
<p><strong>Expected result:</strong> Only https addresses are accepted, with localhost as the only exception for testing. The hint already says "such as https://example.com".</p>
<p><strong>Actual result:</strong> The http address is saved, and the widget accepts sign-ins from it.</p>
<p><strong>Environment:</strong> desk.anyware.software, 2 December 2026, admin account.</p>

---

## 8. Help Widget | Public widget API allows any website in its CORS answer
**Priority:** Low

<p><strong>Summary:</strong> The public help widget API answers a request from any website with that website's address in Access-Control-Allow-Origin, even when the website is not in the widget's allowed domains.</p>
<p><strong>Steps to reproduce:</strong> 1. From a site that is not an allowed domain, send a preflight (OPTIONS) and a session request to the widget's public API.</p>
<p><strong>Expected result:</strong> The CORS header names only allowed domains.</p>
<p><strong>Actual result:</strong> Access-Control-Allow-Origin returns the requesting site's address. The session itself is still refused (404).</p>
<p><strong>Environment:</strong> crm.taviportal.com public help widget API, 2 December 2026.</p>

---

## 9. Help Widget | Locked deployment message talks about "another widget"
**Priority:** Low

<p><strong>Summary:</strong> Changing the deployment name of a widget that people have already signed in to shows a confusing message.</p>
<p><strong>Steps to reproduce:</strong> 1. Open a JWT widget that people have signed in to. 2. Try to change its deployment name and save.</p>
<p><strong>Expected result:</strong> The same plain message the Security tab shows: "Visitors have signed in with this deployment, so it cannot change."</p>
<p><strong>Actual result:</strong> "Users have signed in through this namespace, so no other widget may use it." The admin is changing this widget, not another one.</p>
<p><strong>Environment:</strong> desk.anyware.software, 2 December 2026, admin account.</p>

---

## 10. Assignment | Department set to "Round robin" assigns nothing when it has no round-robin rule
**Priority:** Medium · cross-feature (check with the team before filing; may be by design)

<p><strong>Summary:</strong> A department whose routing is set to Round robin leaves new tickets unassigned unless a round-robin assignment rule exists. This affects tickets from every channel, not only the Help widget.</p>
<p><strong>Steps to reproduce:</strong> 1. Use a department with Routing = Round robin, two active agents, and no assignment rules. 2. Allow assignment to offline agents. 3. Create tickets in it (from the Help widget or inside Desk).</p>
<p><strong>Expected result:</strong> Tickets are shared between the department's agents in turn.</p>
<p><strong>Actual result:</strong> All tickets stay unassigned. Adding a round-robin rule makes assignment work at once.</p>
<p><strong>Notes for the team:</strong> The live Support department has Round robin and no rules, so Help widget tickets from customer workspaces that match no rule are never assigned.</p>
<p><strong>Environment:</strong> desk.anyware.software (Support and a QA department), 2 December 2026.</p>

---

## 11. Help Widget | Adding a workspace needs a tenant ID typed by hand — there is no list of tenants to choose from
**Priority:** Medium

<p><strong>Summary:</strong> In a widget's Access tab, Add workspace asks for a Tenant ID (a UUID) and a name, both typed by hand. The admin cannot see the deployment's tenants by name and switch on the ones that may use the widget.</p>
<p><strong>Steps to reproduce:</strong> 1. Open Settings › Self Service › Help widgets › a JWT widget › Access. 2. Click Add workspace.</p>
<p><strong>Expected result:</strong> A searchable list of the deployment's tenants by name, each with a switch to allow it to use this widget.</p>
<p><strong>Actual result:</strong> Two empty boxes, Tenant ID (placeholder 3f0e3c3a-…) and Name. A wrong ID is refused only if it is not a UUID, and the typed name is never checked against the real tenant.</p>
<p><strong>Environment:</strong> desk.anyware.software, "Tavi support (staging apps)", 2 December 2026, admin account.</p>

---

## 12. Help Widget | The same tenant can be added to more than one help widget
**Priority:** Medium

<p><strong>Summary:</strong> A tenant that already uses one help widget can be added to another widget as well. Each tenant should be selectable in one help widget only.</p>
<p><strong>Steps to reproduce:</strong> 1. Wonder Travel (tenant a7a7a7a7-0000-0000-0000-000000000004) is on in "Tavi support (staging apps)". 2. Create another JWT widget and open its Access tab. 3. Add workspace with the same tenant ID.</p>
<p><strong>Expected result:</strong> Refused: "Wonder Travel already uses the widget …".</p>
<p><strong>Actual result:</strong> Added (status On). The two live widgets "Tavi support" and "Tavi support (staging apps)" already share three tenant IDs (…0002, …0004, …0007).</p>
<p><strong>Notes for the team:</strong> The two live widgets serve different deployments (tavi and tavi-staging), and these seeded tenant IDs repeat across deployments, so the same ID may be a different tenant on each. Please decide whether the rule is one widget per tenant, or one widget per tenant per deployment.</p>
<p><strong>Environment:</strong> desk.anyware.software, 2 December 2026, admin account. The temporary widget used for the check was deleted.</p>

---

# Round 2 findings (2 Dec 2026) — FILED as NDC-3437..3441 (Bug, Sprint 18, Desk, MahmoudMohamed + Hegazy + mfathy). Text below is exactly as filed.

---

## 13. Help Widget | Articles in the widget have no "Was this helpful?" and no related articles
**Priority:** Medium · **Filed:** NDC-3437

<p><strong>Summary:</strong> An article opened inside the help widget shows its text and an "Open in Help Center" link only. There is no "Was this helpful?" question and no related articles.</p>
<p><strong>Steps to reproduce:</strong> 1. Open any help widget (for example Get help in a staging app). 2. Go to Articles and open an article.</p>
<p><strong>Expected result:</strong> The visitor can answer "Was this helpful?" (yes / no), as on the Help Center itself and in Zoho Desk ASAP, and sees related articles.</p>
<p><strong>Actual result:</strong> No feedback question and no related articles. The public API route for article feedback (kb/articles/{id}/feedback) exists, but the widget never calls it.</p>
<p><strong>Environment:</strong> desk.anyware.software QA widget on localhost and "Tavi support (staging apps)", Chromium, 2 December 2026.</p>

---

## 14. Help Widget | A disabled widget tells the host page "origin_not_allowed"
**Priority:** Low · **Filed:** NDC-3438

<p><strong>Summary:</strong> When a help widget is disabled, the website that hosts it gets the wrong reason. AnywareHelp.open() is refused with "origin_not_allowed", although the site is in the widget's allowed domains.</p>
<p><strong>Steps to reproduce:</strong> 1. Put a widget on an allowed website. 2. In Settings › Self Service › Help widgets, disable the widget. 3. On the website, call AnywareHelp.open().</p>
<p><strong>Expected result:</strong> The refusal says the widget is turned off (for example "widget_disabled"), so the site owner knows what to fix.</p>
<p><strong>Actual result:</strong> {"reason":"origin_not_allowed"}. The site owner would look for a domain problem that does not exist. Enabling the widget again works and keeps all settings.</p>
<p><strong>Environment:</strong> desk.anyware.software QA widget on http://localhost:8788, Chromium, 2 December 2026.</p>

---

## 15. Help Widget | Chats from a tenant's own widget go to the chat widget's department and the pre-chat form asks a signed-in visitor again
**Priority:** Medium · **Filed:** NDC-3439

<p><strong>Summary:</strong> On a tenant's own JWT help widget, a signed-in visitor's chat is routed to the department of the Omnichannel chat widget, not to the help widget's department. The chat also starts with a pre-chat form that asks the already identified visitor for their name and email.</p>
<p><strong>Steps to reproduce:</strong> 1. On Wonder Travel (NDC-Staging), create a JWT help widget with department Tech and Chat on. Tech's chat channel is linked to an Omnichannel chat widget in enforce mode whose own department is "Complain". 2. Sign a visitor in on the host site and open Chat. 3. Send a message.</p>
<p><strong>Expected result:</strong> The chat goes to Tech, the help widget's department. Because the visitor is already identified, no pre-chat questions are asked.</p>
<p><strong>Actual result:</strong> The conversation is created in department "Complain". Before the visitor can type, the chat asks "Please enter your first name", then last name, then email.</p>
<p><strong>Environment:</strong> staging-desk.taviportal.com (Wonder Travel), staging-omnichannel, temporary QA widget on http://localhost:8789, 2 December 2026. The temporary widget was deleted after the test.</p>

---

## 16. Help Widget | IAM help config answers "enabled" for any app name
**Priority:** Low · **Filed:** NDC-3440

<p><strong>Summary:</strong> The IAM help configuration that the Tavi apps read before showing Get help returns "enabled" for any app name, including names of apps that do not exist.</p>
<p><strong>Steps to reproduce:</strong> 1. Signed in to a staging app, call GET /iam/support/config?app=unknownapp&amp;language=en.</p>
<p><strong>Expected result:</strong> An unknown app is refused, or gets enabled=false.</p>
<p><strong>Actual result:</strong> enabled=true with the same loader and the full list of 5 app origins, exactly as for app=desk.</p>
<p><strong>Environment:</strong> staging-desk.taviportal.com IAM, NDC-Staging owner, 2 December 2026.</p>

---

## 17. Help Widget | A second widget snippet on the same page is silently ignored
**Priority:** Low · **Filed:** NDC-3441

<p><strong>Summary:</strong> When a page includes two help widget snippets, only the first widget loads. The second one does nothing and nothing in the browser console says why.</p>
<p><strong>Steps to reproduce:</strong> 1. Put the snippets of two different help widgets on one page (both allow the page's domain). 2. Load the page.</p>
<p><strong>Expected result:</strong> If only one widget can run per page, the second loader logs a clear console warning naming the widget that is already running.</p>
<p><strong>Actual result:</strong> Only the first widget appears. No error or warning is logged for the second.</p>
<p><strong>Environment:</strong> http://localhost:8788 with a desk.anyware.software widget and a Wonder Travel widget, Chromium, 2 December 2026.</p>

---

# Round 3 findings (2 Dec 2026) — FILED: NDC-3442 (Medium), NDC-3443 (High) (Bug, Sprint 18, Desk, MahmoudMohamed + Hegazy + mfathy). Full text is in Plane and in the report.

## 18. Help Widget | A reply on a ticket sends no in-app notification to the person who submitted it
**Priority:** Medium · **Filed:** NDC-3442

## 19. Help Widget | A chat reply while the widget is closed shows no toast, no unread "1" on the help icon and plays no sound
**Priority:** High · **Filed:** NDC-3443

---

# Security tab findings (2 Dec 2026) — FILED: 20→NDC-3449 (Medium), 21→NDC-3450 (Low) (Bug, Sprint 18, Desk, MahmoudMohamed + Hegazy + mfathy)

## 20. Help Widget | Leaving the widget editor with unsaved changes gives no warning and the changes are lost
**Priority:** Medium · **Suggested:** Bug · Sprint 18 · Desk

<p><strong>Summary:</strong> In the help widget editor, if you change a setting and then leave the page with the "← Help widgets" link, the page closes straight away. There is no warning, and the unsaved changes are lost.</p>
<p><strong>Steps to reproduce:</strong> 1. Open Settings › Self Service › Help widgets and open a widget. 2. On the Security tab, change "How visitors sign in" (the page shows "Unsaved changes"). 3. Click "← Help widgets" at the top.</p>
<p><strong>Expected result:</strong> A prompt asks whether to leave and lose the changes, or stay. The Discard button is the only way to drop changes without being asked.</p>
<p><strong>Actual result:</strong> The page goes back to the widget list with no prompt. The changes are gone.</p>
<p><strong>Environment:</strong> staging-desk.taviportal.com, Wonder Travel "Test Help Widget", Chromium, 2 December 2026. Nothing was saved during the test.</p>

## 21. Help Widget | Allowed domains accept an address with no real host, such as "qa-bad"
**Priority:** Low · **Suggested:** Bug · Sprint 18 · Desk

<p><strong>Summary:</strong> The Allowed domains field accepts a value with no dot and no real host name. Typing "qa-bad" adds "https://qa-bad", and the server saves it.</p>
<p><strong>Steps to reproduce:</strong> 1. Open a widget's Security tab. 2. In Allowed domains, type qa-bad and press Enter (or Add). 3. Save.</p>
<p><strong>Expected result:</strong> Refused with "Use a website address such as https://example.com.", as for other invalid values. localhost stays allowed for testing.</p>
<p><strong>Actual result:</strong> The chip "https://qa-bad" is added and the widget saves with it in its allowed domains.</p>
<p><strong>Environment:</strong> staging-desk.taviportal.com (Wonder Travel), UI and API, 2 December 2026. The value was removed after the test.</p>

# Permissions + JWT findings (2 Dec 2026) — FILED: 22→NDC-3452, 23→NDC-3453 (Medium, Bug, Sprint 18, Desk, images attached)

## 22. Help Widget | "Manage Help Center" without "View Help Center" can still create and change widgets
Suggested: Medium · Desk · Sprint 18
Summary: A profile with Manage Help Center but not View Help Center cannot open Help widgets in the UI. Through the API, the same user can still create widgets, save them (including allowed domains), generate secrets and disable widgets. The Permissions page lets an admin pick Manage without View, because the two are separate checkboxes.
Steps to reproduce: 1. In Desk › Settings › Permissions, make a profile with Manage Help Center ticked and View Help Center unticked, and give it to an agent. 2. Sign in as that agent and open Settings › Self Service › Help widgets. 3. Send the same requests the editor sends: create a widget, save a widget, and generate a secret.
Expected result: Either Manage turns on View (the Permissions page links them), or every widget request needs View as well, so the API and the page agree.
Actual result: The page says "You cannot open help widgets". GET widgets returns 403, but POST widgets returns 201, and PUT widget, POST jwt-secret and POST disable all return 200.
Environment: staging-desk.taviportal.com (NDC-Staging, Wonder Travel), test profile copied from Desk Agent, 2 December 2026.

## 23. Help Widget | In JWT mode a signed-out visitor is sent to the Help Center sign-in window
Suggested: Medium · Desk · Sprint 18
Summary: When a widget is set to "Your site signs them in (JWT)", a visitor who is not signed in still gets the Help Center sign-in. In JWT mode the website signs visitors in, so the widget should not offer its own sign-in.
Steps to reproduce: 1. Set a widget to "Your site signs them in (JWT)", generate a secret and add the site to Allowed domains. 2. Open the site without calling AnywareHelp.login(). 3. Open the widget and go to Tickets.
Expected result: The widget says to sign in on the website (or tells the site through an event), and does not open the Help Center sign-in window.
Actual result: The widget shows "Sign in to submit a ticket · Sign in · Sign-in opens in a new window on our Help Center". The Sign in button opens /help/{key}/sign-in in a popup, as for Help Center accounts mode.
Notes for the team: The widget's sign-in function does not check auth_mode. We could not check whether the server accepts a Help Center sign-in on a JWT widget, because no Wonder Travel Help Center account is available (sign-up needs a CAPTCHA).
Environment: staging-desk.taviportal.com, Wonder Travel "Test Help Widget" (temporarily JWT), localhost:8789 host page, 2 December 2026.
