# Zoho reference: embeddable help widget (Zoho Desk ASAP + SalesIQ chat)

Built 1 Dec 2026 from official Zoho sources only (help.zoho.com, zoho.com/desk, zoho.com/salesiq). No sign-in. Each line reads: capability — options / defaults / limits — source. **INFERRED** means the docs do not state it directly and it is our reading. **NOT DOCUMENTED** means we searched and found no official statement.

Key source short names used below:
- [SETUP] https://help.zoho.com/portal/en/kb/desk/self-service/asap/asap-help-widget/articles/setting-up-the-asap-help-widget-on-the-web
- [SETUP-OLD] https://help.zoho.com/portal/kb/articles/working-with-the-asap-add-on-for-the-web (older "Web Add-On" version of the same feature)
- [APPEAR] https://help.zoho.com/portal/en/kb/desk/self-service/asap/articles/how-to-customize-your-asap-help-widget-appearance
- [GREET] https://help.zoho.com/portal/en/kb/desk/self-service/asap/articles/how-to-set-the-welcome-message-on-the-asap-help-widget
- [CARDS] https://help.zoho.com/portal/en/kb/desk/self-service/asap/articles/how-to-add-interactive-cards-to-your-help-widget
- [SEC] https://help.zoho.com/portal/en/kb/desk/self-service/asap/articles/how-to-enable-security-and-privacy-settings-on-the-asap-help-widget
- [INSTALL] https://help.zoho.com/portal/en/kb/desk/self-service/asap/articles/how-to-install-an-asap-help-widget
- [A11Y] https://help.zoho.com/portal/en/kb/desk/self-service/asap/articles/accessibility-controls-for-asap
- [JWT] https://help.zoho.com/portal/en/kb/desk/developer-space/asap/general/articles/understanding-the-enhanced-jwt-mechanism-for-authenticating-users-in-the-asap-add-ons
- [JWT-ANN] https://help.zoho.com/portal/en/community/topic/zoho-desks-asap-announcement-time-to-embrace-the-enhanced-jwt-authentication-mechanism-for-asap-dec23 (Zoho staff announcement)
- [JSAPI] https://www.zoho.com/desk/developers/asap/
- [JSAPI-V0] https://www.zoho.com/desk/developers/asap/index-v0.html
- [ANDROID] https://help.zoho.com/portal/en/kb/desk/developer-space/asap/android-sdk/articles/working-with-the-asap-sdk-for-android-version
- [HC-ACCESS] https://help.zoho.com/portal/en/kb/desk/faqs/help-center/articles/faqs-understanding-help-center-access-settings-and-permissions
- [MULTIBRAND] https://help.zoho.com/portal/kb/articles/providing-multi-brand-customer-support
- [DEPTS] https://help.zoho.com/portal/en/kb/desk/organization-settings/departments/articles/managing-departments-in-help-desk
- [LAYOUTS] https://help.zoho.com/portal/kb/articles/creating-layout-rules-in-zoho-desk
- [LAYOUT-FAQ] https://help.zoho.com/portal/en/kb/desk/faqs/customization/articles/faqs-layouts-and-layout-rules
- [ANSWERBOT] https://help.zoho.com/portal/en/kb/desk/zia/articles/creating-self-service-answer-bot
- [DESK-CHAT] https://help.zoho.com/portal/en/kb/desk/support-channels/chat/articles/setting-up-live-chat-using-zoho-salesiq-integration
- [DESK-CHAT-FAQ] https://help.zoho.com/portal/en/kb/desk/faqs/channels/articles/faqs-working-with-chat-and-setting-up-live-chat-using-zoho-salesiq
- [SIQ-DESK] https://help.zoho.com/portal/en/kb/salesiq-2-0/integrations/zoho-apps/articles/zohodeskinsalesiq
- [SIQ-ROUTING] https://help.zoho.com/portal/en/kb/salesiq-2-0/admin-guide/automation/articles/chat-routing
- [SIQ-OFFLINE] https://www.zoho.com/salesiq/why-chat-widget-goes-offline.html
- [SIQ-FAQ] https://www.zoho.com/salesiq/faq-associate.html
- [SIQ-BUSY] https://www.zoho.com/salesiq/help/developer-guides/bot-siq-scripts-zobot-actions-operatorbusy-2.0.html
- [PRICING] https://www.zoho.com/desk/pricing-comparison.html and https://www.zoho.com/desk/pricing/

