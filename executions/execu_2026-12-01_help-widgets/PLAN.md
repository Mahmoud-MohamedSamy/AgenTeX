# Help Widgets — test plan (draft for review, 1 Dec 2026)

Status: PLAN ONLY. Nothing has been created or changed. No Plane filing until the user says so.
Order agreed with the user: plan → (confirm) → spec + gaps file → (confirm) → execution.

## 1. What I found (read-only discovery)

**Requirements in Plane (read only)**
- PRD: NDC-1995 "Help widget for websites" (5 stories, written to match Zoho Desk ASAP).
- Phases: NDC-2817 P1 (shell, articles, submit), NDC-2818 P2 (JWT identity, My tickets), NDC-2819 P3 (Community, chat), NDC-2820 P4 (look and reach).
- Sharing with other tenants is the "Tavi in-app support" design:
  - Parent: NDC-3188.
  - NDC-3194: accounts keyed by deployment, tenant and user.
  - NDC-3195: the Help menu in the apps, with a token signed by IAM.
  - NDC-3197: ticket context and opt-in diagnostics.
  - NDC-3198: control plane Issues tab.
  - NDC-3199: known issues.
  - NDC-3201: rollout.
- Guided help: NDC-3187, NDC-3189..3191.
- Open bugs on this feature: NDC-3384 (sign-in 503 under load), NDC-2969 (greeting erased), NDC-2857 (salesIQ identify hashes), NDC-3389 (row menu clipped).
- Earlier gap list: NDC-2843 (Help Center vs Zoho). I'll reference it rather than file anything twice.

**Main tenant: desk.anyware.software, tenant …0007 "Test", Help Center "Ministry"**
- This is the **live Tavi support desk**. It holds the real Tavi articles: 25+ articles, 12 categories (CRM, Desk, Omnichannel, …).
- Widget "Tavi support":
  - Namespace `tavi` (locked).
  - JWT sign-in.
  - Allowed origins: crm/desk/omnichannel/analytics/archive.taviportal.com.
  - Modules: KB, tickets and chat on; community off.
  - Department: Support.
  - Access: "Only workspaces you turn on".
  - Workspaces: 6 (5 on, 1 off).
- Widget "Tavi support (staging apps)":
  - Namespace `tavi-staging` (locked).
  - JWT sign-in.
  - Allowed origins: the staging-*.taviportal.com apps.
  - All modules on.
  - Department: Support.
  - Access: "Only workspaces you turn on".
  - Workspaces: 10 (7 on, 3 off), mostly real customer trials.
  - **Wonder Travel (…0004) is a workspace here: on, Internal plan, last seen today.**
- Department "Support":
  - Routing: round robin.
  - **Only 1 agent.**
  - Chat channel connected to a salesIQ widget in **enforce** mode.
  - **No assignment rules.**
- Departments: 7, all "public", i.e. Display in Help Center on.
- The Desk user list shows 6 users. **mahmoud.mohamed is in the tenant** (tenant discovery finds the membership), but I haven't yet confirmed he is a Desk agent.

**NDC-Staging side (Wonder Travel, staging-desk.taviportal.com)**
- IAM support config:
  - Help is on.
  - The loader points to the support desk's "staging apps" widget, served from crm.taviportal.com.
  - All 5 staging app origins are listed.
- The IAM token route works for the owner.
- Wonder Travel has its own Help Center and widget, "Test Help Widget":
  - Department: Tech.
  - Modules: KB, tickets, community.
  - Chat: off, no chat departments.
  - Holds the 6 KB articles from this morning.

**How the build works (from the Desk code and its English strings)**
- **Widget editor tabs:** Setup · Install · Security · **Access** · Appearance · Home.
  - The Access tab shows only when sign-in is "Your site signs them in (JWT)" and a namespace is set.
- **"Who can use this widget":**
  - "Only workspaces you turn on": a new workspace waits there, off.
  - "Every workspace": a new workspace starts on.
- **"New workspaces start with":** 8 permissions (Articles, Tickets, Chat, AI assistant, Guided help, Screenshots, Page errors, Community).
- **Workspaces list:**
  - Search, and filter by All / On / Off.
  - "Add workspace" by tenant ID and name.
  - A switch that saves at once.
- **Workspace panel:**
  - Can use the widget.
  - What this workspace can use.
  - Tier: Standard or Priority.
  - **Department: "Where this workspace's chats and tickets go"**.
  - Staff notes.
  - History.
- **Messages a tenant user can see in the apps' Help menu:**
  - "Help isn't turned on for your workspace"
  - "Ask your workspace owner for access to help"
  - "Help can't load right now"
  - "Help isn't available on this page"
- **Tickets from the support widget:** they carry a "Customer workspace" card with plan, status, priority, person, role, where they asked, app, page, build, browser and request IDs.
- **Widget department picker:** lists active departments that are also in the Help Center's department list. Your rule is that this means "Display in Help Center" is ticked; to be proved in testing.

## 2. Scope: what I'll test

