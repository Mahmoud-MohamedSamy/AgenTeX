// Builds report.html for the 8 Dec Android retest from the rows below; thumbnails link to ../shots
const fs = require('fs'), path = require('path');
const RUN = path.join(__dirname, '..');
const R = [
 ['NDC-3139','Records: wrong list/header title (Calls, Services)','PASS','Call card + header show "QA Android call" (not 05:00). Service card + header show "QA Android Service" (not Visa).',['a3139-call-saved','a3139-call-header','a3139-service-list','a3139-service-header']],
 ['NDC-3140','Log out: no confirm, "session revoked"','PASS','Log out asks "Log out? You will need to sign in again". 2/2 logouts: sign-in screen clean. 31 min in background (12:14 to 12:46): still signed in, no "revoked". Not checked: wording when a session really expires (it did not expire in 31 min).',['a3140-settings','a3140-logout-tap','a3140-signin-after-logout','a3140-after-31min']],
 ['NDC-3141','Validation messages stay; Branch no *','PASS (note)','Branch has *. Branch, Full Name and Email errors clear as soon as the field is fixed. Small leftover: top banner "Fix N invalid field(s)" stays until Save is tapped again.',['a3141-save-empty','a3141-branch-picked','a3141-bad-email','a3141-email-cleared','a3141-banner-after-fix']],
 ['NDC-3142','Font/display size change restarts app','PASS','Create Lead with "CfgTest" typed: font 1.3x and display size 520 dpi, form and text kept, no restart. Cancel now asks "Discard changes?".',['a3142-before','a3142-after-font','a3142-after-display']],
 ['NDC-3143','Slow network: saved shown as failed','PARTIAL','GSM speed + GPRS delay, 3 saves. Edit 1 saved in 9 s. Edit 2 waited ~4 min, then "The server is taking too long to answer. Your changes are kept, tap Save again" although the save HAD reached the server (Company = QA Co Web3). Create saved in 8 s, no duplicate. The "You\'re offline" page no longer replaces the form; the Leads list showed it after the network came back until Retry.',['a3143-saved','a3143-saved2','a3143-create-slow','a3143-leads-list']],
 ['NDC-3144','Offline page replaces form, edit lost','PASS','Airplane mode + Save: at once "No connection. Your changes are kept here". Airplane off, form kept 2 min, Save worked (QA Android task v2).',['a3144-airplane-save','a3144-after-90s','a3144-saved']],
 ['NDC-3145','Text fields have no screen-reader label','PASS','Every text box has an accessible name (Create Customers 5/5, Create Call, Create Lead), e.g. "Subject", "Call Duration, required".',[]],
 ['NDC-3146','Big file stays on "Uploading…"','PASS','25 MB PDF: "File is too large (max 16 MB)." at once. .exe: "This file type can\'t be uploaded (.exe)."',['a3146-after-pick','a3146-exe']],
 ['NDC-3147','Arabic: English screens flipped RTL','PASS','App language Arabic: app text translated and the whole layout is RTL, top bar included. Field and module names stay English (CRM setup data).',['a3147-modules-ar','a3147-leads-ar','a3147-edit-ar']],
 ['NDC-3148','Keyboard has no Next key','PASS','Create Call and Create Customer: action key is Next and moves to the next box; last box (Other Country) shows Done.',['a3148-kbd-duration','a3148-customer-kbd','a3148-last-field']],
 ['NDC-3149','Recent apps shows data; debug parts in build','FAIL','Still: Recent apps preview shows the customer record (no secure flag, screenshots allowed); dev link scheme exp+zivo-crm-mobile still in the app. Fixed: debug PreviewActivity gone; record-audio and draw-over-apps permissions gone. Location permissions still listed.',['a3149-record','a3149-recents']],
 ['NDC-3074','Opens newest layout, not Default','PASS','Leads opens with its records. This account has no layout picker (one layout).',['a-leads-list']],
 ['NDC-3075','Related To picker / link','PARTIAL','Call Related To picker lists names; saved call shows "QA Android Lead". Tapping the Related To chip does nothing (same as iOS).',['a3075-picker','a3075-call-related','a3075-call-link-tap']],
 ['NDC-3078','Attachments / File-Image fields','PASS','Attachment: name + size, tap opens it in Chrome (right 397 B file). File field: link + size. Image field: thumbnail, tap opens a full-screen preview. Side note: Chrome marks the attachment link "not secure".',['a3078-pdf-added','a3078-record-docs','a3078-image-open']],
 ['NDC-3079','Edit and ⋮ buttons mixed','PASS','Edit and ⋮ are two separate round buttons with a gap.',['a-lead-record-bottom']],
 ['NDC-3092','Name order reversed','PASS (n/a)','NDC lead layout has no First Name; title = Full Name as typed ("Ahmed Hegazy").',['a3092-fullname']],
 ['NDC-3093','Visit Summary on Create/Edit','PASS','No Visit Summary section on Create Lead or Edit Lead.',[]],
 ['NDC-3094','Owner picker has no email','PASS','Lead Owner picker shows name + email for each user.',['a3094-owner-picker']],
 ['NDC-3125','Layout rule actions do not run','FAIL (check)','Create Lead, Branch = Bani Suef: no message or warning, Salutation empty, Mobile not set or required. On iOS (same field order) all of these run. Caveat: this account has no layout picker, so it is not proven that it uses the Standard layout (the rule is set only on Standard). Please confirm the account\'s layout in the web.',['a3125-android-create']],
 ['NDC-3127','No notes / attachments / activities','PASS','Lead page: Notes (add works), Activities (New task/call/meeting), Attachments (Add file works). See new finding N1.',['a3127-note-added','a3127-lead-activities']],
 ['NDC-3128','No notifications','FAIL','No notifications screen or bell (Reminders tab only). No notification permission, no push messaging, no notification channels; overdue reminder gave no phone notification.',['a3128-reminders']],
 ['NDC-3377','No Notes on Tasks / Agency','PASS','Task page: Notes, add works. Agency page: Notes section with Add note.',['a3377-task-note-added','a3377-agency-notes']],
];
const N = [
 ['N1','New task from a lead fills Related To with an ID','Lead › Activities › New task: Related To shows "3885a01f" instead of the lead name. Saved task shows Related To "3885a01f" and the lead stays "Activities (0)". New call from the same lead fills "Lead / QA Android Lead" correctly.',['a3127-new-task-form','a3075-related-before-tap','a3127-activity-reopen','a3127-new-call-prefill']],
 ['N2','Attachment link marked "not secure" in Chrome','Tapping a record attachment opens a signed file link in Chrome; the address bar shows "Your connection to this site is not secure". The file downloads correctly. Needs a dev check of the link scheme.',['a3078-pdf-chrome']],
];
const col = r => /^PASS/.test(r) ? '#1f9d45' : /^PARTIAL/.test(r) ? '#c77700' : '#d92d20';
const thumbs = l => l.map(s => `<a href="../shots/${s}.png" target=_blank><img src="../shots/${s}.png" loading=lazy></a>`).join('');
const cnt = k => R.filter(r => r[2].startsWith(k)).length;
const html = `<!DOCTYPE html><html><head><meta charset=utf-8><title>Android retest 8 Dec 2026</title><style>
body{font:14px/1.45 Segoe UI,Arial;margin:24px;color:#111;max-width:1400px}h1{font-size:22px;margin:0 0 4px}.sub{color:#555;margin-bottom:16px}
.k{display:inline-block;padding:6px 12px;border-radius:8px;margin-right:8px;color:#fff;font-weight:600}
table{border-collapse:collapse;width:100%;margin-top:12px}td,th{border-bottom:1px solid #e5e5e5;padding:8px;vertical-align:top;text-align:left}th{background:#f6f6f6}
.r{font-weight:700;white-space:nowrap}img{height:150px;margin:2px 4px 2px 0;border:1px solid #ddd;border-radius:4px}td.t{min-width:330px}
</style></head><body><h1>Tavi CRM Android retest, 8 Dec 2026</h1>
<div class=sub>Build 1.0.1 (code 9) installed from Google Play · emulator Android 14 · NDC backend (ndc-crm.anyware.software) · tested by Claude for Mahmoud Mohamed · nothing posted to Plane yet</div>
<span class=k style="background:#1f9d45">PASS ${cnt('PASS')}</span><span class=k style="background:#c77700">PARTIAL ${cnt('PARTIAL')}</span><span class=k style="background:#d92d20">FAIL ${cnt('FAIL')}</span>
<table><tr><th>Ticket</th><th>Issue</th><th>Result</th><th>What I saw</th><th>Screenshots (click to open)</th></tr>
${R.map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td class=r style="color:${col(r[2])}">${r[2]}</td><td>${r[3]}</td><td class=t>${thumbs(r[4])}</td></tr>`).join('')}
</table><h2 style="font-size:18px;margin-top:28px">New findings (not filed)</h2><table><tr><th>#</th><th>Finding</th><th>Details</th><th>Screenshots</th></tr>
${N.map(n => `<tr><td><b>${n[0]}</b></td><td>${n[1]}</td><td>${n[2]}</td><td class=t>${thumbs(n[3])}</td></tr>`).join('')}</table>
<h2 style="font-size:18px;margin-top:28px">Test data and cleanup</h2><p>Created and then deleted in the app (8 Dec ~12:05): leads "QA Android Lead" and "QA Slow Create", call "QA Android call", service "QA Android Service", task "QA Android task v2" (with 2 notes). They sit in the CRM recycle bin (not purged). Emulator test files in Download/Photos still to remove.</p>
</body></html>`;
fs.writeFileSync(path.join(RUN, 'report', 'report.html'), html);
const missing = [...R, ...N].flatMap(r => r[r.length - 1]).filter(s => !fs.existsSync(path.join(RUN, 'shots', s + '.png')));
console.log('written; missing shots:', missing.join(', ') || 'none');