---

## 1. Widget setup (Zoho Desk ASAP)

### 1.1 Create / manage
- Who can configure — users with Administrator permission in their profile — [SETUP]
- Location — Setup > Self Service > ASAP > "Create New Widget" (older UI: Setup > Channels > ASAP > "Create Web Add-On") — [SETUP], [SETUP-OLD]
- One configuration for web + mobile — the same widget is enabled per platform (Web, iOS, Android); each module can be switched on per platform — [SETUP], [ANDROID]
- Many widgets per org — same widget on every page, or a different widget per page for contextual support (e.g. one per department/product area) — [SETUP], [SETUP-OLD]
- Display name — "ASAP display name"; shown when customers hover the launcher — [SETUP], [SETUP-OLD]
- Launcher toggle — show/hide the launcher on the website (setup option) — [SETUP]
- Generate — clicking Generate creates the widget and shows a live preview bottom-right of the setup page — [SETUP]
- Preview — preview any time from the right pane via the launcher icon — [SETUP]
- Active / Inactive tabs — disable with toggle (moves to Inactive); re-enable from Inactive tab — [SETUP]
- Disable effect — disabling turns the widget off on all mediums where it is installed (Web, iOS, Android) — [SETUP]
- Delete — Setup > Self Service > ASAP > Web > Active tab > hover > Delete; deleted widgets cannot be recovered — [SETUP]
- Show in Help Center — toggle shows this ASAP inside the Desk help center; only ONE ASAP can be shown in the help center at a time — [SETUP], [SETUP-OLD]

### 1.2 Department mapping
- Department scope — "All Departments" or "Specific Department"; this maps the widget's actions (KB, tickets, chat, etc.) — [SETUP]
- One department or all — the UI offers All or one specific department; multi-select of a subset is NOT DOCUMENTED (INFERRED: subset not supported; docs say "create one add-on per department" for department-specific widgets) — [SETUP-OLD]
- Department locked after generation — "Department settings cannot be changed after the snippet is generated" (older add-on doc; current doc silent) — [SETUP-OLD]
- Brand / help center mapping — the widget is not mapped to a brand directly; a brand in Desk = a department with its own help center, so the department choice decides the brand (INFERRED from [MULTIBRAND] + [SETUP]) — [MULTIBRAND]
- JWT SSO uses the department's help center — for a multi-brand portal, SAML is configured in "the ASAP department's help center", otherwise in the default help center — [JWT]

### 1.3 Modules / tabs
- Module list — Knowledge Base, Community, SalesIQ Live Chat, Business Messaging (live chat), Guided Conversations, Answer Bot (Zia), Tickets — [ANDROID], [SETUP]
- Per-module on/off — each module has its own switch ("Tab Selection") — [SETUP-OLD]
- My Tickets / ticket tracking — available only to JWT-authenticated users (see §2) — [SEC], [JWT]
- Zia / Answer Bot prerequisite — Zia must be enabled for the department and an Answer Bot created (Setup > Zia > Answer Bot); older doc: enable "Bot" in Zia preferences first — [ANSWERBOT], [SETUP-OLD]
- Answer Bot fallback — "Chat with Agent" shown when the bot cannot answer, ONLY if live chat is enabled in the ASAP — [ANSWERBOT]
- Answer Bot scope — one bot per department or one "All Department" bot (recommended for customer use); default uses only "All Users" articles; Registered-Users articles need Business Messaging — [ANSWERBOT]
- Answer Bot settings — name, description, visibility (agents/customers/both), Generative AI toggle (answers only from KB), threshold Exact/Confident/Possible, welcome / can't-answer / thumbs-down messages — [ANSWERBOT]
- Chat module follows Desk chat settings — "SalesIQ Live Chat module reflects the settings configured for the chat channel" in Desk Setup (Zoho staff post) — https://help.zoho.com/portal/en/kb/desk/developer-space/asap/react-native-sdk/articles/working-with-the-asap-sdk-for-react-native-11-6-2024
- Tab rename / reorder / hide at runtime — via JS API `app.tabs.renameTabs`, `reorderTabs`, `hideTabs` — [JSAPI]

