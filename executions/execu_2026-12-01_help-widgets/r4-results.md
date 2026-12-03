# Round 4 (3 Dec 2026): real account, email, account features, contact deletion, browsers
Account: Wonder Travel Help Center account mmohamed@anyware.software (password given in chat, kept only in the scratchpad). Page: user's localhost:8787 test page (Test Help Widget, Help Center accounts).

| # | Check | Result |
|---|---|---|
| M-1 | Sign in through the popup, submit a ticket from the widget | Pass: #7817 "QA HW mail check 3 Dec", Tech, contact mmohamed, channel web |
| M-2 | Agent reply reaches the real inbox | Pass: arrived in the Inbox of mmohamed@anyware.software at 12:14 local, from no-reply@anyware.software, subject "Re: QA HW mail check 3 Dec", with the agent signature (evidence/r4/m9-inbox-email.png) |
| M-3 | Reply shown in the widget | Pass: reply in the ticket view |
| M-4 | In-app notification for the reply (NDC-3442) | Still fails: no unread mark in the list, no notification |
| A-1 | Without Remember me: session survives reload in the same tab | Pass (widget sessionStorage) |
| A-2 | Remember me | Pass: session kept in localStorage (survives closing the browser) |
| A-3 | Widget sign-in also signs in the Help Center site | Pass (same session, "MM" avatar) |
| A-4 | Sign out in the widget → Help Center site | Pass: "Your session ended. Sign in again" |
| A-5 | Sign out on the Help Center site → widget | Pass: "You are signed out on every device"; an open widget asks to sign in at the next action and is signed out after reload |
| A-6 | Forgot your password from the widget popup | Page opens (…/forgot-password?widget=1, link + 6-digit code). Sending needs a CAPTCHA, so not sent (blocked for automation) |
| A-7 | Two-step verification account | Not run: would change the user's account |
| K-1 | Delete the contact of a JWT account (with Deployment) | Account stays active and points at the deleted contact; next sign-in works and creates a new contact. Not filed (site re-vouches each time) |
| K-2 | Same, no Deployment | Same as K-1 |
| B-1..5 | Edge, Firefox, WebKit, Android (Pixel 7), iPhone 13 | All pass: launcher click opens, Home, search "password", article, Sign in popup, sign-in closes popup, widget signed in, no page errors. Phone sizes show the widget full screen |

Cleanup: K3 widgets, accounts, contacts, company records deleted and purged. Ticket #7817 kept until the user confirms the email, then deleted.

## Reply email vs Zoho Desk (3 Dec, Zoho trial portal qaanywarehw, set up with test values with the user's approval)
| | Zoho Desk | TAVI |
|---|---|---|
| Sender | "QA Anyware HW" <support@qaanywarehw.zohodesk.com> (department support address) | no-reply@anyware.software |
| Subject | Re:[## 101 ##] QA HW Zoho mail check 3 Dec (ticket number in subject) | Re: QA HW mail check 3 Dec (no ticket number) |
| Body | Reply text only | Reply text + agent signature (company, phone, address, agent email) |
| Customer replies to the email | Added to ticket #101 as incoming | Added to ticket #7817 as incoming within ~1 min, no duplicate ticket (Pass) |
Notes (not filed): no ticket number in the TAVI subject and a no-reply sender; replies still thread. Evidence: evidence/r4/m9-inbox-email.png, m10-zoho-email-and-reply.png.
Cleanup: TAVI #7817 deleted and purged (contact mmohamed kept, real user); Zoho #101 + contact "Mohamed (QA HW)" trashed and purged; credential files removed from the scratchpad. Zoho portal qaanywarehw left as set up (Zoho's sample ticket #100 untouched).
