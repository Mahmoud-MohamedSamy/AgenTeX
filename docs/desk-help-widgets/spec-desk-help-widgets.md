# Spec — Desk Help Widgets (shared support widget + tenant-hosted widgets)

| | |
|---|---|
| App | TAVI Desk. Main (managing) tenant: `https://desk.anyware.software`, tenant "Test" …0007, Help Center "Ministry" (the live Tavi support desk). Second tenant: **Wonder Travel** = NDC-Staging …0004 on `https://staging-desk.taviportal.com` |
| Feature | Setup › Self Service › Help widgets (editor tabs Setup · Install · Security · Access · Appearance · Home); the widget on outside sites; the Help menu in the Tavi apps |
| PRD | NDC-1995 (stories 1–5); phases NDC-2817 P1, NDC-2818 P2, NDC-2819 P3, NDC-2820 P4; in-app support NDC-3188, NDC-3194 (accounts by deployment/tenant/user), NDC-3195 (Help menu, IAM token), NDC-3197 (ticket context) |
| User requirements (1 Dec 2026) | R1 the feature is managed from the main tenant; R2 workspaces turned on can open the widget and see the **main tenant's** articles; R3 access can be **given and revoked** (Wonder Travel); R4 tickets / chats from those workspaces land on the **main tenant**; R5 they are **assigned by assignment rules**; R6 the widget's department list shows only departments with **"Display in Help Center"** ticked; R7 any tenant can **host its own widget** on other sites: it shows **that tenant's** articles, its tickets / chats land in **that tenant** and are assigned by **its** rules |
| Gap list | [`gaps-help-widgets.md`](gaps-help-widgets.md) (12 items → Group Z) |
| Reference | `reference/baseline-live-widgets-2026-12-01.json` (masked), `reference/build-strings-en.json`, Zoho inventory `executions/execu_2026-12-01_help-widgets/zoho-reference.md`, plan `executions/execu_2026-12-01_help-widgets/PLAN.md` |
| Status | Written 1 Dec 2026. Not run. Waiting for user review |

Tags: `[func]` `[ui]` `[ux]` `[api]` `[sec]` 🔒 (needs a lower-permission user) `[data]` (data-class sweep) `[conc]` `[serial]` (writes tenant-wide or live-widget config) `[live]` (touches a live widget, user-approved, revert at once) `[perf]` `[i18n]` `[a11y]` `[compat]` `[reg NDC-x]` `[zoho]` (compare with the Zoho reference) `[xt]` (cross-tenant).

---

## Feature inventory (from the build, 1 Dec 2026)

**Editor tabs**
- **Setup:**
  - name ("Only agents see it", max 100) and department (All / one);
  - modules (KB, Tickets, Community, Chat), switched one by one and ordered;
  - launcher on/off;
  - "Show on the Help Center too" (one widget);
  - Guided help, with its question tree from the Help Center or its own.
- **Install:**
  - snippet (with the CSP nonce note);
  - an optional stub, so `AnywareHelp.ready` works before the widget loads;
  - the standalone page link;
  - the CSP lines;
  - "no public address" state.
- **Security:**
  - "How visitors sign in": Help Center accounts / JWT;
  - Deployment (namespace): optional, 2–40 characters of a–z, 0–9 and hyphens, unique in the Help Center, locked once anyone has signed in;
  - Control plane link pattern;
  - Allowed domains, up to 10, and required for JWT;
  - Screenshots on/off;
  - Secret: generate / rotate (keep the old one up to 30 days, or stop it now) / retire the old one;
  - Recent refused sign-ins (newest 50, with reasons) and Blocked domains.
- **Access** (shown only with JWT and a namespace):
  - "Who can use this widget": Only workspaces you turn on / Every workspace;
  - "New workspaces start with": 8 permissions;
  - Workspaces list: search, All / On / Off filter, Add workspace (tenant ID + name), and a switch that saves at once;
  - Workspace panel: can use, permissions, tier (Standard / Priority), **department ("Where this workspace's chats and tickets go")**, notes (with a max), first seen / last seen / people seen, workspace ID, and History.
- **Appearance:**
  - theme colour: swatches or hex;
  - colour mode: Light / Dark / System;
  - window size: Small 376×600 or Big 480×720;
  - 6 patterns;
  - the logo comes from the Help Center;
  - 6 launcher icons and 4 shapes;
  - position Left / Right, with side and bottom offsets;
  - "Powered by" on/off;
  - a greeting for each Help Center language (welcome line plus a second line).
