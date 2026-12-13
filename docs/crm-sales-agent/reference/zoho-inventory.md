# Zoho CRM: AI Sales Agent / AI SDR inventory

Compiled 10 Dec 2026 from public Zoho help, developer docs, community announcements (posted by Zoho staff), product and pricing pages. Read-only web research; nothing was signed in or tested live.
Format: `ID | capability | details/options/defaults | source URL`. "(inferred)" = my reading, not stated outright by Zoho.
Caveat: Zoho's own pages disagree on edition/DC availability (see Z-90..Z-94). Confirm in the live Zoho trial before you call something a gap.

Short source keys used below:
- [CRM-Setup] https://help.zoho.com/portal/en/kb/crm/zia-artificial-intelligence/nextgen-agentic-ai/articles/setting-up-agents-26-4-2026
- [CRM-Manage] https://help.zoho.com/portal/en/kb/crm/zia-artificial-intelligence/nextgen-agentic-ai/articles/managing-agents
- [CRM-ZA] https://help.zoho.com/portal/en/kb/crm-nextgen/zia-artificial-intelligence/nextgen-agentic-ai/articles/nextgen-zia-agents-in-zoho-crm
- [DE-Scope] https://help.zoho.com/portal/en/kb/crm/zia-artificial-intelligence/agentic-ai/articles/digital-employees-behavior-and-scope
- [DE-Post] https://help.zoho.com/portal/en/community/topic/zia-agents-in-zoho-crm-a-better-way-to-set-up-digital-employees
- [ZA-Create] https://www.zoho.com/agents/resources/help/build-and-deploy/creating-agents.html
- [ZA-FAQ] https://help.zoho.com/portal/en/kb/zia-agents/zia-agents-resources/articles/faqs-for-zia-agents
- [ZA-Sales] https://www.zoho.com/agents/resources/help/conceptual-articles/agentic-ai-capabilities.html
- [ZA-Obs] https://www.zoho.com/agents/resources/help/build-and-deploy/observability.html
- [WF] https://help.zoho.com/portal/en/kb/crm/automate-business-processes/workflows/articles/configuring-workflow-rules
- [WF-Email] https://help.zoho.com/portal/en/kb/crm/automate-business-processes/workflows/articles/workflow-for-emails
- [Cad-FAQ] https://help.zoho.com/portal/en/kb/crm/faqs/automation/cadences/articles/faqs-cadences

## 1. Zia Agents / Agent Studio (build, configure, deploy, versions, pause)

