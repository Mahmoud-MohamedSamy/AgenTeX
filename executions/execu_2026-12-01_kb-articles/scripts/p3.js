const S = JSON.parse(fs.readFileSync(RUN + '/out/state.json', 'utf8')); const o = { steps: [] };
const save = () => fs.writeFileSync(RUN + '/out/state.json', JSON.stringify(S, null, 1));
const sec = async (cid, name, key) => { if (S[key]) return S[key]; const r = await api.O('POST', '/desk/kb/categories/sections', { category_id: cid, name }); o.steps.push(key + ' ' + E(r)); if (r.j?.data?.id) { S[key] = r.j.data.id; ledger(`KB section "${name}" ${r.j.data.id}`); save(); } return S[key]; };
// Category 1 (Tech)
await sec(S.cat1, 'Devices & Network', 'sec2');
// Category 2 (QA NDC Technical Support)
if (!S.cat2) { const c = await api.O('POST', '/desk/kb/categories', { name: 'Booking Systems & Customer Tech Support', description: 'Help with booking documents, confirmation emails and using the customer portal, from the Technical Support team.', department_id: 'e9215eee-a4ff-4750-a7dc-88f8b420c323', hidden_from_help_center: false });
  o.steps.push('cat2 ' + E(c)); if (c.j?.data?.id) { S.cat2 = c.j.data.id; ledger('KB category "Booking Systems & Customer Tech Support" ' + S.cat2); save(); } }
await sec(S.cat2, 'Bookings & Documents', 'sec3'); await sec(S.cat2, 'Portal & Browser', 'sec4');

