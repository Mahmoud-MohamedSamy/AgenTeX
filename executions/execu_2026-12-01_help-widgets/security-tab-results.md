# Help widget Security tab — 41 cases (2 Dec 2026)

Widget: Wonder Travel "Test Help Widget" (Help Center accounts) on staging-desk; JWT-only cases on a temporary QA JWT widget in the same Help Center (deleted after). API = staging API calls; UI = Playwright on the staging Desk settings page / host page. Widget and Help Center settings equal the baseline after the run.

| # | Case | Result | How |
|---|---|---|---|
| 1 | New widget defaults to Help Center accounts | Pass | API: created temp widget → auth_mode anonymous, no domains |
| 2 | Switching to JWT shows JWT fields | Pass (note) | UI: clicked JWT → Deployment, Secret key, "Required for JWT" shown; "Recent refused sign-ins" appears only once JWT is saved |
| 3 | Back to Help Center accounts hides JWT fields | Pass | UI: clicked back → Deployment/Secret gone, domains kept |
| 4 | JWT with no domain refused | Pass | API: PUT jwt + [] → 400 "List the websites that sign visitors in." |
| 5 | Help Center accounts sign-in window | Pass (3 Dec) | Temp widget (Help Center accounts, localhost:8788): guest sees "Sign in to submit a ticket"; Sign in opens the WT Help Center sign-in popup; widget waits ("Finish in the sign-in window"); after sign-in with the user's HC account the popup closes by itself and the widget is signed in (team picker, 57 tickets listed). Same popup sign-in also works when the widget is JWT → NDC-3453 confirmed as a bypass |
| 6 | Wrong password / locked / window closed | Partial | API: wrong password → 401 "The email or password is not correct."; lock and window close not run |
| 7 | Empty list → any site | Pass | API: widget session from random-site.example.org and localhost:8787 → 200 |
| 8 | Valid https domain | Pass | API PUT → saved |
| 9 | localhost / IP with port | Pass | API PUT → saved |
| 10 | No scheme / wildcard refused | Pass | API PUT → 400 "Use a website address such as https://example.com." |
| 11 | Path trimmed, duplicate merged | Pass | API PUT → stored as origin, one entry |
| 12 | 10 allowed, 11 refused | Pass | API PUT → 10 saved; 11 → "List at most 10 websites." |
| 13 | IDN to punycode | Pass | API PUT → https://xn--mgbh0fb.example.com |
| 14 | Plain http:// accepted | Fail (NDC-3424) | API PUT http://plain.example.com → saved |
| 15 | Listed domain: other site refused | Pass | API: Test Help Widget origins [localhost:8789] → session from 8787 and random site → 404; restored [] |
| 16 | Listed domain: that site works | Pass | API: session from localhost:8789 → 200 |
| 17 | Remove domain with × | Pass | UI: × removed the chip; list text updated |
| 18 | Add disabled when empty; Enter adds | Pass (finding NDC-3450) | UI: Add disabled empty, enabled with text, Enter added chip. Finding: "qa-bad" becomes https://qa-bad and the server saves it (no real host check) |
| 19 | Refused sites listed | Note | No blocked-domain list exists; JWT refusals show in Recent refused sign-ins (origin_not_allowed); Help Center accounts mode records nothing |
| 20 | Screenshots off removes option | Pass | Earlier C12 (QA widget UI) + API save false on this widget |
| 21 | Screenshots on shows option | Pass | UI host page: "Add a screenshot" in the form |
| 22 | Screenshot picker attaches | Pass | UI host page localhost:8789 (fake media UI): click → "Screenshot 1" added; frame allows display-capture (unlike NDC-3407 in the JWT Help menu) |
| 23 | Toggle saves and reads back | Pass | API: false → read false; true → read true |
| 24 | Namespace 2–40 valid | Pass | API: "ab", 40 chars saved |
| 25 | Invalid namespaces refused | Pass | API: 1, 41, caps, underscore, space → "Use 2 to 40 lowercase letters, digits and hyphens." |
| 26 | Namespace in use refused | Pass (note) | API: uniqueness is per Help Center ("tavi-staging" allowed here); a namespace used by a deleted widget stays reserved |
| 27 | Locked after first sign-in | Pass | API: signed in, then change → 409 |
| 28 | Lock message wording | Fail (NDC-3426) | API message talks about "another widget" |
| 29 | Generate shows secret once | Pass | API: secret in POST only (43 chars); GET shows state "set" only |
| 30 | Rotate with 1–30 days | Pass | API: today/31/past → "Pick a time within the next 30 days."; 30 days → old and new both sign in |
| 31 | Rotate now: old refused | Pass | API: old → bad_signature, new → signed in |
| 32 | Retire old secret | Pass | API: DELETE previous → old → bad_signature |
| 33 | "Save your changes first" | Pass | UI: unsaved change → "Save your changes before you generate a secret" |
| 34 | Secret never in responses | Pass | API: none of 3 secrets in widget/list responses |
| 35 | Reasons listed with email/domain/IP | Pass | API + UI: replayed, expired, bad_signature, malformed listed; UI shows "Not a valid token, or a bad email" |
| 36 | Newest 50 only | Pass | API: 55 more refusals → list 50; UI hint "The newest 50" |
| 37 | Updates without reload | Pass | UI open, refusal sent at 12:24 → top row within 25 s, no reload |
| 38 | Preview label follows edits | Pass | UI: unsaved → "Unsaved changes" + edited preview; Discard → "Saved version" |
| 39 | Preview matches sign-in-to-submit | Pass | UI: preview Tickets tab → "Sign in to submit a ticket" |
| 40 | Unsaved changes: Discard / leave warning | Partial (finding NDC-3449) | UI: Discard works; leaving with "← Help widgets" navigates away with no warning, edits lost |
| 41 | Agent without permission | Pass | API (Desk Agent): list/get/put/secret → 403; UI: "You cannot open help widgets. Ask an administrator for the Help Center view permission." |