Z-1 | Zia Agents platform + Agent Studio | Separate Zoho product (ziaagents.zoho.com) where agents are built (no-code / low-code), tested, versioned, then deployed into Zoho CRM. Not built inside CRM itself. | https://www.zoho.com/crm/zia/agents.html
Z-2 | Agent Store (hire prebuilt agents) | Prebuilt agents come with required tools pre-added; "Hire Agent" then deploy as Connection or Digital Employee. Store lists ~54 agents (all products). | https://www.zoho.com/agents/resources/help/platform-reference/agent-store.html ; https://www.zoho.com/agents/explore-agents/
Z-3 | Prebuilt SDR Agent (CRM) | Identifies high-value top-of-funnel leads, sends welcome email, sends targeted outreach emails, handles queries/objections from KB + company policy, schedules meetings, transfers lead ownership to a sales rep with a context notification, tracks engagement and prioritises follow-ups on behaviour signals. Price: free. LLM: Zia LLM / ChatGPT. | https://www.zoho.com/agents/explore-agents/sdr-agent.html
Z-4 | SDR Agent scope (help) | "Handles research, query answering, lead qualification, and prospect engagement." | [CRM-ZA]
Z-5 | Prebuilt Sales Coach Agent | Deals module only, single-turn; role-specific training, deal feedback, tone guidance. | [CRM-ZA] ; https://www.zoho.com/agents/explore-agents/sales-coach-agent.html
Z-6 | Prebuilt Quote Creation Agent | Creates quotes from deal data using mapped fields and predefined formats. | [CRM-ZA]
Z-7 | Prebuilt Account Manager Agent | Flags at-risk accounts, suggests retention actions; can auto-trigger on reduced deal activity, delayed renewals, support escalations. | [CRM-ZA]
Z-8 | Reference sales agent patterns (conceptual, not prebuilt products) | Data Enricher & Lead Qualifier (fill missing fields, authenticity check, sort hot / contact later / junk), Lead Follow-up Agent (tasks, reminders, timely emails, analyse responses, move pipeline), Lead Converter (converts responders, sets rep follow-up tasks), Deal Consultant (risk flags e.g. "No activity for 5 days!", next best actions), Sales Analyzer (Home). | [ZA-Sales]
Z-9 | Create agent: Basic Information | Agent Name, Agent Description, Vendor Configuration (ZKS or BYOK), Model, Agent Resource Role, Agent Instruction (long free text). | [ZA-Create]
Z-10 | Create agent: Knowledge Base | Select one or more documents (product docs, FAQs, SOPs, policies, routing/ownership rules); optional; web scraping source (keep max pages <= 200). | [ZA-Create] ; [ZA-FAQ]
Z-11 | Create agent: Tools | System tools grouped by service (CRM, Desk, Sheet, Calendar...) + custom tool groups (YAML/OpenAPI schema upload); mix allowed; no limit on tools in a custom group; without tools agent is a plain LLM call. | [ZA-Create] ; [ZA-FAQ]
Z-12 | Create agent: Additional Settings / guardrails | Built-in Fairness & Bias + Toxicity Check on every agent; Custom Guardrails toggle with Do's and Don'ts lists (max 10 each); guardrail beats instruction on conflict. | [ZA-Create] ; [ZA-FAQ]
Z-13 | Create with Zia AI | Prompt or Quick Prompt (e.g. "Sales Assistant") generates full profile (model, role, instructions, KB, tools) for review/edit. | [ZA-Create]
Z-14 | Test window before deploy | Manual parameter values (no live trigger); "Copy Parameters" exports systemArgs for API use. | https://www.zoho.com/agents/resources/help/build-and-deploy/testing-agents.html
Z-15 | Deploy using Connection | No separate CRM identity; actions logged under deploying user; auth mode "Login With User" (runs with the interacting user's permissions) or "Fixed" (one fixed identity). | [CRM-Setup] ; [CRM-ZA]
Z-16 | Deploy as Digital Employee | Agent becomes its own CRM user: Zoho Directory identity, auto-generated @ziaagents.ai email, chosen role + profile, first/last name; consent screen; 4-step wizard (Applications, Permissions, Agent Details, Summary). | [CRM-Setup]
Z-17 | Agent Triggers (platform side) | Event triggers via Publisher (e.g. Zoho CRM) + event (Lead Created, Account Updated, Deal Approved...); All events or criteria builder (module/field/operator/value + pattern); session key (default record ID); fields to pass (all / selected incl. related); multiple triggers per agent; enable/disable toggle; per-org and per-service caps (numbers not published). | https://www.zoho.com/agents/resources/help/build-and-deploy/triggers.html
Z-18 | CRM setup of a deployed agent | Setup > Zia > Agents; filter All / Configured / Not configured; "Setup" opens Agent Configuration, pick profiles; then appears under Configured. | [CRM-Setup]
Z-19 | CRM placements | Home page component, Kiosk component, Workflow instant action, Related list, Custom buttons (Create/Clone, Edit, Details pages; list Utility menu, Each Record, Mass Action up to 10 records; related list), Agent Switcher in Ask Zia (chat; up to 3 files per prompt). Buttons can be for CRM users and/or portal users by profile. | [CRM-Manage]
Z-20 | Activation conditions (Digital Employee) | Default: activates when a record is assigned to the digital employee; optional extra criteria; or manual via custom button. Connection agents: all records / criteria / custom button. | [DE-Post]
Z-21 | Versions | Every edit creates a new version (name, ID, status, created time, creator) in Versions tab; versions cannot be deleted; deployment is irreversible (edit or delete instead). | [ZA-FAQ] ; https://www.zoho.com/agents/resources/help/build-and-deploy/deploying-agents.html
Z-22 | Version adoption in CRM | CRM shows "View updates" tag; admin clicks "Allow New Version"; buttons/profile access kept; rollback = redeploy older version in Zia Agents, then allow. Standard+ in US/IN/EU/AU/CN. | [CRM-Manage] ; https://help.zoho.com/portal/id/community/topic/keep-your-agents-up-to-date-and-control-who-uses-them-in-zoho-crm
Z-23 | Deactivate (platform) | Hover agent > Deactivate > confirm; agent moves to Draft. | https://help.zoho.com/portal/en/kb/zia-agents/introduction/articles/nextgen-managing-agents
Z-24 | Remove from CRM | Delete buttons/associations first, then "Remove Configuration"; agent goes to Not Configured. | [CRM-Manage]
Z-25 | Disable whole agent portal | Deactivate all agents first; stops in-progress and scheduled actions immediately; "cannot be undone"; records already updated stay. | [CRM-Setup]
Z-26 | Pause (temporary) | No documented pause/resume per agent; closest are trigger enable/disable toggle (Z-17) and Deactivate (Z-23). (inferred) | [ZA-FAQ] ; https://www.zoho.com/agents/resources/help/build-and-deploy/triggers.html
Z-27 | Supported LLMs | Zoho-hosted (Qwen 14B, Qwen 3.5 35B MoE, GLM 4.7 Flash; GLM 5 Pro on request), OpenAI via ZKS, BYOK OpenAI / Anthropic / Gemini / DeepSeek / Cohere / Siliconflow (CN). | https://www.zoho.com/agents/resources/help/platform-reference/platform-details.html
Z-28 | PII masking | Basic PII masked only; further masking is customer's responsibility. | [ZA-FAQ]

## 2. Agent as a CRM user / record owner / assignment

Z-30 | Digital Employee is a CRM user | Created automatically when the agent is activated for a module; listed in Setup > Users and Control > Users > "Digital Users"; limited editing in CRM; delete/role change only from Zia Agents. | [DE-Scope]
Z-31 | Record Owner availability | Digital employee selectable as Record Owner in record create/Quick Create, Change Owner, Mass Transfer (owner + criteria), Import (default owner), Lead Convert. | [DE-Scope]
Z-32 | Filter / report on agent ownership | Custom view Record Owner criteria, Reports & Dashboards owner criteria and columns, Smart Filter owner value, Mass Convert/Transfer/Update/Delete owner criteria. | [DE-Scope]
Z-33 | Not in Users lookup fields | Digital employees appear only in the Record Owner field, not in other user-lookup fields. | [DE-Scope]
Z-34 | Automation CANNOT assign to a digital employee | "Workflows, assignment rules, and approval processes can't manually set a digital employee as record owner." So no Assignment Rule / round robin / workflow owner-assign into the agent; assignment to it is manual (Change Owner, Mass Transfer, Import, Convert, create). | [DE-Scope]
Z-35 | Agent assigns owner itself (handoff) | Digital Employee can assign the record to the right human owner after qualifying (e.g. SDR assigns lead); KB can hold routing/ownership logic (keyword-expertise matching). | [DE-Post] ; [ZA-FAQ] ; https://www.zoho.com/agents/explore-agents/sdr-agent.html
Z-36 | No extra CRM licence | "AI agents don't require that you purchase separate CRM licenses for them." | https://www.zoho.com/crm/lp/ziaagentsincrm.html
Z-37 | Per-agent workload caps | None documented for digital employees (no per-day / open-record limit). (inferred) | [DE-Scope]
Z-38 | Assignment Rules (human reps, closest equivalent) | Setup > Automation > Assignment; users / roles / groups (round robin when several); criteria-based; availability check by online status and/or shift timing (up to 5 min delay); follow-up task after assignment; default (fallback) user if unavailable/deactivated; up to 25 criteria per entry; applies to import, webform, API only (not manual create). Modules: Leads, Contacts, Accounts, Deals, Tasks, Cases, custom. | https://help.zoho.com/portal/en/kb/crm-nextgen/automate-business-processes/assignment-rules/articles/nextgen-set-assignment-rules
Z-39 | Assignment Threshold | Max records per user per day (default) / week / month; optional backlog cap (open records); overflow to default assignee; manual assignment not blocked; 5/20/30/30 thresholds per module by edition; up to 500 users per threshold. | https://help.zoho.com/portal/en/kb/crm-v2/automate-business-processes/assignment-threshold/articles/crm-v2-assignment-threshold
Z-40 | Zia record owner suggestion | Zia suggests owner when 6 months of data/activity exist. | https://help.zoho.com/portal/en/kb/crm-nextgen/automate-business-processes/assignment-rules/articles/nextgen-set-assignment-rules

## 3. Email capabilities

Z-41 | Agent sends emails via tools | Tools are APIs that "fetch data, create records, send emails"; SDR agent sends welcome + outreach emails. | [ZA-Sales] ; https://www.zoho.com/agents/explore-agents/sdr-agent.html
Z-42 | Agent creates email DRAFTS (human sends) | Example: workflow on Lead create -> agent with "get record" + "create email draft" tools writes a tailored follow-up; drafts land in CRM "Email Drafts" for the rep. Professional+ in US/IN/EU/AU/CN. | https://help.zoho.com/portal/en/community/topic/make-your-workflows-smarter-with-zia-agents
Z-43 | Approval before send (human-in-the-loop) | Governance doc: custom guardrails decide which actions run autonomously vs need human approval; sales doc: drafted emails and record updates "require user or manager approval". No settings screen documented; draft-only toolset is the practical pattern. (partly inferred) | https://www.zoho.com/agents/resources/help/conceptual-articles/ai-governance.html ; [ZA-Sales]
Z-44 | Sender identity | Digital Employee has its own @ziaagents.ai address (Directory identity); Connection agent acts as the deploying/logged-in user. Whether customer-facing mail goes from the @ziaagents.ai address, the record owner, or an org email is not documented. (inferred) | [CRM-Setup]
Z-45 | AI-written vs templates | Agent writes content with LLM from record + KB; workflow/cadence emails use CRM templates; Template Assistant generates templates from a prompt (length/tone refine). | [ZA-Sales] ; https://zoho.com/blog/crm/q1-2026-update.html
Z-46 | Record Assistant / Smart Prompt in composer | Draft or rephrase emails/notes from record data, tone and purpose. | https://help.zoho.com/portal/en/kb/crm-v2/zia-artificial-intelligence/generative-ai/articles/crm-v2-zia-smart-prompt
Z-47 | Workflow email "From" options | Account email, organization email, record owner's email, current user, other user; Reply-to likewise; internal notifications from notifications@zohocrm.com. | https://www.zoho.com/crm/help/automation/workflow-rules-email.html
Z-48 | Cadence sender | Select sender address per email follow-up (as in workflows); sent via CRM servers or Email Relay. | [Cad-FAQ]
Z-49 | Email limits | Individual: paid = confirmed users x 300/day/org (free/trial x 50). Mass: 250/500/1,000/2,000 per day (Std/Pro/Ent/Ult), add-on to 10,000. Day = org time zone. | https://help.zoho.com/portal/en/kb/crm/connect-with-customers/email/introduction-to-emails-in-zoho-crm/articles/email-limits
Z-50 | Workflow email caps | Lower of per-user or fixed cap, e.g. Professional "Users x 200 or 10,000"/day; cadence emails follow workflow email limits. | [WF] ; [Cad-FAQ]
Z-51 | Working hours / quiet hours for agents | Not documented; instructions must handle weekends/holidays ("Instructions are needed for handling weekends and holidays"). Cadences support business_hours / business_days offsets. | [ZA-Sales] ; https://www.zoho.com/crm/developer/docs/api/v8/create-cadences.html
Z-52 | Language | Agent language follows instructions/LLM (inferred); CRM email translation to 74 languages; thread summaries EN/ES/JA/DE only. | https://help.zoho.com/portal/en/kb/crm/zia-artificial-intelligence/articles/zia-for-emails
Z-53 | Signature / per-agent mailbox settings | Not documented for agents. (inferred) | [CRM-Setup]
Z-54 | Per-agent daily send cap | Not documented; only org email limits apply. (inferred) | Z-49 sources

## 4. Cover / takeover / handoff

Z-55 | Agent handoff to human | SDR transfers ownership with context; Lead Follow-up pattern: after two unanswered follow-ups -> Not Interested or human rep; late-stage deals led by humans. | https://www.zoho.com/agents/explore-agents/sdr-agent.html ; [ZA-Sales]
Z-56 | "Smooth agent-human handoff" | Marketing claim: complete lead context for handoff; 24/7 lead engagement and automated follow-ups. | https://www.zoho.com/crm/lp/ziaagentsincrm.html
Z-57 | Agent acts for a user | Connection + "Login With User" runs with the interacting user's identity/permissions; actions logged under that user. Not a "cover when rep is late" feature. | [CRM-ZA]
Z-58 | Unanswered-email triggers | Workflow for Emails: Incoming "Unreplied", "Opened and unreplied"; Outgoing "unreplied", "opened and unreplied", "replied within". Actions: email, task, field update, webhook, function, Slack/Cliq (no Zia Agent action listed here). | [WF-Email]
Z-59 | Cover by reassigning tasks (Kiosk) | Kiosk Studio Session #13: list a member's open tasks due before a date, pick tasks + covering user, reassign; optionally share linked records; records keep owner; run again to hand back. Custom-built kiosk, Professional+ for shortcut. | https://help.zoho.com/portal/en/community/topic/kiosk-studio-session-13
Z-60 | Send on behalf / delegate in CRM | No CRM delegate "send as"; Send Mail API limited to user's own + org emails; Zoho Mail has mailbox delegation (separate product). | https://www.zoho.com/crm/developer/docs/api/v6/get-from-addresses-list.html ; https://help.zoho.com/portal/en/community/topic/mailbox-delegation-a-secure-way-to-enable-collaboration?page=2
Z-61 | Summaries for handover | Record Assistant conversation summary + record status; Notes summarisation in list view; email/thread summaries. | https://zoho.com/blog/crm/q1-2026-update.html ; https://help.zoho.com/portal/en/kb/crm/zia-artificial-intelligence/articles/zia-for-emails

## 5. Task follow-up, overdue tasks, escalation

Z-62 | Workflow date trigger | "Date/Date-Time field value" trigger with day/week/month offset; repeat Once / Monthly / Yearly; max 5,000 records per 10 min; date-based rules have instant actions only. Fields listed: Created/Modified/Last Activity/Unsubscribed Time (custom date fields per module). | [WF]
Z-63 | Task Due Date based rule | Possible as date rule on Tasks module (inferred: Tasks is a workflow module; due date is a date field). Actions: email, task, field update (incl. owner, inferred), webhook, function. | [WF] ; https://www.zoho.com/crm/resources/solutions/view-the-earliest-due-date-of-upcoming-tasks.html
Z-64 | Zia Agent as workflow action | Instant action only (not scheduled): name, deployed agent, "User Query" with merge fields; workflow supplies record context. Professional+ US/IN/EU/AU/CN. So a date rule on Task due date could call an agent (inferred). | [WF] ; https://help.zoho.com/portal/en/community/topic/make-your-workflows-smarter-with-zia-agents
Z-65 | Scheduled actions | Up to 5 per rule; Hours/Days/Minutes after trigger time or based on a Date-Time field (reschedules if field changes); email, task, field update, webhook, function, Cliq/Slack. | [WF]
Z-66 | Workflow limits | Conditions per rule 10 (Ent/Ult) / 5 (Std/Pro); instant: 5 emails, 5 tasks, 5 field updates, 1 function, 1 webhook, 1 create record; loop protection (self 2 runs, chain 3). | [WF]
Z-67 | Assignment rule follow-up task | Auto-create call/email task for the new owner after assignment. | Z-38 source
Z-68 | Blueprint SLA escalation | State-level SLA: escalation email to manager/admin when record exceeds time in state; extra alerts before/after limit; custom SLA actions: tasks, field updates, functions, webhooks. Cannot change state (automatic transitions do). | https://help.zoho.com/portal/es/community/topic/spotlight-8-automated-actions-in-slas
Z-69 | Cadences (sequential follow-ups) | Channels: email, task, call (reminder, not auto-dial), WhatsApp (Leads/Contacts, approved templates); custom modules email + task only. Enrol manual (single/bulk) or by custom view (tags via view); date fields not direct trigger. | [Cad-FAQ]
Z-70 | Cadence branching on outcome | Next step by email outcome (opened, clicked, opened-not-replied, bounced), call/task outcome; steps after immediately/hours/days/weeks; offsets minutes/hours/business_hours/days/business_days/months. | https://help.zoho.com/portal/ja/community/topic/unveiling-cadences-studio-redefining-crm-interactions-with-automated-sequential-follow-ups ; https://www.zoho.com/crm/developer/docs/api/v8/create-cadences.html
Z-71 | Cadence unenrolment | Stops on reply / desired outcome; custom view exit (if set); specific end date; record criteria (e.g. Closed Won/Lost); follow-up criteria; manual; lead conversion; email unsubscribe stops only emails. Resume or restart on re-enrol (May 2025). | [Cad-FAQ] ; https://help.zoho.com/portal/en/community/topic/new-in-cadences-option-to-resume-or-restart-follow-ups-when-re-enrolling-records-into-a-cadence-and-specify-custom-un-enrollment-criteria
Z-72 | Cadence limits | Per module create/active: Std 20/10, Pro 40/20, Ent 60/30, Ult 70/50 (add-on to 70 active); API: 70 follow-ups per cadence, 150 cadences per org. | [Cad-FAQ] ; https://www.zoho.com/crm/developer/docs/api/v8/create-cadences.html
Z-73 | Cadence permissions + reports | View / Manage / Enroll / Un-enroll (when Manage Automation off); per-cadence "View Reports"; cadences as child module in reports. | [Cad-FAQ]
Z-74 | Cadence by prompt (MCP) | Kaizen #268: build/activate/extend a cadence from natural-language prompts via Zoho MCP. | https://help.zoho.com/portal/en/community/topic/zoho-crm-community-digest-november-2026-part-1
Z-75 | Workqueue | Central rep view of tasks, activities, calls, appointments, assigned records. | https://zoho.com/blog/crm/q1-2026-update.html

## 6. Reply understanding / suggestions

Z-76 | Email sentiment | Positive / Negative / Neutral on incoming email; Professional+; "Help Zia" correction. | https://help.zoho.com/portal/en/kb/crm/zia-artificial-intelligence/articles/zia-for-emails ; https://www.zoho.com/crm/zia/email-sentiment.html
Z-77 | Email intent | Request / Query / Complaint / Others (not "interested / objection / not interested / unsubscribe"). | https://help.zoho.com/portal/en/kb/crm/zia-artificial-intelligence/articles/zia-for-emails
Z-78 | Emotion | Named alongside sentiment/intent; categories not published. | same as Z-77
Z-79 | Sentiment/intent in workflow criteria | Only for trigger "Incoming email - Received", new email integration + Zia Email Intelligence on; IMAP-type mail (not Gmail API). | [WF-Email]
Z-80 | Custom reply intent via Zia Assistant API | Kaizen #246: workflow on incoming lead email -> function sends email to Zia smart_prompt/assistant for YES/NO purchase intent -> update lead, task, note, owner alert, auto-reply. Custom code, Zoho-hosted LLM only. | https://help.zoho.com/portal/hi/community/topic/kaizen-246-incoming-lead-email-intent-detection-using-zia-assistant-api-in-zoho-crm
Z-81 | Agent reads replies | Lead Follow-up / Lead Converter patterns "analyze responses" and act; SDR handles queries/objections from KB. | [ZA-Sales] ; https://www.zoho.com/agents/explore-agents/sdr-agent.html
Z-82 | Activity extraction from email | Suggests meeting/call/task from email text (future-dated, first one only). | https://help.zoho.com/portal/en/kb/crm/zia-artificial-intelligence/articles/zia-for-emails
Z-83 | Next Best Experience (next best action) | Widget on record: Send Email (with draft), Create Meeting/Call (prep), Create Task; goals Lead Nurturing (Leads), Customer Retention (Contacts), Pipeline Optimization (Deals); Setup > Zia > Recommendation; Ultimate or Enterprise with 10+/20+ users (sources differ). | https://help.zoho.com/portal/en/kb/crm/zia-artificial-intelligence/recommendation/articles/zia-next-best-experience-9-5-2022
Z-84 | Suggested reply in composer | No dedicated "suggested replies" feature; Record Assistant drafts on request. (inferred) | https://help.zoho.com/portal/en/kb/crm-v2/zia-artificial-intelligence/generative-ai/articles/crm-v2-zia-smart-prompt
Z-85 | Daily briefing | No named daily briefing; closest: Workqueue, Record Assistant status summary, forecast daily insights. (inferred) | https://zoho.com/blog/crm/q1-2026-update.html

## 7. Permissions, audit, credits, editions

Z-86 | Configure agents permission | Profile permission "Zia Agents - Manage Configuration" required to set up/manage agents in CRM. | [CRM-ZA] ; [CRM-Manage]
Z-87 | Use agents permission | Per-agent profile list (not role); users outside see "insufficient permissions" notice; button accessibility by profile / portal user type. | [CRM-Manage]
Z-88 | Agent data access | Agents inherit CRM RBAC; Digital Employee uses its own role/profile; Connection-Login With User uses invoker's rights. | [CRM-Setup] ; https://www.zoho.com/agents/resources/help/conceptual-articles/ai-governance.html
Z-89 | Audit trail | Digital Employee actions logged under its own name (record history/audit log); Connection agents log under deploying user. | [DE-Post] ; [CRM-Setup]
Z-90 | Availability (Zia Agents in CRM) | Help says "Zoho CRM paid plans"; v2 doc: Professional+ US DC, Enterprise+ IN DC; community: Enterprise+ US/IN. | [CRM-ZA] ; https://help.zoho.com/portal/en/kb/crm-v2/zia-artificial-intelligence/agentic-ai/articles/crm-v2-zia-agents-in-zoho-crm ; [DE-Post]
Z-91 | Digital Employee availability | Standalone CRM plans only (not CRM Plus / Zoho One bundles, inferred meaning). | [DE-Post]
Z-92 | Agent as workflow action availability | Professional+ in US/IN/EU/AU/CN. | https://help.zoho.com/portal/en/community/topic/make-your-workflows-smarter-with-zia-agents
Z-93 | Prerequisite | Zia Agents access + "Agent API" enabled; Zia Agents was Early Access, rolled out on request. | [CRM-ZA] ; https://help.zoho.com/portal/en/kb/zia-agents/introduction/articles/zia-agents-quick-start-guide
Z-94 | Pricing | Platform free (build/deploy/manage); pay LLM tokens only; Zoho-hosted Standard 30M tokens/month free then $1 per 1M; Pro 20M free then $3 per 1M; 1 USD = 1,000 AI credits; purchased credits roll over; BYOK billed by vendor; ZKS OpenAI at vendor rate via Agent Wallet. | https://www.zoho.com/agents/pricing.html ; https://www.zoho.com/agents/resources/help/platform-reference/platform-details.html

## 8. Reporting / monitoring

Z-95 | Observability dashboard | Per agent, default last 30 days, refresh 30 min: Total Sessions, Total Executions, avg + p95 execution latency, Tool / Execution / LLM-step success rates, tokens in/out. | [ZA-Obs]
Z-96 | Sessions + execution traces | Session list (ID, version, creator, times, tokens, step counts); executions (mode, source, duration, status); step timeline: Request, Prompt Generation, LLM Execution, Tool Execution (input JSON, output), Response & Reasoning. | [ZA-Obs]
Z-97 | Reasoning + approval history logged | "Fully logged and traceable, including reasoning, execution steps, and approval history." | [ZA-Sales]
Z-98 | Business outcomes via CRM reports | Agent-owned records reportable by Record Owner (Z-32) -> conversions etc. per digital employee; no prebuilt "meetings booked by agent" dashboard. (inferred) | [DE-Scope]
Z-99 | Sales Analyzer pattern | Home-page agent reporting open vs closed deals, time taken, tasks, urgent emails. | [ZA-Sales]

## 9. API and limits

Z-100 | Trigger agent API | POST https://ziaagents.zoho.com/ziaagents/api/v1/agents/query; headers X-ZIAAGENTS-ORG, X-ZIAAGENTS-AGENT-ID, X-ZIAAGENTS-AGENT-VERSION-ID; body query, systemArgs (tool params), reasoning (bool), attachments; scope ZiaAgents.agents.TRIGGER; token 1 h; version ID changes on redeploy. | https://www.zoho.com/agents/resources/help/developer-documentation/api-reference.html
Z-101 | Zia Assistant (Smart Prompt) API in CRM | POST .../zia/smart_prompt/assistant (v8), Zoho-hosted LLM. | https://help.zoho.com/portal/hi/community/topic/kaizen-246-incoming-lead-email-intent-detection-using-zia-assistant-api-in-zoho-crm
Z-102 | Cadences API | Create/manage cadences (v8) incl. follow-ups, unenroll_properties, limits in Z-72. | https://www.zoho.com/crm/developer/docs/api/v8/create-cadences.html
Z-103 | Assignment Rules API | Create rules (user / role round robin). | https://www.zoho.com/crm/developer/docs/api/v8/create-assignment-rules.html
Z-104 | Agent limits | No published rate limit, run cap, timeout or per-day action cap for agents; trigger caps exist per org/service without numbers. (inferred) | https://www.zoho.com/agents/resources/help/build-and-deploy/triggers.html

## Not offered by Zoho (searched, not found)

- Assignment Rules / round robin / workflow owner-assign INTO a digital employee: explicitly blocked (Z-34).
- Per-agent caps (emails per day, open records, working hours, quiet hours) for agents.
- Built-in "cover for a late rep" feature (agent auto-acts on overdue task / unanswered email on the rep's behalf); only buildable from workflow date/email triggers + Zia Agent action or Kiosk.
- CRM "send as / on behalf of" another user's mailbox (delegation exists only in Zoho Mail).
- Reply intent labels interested / objection / not interested / unsubscribe (Zia intent is request / query / complaint / others).
- Dedicated approval queue UI for agent emails with approve/reject per draft (documented pattern is Email Drafts + human sends).
- Prebuilt agent performance dashboard for business outcomes (meetings booked, conversions); Observability is technical only.
- Per-agent pause/resume (only deactivate or trigger toggle).
- Named "daily briefing" for reps.
- Zia Agent as a scheduled workflow action (instant only).
