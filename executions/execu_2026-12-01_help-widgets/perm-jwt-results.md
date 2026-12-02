# Help widgets: Permissions page + JWT mode (2 Dec 2026, NDC-Staging / Wonder Travel)

## A. Permissions (Settings › Security › Permissions, Desk)
Help widget access depends on 4 Desk permissions. Each is a separate checkbox with no link to the others:
`desk:help_center:view` (View Help Center), `desk:help_center:manage` (Manage Help Center),
`desk:help_center:domains` (Manage Help Center Domains), and `iam.support_help.use` (Use Tavi help, under User Administration).
Desk Agent has none of them; Desk Administrator has all of them.

How tested: I created a profile "QA HW Perm Test" (a copy of Desk Agent) and gave it to "Customer Experience Specialists 2" in place of Desk Agent.
For each case I set the permissions on the profile, signed that user in fresh, and checked two things.
API: list widgets, open a widget, save, save allowed domains, create, generate secret, disable, help config, help sign-in token.
UI: the Help widgets list, the Security tab of Test Help Widget, and the "Get help" button.
Afterwards I put Desk Agent back on the user, deleted the profile and the temporary widget, and purged them from the Recycle Bin.

| # | Permissions | API | UI | Result |
|---|---|---|---|---|
| PM-1 | none | every widget call 403; help config enabled=false; help token 403 | "You cannot open help widgets · Ask an administrator for the Help Center view permission."; no Get help | Pass |
| PM-2 | View | list/open 200; save, domains, create, secret, disable 403 | list shows the widget, no "New widget"; editor read-only (radios disabled, no Save, no Add) | Pass |
| PM-3 | View + Manage | everything 200/201 | "New widget", editable editor, Add/Save | Pass |
| PM-4 | View + Manage + Domains | same as PM-3 | same as PM-3 | Pass (note: "Manage Help Center Domains" does not gate a widget's Allowed domains; Manage alone can change them) |
| PM-5 | Use Tavi help only | widget admin 403; help config enabled=true; help token 200 | "Get help" button shown; Help widgets page blocked | Pass |
| PM-6 | Manage without View | list/open 403, but save, domains, create (201), secret, disable all 200 | page blocked ("You cannot open help widgets") | **NDC-3452** |

## B. "Your site signs them in (JWT)"
Widget: Wonder Travel "Test Help Widget", saved as JWT with **no deployment (namespace)** and allowed domains localhost:8789 + 8787.
I generated a secret (it is shown once, so I kept it in a scratch file and deleted the file after).
Host page: `widget-host/qa-host-wt.html` on localhost:8789; `serve.js` signs the tokens.

| # | Check | How | Result |
|---|---|---|---|
| J-1 | Save JWT without a deployment | PUT auth_mode=jwt, namespace empty | 200, Pass |
| J-2 | Access tab only with JWT + deployment | read the tabs after the save | no Access tab (Set up / Install / Security / Appearance / Home cards), Pass |
| J-3 | Sign-in before a secret exists | signed token before Generate | refused `secret_missing`; listed as "No secret generated yet", Pass |
| J-4 | Generate secret | POST jwt-secret | 200, 43 characters, shown once; editor shows "A secret is set · Generated 02/12/2026", Pass |
| J-5 | Valid token | sub qa-jwt-1, email A | signed in, account = email A, name from token, Pass |
| J-6 | No deployment: account follows email | same email, another sub | same account (email A), as the help text says, Pass |
| J-7 | No deployment: same sub, other email | sub qa-jwt-1, email B | separate account (email B), Pass |
| J-8 | Token with no org claim | org removed | signed in, Pass |
| J-9 | Refusals | expired / wrong secret / email_verified=false | 401 expired / bad_signature / email_unverified, Pass |
| J-10 | Refused sign-ins list | Security tab › Recent refused sign-ins | "Not a valid token, or a bad email", "Signed with another secret", "Token expired", "No secret generated yet", Pass |
| J-11 | Host page: guest | AnywareHelp.open() › Tickets | "Sign in to submit a ticket … Sign in · Sign-in opens in a new window on our Help Center" → **NDC-3453** |
| J-12 | Host page: AnywareHelp.login(token) | token from /token | signed in; Tickets shows "No tickets yet" + Submit, Pass |
| J-13 | AnywareHelp.logout() | | back to the guest view, Pass |
| J-14 | login() with a bad token | 'not.a.token' | refused {reason: malformed}, Pass |
| J-15 | Ticket from a JWT visitor | form "Submit a ticket" (Tech) | Wonder Travel ticket #7815, contact = token email, channel web, Open, Pass (note: the submit reply has ticket_number null; ticket_id is set) |
| J-16 | My tickets | widget Tickets list | #7815 listed (relation requester), Pass |

Cleanup: Test Help Widget is back to its baseline (auth anonymous, allowed domains [], namespace null).
I deleted ticket #7815 and contacts qa.jwt.a/b/c/ui/ticket and purged them from the Recycle Bin. The 8789 server is stopped.
**Left on the widget:** the secret generated in J-4. The product cannot remove a current secret (only "retire previous"), and it is not used while the widget is on Help Center accounts.