- **Home:** card order, 10 pre-built cards plus custom widgets, and reset to the default.

**Widget runtime:**
- tabs Home, Articles, Tickets, Community, Chat;
- guided home;
- "Sign in to chat" for guests;
- the company tab for an org admin.

**Loader API (`AnywareHelp`):**
- `open`, `close`, `isOpen`, `onToggle`;
- `show` / `hide`;
- `login`, `logout`;
- `routeTo('kb.article' | 'kb.search' | 'ticket.form')`;
- `startGuided`, `modules`, `setContext`, `ready`.

**Help menu in the apps** (CRM, Desk, Omnichannel, Analytics, Archive):
- "Get help" and "Keyboard shortcuts";
- states: "Opening help…", "Help can't load right now" (with "Try again"), "Help isn't available on this page", "Help isn't turned on for your workspace", "Ask your workspace owner for access to help";
- known issues.

**Ticket side:** the "Customer workspace" card on the ticket, with:
- plan, status, priority, person, owner / workspace admin, role;
- "Where they asked": app, reported app, page, build, browser, time, request IDs;
- "Can use" permissions;
- tenant ID, open in control plane, people seen, first seen / last seen, staff notes.

**Live config found (baseline):**
- "Tavi support":
  - namespace `tavi`, JWT, 5 taviportal.com origins;
  - KB, tickets and chat on; community off;
  - department Support;
  - policy listed;
  - 6 workspaces.
- "Tavi support (staging apps)":
  - namespace `tavi-staging`, JWT, 5 staging origins;
  - all modules on;
  - department Support;
  - policy listed;
  - 10 workspaces, including **Wonder Travel (on)**.
- Department Support:
  - round robin, 1 agent, no assignment rules;
  - salesIQ chat in enforce mode.
- NDC-Staging IAM `support/config`: enabled, with the loader pointing to the staging-apps widget.

## 0 How to run

- **Order:**
  1. Preconditions (§1).
  2. Group A, then B.
  3. Groups C and D on the QA widget.
  4. Groups E–I on the live staging-apps widget + Wonder Travel.
  5. Group J on Wonder Travel's own widget.
  6. Group K.
  7. The E2E journeys.
  8. Group Z.
  9. Cleanup and revert.
- **Serial only:**
  - everything tagged `[serial]` or `[live]`;
  - one person at a time on the main tenant's widget settings;
  - workspace PATCHes carry `row_version`.
- **Live-widget rule:** on "Tavi support (staging apps)" only the **Wonder Travel** workspace row may change. Each OFF is followed by ON straight after the check (target: OFF for at most 5 minutes). **Never** touch the secret, namespace, origins, policy, defaults or modules of either live widget.
- **API first, UI second:** each `[api]` check is also run once in the UI for the user-facing message.
- **Evidence:** screenshots only for failures, each side by side with the Zoho doc or screen where one exists. Record JWT / secret **lengths only**.
- `[data]` rows record the input, the HTTP status, the message shown, and the stored value read back.

## 1 Preconditions

**Accounts**

| Label | Account | Where | Role |
|---|---|---|---|
| OWN | test-owner (given in chat) | main tenant | admin; editor, Access tab, tickets |
| AG2 | mahmoud.mohamed (given in chat) | main tenant | agent / chat operator; added to Support for the run |
| WT-ADM | NDC-Staging owner (CSV) | Wonder Travel | org_admin; Help menu, company tab, own widget |
| WT-USR | a non-admin staging agent (CSV) | Wonder Travel | normal user; own tickets only |
| WT-AG2 | a second staging agent (CSV) | Wonder Travel | operator / assignee for Group J |

**Baseline and revert:**
- Before the run: GET and save both live widgets, the Wonder Travel workspace row, the Support department, its assignment rules, and Wonder Travel's widget, departments and assignment rules.
- After the run: GET everything again and diff it against the saved copy. The run is not finished until the diff is empty, apart from fields that are expected to change ("last seen", "people seen", history rows).

