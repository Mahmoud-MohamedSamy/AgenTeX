const fs=require('fs'),path=require('path');const RUN=path.join(__dirname,'..');
const ENV='NDC-Staging apps (staging-crm/desk/omnichannel/analytics/archive.taviportal.com, tenant NDC-Staging) and the live Tavi support desk (desk.anyware.software); Edge + API; accounts: ndc-staging-owner (Owner) and the live desk owner';
const T=[
{ticket:'NDC-3189',id:'995c5d11-cc45-46d6-a8e2-b72a27cde0df',name:'Guided help 1: article suggestions on ticket forms',verdict:'PASS',action:'Done',image:'NDC-3189-retest-PASS.png',
 method:'Manual browser (Edge) + API. Test articles "QA RT 3189 …" (signed-in users only on live).',
 checked:[
 'Setting off/on (01): off → no suggestion list on the Help Center and widget forms; on → list shows. NDC-Staging pass; live pass (checked by QA).',
 'Matching (02, 03): up to 5 rows with title + summary; re-ranks when the description is typed; long questions match on words.',
 'Arabic (04): spelling variants (تغيير/تغير, الجوال/الجواله) all find the article; a dialect phrase finds nothing.',
 'Audience (05): signed-in-only article hidden from guests, shown when signed in (live). No second department on live to test department filtering.',
 'Open a suggestion (06): opens in place (Help Center side panel, 360 px sheet, widget overlay) with "Back to your ticket"; typed values kept.',
 'Widget form (07): suggestions on the widget ticket form.',
 'Rate limit (08): 429 after about 228–240 calls (Retry-After 2 live / 30 staging); search and ticket submit keep working (ticket #125 on live).',
 'Search counting (09): suggestion calls are not counted; a real search is (416 → 417 live, 48 → 49 staging).',
 'Layout (10): EN and AR (right to left), 1280 px and 360 px, no sideways scroll. Dark mode checked on NDC-Staging only.'],still:[]},
{ticket:'NDC-3194',id:'304313e2-ed40-4fb1-99ee-56dcd83b50cc',name:'In-app support 6: accounts keyed by deployment, tenant and user',verdict:'FAIL',action:'Bug',image:'NDC-3194-retest-FAIL.png',
 method:'API with signed widget tokens, using a temporary "QA RT 3194 widget" (namespace qa-rt-3194) on each desk.',
 checked:[
 '01: two app users with the same email get two separate Help Center accounts in the namespace and two marked contacts; tickets stay separate. Pass on both.',
 '02: user B cannot read, reply to or close user A\’s ticket (404); lists show own tickets only. Pass on both.',
 '03: guest, email and web form tickets do not join a namespaced account. Pass on NDC-Staging; not run on live (needs the live guest settings changed or a real mailbox).',
 '04: merging a marked contact is refused (409 marked_record_merge). Pass on both.',
 '05: a ticket the user is only CC\’d on is hidden from their list and opens 404. Pass on both.',
 '06: a namespaced account cannot sign in with a password (401); forgot password needs captcha (422); an invitation creates a separate account. Pass on both.',
 '07: the org claim shows as account "QA RT Co (qa-rt-3194)" and "… · 93338b5b340e". Pass on both.',
 '08: org admin sees colleagues\’ tickets. Pass on NDC-Staging; not run on live (colleague tickets is off on the live Help Center).',
 '09: namespace is locked once used (409), bad formats and an 11th origin are refused (400). Pass on both.',
 'Observation: the live desk accepts tokens that carry the ws claim; the NDC-Staging desk refuses them as malformed.'],
 still:['10: when the app sends the user’s name as one field (name "QA RT Single Two"), the Help Center account keeps it whole as the last name, but the Desk contact splits it at the last space (first "QA RT Single", last "Two"). Expected: the contact stores the same as the Help Center account, with no guessed split (a split at the last space breaks compound family names such as "Mohamed Abdel Rahman"). Seen on NDC-Staging #8092 and live #124.','Please also confirm the apps send first name and last name as separate token fields (given_name / family_name): the token captured from the NDC-Staging apps had a last-name field and no first-name field.']},
{ticket:'NDC-3195',id:'ba1b6725-b5b8-4578-8a5a-8571ba409ef7',name:'In-app support 7: a Help menu in the Tavi apps',verdict:'FAIL',action:'Bug',image:'NDC-3195-retest-FAIL.png',
 method:'Manual browser (Edge) on the NDC-Staging apps + API. Production *.taviportal.com apps not checked (no working account).',
 checked:[
 '01: Help → Get help opens the widget with the "Opening help…" spinner, signed in, on the guided home, header "Help · <app>", in CRM, Desk, Omnichannel, Analytics and Archive; CRM keeps Keyboard shortcuts. Vault and Social not checked (no signed-in access).',
 '02: help token lives 300 s with a jti; a second use is refused (replayed); an unused token is refused after 11 minutes (expired).',
 '03: no signing secret in the token response, support config, widget session or loader script.',
 '05: loader blocked → "Help can\’t load right now" + Try again; Try again opens the widget without a page reload.',
 '06: 40 token requests → 429 after 28 with Retry-After 60; the app keeps working.',
 '08: secret rotation with a 1-day overlap works (old and new both sign in, old refused after retire) on NDC-Staging and live. A 31-day overlap is refused, but the message is vague: "The widget is not valid."',
 '09: app in Arabic → widget right to left, lang ar, Arabic greeting.',
 '10: at 360 px Get help is in the More menu and a floating "?"; the widget opens with no sideways scroll (CRM, Desk, Omnichannel).',
 '04 (needs a decision): on the live desk (desk.anyware.software, not on the widget\’s origin list) the Help button is not shown and no token is requested; the spec says a greyed "Get help" with "Help isn\’t available on this page". No unlisted staging app could be signed in.',
 '07: not run (no read-only tenant or integration client).'],
 still:['01: after closing the widget, a round "?" launcher bubble stays at the bottom right of the app. Expected: the floating launcher stays hidden and Help is reopened from the app menu.']},
{ticket:'NDC-3197',id:'9a1ab62d-13e9-4b4e-bc2d-15acc7de05b0',name:'In-app support 8: ticket context and opt-in diagnostics',verdict:'FAIL',action:'Bug',image:'NDC-3197-retest-FAIL.png',
 method:'Manual browser (Edge) on the NDC-Staging apps; tickets land on the live support desk (#126, #127, #128). Production apps not checked (no working account).',
 checked:[
 '01: the ticket carries the page, app version and last 10 request ids, and the signed workspace (Wonder Travel, Owner) comes from the token. The two context cards in the Desk ticket view were not checked yet.',
 '02: query string and #fragment are dropped ("/?q=secret123#partX" → "/", "/hq?q=…" → "/hq").',
 '03: a page that fakes tenant, company, app and page (#128) cannot change the signed workspace, role or user.',
 '05 (list part): uncaught errors and unhandled rejections are listed, each can be removed, and nothing is uploaded before Submit.',
 '06: nothing is uploaded before Submit.',
 '08: tickets from Tickets → Submit a ticket (outside guided help) still carry the context.',
 '09: with screenshots switched off for one workspace, "Add a screenshot" is hidden and page errors are still offered.'],
 still:[
 '05: with a page error kept, page-errors.txt uploads, then every submit gets 503 HELP_CENTER_UNAVAILABLE (reason: scanning). The widget retries 7 times in about 50 s, then shows "Something went wrong. Try again." No ticket is filed (3 of 3 runs). The same form with no page errors is filed. Related: NDC-3613.',
 '07: when an attachment fails, the widget shows "Couldn\’t attach · Retry" and "Something couldn\’t be attached. Retry it, or remove it and submit without it." and does not file the ticket. Expected: a failed upload never blocks submit.',
 '04: "Add a screenshot" does nothing; console: "Permissions policy violation: display-capture is not allowed in this document" (open bug NDC-3407).']}];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const label={PASS:'Retest PASS',FAIL:'Retest FAIL',DECISION:'Retest — needs a decision'};
