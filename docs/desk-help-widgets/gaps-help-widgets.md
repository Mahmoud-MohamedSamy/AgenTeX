# Help Widgets: features Zoho Desk ASAP / SalesIQ have that Desk is missing

DRAFT, 1 Dec 2026. **Not filed in Plane** (user: no filing until told). Written in the approved gap-ticket style (NDC-1854 / NDC-1869) so it can be pasted as one work item later.
Sources: build map from desk.anyware.software (bundle + read-only API, 1 Dec 2026), Zoho inventory `../../executions/execu_2026-12-01_help-widgets/zoho-reference.md`, PRD NDC-1995 and phases NDC-2817..2820, in-app support NDC-3194 / NDC-3195.
Status: desk-side reading only. Items marked **(confirm in run)** come from reading the code and get confirmed or dropped during execution, before anything is filed.

**Summary**
We compared Desk's Help Widgets feature with Zoho Desk ASAP and its SalesIQ chat. This ticket lists what Zoho has and Desk does not have yet. The feature spec is NDC-1995, built in phases NDC-2817 to NDC-2820, plus the in-app support work in NDC-3194 and NDC-3195. Each item says where it stands in those specs.

**Already done in Desk**
- Create, edit, enable, disable and delete widgets in Settings › Self Service › Help widgets, with Active and Inactive lists.
- Department set to "All departments" or one department. Modules are Knowledge Base, Tickets, Community and Chat, turned on one by one, and their order is the tab order.
- Launcher on or off, and "Show on the Help Center too", with one widget at a time.
- Appearance:
  - theme colour from swatches or any hex;
  - Light, Dark or System;
  - Small (376×600) or Big (480×720);
  - 6 header patterns;
  - Help Center logo;
  - 6 launcher icons and 4 shapes;
  - left or right position with offsets;
  - "Powered by" on or off.
- A greeting for each Help Center language.
- Home screen cards in any order: 10 pre-built cards plus custom widgets from the Help Center.
- Install: snippet with CSP nonce, an optional stub so calls work before the widget loads, a standalone page link, and the CSP lines.
- Sign-in with Help Center accounts, or JWT from the website:
  - JWT uses HS256 and lasts at most 10 minutes;
  - a token can be used only once;
  - the email must be marked verified.
- Allowed domains, up to 10 (Zoho allows 5). Lists of refused sign-ins with their reason, and of blocked domains.
- Secrets: generate, rotate with the old secret kept up to 30 days, and retire the old secret. Zoho shows one secret only.
- JS API:
  - `open`, `close`, `isOpen`, `onToggle`;
  - `show` / `hide` the launcher;
  - `login`, `logout`;
  - `routeTo` (article, search, ticket form);
  - `startGuided`, `modules`, `setContext`, `ready`.
- Ticket context:
  - the page, app and build;
  - screenshots and page errors, sent only when the visitor chooses.
- Desk also has things Zoho does not have:
  - Sharing one widget with other tenants (workspaces), with an on/off switch, permissions, tier and department for each workspace, plus history and staff notes.
  - Guided help.
  - An AI assistant step.
  - A company tab that shows a company admin the company's tickets.

**Missing — settings**
1. Upload your own header pattern. Today only the 6 built-in patterns can be picked. Not mentioned in NDC-1995 / NDC-2820.
2. A header logo for each widget. Today the header always shows the Help Center's logo ("Change it in Rebranding"). NDC-1995 Story 1 lists "header logo" as a widget setting.
3. Choose which platforms (Web, iOS, Android) each module is on for. Today there is one setting for the web only. Not mentioned (see item 12).

**Missing — what the visitor sees**
4. Accessibility panel inside the widget: reading personas, night theme, text size, contrast, reading guide and keyboard shortcuts. Not mentioned in NDC-1995. **(confirm in run)**
5. Chat for guests. Today a guest who opens Chat sees "Sign in to chat"; Zoho lets guests chat. This was decided on 2026-11-08 in NDC-2819 (chat for signed-in visitors only), so it is listed for triage only.
6. Leave a message when no operator is free. Zoho takes the visitor's message and logs the chat as Missed. **(confirm in run)**

**Missing — automation and routing**
7. Chat routing choices in Omnichannel: all operators, specific operators, last attendee, owner, one by one, least loaded, at the same time. Not mentioned in NDC-2819. **(confirm in run)**
8. Turning a widget chat into a ticket, by hand or automatically (all, attended or missed chats). Also showing the chat transcript on the ticket. Not mentioned in NDC-2819. **(confirm in run)**
9. A chat rating from the widget that becomes the ticket's happiness rating. Not mentioned. **(confirm in run)**
10. Layout rules applied to the widget's ticket form when "Apply to Help Center" is on. Today it is unknown whether the widget form follows the department's layout and layout rules. NDC-1995 Story 3 says "I see that department's form". **(confirm in run)**

**Missing — JS API and SDKs**
11. More `routeTo` pages and settings from code:
    - `routeTo` covers only `kb.article`, `kb.search` and `ticket.form`. Zoho also routes to the category list, a category, and the community category, topic list, topic and search.
    - There is no way to rename, reorder or hide tabs from code.
    - There is no way to set light or dark mode from code.
    - There is no way to prefill or hide ticket form fields, or set the form title.
    - The only events are `onToggle`. Zoho also has open, close, logged in and logged out.

    Not mentioned in NDC-1995.
12. Mobile SDKs for Android, iOS, React Native and Flutter, with JWT login and push notifications. Not mentioned in NDC-1995.

**Could not be checked**
- Chat end to end on Wonder Travel's own widget. No Wonder Travel department has an Omnichannel chat widget in enforce mode, so its Chat switch is unavailable. We will set one up during the run, as agreed with the QA lead.
- Assignment of widget tickets and chats on the support desk. The Support department has 1 agent and no assignment rules. We will add a second agent and a QA rule during the run, then remove them.

**Additional notes**
- Not gaps:
  - Sharing a widget with other tenants. Zoho has no cross-organisation widget, so this is a Desk extra.
  - 10 allowed domains against Zoho's 5.
  - Two secret slots.
  - Guest captcha.
  - The AI and guided help steps (Zoho has Answer Bot and Guided Conversations).
  - A usage or deflection report per widget (Zoho has none either).
  - "All departments or one", as in Zoho.
  - 40 greeting languages: Desk follows the Help Center's languages.
- Possible bug to check separately: the department list on a widget may not follow the department's "Display in Help Center" tick. In the code, it is built from the Help Center's own department list. **(confirm in run)**
- Possible bug to check separately: NDC-3384, sign-in 503 under load, is still open on this widget.
- Test spec: `docs/desk-help-widgets/spec-desk-help-widgets.md` in the QA repository.
- Nothing was changed on either tenant while this list was made. One widget sign-in token was asked for on NDC-Staging to check the route. It is single-use and expires in 10 minutes.

**Environment**
desk.anyware.software (support desk, tenant "Test") and staging-desk.taviportal.com (Wonder Travel), Edge, 1 December 2026, admin accounts.