**Setup made for the run** (all prefixed `QA `, all listed in `ledger.md`):
- **Main tenant:**
  - QA departments:
    - `QA HW Dept Public`, with Display in Help Center ticked;
    - `QA HW Dept Private`, unticked;
    - `QA HW Dept Inactive`, inactive.
  - 2 QA articles:
    - `QA HW article all users`;
    - `QA HW article registered only`.
  - Add AG2 to Support.
  - Create a QA assignment rule in Support (by channel or workspace) that sends to AG2.
  - The QA widget "QA Help Widget" with namespace `qa-hw-1201` and allowed origin `http://localhost:8787`. Its secret is kept in the scratchpad only.
- **Wonder Travel:**
  - a QA department with Display in Help Center ticked, connected to an Omnichannel chat widget in **enforce** mode, with WT-ADM and WT-AG2 as operators;
  - a QA assignment rule;
  - its "Test Help Widget" with chat turned on, using the 6 existing KB articles #15–#20.
- **Test pages** (on localhost):
  - `qa-host-main.html`: the QA widget plus a small token signer that signs JWTs with the QA secret (the secret never goes into the page; it is signed by a local server);
  - `qa-host-wt.html`: Wonder Travel's widget.

**Things that cannot be deleted:**
- workspace History rows;
- the "first seen" of a workspace;
- refused sign-in log rows;
- a namespace locked by sign-ins (the QA widget can be deleted instead).

Tickets go to the Recycle Bin and are then emptied, and contacts and accounts created by sign-in are deleted, where Desk allows it. Anything that remains is listed in the report.

**Blockers:**
- If chat cannot reach enforce mode on Wonder Travel, the Group J chat rows are marked **Inconclusive**, not Fail.
- Rows that depend on known open bugs (NDC-3384 503 on first sign-in, NDC-3389 menu) are retried once and then noted.

## 2 Surface and contract

**Admin API (main tenant, `X-Tenant-Id` set after `POST /iam/auth/tenant-discovery`):**
- `GET/POST /help-centers/{hc}/widgets` (`?state=active|inactive`);
- `GET/PUT/DELETE …/widgets/{id}` and `POST …/{id}/enable|disable`;
- `POST …/{id}/jwt-secret` (body `keep_previous_until`) and `DELETE …/{id}/jwt-secret/previous`;
- `GET …/{id}/sign-in-failures`;
- `GET …/{id}/workspaces?status&q&offset&limit`, `POST …/{id}/workspaces`, `PATCH …/workspaces/{row}` (`row_version`, status, capabilities, tier, department_id, notes), and `GET …/workspaces/{row}/history`;
- `GET /help-centers/{hc}/widget-catalogue` and `/custom-widgets?state=live`;
- `GET /desk/departments`, `PUT /desk/departments/{id}` (`display_in_help_center` → `visibility` public/private).

**IAM (each deployment):**
- `GET /iam/support/config?app=&language=` returns `{enabled, loader_url, app_origins, known_issues}`;
- `POST /iam/support/widget-token` returns `{token, expires_at}`.

**JWT claims:**
- `sub`, `email`, `email_verified`, `name`;
- `org {id, name}`, `org_admin`;
- `iat`, `exp` (≤600 s), `jti` (single use);
- HS256.

**Error reasons:** `jwt_disabled`, `secret_missing`, `secret_unreadable`, `malformed`, `bad_signature`, `expired`, `email_unverified`, `replayed`, `awaiting_approval`, `account_blocked`, `workspace_not_allowed`, and the loader's `origin_not_allowed`.

**Field register:**

