# CRM Sales Agent — missing list and findings (10 Dec 2026, NDC-Staging)

Compared with Zoho CRM Zia Agents (`reference/zoho-inventory.md`) and the user's description. No PRD in Plane.
Nothing filed in Plane.

## Built (seen working)
- Sales Agent page with Overview, Approvals, Conversations, Activity and Settings; Arabic RTL; phone width.
- Create (3-step wizard), save draft, deploy (versions), pause and resume; one agent per workspace (AGENT_SALES_EXISTS).
- Readiness card with 13 checks and fix texts.
- Agent is a CRM user: can be picked as lead owner ("AI agent" badge) and as an assignment-rule target.
- Per-person access (View, Operate, Manage, My team, Everyone) set only by the workspace Owner; server enforces it.
- "My cover setting" page and opt-out/opt-in, logged in Activity.
- TAVI extras beyond Zoho (not gaps): assignment rules can give leads to the agent (Zoho says rules can't set a
  digital employee as owner); approval queue for emails; daily/open caps; working hours; cover for late salespeople.

## Missing vs the user's description (Group Z)
1. Covering when a salesperson's **task is overdue** (e.g. 1 day after the due date). The build only covers an
   **unanswered lead email**, after 1–72 hours (default 2).
2. Sending **as the salesperson** from his own address (e.g. as Fathy). The build replies from the **agent's own
   mailbox** on the salesperson's thread and adds a line saying the assistant replied. (Zoho CRM can't send as
   another user either; only Zoho Mail delegation can.)
3. The agent working on **tasks assigned to it** (doing what the task asks, e.g. send an email). The build has no
   task handling for the agent; it works on lead conversations only.
4. Cover delay in days: maximum is 72 hours.

## Missing vs Zoho
5. Modules other than Leads (Zoho agents and digital employees work on any module). The build is Leads only.
6. Channels other than email, like Zoho Cadences (WhatsApp, call and task steps). The build is email only.
7. Version history and rollback on the Sales Agent page (Zoho Agent Studio has versions). Deploys create
   versions (8 on the server) but the page shows no history.

## Bugs / findings from the run
- **D8 (Fail, High):** making the agent the owner of a lead (Change Owner, or the API) does nothing: no conversation,
  no "Lead assigned" activity, the lead never shows the Sales Agent banner. The wizard says "people can make it the
  owner of a lead".
- **B6 (Fail, Medium):** after Create, the page still shows "Not set up" and the Create button until reload; a user
  can try to create again.
- **G-OWN (Fail, Low):** lead page "Lead Information" shows the agent owner as "User 971be257" (raw id); the header
  shows the name.
- **B15 (Finding):** two people editing settings at once — the second save silently drops the first one's change
  (no version check on PUT draft).
- **B5 (Finding, API only):** out-of-range numbers are silently clamped and saved (200) instead of refused.
- **A16 (Finding, API only):** access PUT with an empty or unknown body returns 200 and changes nothing.
- **J5c (Finding, API only):** cover/me PUT without "enabled" returns 200 and opts the person out.
- **B16 (Finding):** two deploys at the same time create two versions (v7 + v8).
- **K4 (Finding):** deleting the agent leaves its leads owned by the deleted agent; restore from Recycle Bin works (K5).
- **B18b (Finding):** a KB file uploaded in the wizard stays in the library after "Discard changes".
- **D8b (Fail):** D8 still fails after giving the agent read access to records (J9).
- **CRM-wide (not Sales Agent):** Import with an assignment rule leaves leads with **no owner** and no rule
  execution, even for a rule to a person (control import). Records created by the app API don't run rules.

## Could not be checked (environment)
- Mail sending: `/emails/sendability` → provider_refused_sender ("No Zoho account found … set the 'zoid' org id on
  the connection"). Please fix the mail connection and give the agent a mailbox so we can test first emails,
  approvals, replies, follow-ups and handoff.
- Covering: readiness says "Covering isn't available in this workspace yet." Please turn covering on for
  NDC-Staging so we can test cover, I'm back, summaries and lead exclusion.
- Salespeople's own replies capture: "This setting isn't available on this server yet."
- Leads reaching the agent through a rule: blocked by the import/rule problem above and D8.
