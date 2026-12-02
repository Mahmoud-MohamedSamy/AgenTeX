# Help Widgets — bug drafts (NOT filed in Plane)

Run 1–2 Dec 2026. Evidence in `results.md` and `evidence/ui/`. Titles follow "Help Widgets | …". Plane descriptions to be written compact (labeled paragraphs) when the user says to file.

## HW-B1 | Help Widgets | A token with email_verified false still signs the visitor in
- **Severity:** High (security)
- **Where:** QA widget (desk.anyware.software) and the live "Tavi support (staging apps)" widget
- **Steps:**
  1. JWT widget, workspace allowed.
  2. Sign a valid HS256 token with `email_verified: false`, or leave the claim out.
  3. POST it to `…/sessions/jwt`.
- **Expected:** refused with reason `email_unverified` (the reason exists in the build; NDC-1995 Story 4 says the email must be verified), and listed in Recent refused sign-ins.
- **Actual:** 200, signed in; an account and contact are created.
- **Also:** the IAM token from `POST /iam/support/widget-token` for the NDC-Staging owner carries `email_verified: false`. Enforcing the check without fixing IAM would sign every staging user out of Help.

## HW-B2 | Help Widgets | After sign-in the JS API still thinks only Knowledge Base is on, so routeTo('tickets') and routeTo('ticket.form') are refused
- **Severity:** Medium
- **Steps:**
  1. Host page with the QA widget (Tickets on).
  2. `AnywareHelp.login(tokenFn)`, then `open()`.
  3. The widget shows the Tickets tab.
  4. `AnywareHelp.modules()` returns `["kb"]`.
  5. `routeTo('tickets')` and `routeTo('ticket.form')` reject with `{reason: "module_off"}`, also after a reload.
- **Expected:** after sign-in, `modules()` and `routeTo` follow the signed-in module list.
- **Impact:** an app's "Report a problem" button that routes to the ticket form does not work.

## HW-B10 | Help Widget | Add Screenshot button while submitting a ticket within the help widget does nothing when clicked (Jam 6047a9da) — FILED NDC-3407 (2 Dec, High, Sprint 18, Desk)
- **Severity:** High. Screenshots are part of the in-app support design (NDC-3197).
- **Where:** staging CRM › Get help › Tickets › Submit a ticket › Add screenshot. Live widget "Tavi support (staging apps)" has screenshots on.
- **Cause:**
  - The loader builds the widget iframe from the anonymous `/session` config, which sends `screenshots: false`. So the iframe gets `allow="clipboard-write"` with no `display-capture`.
  - After JWT sign-in, the frame's own config says `screenshots: true`, so the "Add screenshot" button shows.
  - Clicking it calls `getDisplayMedia`, which throws `NotAllowedError` ("display-capture is disallowed by permissions policy").
  - The click handler treats `NotAllowedError` as the user cancelling and shows nothing.
- **Same root as HW-B2:** the loader keeps the guest config after sign-in.
- **Fix direction:**
  - Loader side: give the iframe `display-capture` whenever the widget has screenshots on, for example by returning the widget's real `screenshots` flag in `/session`, or by always allowing it.
  - Frame side: hide the button when `document.permissionsPolicy.allowsFeature('display-capture')` is false, and show "capture failed" for a policy block instead of swallowing it.
- **Evidence:**
  - Jam network: the form loads at 0:09, then no request and no console error.
  - Our check on 2 Dec: the frame's permissions policy `allowsFeature('display-capture')` returns false, and `getDisplayMedia` returns the NotAllowedError above.

## HW-B3 | Help Widgets | Unticking "Display in Help Center" on a department a widget uses silently blanks the widget's department, and the next save clears it
- **Severity:** Medium
- **Steps:**
  1. Widget department = QA HW Dept Public.
  2. Untick Display in Help Center on that department.
  3. Widget list and detail return the department with name null; the editor shows no department.
  4. Saving the widget stores "All departments".
  5. Re-ticking restores the name, but only if the widget was not saved in between.
- **Expected:** a warning on the department page that widget X uses it, or the widget keeps showing its department as "not shown in the Help Center". It must not change scope silently.

## HW-B4 | Help Widgets | Community is on in the live staging-apps widget while the Help Center's community is off, so the Community tab shows "This is not available"
- **Severity:** Medium
- **Where:** Tavi support (staging apps); Help Center `community_enabled: false`.
- **Actual:** staging Desk › Get help › Community shows "This is not available. It may have moved, or you may need to sign in." Two `…/community…` calls return 404.
- **Expected:** the editor refuses or warns about turning Community on when the Help Center has no community (as it does for Chat), or the widget hides the tab.

## HW-B5 | Help Widgets | Widget chats show the operator only a display name — no email, no workspace
- **Severity:** Medium
- **Actual:**
  - Wonder Travel's chat on the main tenant's Omnichannel shows the visitor as "ndc-staging-owner" only.
  - The `chat-identity` response has `email: null`, and the salesIQ visitor has no email.
  - Nothing tells the operator which workspace the visitor is from (tickets do show a Customer workspace card).
- **Expected:** the operator sees the email and workspace, as the ticket card does (spec H3).

## HW-B6 | Help Widgets | The ticket form names the widget's department while the ticket goes to the workspace's department
- **Severity:** Low
- **Steps:**
  1. On Access › Wonder Travel, set Department = QA HW Dept Public.
  2. Open the widget's ticket form.
- **Actual:** `forms` still lists "Support"; the ticket lands in QA HW Dept Public (#79).
- **Expected:** the form shows the department the ticket will go to.

## HW-B7 | Help Widgets | Allowed domains accept plain http:// sites for JWT sign-in
- **Severity:** Low
- **Actual:** `http://qa.example.com` and `http://127.0.0.1:8787` are saved as allowed origins on a JWT widget.
- **Expected:** https only, with localhost as the only exception (as the hint "such as https://example.com" suggests).

## HW-B8 | Help Widgets | The public widget API echoes any Origin in its CORS headers
- **Severity:** Low
- **Actual:** OPTIONS and POST from `https://evil.example.com` return `Access-Control-Allow-Origin: https://evil.example.com` (the session itself is refused with 404).
- **Expected:** ACAO only for allowed origins.

## HW-B9 | Help Widgets | The namespace-locked message talks about "another widget"
- **Severity:** Low (wording)
- **Actual:** changing the namespace of a widget people signed in with returns "Users have signed in through this namespace, so no other widget may use it." The Security tab already says "Visitors have signed in with this deployment, so it cannot change."
- **Expected:** the same plain message in both places.

## HW-F1 (cross-feature, check before filing) | Assignment | A department routed "Round robin" with no round-robin rule assigns nothing
- **Severity:** Medium
- **Actual:** tickets in QA HW Dept Public and Support stay unassigned on every channel (widget #64–#67, #81; Desk-created control #69/#70) until a round-robin rule exists.
- **Impact:** Support (live) has no rules, so Wonder Travel tickets that match no rule are never assigned.
- **To check:** whether "Round robin" on the department form is meant to work without a rule.

## Not bugs / notes
- **NDC-3389 (row menu clipped)** still reproduces on the last row. It is already filed and open.
- **Slow loading on staging:** "Get help" spins about 30 s before it is ready, and the chat pane needs about 40 s. Recheck after the staging IAM outage of 2 Dec before filing.
- **G6 company tab:** gated by the Help Center setting `colleague_tickets` (off on the live support Help Center). This is a decision for the user, not a bug.