### 1.4 Home page
- Greeting tab "Add a greeting message" — Default Language dropdown, Welcome message, Welcome description (optional); save with Update — [GREET]
- Home screen cards — "Pre-built Interactive Cards" (KB, community, tickets and other modules) or "Custom Widgets", dragged onto the "Home Screen Customization panel"; order = drag order; no max count stated — [CARDS]
- Custom home widgets from code — `ZohoDeskAsap.set('home.customWidgets', [...])` with content, description, name, order, showName, type CUSTOM_WIDGETS — [JSAPI]

### 1.5 Appearance
- Tab "Customize your widget's appearance" — [APPEAR]
- Theme colour — pick from a palette (custom hex NOT DOCUMENTED) — [APPEAR]
- Pattern — built-in pattern or upload your own — [APPEAR]
- Header logo — selectable — [APPEAR]
- Widget size — Small or Big (no pixel sizes stated) — [APPEAR]
- Launcher icon — choose from provided icons — [APPEAR]
- Launcher shape — choose from provided shapes — [APPEAR]
- Launcher position — selectable (values not listed; preview default is bottom-right) — [APPEAR], [SETUP]
- "Powered by Zoho Desk ASAP" tag — "Tag Zoho Desk" toggle on/off — [APPEAR]
- Default vs custom theme for widget window — older doc — [SETUP-OLD]
- Dark mode — runtime `ZohoDeskAsap.set('app.colorMode','light'|'dark')`; end-user Night/Auto themes in accessibility panel — [JSAPI], [A11Y]
- Mobile SDK theming — light/dark theme and colour overrides in code (Android/iOS/React Native/Flutter) — https://help.zoho.com/portal/en/kb/desk/developer-space/asap/android-sdk/articles/how-to-customize-the-asap-sdk-android-help-widget-ui

### 1.6 Languages
- Up to 40 languages per widget via "Configure Languages" pop-up — [GREET]
- Per language — language, welcome message, description, Status toggle (show/hide that language) — [GREET]
- Default language — dropdown on greeting tab — [GREET]
- Runtime language-set JS API — NOT DOCUMENTED in [JSAPI]

### 1.7 Ticket form (layouts / fields)
- Form = Desk ticket layout — only Ticket layouts can be shown to end users; each layout has "Display in Help Center", Help Center display name, description, profile access — [LAYOUTS], [LAYOUT-FAQ]
- Mandatory fields per layout — same field can be required in one layout and optional in another — [LAYOUT-FAQ]
- Layout rules in help center — rule option "Apply to Help Center"; primary field must be visible in help center; rules do not apply to import / web forms / API — [LAYOUTS]
- Limits — 20 active ticket layouts per department; 400 fields per layout; 10 layout rules per layout, 50 per department — [LAYOUTS]
- Open a specific form from code — `invoke('routeTo', {page:'ticket.form', parameters:{departmentId, layoutId}})` — [JSAPI]
- Prefill / hide fields from code — `ticket.form.prefillValues` keyed "<departmentId>&&&<layoutId>", each field `{defaultValue, isHidden}` — [JSAPI]
- Form title override — `ticket.form.title` — [JSAPI]
- Department picker in help center — "Show departments list page on choosing to submit a ticket" (on: pick department first; off: pick inside form) — [HC-ACCESS]
- Attachments in widget ticket form — NOT DOCUMENTED for ASAP specifically
- Screenshot capture from widget — NOT DOCUMENTED for web ASAP

### 1.8 Installation
- Snippet — Installation tab (opens automatically after creation); paste before the closing body tag on every page that should show the widget — [INSTALL]
- Per-page — widget shows only where the snippet is added — [INSTALL]
- Shareable URL — send the ASAP widget URL by email/SMS; customer opens it without visiting your site — [INSTALL]
- Framework / third-party install — supported (no detail) — [INSTALL]
- Android — enter bundle ID (package name) to generate an app key/token; FCM token for push; needs ASAP Android SDK 4.0 for new widgets, older versions are read-only — [ANDROID]
- iOS — SDK compatible from iOS 13.0 / Xcode 14.3.1 — [SETUP]