| # | Area | Where | Main checks |
|---|------|-------|-------------|
| A | Widget editor: Setup, Install, Appearance, Home | main tenant, **QA widget** | create, name, department (all / one), modules on/off + order, launcher, snippet, standalone link, appearance, greetings EN/AR, home cards, enable/disable/delete, validation, save conflict (two tabs), permissions for non-admin agent |
| B | Department picker vs "Display in Help Center" | main tenant | QA department ticked → listed; unticked → not listed; untick a department already on a widget; inactive department; same rule on NDC-Staging |
| C | Security tab | **QA widget** | Help Center accounts vs JWT; namespace rules (2–40, a-z0-9-, locked once used, "namespace in use"); up to 10 origins; secret generate / rotate / previous valid until date (≤30 days) / retire; sign-in failures log |
| D | Access tab: policy and workspaces | QA widget + **Wonder Travel on the real "staging apps" widget** | listed vs every; defaults for new workspace; Add workspace (valid / invalid / duplicate ID); search / filter; switch on/off saves at once; panel: permissions, tier, department, notes, history |
| E | **Grant / revoke Wonder Travel** (your main point) | real "staging apps" widget + NDC-Staging apps | on → Help menu opens on main-tenant articles in Desk/CRM/Omnichannel/Analytics/Archive; off → "Help isn't turned on for your workspace"; on again → works; each permission off → its tab disappears (articles, tickets, chat, community, AI, guided, screenshots, page errors) |
| F | Articles from the main tenant | widget opened from NDC-Staging | the shared widget shows the main tenant's articles, not Wonder Travel's; search; visibility rules (registered-only, hidden); category browse |
| G | **Tickets from Wonder Travel land on the main tenant** | NDC-Staging Help → main-tenant Desk | ticket created in the right department (widget's, or the workspace's own department); contact keyed by tenant+user (not email); account named "Wonder Travel (tavi-staging)"; Customer workspace card values; attachments; screenshots / page errors only when chosen; My tickets; admin's company tab (read-only) vs normal user; reply round trip |
| H | **Chats from Wonder Travel open on the main tenant** | NDC-Staging Help → main-tenant Omnichannel | chat tab only for signed-in users; conversation reaches an operator in Support; agent (mahmoud) replies; transcript / ticket link; operator offline behaviour |
| I | **Assignment** of those tickets/chats | main tenant | round robin across ≥2 agents in Support; assignment rule matching (e.g. by channel / workspace) assigns to the right agent; workspace department override routes to that department's rules; Priority tier (any effect?) |
| J | **Wonder Travel hosts its own widget** | NDC-Staging, local test page (http://localhost) | widget shows **Wonder Travel's** articles (not the main tenant's); ticket lands in **Wonder Travel's** Desk; chat in Wonder Travel's Omnichannel; Wonder Travel's assignment rules assign it; nothing leaks to the main tenant; allowed origins enforced |
| K | Isolation and security | both | Wonder Travel user cannot see the main tenant's other customers' tickets; two users with same email → two contacts; token expired / replayed / wrong signature / wrong origin refused + logged; XSS in widget name/greeting/notes; access tab API without admin role; workspace PATCH with stale row_version |
| L | Zoho comparison | docs | ASAP + SalesIQ inventory → gaps file (running in background now) |
| E2E | Journeys | both | 1) admin grants WT → WT user reads article → files ticket → auto-assigned → agent replies → user sees reply; 2) WT user chats → operator answers; 3) admin revokes WT mid-use → recovery after re-grant; 4) WT's own widget on an outside site → ticket assigned in WT |

## 3. How I'll keep the live support desk safe

- Settings that affect everyone (policy, defaults, modules, origins, secret) are tested **only on a new widget "QA Help Widget"** with its own namespace `qa-hw-1201`, served from a local test page that signs its own JWTs.
- The only change on the real widget is the **Wonder Travel switch and its panel**, as you asked. Each change is short and is set back straight away; the history panel will show it.
- **I will never** rotate or retire the secret of "Tavi support" or "Tavi support (staging apps)". The secret lives in the server's .env, so a rotation would cut all staging apps off.
- All created data uses the `QA ` prefix and goes in `ledger.md`:
  - QA departments, articles, assignment rules and the QA widget.
  - Tickets, contacts and accounts.
- Before each change I save the starting state; after testing I compare against it to prove it was put back.
- One sign-in per account per run, and credentials are never printed. Your two accounts are kept in a scratch file outside the repo.

## 4. Accounts

| Role | Account | Use |
|------|---------|-----|
| Main-tenant admin | test-owner (desk.anyware.software) | editor, access tab, tickets, assignment |
| Main-tenant agent / chat operator | mahmoud.mohamed | takes chats, gets assigned tickets |
| Wonder Travel admin (org_admin) | NDC-Staging owner from my CSV | opens Help, company tab, own widget |
| Wonder Travel non-admin user | a staging agent from my CSV | "Ask your workspace owner…" / own tickets only |

## 5. Deliverables

1. `spec-desk-help-widgets.md`: groups A–L, the E2E journeys, Group Z (gaps), and traceability to NDC-1995 / 2817–2820 / 3194 / 3195 / 3197.
2. `gaps-help-widgets.md`: Zoho ASAP + SalesIQ vs the build, written in the gap-ticket style but **not filed**.
3. After execution:
   - a results file with evidence screenshots (failed cases shown side by side with Zoho);
   - bug drafts, not filed;
   - cleanup proof.

## 6. Things I need from you before the spec

1. Is it OK to turn **Wonder Travel off and on** on the real "Tavi support (staging apps)" widget? It's needed for the grant/revoke test. While it's off, **anyone on NDC-Staging** who opens Help sees "Help isn't turned on…", for a few minutes each time.
2. Is it OK to **add mahmoud.mohamed to the Support department** and **create a QA assignment rule** on the live support desk, and remove both afterwards? Support has only 1 agent and no rules today, so assignment can't be proved without this.
3. Do you have a **second agent on NDC-Staging** for Wonder Travel's own chat and assignment tests (Group J)? If not, I'll use accounts from my CSV.
4. For Wonder Travel's own widget, chat needs a salesIQ (Omnichannel) chat widget in **enforce** mode on a Wonder Travel department; today it has none. Can I set this up on NDC-Staging, or should chat in Group J be marked **blocked**?
