# Help Widget | Features Zoho Desk ASAP has that the Desk help widget is missing

**FILED 3 Dec 2026 as NDC-3499** (Backlog, Medium, Desk module, Sprint 18, MahmoudMohamed + Hegazy + mfathy). v3: guest chat removed (follows NDC-2819); reply email kept here. Updated with the run results from 1–3 Dec 2026: Z6, Z7, Z8 and Z9 were dropped because they are built, Z11 was narrowed, and the reply email item was added from the 3 Dec Zoho comparison. v1 is in git history.
Suggested filing: state Backlog · Desk module · Sprint 18 · assignees MahmoudMohamed + Hegazy + mfathy · priority Medium (to confirm).

**Summary**
We compared the Desk help widget with Zoho Desk ASAP and its SalesIQ chat, then ran the full test spec on desk.anyware.software and Wonder Travel (NDC-Staging) from 1 to 3 December 2026. This ticket lists what Zoho has and Desk does not have yet. The feature spec is NDC-1995, built in phases NDC-2817 to NDC-2820. Bugs found in the same run are filed separately (NDC-3407, NDC-3418..3429, NDC-3437..3443, NDC-3449, NDC-3450, NDC-3452, NDC-3453).

**Already done in Desk**
- Create, edit, enable, disable and delete widgets, with one department or all departments, and the Knowledge Base, Tickets, Community and Chat modules in any order.
- Appearance: theme colour, light/dark/system, two sizes, 6 header patterns, launcher icon, shape and position, and a greeting per Help Center language.
- Home screen cards, including custom widgets from the Help Center.
- Install snippet with CSP nonce, a standalone page link, and up to 10 allowed websites (Zoho allows 5).
- Sign-in with Help Center accounts or JWT from the website, with two secret slots for rotation.
- JS API: open, close, show/hide launcher, login, logout, setPreferences (theme, language), routeTo (home, article, search, ticket form, tickets, community, chat) and open/close/ready events.
- Chat: routing choices in Omnichannel (specific operators, last attendee, owner, one by one, least loaded, at the same time, best skill match), missed chats recorded, chat-to-ticket settings, and an end-of-chat rating and survey.
- Desk also has things Zoho does not have: sharing one widget with other tenants, guided help, an AI assistant step and a company tab for company admins.

**Missing — settings**
1. Upload your own header pattern. Today only the 6 built-in patterns can be picked (None, Dots, Waves, Grid, Diagonal, Circles). Not mentioned in NDC-1995 or NDC-2820.
2. A header logo for each widget. Today every widget uses the Help Center's logo ("Change it in Rebranding"). NDC-1995 Story 1 lists "header logo" as a widget setting. The logo not showing at all is a separate open bug on NDC-1995 and NDC-2820.
3. Choose which platforms (Web, iOS, Android) each module is on for. Today there is one setting, for the web only. Not mentioned in NDC-1995.

**Missing — what the visitor sees**
4. An accessibility panel inside the widget: text size, contrast, night theme, reading guide and keyboard shortcuts. Today the widget has none. Not mentioned in NDC-1995.

**Missing — ticket form**
5. Layout rules on the widget's ticket form. Rules set to "Apply to Help Center" work on the Help Center form, but the widget form does not run them. NDC-1995 Story 3 says the visitor sees "that department's form".

**Missing — JS API and SDKs**
6. More control from the website's code: routeTo cannot open a category or a community topic page, there are no logged-in or logged-out events, and ticket form fields cannot be prefilled or hidden. Not mentioned in NDC-1995.
7. Mobile SDKs for Android, iOS, React Native and Flutter, with JWT sign-in and push notifications. Not mentioned in NDC-1995.

**Missing — reply emails**
8. A ticket number in the reply email and a department sender. Today the customer's reply email comes from no-reply@anyware.software with no ticket number in the subject. Zoho sends from the department's support address and puts the number in the subject, for example "[## 101 ##]". Replies to the email still go back to the right ticket in both.

**Could not be checked**
- Whether the end-of-chat rating becomes the ticket's happiness rating. Chat-to-ticket is off on this tenant ("integration_disabled"). Please turn it on for a test department so we can check the rating and transcript on the created ticket.

**Additional notes**
- Not gaps: sharing a widget with other tenants (a Desk extra), 10 allowed websites against Zoho's 5, two secret slots, guest captcha, guided help and the AI step, no usage report per widget (Zoho has none either), and chat for signed-in visitors only, as decided in NDC-2819 (Zoho also lets guests chat).
- Dropped after the run because they are built: leaving a message when no operator is free, chat routing choices, turning a chat into a ticket, and the chat rating.
- Test spec: docs/desk-help-widgets/spec-desk-help-widgets.md in the QA repository. Run results: executions/execu_2026-12-01_help-widgets.
- All test data was removed and both tenants were set back as they were.

**Environment**
desk.anyware.software (tenant "Test") and staging-desk.taviportal.com (Wonder Travel), Chromium and Edge, 1–3 December 2026, admin accounts.