| Field | Kind / limits |
|---|---|
| name | text, required, ≤100, unique in the Help Center |
| department_id | null = all, or one department from the eligible list |
| modules | 4 kinds, at least 1 on, order matters |
| allowed_origins | list of https origins (http://localhost allowed?), max 10, unique; required when auth = jwt |
| identity_namespace | null, or 2–40 of `[a-z0-9-]`, unique per Help Center, locked after the first sign-in |
| company_link_pattern | https, contains `{org_id}`, optional `{namespace}`, has a max length |
| appearance | hex colour; offsets 0..max px; enums for the rest |
| greetings | one per Help Center language; each line has a max length |
| access.policy | listed / open |
| access.default_capabilities | 8 booleans |
| workspace | status on/off; capabilities (8); tier standard/priority; department_id or null; notes ≤ max |

## Groups

### A — Widget editor: Setup, Install, Appearance, Home (main tenant, QA widget) `[serial]`

| ID | Scenario | Expected | Tags |
|---|---|---|---|
| A1 | Open Help widgets as OWN; list, Active / Inactive tabs, row menu | the 2 live widgets are listed with department, sign-in mode, last change; the row menu is fully visible | ui, reg NDC-3389 |
| A2 | Create "QA Help Widget" with defaults | created; it opens on Setup; defaults match the build (KB on; launcher on) | func |
| A3 | Name: empty, 1 character, 100, 101, duplicate, Arabic, emoji, `<b>x</b>` | required / max / "name taken" messages; HTML stored as text | data |
| A4 | Department picker contents | see Group B | func |
| A5 | Modules: turn each off and on; all off; reorder; save | at least 1 must stay on; the tab order in the widget follows the list order | func |
| A6 | Launcher off; open with `AnywareHelp.open()` from the console | no button shows; the API opens the widget | func, api |
| A7 | "Show on the Help Center too" on the QA widget while another widget already has it | only one widget at a time ("shown" problem names the other one); no change to the live widgets — **cancel before save** if it would take the flag from a live widget | func, live |
| A8 | Guided help on, with the Help Center question tree and with its own; Edit | the home asks questions, then shows articles, then chat or ticket | func |
| A9 | Install: copy the snippet, the stub, the standalone link, the CSP lines | copy works; the snippet loads on localhost; the standalone page opens; with a nonce, it runs under a strict CSP | func, compat |
| A10 | Appearance: every swatch, hex (valid / invalid / 3-digit), the three colour modes, both sizes, 6 patterns, 6 icons, 4 shapes, left / right, offsets 0, max, max+1, −1, text | the preview and the live widget match; invalid input is refused with a message | data, ui |
| A11 | Phone width 360 px | the widget is full screen | ui, compat |
| A12 | Greeting per Help Center language (EN / AR), max length, empty second line; turn a Help Center language off and save | RTL is correct; the greeting of a language that is off is **kept** | i18n, reg NDC-2969 |
| A13 | Home: add / remove / reorder / drag each card; reset; a card whose module is off; a custom widget that was deleted | "Not shown while X is off"; "Deleted widget" | func |
| A14 | Save conflict: two tabs edit the same widget | the second save gets CONFLICT and shows the other person's change | conc |
| A15 | Double-click Save; session expires before saving | one save only; on re-login nothing is lost or a clear message is shown | conc |
| A16 | Disable → Inactive tab; the widget on the host page disappears; enable again | the widget shows again; settings are kept | func |
| A17 | Delete the QA widget (at the end of the run) | confirmation dialog; the snippet stops working | func |
| A18 | Agent without the manage permission (AG2) opens the page and calls the API directly | read-only or denied; API returns 403 | sec 🔒 |
| A19 | Audit: who / when shown in the list ("last change") after each save | correct user and time | func |

### B — Department picker vs "Display in Help Center" (R6) `[serial]`

| ID | Scenario | Expected | Tags |
|---|---|---|---|
| B1 | QA HW Dept Public (ticked) | listed in the widget's Department picker | func |
| B2 | QA HW Dept Private (unticked) | **not** listed | func, zoho |
| B3 | QA HW Dept Inactive | not listed | func |
| B4 | Untick Display in Help Center on a department that a QA widget already uses | the widget keeps showing it as the current value (the code adds the current one), but it is not offered for new picks; record what the widget does at runtime (tickets to a private department?) | func |
| B5 | Tick it again | listed again | func |
| B6 | Workspace panel › Department picker (Access tab) | record whether the same rule applies; expected: the same public departments | func |
| B7 | Ticket form inside the widget with All departments | only public departments can be chosen | func, zoho |
| B8 | Same checks on Wonder Travel (Tech public; QA NDC Technical Support private) | same rule | func, xt |
| B9 | API: PUT a widget with a private department's id | refused, or stored? record it; expected: refused | api, sec |

### C — Security tab (QA widget only) `[serial]`

| ID | Scenario | Expected | Tags |
|---|---|---|---|
| C1 | Switch to JWT with no domain | "JWT sign-in needs at least one allowed domain." | data |
| C2 | Domains: valid https, http://localhost, no scheme, path, duplicate, 10, 11, IDN, wildcard | messages as in the strings; max 10 | data, zoho |
| C3 | Empty list in Help Center accounts mode | "every site may show this widget" | func |
| C4 | A page on an origin that is not listed | widget refused (`origin_not_allowed`), the domain appears under Blocked domains | sec |
| C5 | Namespace: `a`, 2 characters, 40, 41, capitals, underscore, space, `tavi-staging` (taken) | invalid / "Another widget in this Help Center uses this deployment." | data |
| C6 | After the first sign-in, change the namespace | "Visitors have signed in with this deployment, so it cannot change."; the field is locked | func |
| C7 | Generate a secret; "save your changes first" case; the secret is shown once | the length is recorded; never shown again | sec |
| C8 | Rotate, keeping the old one until tomorrow / 30 days / 31 days / today | dates outside "tomorrow up to 30 days" are refused; tokens signed with the old secret still work until that date | func, sec |
| C9 | Rotate with "Stop the old secret now" | an old-secret token is refused at once (`bad_signature`) | sec |
| C10 | Retire the old secret | old-secret tokens are refused | sec |
| C11 | Token checks:<br>• valid;<br>• exp−iat = 601 s;<br>• expired;<br>• reused jti;<br>• wrong secret;<br>• email_verified false;<br>• malformed;<br>• no secret yet;<br>• HS512 / none algorithm | each one is refused with the matching reason, listed in "Recent refused sign-ins" (newest 50); the visitor stays signed out | sec, zoho |
| C12 | Screenshots off | no screenshot option on the ticket form | func |
| C13 | Control plane link: valid / without `{org_id}` / http / too long | the validation messages; a valid link shows on the ticket's workspace card | data |
| C14 | Secret never in an API response, the page or the console; refused-sign-in rows show the email only | true | sec |

### D — Access tab: policy and workspaces (QA widget first, then the Wonder Travel row) `[serial]`

| ID | Scenario | Expected | Tags |
|---|---|---|---|
| D1 | The Access tab is hidden with Help Center accounts or no namespace; shown with JWT + namespace | as described | ui |
| D2 | Policy "Only workspaces you turn on": a new org signs in (QA token with a new org id) | a workspace is created **off**; the user sees that help isn't turned on; the refused reason is `workspace_not_allowed` | func |
| D3 | Policy "Every workspace": a new org signs in | created **on** with the default permissions | func |
| D4 | "New workspaces start with": turn off Chat and Community, then a new org signs in | that workspace gets the new defaults; existing ones do not change | func |
| D5 | Add workspace: valid tenant ID + name; invalid ID; empty name; a duplicate ID | "Added {name}…", "Use a tenant ID like…", "Enter a name.", "{name} is already in the list." | data |
| D6 | Search by name and by ID; filter All / On / Off; counts; "Show more" over 50 | correct results and counts | func |
| D7 | Switch a workspace off and on in the list | saves at once; toast "Help is off for {name}." / "{name} can use help now."; History row added | func |
| D8 | Panel: change permissions, tier, department, notes (max, max+1, HTML) | saved; History lists each change ("Status: On to Off", …) | data |
| D9 | A permission the widget itself does not offer (module off) | shown as "Off for this widget"; it cannot be granted | func |
| D10 | Stale update: open the panel in two tabs, save both | "Someone else changed this workspace just now…" | conc |
| D11 | Workspace department = a department that isn't in the widget's list / a private one | record it; expected: only eligible departments are offered | func |
| D12 | Workspace API as AG2 (agent) | 403 | sec 🔒 |
| D13 | Live widget: read the Wonder Travel row (first seen, last seen, people seen, plan, history) | the values look right; no change | live |

### E — Grant / revoke Wonder Travel on the live staging-apps widget (R1, R3) `[live]` `[serial]` `[xt]`

| ID | Scenario | Expected | Tags |
|---|---|---|---|
| E1 | Baseline: WT-ADM in staging Desk › Help › Get help | the widget opens signed in, on the main tenant's articles (Tavi docs), with no second login | func, xt |
| E2 | Same from CRM, Omnichannel, Analytics, Archive (staging) | each app opens the widget; the launcher is hidden; the menu opens it | func, xt |
| E3 | OWN switches Wonder Travel **off** | toast + History row | live |
| E4 | WT-ADM opens Help (new click / reload) | "Help isn't turned on for your workspace"; no widget data loads | func, xt |
| E5 | A widget already open while Wonder Travel is turned off: search, open a ticket, send a chat message | record it; expected: the next call is refused and the session is ended | sec, xt |
| E6 | OWN switches Wonder Travel **on** | WT-ADM opens help again with no reload trick beyond "Try again" | live |
| E7 | Each permission off in turn on the Wonder Travel row (Articles, Tickets, Chat, Community, AI, Guided, Screenshots, Page errors), then back on | the matching tab or option disappears for Wonder Travel only; other workspaces are not affected; set back after each one | live, func |
| E8 | All permissions off with the status on | "Nothing is on for this workspace"; the user sees an empty or clear state | live |
| E9 | WT-USR (not admin) opens Help | works, or "Ask your workspace owner for access to help" — record which rule applies | func 🔒 |
| E10 | IAM config on a staging app origin that isn't listed / help disabled | no "Get help" item | func |
| E11 | Revert check: the Wonder Travel row equals the baseline (apart from History and last seen) | true | live |

### F — Main tenant's articles inside the shared widget (R2)

| ID | Scenario | Expected | Tags |
|---|---|---|---|
| F1 | WT-ADM opens Articles | the categories and articles are the **main tenant's** (CRM, Desk, Omnichannel…), not Wonder Travel's #15–#20 | func, xt |
| F2 | Search for `password` and `vault` | main-tenant articles only; Wonder Travel's article #15 is not shown | func, xt |
| F3 | `QA HW article registered only` | visible to a signed-in WT user; hidden from a guest on the QA widget | func |
| F4 | Article hidden or draft on the main tenant | not shown | func |
| F5 | Publish a new QA article on the main tenant | appears in Wonder Travel's widget (after reopen / cache) | func, xt |
| F6 | Article feedback / "Was this helpful?" and related articles | record whether shown (earlier possible gap) | func |
| F7 | Arabic UI (`language=ar`) | Arabic strings, RTL, Arabic articles where they exist | i18n |

### G — Tickets from Wonder Travel land on the main tenant (R4)

| ID | Scenario | Expected | Tags |
|---|---|---|---|
| G1 | WT-ADM submits a ticket (with an attachment) from the shared widget | a ticket number is shown; the ticket exists on the **main tenant** in Support (or the workspace's department); **nothing** is created in Wonder Travel's Desk | func, xt |
| G2 | Contact and account on the main tenant | the contact is keyed by `tavi-staging:<sub>` (not matched by email to an existing contact); the account is "Wonder Travel (tavi-staging)" | func, xt |
| G3 | Ticket "Customer workspace" card | plan, status On, tier, person, Workspace admin, where they asked (app, page, build, browser), request IDs, tenant ID, people seen | func |
| G4 | Screenshot and page errors: only after the user chooses, after the review list | nothing is attached without choice; attached when chosen | sec, func |
| G5 | My tickets (WT-ADM): list, open, reply; agent replies on the main tenant; status change | round trip works; the user sees only their own ticket and replies | func |
| G6 | Company tab: WT-ADM (org_admin) sees WT-USR's ticket, read-only, no reply box; WT-USR does not see the tab; "No tickets from your company yet" when empty | as described | func 🔒 |
| G7 | Admin flag removed (next token without org_admin) | the company tab goes away at once | sec |
| G8 | Workspace department set to a QA department on the Wonder Travel row | the next ticket goes to that department | func, live |
| G9 | Ticket channel / source value on the main tenant | record it (expected "Help widget" or "Web") | func, zoho |
| G10 | Notifications: acknowledgement mail to the contact? agent notification | record it; compare with the Zoho reference | func, zoho |

### H — Chats from Wonder Travel open on the main tenant (R4)

| ID | Scenario | Expected | Tags |
|---|---|---|---|
| H1 | WT-ADM opens Chat | the chat frame loads (Support department, enforce mode); a guest on the QA widget sees "Sign in to chat" | func |
| H2 | Start a chat; AG2 online in the main tenant's Omnichannel | the conversation reaches the main tenant's operator, not Wonder Travel's Omnichannel | func, xt |
| H3 | AG2 replies; WT-ADM replies; attachment | two-way messages; the visitor's identity is shown to the operator (name, email, workspace) | func |
| H4 | No operator online | record it: queue / "leave a message" / ticket fallback (Z6) | func, zoho |
| H5 | End chat → transcript / ticket link | record it (Z8) | func, zoho |
| H6 | Rating at the end | record it (Z9) | func, zoho |
| H7 | No user_hash reaches the host page (`postMessage` and page context checked) | true | sec |

### I — Assignment of widget tickets and chats (R5)

| ID | Scenario | Expected | Tags |
|---|---|---|---|
| I1 | Support with round robin and 2 agents (OWN, AG2); 4 tickets from the shared widget | they go to OWN and AG2 in turn | func |
| I2 | QA assignment rule (for example: workspace or channel = help widget → AG2) | matching tickets go to AG2; others follow round robin | func |
| I3 | Agent offline / away | follows the department setting (skips offline or not); record it | func |
| I4 | Chats: two chats while both operators are online | shared between the operators by the department / chat routing | func |
| I5 | Workspace department override (G8) | that department's rules assign the ticket | func |
| I6 | Tier Priority on the Wonder Travel row | record any effect (ticket priority, SLA, badge) | func |
| I7 | Assignment rule set to inactive | no assignment by the rule; falls back to the department routing | func |

### J — Wonder Travel hosts its own widget on another site (R7) `[xt]`

| ID | Scenario | Expected | Tags |
|---|---|---|---|
| J1 | Wonder Travel's widget on `qa-host-wt.html` (localhost) | loads; shows **Wonder Travel's** articles #15–#20, not the main tenant's | func, xt |
| J2 | Guest ticket → Wonder Travel Desk, in the widget's department | created in Wonder Travel; **not** on the main tenant | func, xt |
| J3 | Assigned by Wonder Travel's QA rule / round robin between WT-ADM and WT-AG2 | assigned as the rule says | func |
| J4 | Chat (after enabling chat in enforce mode, signed-in visitor) → Wonder Travel Omnichannel, answered by WT-AG2 | conversation in Wonder Travel only | func |
| J5 | Allowed origins on Wonder Travel's widget: add localhost, then remove it | widget refused on localhost when it isn't listed (JWT) / allowed with an empty list (Help Center accounts) | sec |
| J6 | Wonder Travel's widget doesn't touch the main-tenant support widget opened from the Help menu in the same browser | both work independently | compat |
| J7 | Department picker on Wonder Travel follows its own Display in Help Center (B8) | as described | func |

### K — Isolation and security

| ID | Scenario | Expected | Tags |
|---|---|---|---|
| K1 | Two QA tokens with the same email, different `sub`, same org | two accounts, two contacts, two ticket lists | sec |
| K2 | Same email in two orgs (Wonder Travel org id vs a QA org id) | separate contacts; one cannot see the other's tickets, even when CC'd | sec |
| K3 | WT user cannot list or see tickets of other workspaces (Ministry of Tourism…) through the widget API (change ids in requests) | 403 / 404 | sec |
| K4 | Wonder Travel user's token used on the "Tavi support" (non-staging) widget | refused (namespace / secret mismatch) | sec |
| K5 | XSS: `<img src=x onerror=alert(1)>` in widget name, greeting, notes, workspace name, ticket subject | shown as text everywhere (editor, widget, ticket card) | sec |
| K6 | Type confusion: PATCH a workspace with status `"yes"`, capabilities as a string, tier `gold`, notes as an object | 400 with a field problem | sec, api |
| K7 | Workspace / widget API without auth, and with Wonder Travel's admin token on the main tenant's host | 401 / 403 | sec |
| K8 | CORS: call the widget public API from an origin that isn't allowed | blocked | sec |
| K9 | Marked contact: send an email to the support desk from the same address as the WT user / guest ticket with that address | creates or uses an **unmarked** contact, not the widget one | sec |
| K10 | Rate limit: 130 widget calls in a minute from one signed-in user vs a guest | the limit counts per account for signed-in users | perf |
| K11 | First sign-in under load returns 503 | retry once; note NDC-3384 | reg NDC-3384 |

## E2E journeys

| ID | Journey | Expected |
|---|---|---|
| E2E-1 | OWN turns Wonder Travel on → WT-ADM opens Help in staging Desk → reads a main-tenant article → files a ticket → the rule assigns it to AG2 → AG2 replies → WT-ADM sees the reply in My tickets | every step works; the ticket lives only on the main tenant |
| E2E-2 | WT-ADM starts a chat from the Help menu → AG2 answers in Omnichannel → chat ends → transcript / ticket recorded | conversation on the main tenant; the operator sees the workspace |
| E2E-3 (negative recovery) | OWN turns Wonder Travel off while WT-ADM is using help → WT-ADM sees "Help isn't turned on…" → OWN turns it on → "Try again" works → WT-ADM's earlier ticket is still in My tickets | no data loss; access follows the switch |
| E2E-4 | Wonder Travel's own widget on an outside page → guest reads a Wonder Travel article → submits a ticket → Wonder Travel rule assigns it → WT-AG2 replies | everything stays in Wonder Travel |
| E2E-5 | QA widget with policy "Only workspaces you turn on" → new org signs in (off) → OWN adds and turns it on → user gets help → OWN rotates the secret with a 1-day overlap → old-secret token still works → retire → refused | as described |

## Group Z — gaps (from `gaps-help-widgets.md`)

| ID | Gap | How to test | Expected (Zoho / PRD) |
|---|---|---|---|
| Z1 | Own header pattern upload | Appearance › Header pattern | an upload option (Zoho) |
| Z2 | Logo for each widget | Appearance › Header logo | a logo chosen per widget (NDC-1995 Story 1) |
| Z3 | Modules per platform (Web / iOS / Android) | Setup | per-platform switches (Zoho) |
| Z4 | Accessibility panel in the widget | open the widget and look for the accessibility control | personas, theme, text size (Zoho) |
| Z5 | Chat for guests | guest opens Chat | chat allowed (Zoho); Desk decided sign-in only, NDC-2819 |
| Z6 | Leave a message when no operator is free | H4 | message taken, chat logged as Missed |
| Z7 | Chat routing choices | Omnichannel routing settings | criteria + methods (Zoho SalesIQ) |
| Z8 | Chat to ticket + transcript | H5 | manual / automatic conversion |
| Z9 | Chat rating → happiness | H6 | rating becomes the ticket's happiness |
| Z10 | Layout rules ("Apply to Help Center") on the widget's ticket form | a QA layout rule on the main tenant, then submit from the widget | the rule runs on the form |
| Z11 | More `routeTo` pages, tab / colour / prefill settings, more events | call `AnywareHelp.routeTo('kb.category')`, etc. | supported (Zoho JS API) |
| Z12 | Mobile SDKs | docs / API | Android / iOS SDK with JWT (Zoho) |

## Traceability

| Requirement | Scenarios |
|---|---|
| NDC-1995 S1 create (name, department, modules, generate, launcher, appearance, domains) | A2–A10, A16, A17, B1–B9, C1–C3 |
| S2 articles (search, browse, visibility) | F1–F7, J1 |
| S3 submit ticket (department form, attachment, number, guest) | G1, B7, J2, Z10 |
| S4 JWT (endpoint, secret, domains, 10 minutes, refusal logged, contact created) | C1–C14, G2, K1, K2 |
| S5 chat (Omnichannel, module off hides tab) | H1–H7, E7, J4 |
| NDC-2818 identity + My tickets | G5, G6, G7 |
| NDC-2819 community + chat, guest "Sign in to chat", enforce gate | H1, H7, E7, Z5 |
| NDC-2820 look and reach | A10–A13 |
| NDC-3194 accounts by namespace / tenant / user, marked contact, company tab | G2, G6, G7, K1, K2, K9, C5, C6 |
| NDC-3195 Help menu, IAM token, rotate / retire | E1–E2, E4, E10, C7–C10 |
| NDC-3197 context + opt-in diagnostics | G3, G4, C12 |
| R1 managed from the main tenant | A, C, D, E3, E6 |
| R2 shared widget shows main-tenant articles | F1–F5, E1 |
| R3 give / revoke access | E3–E8, D2–D7, E2E-3 |
| R4 tickets / chats land on the main tenant | G1–G10, H2–H5, E2E-1, E2E-2 |
| R5 assignment rules | I1–I7, G8 |
| R6 department picker = Display in Help Center | B1–B9 |
| R7 tenant hosts its own widget | J1–J7, E2E-4 |

## Reporting

- Results go in `executions/execu_2026-12-01_help-widgets/results.md`, one row per scenario ID: Pass / Fail / Inconclusive / Finding, with evidence.
- Failed cases get a screenshot, side by side with Zoho (doc screenshot) where one exists. Secrets and tokens are given as lengths only.
- Bug drafts go in `bug-drafts.md`, titled "Help Widgets | …". **They are not filed** until the user says so.
- At the end:
  - the revert diff of every live object against the baseline;
  - the cleanup ledger, showing that everything created is deleted or listed as cannot-delete;
  - coverage gaps restated.