for(const t of T){
 t.comment_text=`${label[t.verdict]} — 09 Dec 2026\nEnvironment: ${ENV}\nMethod: ${t.method}\n\nChecked:\n${t.checked.map(c=>'- '+c).join('\n')}\n${t.still.length?`\n${t.verdict==='DECISION'?'Open':'Still failing'}:\n${t.still.map(c=>'- '+c).join('\n')}\n`:''}\nEvidence: ${t.image} (attached)`;
 t.comment_html=`<p><strong>${label[t.verdict]} — 09 Dec 2026</strong></p><p><strong>Environment:</strong> ${esc(ENV)}</p><p><strong>Method:</strong> ${esc(t.method)}</p><p><strong>Checked:</strong></p><ul>${t.checked.map(c=>`<li><p>${esc(c)}</p></li>`).join('')}</ul>`+(t.still.length?`<p><strong>${t.verdict==='DECISION'?'Open':'Still failing'}:</strong></p><ul>${t.still.map(c=>`<li><p>${esc(c)}</p></li>`).join('')}</ul>`:'')+`<p><strong>Evidence:</strong> ${esc(t.image)} (attached)</p>`;}
fs.writeFileSync(path.join(RUN,'plane-draft.json'),JSON.stringify(T,null,1));
const col={PASS:'#16a34a',FAIL:'#dc2626',DECISION:'#7c3aed'};
const img=f=>'data:image/png;base64,'+fs.readFileSync(path.join(RUN,'screenshots/annotated',f)).toString('base64');
const html=`<!doctype html><html><head><meta charset="utf-8"><title>Plane draft — retest r30 (9 Dec 2026)</title><style>body{font:15px/1.5 "Segoe UI",sans-serif;max-width:1100px;margin:24px auto;padding:0 20px;color:#111827}h1{font-size:22px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #d1d5db;padding:8px;text-align:left;vertical-align:top}.pill{color:#fff;font-weight:700;padding:2px 10px;border-radius:10px;font-size:12px}.card{border:1px solid #d1d5db;border-radius:8px;padding:16px 20px;margin:20px 0}.c{background:#f9fafb;border-left:4px solid #6b7280;padding:4px 16px}img{width:100%;border:1px solid #d1d5db;margin-top:8px}.note{background:#fef3c7;padding:10px 14px;border-radius:6px}</style></head><body>
<h1>Plane draft — retest round 30 · MahmoudMohamed · 9 Dec 2026</h1>
<p class="note">Nothing has been posted. On your OK each ticket gets the comment below exactly as written, the state change in the table, and its evidence image attached. 3199, 3191, 3192, 3193 are not in this draft (not tested this round).</p>
<table><tr><th>Ticket</th><th>Title</th><th>Verdict</th><th>Plane action</th></tr>${T.map(t=>`<tr><td>${t.ticket}</td><td>${esc(t.name)}</td><td><span class="pill" style="background:${col[t.verdict]}">${t.verdict}</span></td><td>${esc(t.action==='Done'?'Ready For Test → Done + comment + image':t.action==='Bug'?'Ready For Test → Bug + comment + image':t.action+' + image')}</td></tr>`).join('')}</table>
${T.map(t=>`<div class="card"><h2>${t.ticket} · ${esc(t.name)} <span class="pill" style="background:${col[t.verdict]}">${t.verdict}</span></h2><p><strong>Action:</strong> ${esc(t.action)}</p><p><strong>Comment:</strong></p><div class="c">${t.comment_html}</div><p><strong>Attachment:</strong> ${t.image}</p><img src="${img(t.image)}"></div>`).join('')}
<div class="card"><h2>After posting: cleanup (once, end of round)</h2><ul><li>Live desk: QA RT 3194 widget, tickets #120–#128, QA RT contacts/accounts, Help Center accounts (namespace qa-rt-3194 + invited), 2 QA RT 3189 articles, bin purge.</li><li>NDC-Staging: QA RT 3194 widget, tickets #8013–#8017 and #8092, QA RT contacts/accounts/Help Center accounts, 7 QA RT 3189 articles.</li><li>Local: widget secrets, saved sign-in states and credential files in the scratchpad/temp folders.</li></ul></div></body></html>`;
fs.writeFileSync(path.join(RUN,'plane-draft.html'),html);console.log('ok',T.map(t=>t.ticket+' '+t.comment_text.length).join(', '));