### 1.9 Accessibility (end-user panel in widget)
- Personas — ADHD Friendly, Astigmatism, Blindness, Color Blindness, Dyslexia Friendly, Epilepsy Safe, Elderly Users, Low Vision, Motor Disabilities, Seizure Safe, Keyboard Navigation — [A11Y]
- Display — theme Default/Night/Auto, width Default/Comfort, content zoom — [A11Y]
- Font / contrast / highlights / cursor / reading tools (text spacing, alignment, monochrome, saturation, contrast levels, underline links, focus, headings, big cursor, select-to-speak, pause animation, magnifier, reading guide/mask); keyboard shortcuts M/H/F/B — [A11Y]

---

## 2. Who can use it

### 2.1 Anonymous vs signed-in
- Authentication type per widget — "Anonymous" or "JWT"; can be set separately for Web, iOS, Android — [SEC]
- Anonymous (guest) can — view KB, submit tickets, view community, chat with agents — [JWT], [SEC]
- Anonymous cannot — view their submitted tickets, edit/close tickets, take part in community (follow, add topic, comment) — [SEC], [SETUP-OLD]
- JWT user can additionally — track own ticket status (My Tickets), follow/add topics, comment — [JWT], [SEC]

### 2.2 JWT login (current "enhanced" flow, ASAP 2.0)
- Prerequisite — SAML SSO configured in the help center (the ASAP department's help center for multi-brand, otherwise the default help center) — [JWT]
- JWT secret — shown once when the widget is registered; keep secret — [JWT]
- Token source — your server endpoint signs the JWT; web ASAP 2.0 uses a callback that fetches the token — [JWT]
- Claims — `email` (req), `email_verified` (req, boolean), `not_before` (req, UTC ms), `not_after` (req, UTC ms), `first_name` (opt), `last_name` (opt) — [JWT]
- Validity window — not_after − not_before must not exceed 600,000 ms (10 min); sample uses 5 min — [JWT]
- Algorithm — HMAC SHA-256 (HS256) only; token returned as plain string — [JWT]
- Session — web access token expires after 1 hour; session persists across page loads until `logout` is called — [JWT]
- Login / logout — `ZohoDeskAsap.invoke('login', getJwtTokenCallback)` (callback required on first call); `ZohoDeskAsap.invoke('logout')` — [JWT]
- Mobile — Android `loginWithJWTToken(jwt, cb)`; iOS `ZohoDeskPortalKit.login(withJWTToken:onCompletion:)`; React Native `ZohoDeskPortalSDK.loginWithJWTToken` — [JWT]
- New users — a valid user not yet known is added as a help desk portal user before a token is issued; whether a Desk Contact is created is not stated (INFERRED: yes, help center users are contacts) — [JWT]
- Old flow (ASAP 1.0) — static token in `window.ZohoHCAsapSettings.userInfo.jwtToken`; older method scheduled for deprecation by 25 Dec 2023 — [JWT], [JWT-ANN]
- Events — `onAfterUserLoggedIn`, `onAfterUserLoggedOut` — [JSAPI]

### 2.3 Allowed domains
- Domain whitelist — "URL" field, max 5 domains comma-separated; "The ASAP will only appear on the allowed domains" — [SEC]
- Applies with JWT — the doc places the domain step under the JWT option; whether it also restricts anonymous widgets is not stated (INFERRED: JWT only) — [SEC]

### 2.4 Help center visibility rules that affect the widget
- Access model — "Customers must register to access the Help Center" OR "Customers must sign in to your Help Center to submit Tickets" (mutually exclusive) — [HC-ACCESS]
- Display Community in Help Center — toggle — [HC-ACCESS]
- Customers can view tickets of other users in their account — toggle — [HC-ACCESS]
- Display tickets from private departments in the help center — toggle, off by default — [HC-ACCESS]
- KB visibility — admins choose whether KB is visible to help center users; article permissions (All Users / Registered Users / etc.) — https://help.zoho.com/portal/en/kb/desk/for-agents/articles/restricting-access-to-knowledge-base
- Layout visibility — per ticket layout "Display in Help Center" + profiles — [LAYOUTS]
- Help center user groups / segments — NOT DOCUMENTED in the pages read (KB article permission levels exist; group-based widget targeting not found)

### 2.5 Department "Display in Help Center"
- Field on Add/Edit Department — "Display in Help Center: Uncheck this option to add a private department"; also "Display Name in Help Center", logo, description — [DEPTS]
- Effect — private departments are for internal ticket management; "Your customers cannot access such private departments in their Help Center" — [DEPTS]
- Effect on chat — "Chat can be enabled only for public departments" (public = shown in help center); "All Public Departments" option — [DESK-CHAT]
- Effect on widget/help center department pickers — private departments are not offered to customers (INFERRED from [DEPTS] + [DESK-CHAT]; the ASAP doc does not state it)
- Can be changed later — public ↔ private via Setup > Organization > Departments — [DEPTS]
- Limits — Professional 10 departments (incl. private); Enterprise 50 (+ add-on up to 500) — [DEPTS]

---

## 3. Multi-brand / multi-portal / cross-org
- Brand = department + its own help center; multi-branding enabled at Setup > Organization > Rebranding > Multi-branding; each branded help center tied to ONE department — [MULTIBRAND]
- Department used for a brand must not be linked to more than one KB category — [MULTIBRAND]
- User base — Common (one login across all help centers, default) or Unique (register per brand; needs ≥2 branded help centers; switching back needs Zoho support) — [MULTIBRAND]
- Per-help-center branding — logo (≤20 KB, best 200:40), favicon, linkback URL, display name, own domain — [MULTIBRAND]
- Sharing one widget across departments — yes, by choosing "All Departments" — [SETUP]
- Sharing one widget across brands — only via "All Departments" (INFERRED); a per-brand widget is the documented pattern ("create one add-on per department") — [SETUP-OLD]
- Only one ASAP shown in the help center — even with several widgets — [SETUP]
- Cross-org / cross-tenant use — NOT supported per docs: every page places ASAP inside one Desk portal's Setup, mapped to that portal's departments, with a JWT secret and SSO tied to that portal's help center; no doc mentions using a widget from another org (INFERRED from absence; Zoho never documents it) — [SETUP], [JWT]

---

## 4. Ticket submission from the widget
- Department — the widget's mapped department; with "All Departments", customer chooses (department list page or in-form, per help center setting) — [SETUP], [HC-ACCESS]
- Fixed department/layout from code — `routeTo ticket.form {departmentId, layoutId}` — [JSAPI]
- Channel recorded on ticket — NOT DOCUMENTED for ASAP. Desk tickets created via help center are shown as channel "Web" (INFERRED; the API channel list could not be loaded, ~10 MB page) — https://desk.zoho.com/DeskAPIDocument
- Contact creation / matching — not stated for ASAP. INFERRED: Desk matches the contact by email and creates one if missing (standard help-center/web-form behaviour); JWT users carry verified email — [JWT]
- Assignment rules / round robin — not stated for ASAP. INFERRED: ASAP tickets are normal Desk tickets so department assignment rules, workflows, SLAs apply; note layout rules apply to help center submissions only when "Apply to Help Center" is set — [LAYOUTS]
- Notifications / auto-acknowledgement — not stated for ASAP. INFERRED: department's "acknowledge new ticket" email template and agent notification rules apply as for any web ticket
- Guest ticket — guests can submit but cannot see it afterwards — [SEC]
- My Tickets (JWT) — track status of submitted tickets; comment/participate — [JWT]
- Edit / close own ticket — JWT users only — search summary of [JWT]
- Shared company tickets — "Customers can view tickets of other users in their account" toggle — [HC-ACCESS]

---

## 5. Chat from the widget (SalesIQ / Business Messaging)
- Chat engine — Desk live chat is powered by Zoho SalesIQ; enable at Setup > Channels > Chat (creates/links a SalesIQ portal) — [DESK-CHAT]
- Per department — Setup > Departments > [dept] > Channels > Chat; public departments only; at least one agent per department — [DESK-CHAT]
- Embed — one embed at a time for all unbranded departments; appearance customised in SalesIQ — [DESK-CHAT]
- Help center chat — "Include live chat in Help Center" on by default — [DESK-CHAT]
- Business Messaging live chat — listed as a separate ASAP module — [ANDROID]
- Routing criteria — All available operators / Specific operators / Last attendee / CRM lead-contact owner / Do not route — [SIQ-ROUTING]
- Routing methods — First available, Least loaded, Route one-by-one (round robin; busy operator goes to end of queue), Simultaneous — [SIQ-ROUTING]
- Rule order — top-down, first match wins, drag to reorder; conditions on visitor, page, department, UTM, CRM data etc. — [SIQ-ROUTING]
- Default — no routing rule = all available operators notified — [SIQ-ROUTING]
- Bot first — if Zobot/Answer Bot handles first, routing applies only on hand-off — [SIQ-ROUTING]
- Routing on free SalesIQ plan — chat/visitor routing are not in the free plan — [DESK-CHAT]
- Skill-based routing — NOT DOCUMENTED as a named method (closest: specific operators + conditions) — [SIQ-ROUTING]
- Operator availability — concurrent chat limit per operator (status "Engaged" when reached); Busy appears offline; "Set idle operators as offline" option — [SIQ-OFFLINE], [SIQ-FAQ]
- Widget offline when — outside business hours, all operators at limit, all idle/offline; option "Hide Chat Widget Outside Business Hours" — [SIQ-OFFLINE]
- Offline / leave a message — operator-busy action asks visitor to leave a message; chat logged as Missed — [SIQ-BUSY]
- Missed chats — reassign from Missed tab (Owner column); email alert "Notify Missed Visitor Chats" is paid — [SIQ-FAQ]
- Chat → ticket (automatic) — convert All / operator-or-bot attended / Missed only / None; timing: when answered or when ended; ticket status Open or Closed — [SIQ-DESK]
- Chat → ticket (manual) — "Convert chat as Ticket"; agent sets priority, status (Open/On Hold/Escalated/Closed), classification, department — [SIQ-DESK]
- Visitor email required for conversion — agent can add it — [SIQ-DESK]
- Department pairing — SalesIQ dept ↔ Desk dept; unpaired: No Integration / Read Only / Choose on Demand; same-name auto-pair — [SIQ-DESK]
- Transcript — linked requests show chat transcript; chat summaries / call logs can be pushed to Desk as comments; SalesIQ tags sync to tickets — [SIQ-DESK]
- Rating — visitor 1–5 star rating becomes ticket happiness (1–2 Bad, 3 Okay, 4–5 Good) — [DESK-CHAT]
- What operators see — contact's account, SLA, contract, owner, total/overdue tickets, recent requests, edit ticket in Desk view, "Associate Chat", synced KB articles — [SIQ-DESK]
- Free SalesIQ limits with Desk — unlimited chats/embeds/history, 25 departments, configurable concurrency, Google translate — [DESK-CHAT], [DESK-CHAT-FAQ]
- Block visitor by IP — available — [DESK-CHAT-FAQ]
- Widget migration — old SalesIQ widget deprecated 15 May 2026; ASAP users no action needed — https://help.zoho.com/portal/ja/community/topic/salesiq-live-chat-widget-upgrade-for-zoho-desk-customers

---

## 6. ASAP JS API / SDK
- Ready wrapper — `window.ZohoDeskAsapReady(fn)` — [JSAPI]
- Open / close — `ZohoDeskAsap.invoke('open'|'close')` — [JSAPI]
- Launcher show / hide — `invoke('show'|'hide','app.launcher')` — [JSAPI]
- Route to page — `invoke('routeTo',{page,parameters})`: kb.category.list, kb.category.detail, kb.article.detail, community.category.list, community.topic.list, community.topic.detail, community.topic.search, ticket.form — [JSAPI]
- Settings — `ZohoDeskAsap.set(...)`: app.tabs.renameTabs, app.tabs.reorderTabs, app.tabs.hideTabs, app.colorMode, ticket.form.title, ticket.form.prefillValues, home.customWidgets — [JSAPI]
- Events — `ZohoDeskAsap.on(...)`: onAppOpen, onAppClose, onAfterUserLoggedIn, onAfterUserLoggedOut — [JSAPI]
- Login / logout — `invoke('login', cb)`, `invoke('logout')` — [JWT]
- Legacy API — `ZohoHCAsap.Action('open'|'close')`, `window.ZohoHCAsapSettings` — [JSAPI-V0]
- Not in API — set language, set user name/email without JWT, unread count — NOT DOCUMENTED — [JSAPI]
- Android SDK — v4.0 for new widgets; KB, community, tickets, chat; FCM push; JWT login — [ANDROID], [JWT]
- iOS SDK — iOS 13.0+, Xcode 14.3.1; JWT login — [SETUP], [JWT]
- React Native / Flutter SDKs — exist, theming documented — https://help.zoho.com/portal/en/kb/desk/developer-space/asap/flutter-sdk/articles/how-to-customize-the-asap-sdk-flutter-help-widget-ui
- Chrome extension — ASAP Extension for Google Chrome listed — [SETUP-OLD]

---

## 7. Analytics / reports
- Article reports — predefined article reports (popular, most liked, frequently suggested), Articles module in Reports with views, feedback, ticket usage; KB dashboard with traffic/engagement — https://help.zoho.com/portal/en/community/topic/popular-articles-report (Zoho staff post)
- Chat reports — included with SalesIQ — [DESK-CHAT-FAQ]
- Widget-specific usage / deflection report (opens, searches, deflected tickets per widget) — NOT DOCUMENTED
- Article views split by source (widget vs help center) — NOT DOCUMENTED

---

## 8. Limits by edition
- Editions — Free, Express, Standard, Professional, Enterprise — [PRICING]
- ASAP support UI elements — Free –, Express –, Standard 10, Professional 10, Enterprise 50 — [PRICING]
- ASAP not in Free/Express — [PRICING]
- Bot chat in ASAP — Enterprise only ("chat with a bot (available in Enterprise)") — https://www.zoho.com/desk/pricing/
- Guided conversations — Enterprise only: 25 flows per department, 500 blocks per flow; UI elements 1 agent-side + 5 customer-side per department — [PRICING]
- Live chat channels — Standard 1, Professional 10, Enterprise 50 — [PRICING]
- Departments — Professional 10, Enterprise 50 (+ add-on to 500) — [PRICING], [DEPTS]
- JWT for ASAP / SAML for help center — not in Free/Express; higher-edition values unclear on page — [PRICING]
- Languages per widget — 40 — [GREET]
- Allowed domains per widget — 5 — [SEC]
- Widgets shown in help center — 1 — [SETUP]

---

## 9. Security
- Domain whitelist — max 5 domains; widget shows only on them — [SEC]
- JWT — HS256 only, server-side generation only, 10-minute claim window, 1-hour web token, secret shown once — [JWT]
- XSS protection — help center option "Defend your help center against Cross-site Scripting (XSS) (Recommended)" — [HC-ACCESS]
- Spam control in chat — block visitor IP — [DESK-CHAT-FAQ]
- CSP guidance (script/frame hosts to allow) — NOT DOCUMENTED
- Captcha for guest ticket submission in widget — NOT DOCUMENTED
- GDPR / cookie consent settings for ASAP — NOT DOCUMENTED in ASAP pages

---

## Things Zoho does NOT do (as far as the official docs show)
1. No cross-org / cross-tenant widget: a widget belongs to one Desk portal, its departments, its help center SSO and its own JWT secret; no doc describes using it from another org (INFERRED from absence).
2. No chat for private departments: "Chat can be enabled only for public departments" — [DESK-CHAT].
3. Private departments (Display in Help Center unticked) are not reachable by customers in the help center — [DEPTS].
4. Guests cannot see their own tickets or take part in the community; only JWT users can — [SEC].
5. Only one ASAP can be shown in the help center at a time — [SETUP].
6. Department of an add-on cannot be changed after the snippet is generated (older doc) — [SETUP-OLD].
7. Max 5 allowed domains, max 40 languages per widget — [SEC], [GREET].
8. JWT: only HS256; claim window ≤ 10 min; token must be made server-side — [JWT].
9. Deleted widgets cannot be recovered — [SETUP].
10. No widget in Free or Express editions; bot chat and Guided Conversations Enterprise only — [PRICING].
11. No dedicated per-widget deflection/usage report found — NOT DOCUMENTED.
12. Selecting a subset of departments (e.g. 2 of 5) for one widget is not offered — All or one specific (INFERRED from [SETUP]).