const A = [
 { k: 'a1', cat: 'cat1', sec: 'sec1', vis: 'all_users', title: 'How to reset your portal password', tags: ['password', 'sign in', 'login', 'account'],
   summary: 'Forgot your password or locked out? Reset it yourself in under two minutes.',
   body: `<p>If you cannot remember your password, you can set a new one yourself. You do not need to contact support.</p>
<h2>Reset your password</h2><ol><li>Open the sign-in page and click <strong>Forgot password?</strong></li><li>Enter the email address you use for your account and click <strong>Send reset link</strong>.</li><li>Open the email we send you and click the reset link. The link works for 30 minutes.</li><li>Type a new password twice and click <strong>Save</strong>.</li><li>Sign in with the new password.</li></ol>
<h2>Password rules</h2><ul><li>At least 8 characters.</li><li>At least one capital letter, one small letter and one number.</li><li>Do not reuse one of your last 3 passwords.</li></ul>
<h2>Did not get the email?</h2><ul><li>Check your <strong>Spam</strong> or <strong>Junk</strong> folder.</li><li>Make sure you typed the same email address you registered with.</li><li>Wait 5 minutes before you ask for another link. Only the newest link works.</li></ul>
<h2>Account locked</h2><p>After 5 wrong passwords your account is locked for 15 minutes. Wait, then try again or reset your password. If it is still locked, submit a ticket and choose the <strong>Tech</strong> department.</p>` },
 { k: 'a2', cat: 'cat1', sec: 'sec1', vis: 'registered_users', title: 'Turn on two-step verification for your account', tags: ['2fa', 'two-step', 'security', 'authenticator'],
   summary: 'Protect your account with a code from an authenticator app. For signed-in users.',
   body: `<p>Two-step verification asks for a 6-digit code from your phone after your password. Even if someone learns your password, they cannot sign in without your phone.</p>
<h2>Before you start</h2><p>Install an authenticator app on your phone, for example Google Authenticator or Microsoft Authenticator.</p>
<h2>Turn it on</h2><ol><li>Sign in and open <strong>My Profile</strong> &gt; <strong>Security</strong>.</li><li>Click <strong>Turn on two-step verification</strong>.</li><li>Scan the QR code with your authenticator app.</li><li>Type the 6-digit code from the app and click <strong>Verify</strong>.</li><li>Save the recovery codes in a safe place. Each code works once.</li></ol>
<h2>Lost your phone?</h2><p>Sign in with one of your recovery codes, then turn two-step verification off and on again with your new phone. If you have no recovery codes left, submit a ticket to the <strong>Tech</strong> department. We will confirm your identity before we reset it.</p>` },
 { k: 'a3', cat: 'cat1', sec: 'sec2', vis: 'all_users', title: 'Fix Wi-Fi and VPN connection problems', tags: ['wifi', 'vpn', 'network', 'internet', 'connection'],
   summary: 'Step-by-step checks when you cannot connect to the internet or the office VPN.',
   body: `<p>Try these steps in order. Most connection problems are fixed by the first three.</p>
<h2>Wi-Fi</h2><ol><li>Turn Wi-Fi off and on again on your device.</li><li>Restart your router: unplug it, wait 30 seconds, plug it back in, then wait 2 minutes.</li><li>Forget the network on your device and join it again with the password.</li><li>Move closer to the router, or try a cable connection.</li><li>Open another website. If no website opens, the problem is your internet line. Call your internet provider.</li></ol>
<h2>VPN</h2><ol><li>Check that the internet works first (see above).</li><li>Close the VPN app completely and open it again.</li><li>Check the date and time on your computer. A wrong clock makes the VPN refuse to connect.</li><li>Sign out of the VPN app and sign in again.</li><li>If you see "authentication failed", reset your password first (see <em>How to reset your portal password</em>).</li></ol>
<h2>Still not working?</h2><p>Submit a ticket to the <strong>Tech</strong> department. Include a screenshot of the error, your device (Windows, Mac, phone) and the time it happened.</p>` },
 { k: 'a4', cat: 'cat2', sec: 'sec3', vis: 'all_users', title: 'Download or print your e-ticket and itinerary', tags: ['e-ticket', 'itinerary', 'print', 'booking', 'pdf'],
   summary: 'Get a PDF copy of your e-ticket or itinerary to print or show at the airport.',
   body: `<p>You can download your e-ticket and itinerary at any time after your booking is confirmed.</p>
<h2>From the booking email</h2><ol><li>Open your booking confirmation email.</li><li>Click <strong>View booking</strong>.</li><li>Click <strong>Download e-ticket (PDF)</strong>.</li></ol>
<h2>From the customer portal</h2><ol><li>Sign in and open <strong>My Bookings</strong>.</li><li>Open the booking. Search by booking reference (6 letters/numbers, for example <code>K7XQ2B</code>).</li><li>Click <strong>Documents</strong> and choose <strong>E-ticket</strong> or <strong>Itinerary</strong>.</li><li>Click <strong>Download</strong> or <strong>Print</strong>.</li></ol>
<h2>Good to know</h2><ul><li>Check that the passenger names match the passports exactly.</li><li>The e-ticket number has 13 digits. The airline may ask for it at check-in.</li><li>If the PDF does not open, see <em>Clear your browser cache when a page will not load</em>.</li></ul>
<p>If a document is missing or a name is wrong, submit a ticket to <strong>Technical Support</strong> with your booking reference.</p>` },
 { k: 'a5', cat: 'cat2', sec: 'sec3', vis: 'all_users', title: "Why didn't I get my booking confirmation email?", tags: ['email', 'confirmation', 'booking', 'spam'],
   summary: 'Confirmation emails usually arrive within 15 minutes. Here is what to check if yours did not.',
   body: `<p>We send the confirmation email as soon as the booking is ticketed. This normally takes up to <strong>15 minutes</strong>, and up to 2 hours at busy times.</p>
<h2>Check these first</h2><ul><li>Look in your <strong>Spam</strong>, <strong>Junk</strong> and <strong>Promotions</strong> folders.</li><li>Search your mailbox for your booking reference.</li><li>Check the email address on the booking. A small typo sends the email somewhere else.</li><li>Company mailboxes sometimes block emails with attachments. Ask your IT team, or use a personal email.</li></ul>
<h2>Get the documents without the email</h2><p>Sign in to the customer portal and open <strong>My Bookings</strong>. All your documents are there (see <em>Download or print your e-ticket and itinerary</em>).</p>
<h2>Ask us to resend it</h2><p>Submit a ticket to <strong>Technical Support</strong> with your booking reference and the email address you want to use. We resend it within one working day.</p>` },
 { k: 'a6', cat: 'cat2', sec: 'sec4', vis: 'all_users', title: 'Clear your browser cache when a page will not load', tags: ['browser', 'cache', 'cookies', 'chrome', 'edge', 'safari'],
   summary: 'A blank page, old data or a spinning loader is often fixed by clearing the cache.',
   body: `<p>Your browser keeps copies of pages to load them faster. Sometimes an old copy breaks the page. Clearing the cache fixes it. You will need to sign in again afterwards.</p>
<h2>Quick test first</h2><p>Open the page in a private window (<strong>Ctrl+Shift+N</strong> in Chrome and Edge, <strong>Cmd+Shift+N</strong> in Safari). If it works there, clear the cache.</p>
<h2>Chrome</h2><ol><li>Press <strong>Ctrl+Shift+Delete</strong> (Mac: <strong>Cmd+Shift+Delete</strong>).</li><li>Time range: <strong>All time</strong>.</li><li>Tick <strong>Cookies</strong> and <strong>Cached images and files</strong>.</li><li>Click <strong>Delete data</strong>.</li></ol>
<h2>Edge</h2><ol><li>Press <strong>Ctrl+Shift+Delete</strong>.</li><li>Time range: <strong>All time</strong>, tick <strong>Cookies</strong> and <strong>Cached images and files</strong>.</li><li>Click <strong>Clear now</strong>.</li></ol>
<h2>Safari (Mac and iPhone)</h2><ul><li>Mac: <strong>Safari</strong> &gt; <strong>Settings</strong> &gt; <strong>Privacy</strong> &gt; <strong>Manage Website Data</strong> &gt; <strong>Remove All</strong>.</li><li>iPhone: <strong>Settings</strong> &gt; <strong>Safari</strong> &gt; <strong>Clear History and Website Data</strong>.</li></ul>
<p>Still broken? Submit a ticket to <strong>Technical Support</strong> with your browser name and a screenshot.</p>` },
];
o.articles = {};
for (const a of A) {
  if (!S[a.k]) { const r = await api.O('POST', '/desk/kb/articles', { title: a.title, body_html: a.body, summary: a.summary, category_id: S[a.cat], section_id: S[a.sec], visibility: a.vis, tags: a.tags });
    if (!r.j?.data?.id) { o.articles[a.k] = 'create ' + E(r); continue; } S[a.k] = r.j.data.id; ledger(`KB article "${a.title}" ${S[a.k]}`); save(); }
  const p = await api.O('POST', `/desk/kb/articles/${S[a.k]}/publish`, {}); const g = (await api.O('GET', `/desk/kb/articles/${S[a.k]}`)).j?.data || {};
  o.articles[a.k] = `publish ${E(p)} → ${g.status} ${g.visibility} #${g.article_number} /${g.slug}`;
}
return o;
