# How to test "Your site signs them in (JWT)" by hand

You need: a widget you can change (make a "QA JWT" widget rather than a live one), Node.js, and this folder's `widget-host/serve.js`.

1. **Set the widget to JWT.** Desk › Settings › Self Service › Help widgets › your widget › Security.
   - Choose "Your site signs them in (JWT)".
   - Add `http://localhost:8789` to Allowed domains.
   - Leave Deployment empty for the email-based test; set it to e.g. `qa-jwt` for the sub-based test. Once someone signs in, it cannot change.
   - Save.
2. **Generate the secret.** Security › Secret key › Generate. Copy it. It is shown only once.
3. **Put the secret where the test server reads it.** Make a file holding `{"cur":"<the secret>"}` in the `frame` folder that `serve.js` points to (FR), e.g. `my-jwt-secret.json`. Never commit it.
4. **Make a host page.** Copy `widget-host/qa-host-wt.html` and replace the `<script src=…>` line with the snippet from the widget's Install tab.
5. **Start the server.** In `widget-host`, run `PORT=8789 SECRET_FILE=my-jwt-secret.json node serve.js`, then open `http://localhost:8789/<your page>.html`.
6. **Guest view.** Open the widget › Tickets. Expected: a message to sign in on the site. Today it offers the Help Center window (draft 23).
7. **Sign in.** In the browser console, run:
   `AnywareHelp.login(() => fetch('/token?sub=u1&email=you+1@example.com&name=Test%20One').then(r => r.text()))`
   Expected: the Tickets tab shows your tickets and "Submit a ticket".
8. **Submit a ticket.** It should appear in Desk with the token's email as the contact. It should also appear under the widget's Tickets.
9. **Account matching.**
   - Run login again with the same email and another `sub`. With no Deployment, it is the same account. With a Deployment, it is a new account.
   - Run login with the same `sub` and another email. With no Deployment, it is a new account.
10. **Refusals.** Each of these should be refused and listed under Security › Recent refused sign-ins:
    - `login(() => Promise.resolve('not.a.token'))` → malformed;
    - stop the server, change the secret in the file to any other text, start it again, log in → "Signed with another secret";
    - a token whose `email_verified` is false (edit `serve.js` for this one test) → email not verified.
11. **Log out.** `AnywareHelp.logout()` takes you back to the guest view.
12. **Access tab.** It appears only when the widget is JWT and has a Deployment.
13. **Clean up.**
    - Put the widget back to Help Center accounts, or delete the QA widget.
    - Delete the test tickets and contacts, and empty them from the Recycle Bin.
    - Delete the secret file.
