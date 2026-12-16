const fs = require('fs');
const path = require('path');
const P = path.resolve(__dirname, '../../..');
const srcPath = path.join(P, 'docs/zoho-survey/zoho-survey-test-plan.html');
const outPath = path.join(P, 'docs/zoho-survey/zoho-survey-test-plan-v3.html');
let html = fs.readFileSync(srcPath, 'utf8');

const grab = (name) => {
  const m = html.match(new RegExp('const ' + name + ' = (?:new Set\\()?([\\s\\S]*?)(?:\\))?;\\n'));
  return Function('return (' + m[1] + ')')();
};
let C = grab('C');
const oldNew = new Set(grab('NEWIDS'));
const TK = grab('TK');
const PH = grab('PH');
const AREA = grab('AREA');
const oldIds = new Set(C.map(c => c[0]));

// 1) Edits to existing cases: Zoho KB primary expected result, TAVI PRD difference bracketed.
const edits = {
  'SL-02': ['Blocked: Create survey stays disabled until a non-blank name is entered (whitespace-only "   " also blocked); nothing created. Zoho KB shows "Don\'t forget to name your survey".'],
  'CP-02': ['Editor opens on the new draft. Zoho KB requires name ("Don\'t forget to name your survey") and optional category. [TAVI PRD difference: Create dialog has Name, Category and Description; tags are added after creation via the row menu.]'],
  'CR-02': ['Zoho KB Quick editor: question line followed by its choice lines creates Multiple Choice (One Answer); a standalone line creates Short Answer. [Build syntax: one blank line between questions; TWO blank lines between matrix rows and columns.]'],
  'CP-05': ['Zoho KB Import uploads a .docx / .doc / .txt file. [TAVI build: paste-text Quick editor works; .docx/.xlsx upload is "Coming soon".]'],
  'QT-21': ['Zoho KB Short Answer validates with predefined regex, contains, length or custom regex plus a custom error message. [TAVI build today: min/max characters + custom message only; regex/contains missing — tracked in gap list.]'],
  'QT-02': ['Zoho KB MC display formats: vertical 1/2/3 columns and horizontal; stacks on mobile. [TAVI build today: only "One below another" — missing.]'],
  'QT-04': ['Zoho KB exclusive choice ("None of the above") clears and disables the other options. [TAVI build today: not offered.]'],
  'QS-06': ['Zoho KB Predefined Choices (countries, ages, etc.) inserts an editable list. [TAVI build today: not offered.]'],
  'LG-02': ['Zoho KB Page Skip Logic sends respondents to a specific later page, End Page, or Disqualification Page. [TAVI build today: only next page / end / disqualify; jump-to-page not built.]'],
  'ED-08': ['Zoho KB logic sources: earlier questions, custom variables, scores and collector. [TAVI build today: earlier questions only; variables/score/collector marked "arrive with later tasks".]'],
  'LS-03': ['Zoho KB rows show name, modified/created dates and response count; drafts show Publish. [TAVI build today: drafts show "0 Responses" without a Publish button.]'],
  'RB-01': ['Zoho KB: deleting moves the survey straight to a Trashed filter in the list with no confirm and no expiry. [TAVI PRD difference: NDC-3588 asks for Settings → Recycle Bin, 60-day retention and "Expires in N days"; build today matches Zoho\'s inline Trash.]'],
  'ED-13': ['Zoho KB Themes uses Reset / Save and Apply. [TAVI build: Preview banner ("Respondents still see the saved theme") with Discard / Apply theme — verified working.]'],
  'ED-15': ['Zoho KB translates via Google Translate or spreadsheet download/upload. [TAVI PRD: manual side-by-side table with % complete; build works (Arabic 9% verified); Excel/AI buttons disabled.]'],
  'AL-08': ['Zoho KB retains the latest 1 year (365 days) of history. [TAVI PRD NDC-3588: 12 months; build banner wrongly says "last three years" — defect D5.]'],
  'RT-10': ['Preview opens without creating responses (stored response count stays 0). Multi-page Preview shows Next on pages 1..N-1 and Submit only on the last page, and blocks empty required answers. [Regression for defect D1: page 1 of 2 showed Submit and skipped page 2 + required check.]'],
  'QT-15': ['Zoho KB Boolean: custom On/Off labels; Toggle or Checkbox format positioned Left/Right; position = Question message (single opinion) or Labels (multiple opinions); default No; per-label prepopulate parameter names.'],
  'QS-02': ['Zoho KB: custom Other label; optional Validation rule makes the Other text mandatory when Other is chosen (MC One/Many, Dropdown One/Many). [TAVI build: Other text box present; mandatory-Other rule to verify.]'],
  'QT-03': ['Zoho KB: at least / at most / exactly / between choices enforced on Next — note the required-count control appears only when "Make this question mandatory" is checked.'],
  'SL-12': ['Zoho KB Transfer Survey: to a user or department; recipient must accept before it leaves the sender\'s account; sender can Cancel Transfer beforehand.'],
  'AD-02': ['Zoho KB collaborators: Read/Write (edit, reports, publish) or Read Only. Collaborators cannot Send Copy or Transfer, can apply only the default theme, cannot use Email/Campaigns invites, and upload images by URL only.'],
  'VR-01': ['Zoho KB Custom Variables: Text, Email, Number or Choice (at least 2 options required to save); passed as ?var1=x&var2=y and stored with the response.'],
  'RS-10': ['Zoho KB General Restrictions: unchecking email/first/last stops PII from CRM, Campaigns, email invites and private groups (except custom URL params). One-response-per-IP requires Collect IP address enabled.']
};
for (const c of C) {
  if (edits[c[0]]) c[5] = edits[c[0]][0];
  c.push(oldNew.has(c[0]) ? 'PRD' : 'Zoho KB');
}

// 2) New cases: [id, pri, phase, type, title, expected, ref, ticket, source]
const added = [
  ['QT-35','P1',1,'Functional','Emoji Rating, CSAT and CES questions','TAVI extra (Zoho KB has no standalone Emoji/CSAT/CES types; CSAT is a report metric). Each saves, renders on desktop/mobile, stores the value (or empty when optional), and CSAT feeds the CSAT report metric','Build 14 Dec','NDC-3596','Build check'],
  ['QT-36','P1',1,'Data integrity','Optional Boolean (Yes/No) left unanswered','Zoho KB defaults Boolean to No; TAVI stores an untouched optional question as empty/null, not silently as "No"','Zoho KB + Build','NDC-3596','Zoho KB'],
  ['QT-37','P1',1,'Functional','Matrix Dropdown, Matrix Grid and Matrix Textbox separately','Zoho KB: Matrix Textbox validates per column (short answer, number, email, date MM/DD/YYYY, MMM DD YYYY, DD/MM/YYYY, DD MMM YYYY + range); Matrix Dropdown uses per-column choices; Matrix Grid supports copy-from-column','Zoho KB','NDC-3596','Zoho KB'],
  ['QT-38','P1',1,'Boundary','Date/Time and Number edge cases','Zoho KB: leap day 29 Feb 2024 accepted and 2025 rejected; min/max date boundary enforced; 12/24h time; negative numbers and decimal limits; pasted 1,000 handled per locale','Zoho KB + QA','NDC-3596','Zoho KB'],
  ['QT-39','P1',1,'Functional','Rating Scale representations and flip scale','Zoho KB: numbers, smileys or custom images (per scale or range set) render and store the numeric value; flip scale reverses order','Zoho KB','NDC-3596','Zoho KB'],
  ['QT-40','P1',1,'Functional','NPS representations and color schemes','Zoho KB: 0–10 fixed (promoters 9–10, passives 7–8, detractors 0–6); numbers, smileys, boxes, circles, rectangles or images <=50 KB; color schemes apply on desktop and mobile','Zoho KB','NDC-3596','Zoho KB'],
  ['QT-41','P1',1,'Boundary','Image Selection size, ratio and hover/click actions','Zoho KB: <=1050 KB accepted, over rejected; 16:9 / 4:3 ratios; hover text, click zoom and click redirect work','Zoho KB','NDC-3596','Zoho KB'],
  ['QS-10','P1',2,'Logic matrix','Move a Display Logic driver below its dependent question','Dependent rule is flagged or cleared; respondent flow never evaluates against a later unanswered question','QA check','NDC-3596','QA security'],
  ['QS-11','P1',2,'Functional','Autofill / Prepopulate answer from initial value, URL parameter or row/column','Zoho KB: Initial value and ?param=value prefill single, row/field or row+column answers; editable flag controls whether the respondent can change it','Zoho KB','NDC-3596','Zoho KB'],
  ['QS-12','P1',2,'Security','Rich-text question media: image hover text, click zoom/redirect, links and video','Zoho KB media options render; javascript: URLs and event-handler attributes are stripped','Zoho KB','NDC-3596','Zoho KB'],
  ['PG-07','P1',1,'Functional','Delete a non-current page, the current page, and a page referenced by a skip rule','Confirmation shown; questions go to builder Trash; skip rules pointing to the page are flagged or cleared','Build 14 Dec','NDC-3596','Build check'],
  ['ED-19','P0',1,'Data integrity','Two-tab concurrent editing of the same draft','Open draft in tabs A and B; save in A, then edit in B. Version check (seen in Audit Log) prompts a conflict/reload instead of silently overwriting A','Build 14 Dec','NDC-3596','Build check'],
  ['ED-20','P1',1,'Data integrity','Autosave across a network drop and recovery','Edit offline, reconnect, reload: changes are saved or a clear unsaved-changes warning appears; no duplicate/corrupt content versions','QA check','NDC-3596','QA security'],
  ['ST-12','P1',2,'Calculation','Scoring: weighted choices, negative weights, grade ranges and End page score variables','Zoho KB: correct + weighted scoring (negative allowed); ranking, email, contact, name, file and heading are not scorable; grade min/max boundaries exact; End page shows score %, value, total and page score','Zoho KB','NDC-3596','Zoho KB'],
  ['ST-13','P1',2,'Boundary','Response limit and end-date boundaries','Zoho KB: limit 1 accepted, 0 / -1 / 1.5 rejected; lowering limit below current responses handled per PRD; end date closes at the exact minute in author timezone','Zoho KB','NDC-3596','Zoho KB'],
  ['ST-14','P1',2,'Security','XSS in End, Disqualified, Limit-reached and Closed page editors','Script and event-handler payloads render as inert text in builder, Preview and respondent pages','QA security','NDC-3596','QA security'],
  ['ST-15','P1',2,'Functional','End page modes','Zoho KB: Zoho thank-you / summary of responses / show submitted response / custom message with variables / redirect URL with dynamic parameters','Zoho KB','NDC-3596','Zoho KB'],
  ['TH-04','P1',2,'Functional','Leave the Theme tab with an unapplied preview','Zoho KB warns or resets unsaved changes; TAVI preview banner promises respondents still see the saved theme — switching tabs or closing must not leak unapplied colours','Build 14 Dec','NDC-3590','Build check'],
  ['TH-05','P1',2,'Functional','Clear a custom colour override and change the brand default theme','Colour resets to the ready-made default; existing surveys keep their applied theme while new surveys inherit the new brand default','Zoho KB + PRD','NDC-3590','Zoho KB'],
  ['LN-06','P1',2,'Functional','Change the original ("Written in") language after adding translations','Original and translation texts swap or are preserved predictably; no translated strings lost','Zoho KB','NDC-3596','Zoho KB'],
  ['BR-21','P1',1,'Security','Brand logo MIME/content sniffing and 1 MB boundary','Disguised .png containing HTML/script bytes and scripted SVG are rejected; 1 MB accepted and 1 MB + 1 KB rejected','Build probes','NDC-3587','Build check'],
  ['PM-21','P0',1,'Security','Brand Admin creates a custom profile and tries to exceed own rank','Brand Admin (rank 800) cannot grant permissions above its level or assign Survey Admin in UI or API','Ticket NDC-3588','NDC-3588','PRD'],
  ['PM-22','P1',1,'Functional','Three-level Inherit chain with an intermediate override','Survey Editor -> Custom A (1 override) -> Custom B (all Inherit): parent change updates B while A keeps its override','Ticket NDC-3588','NDC-3588','PRD'],
  ['CP-08','P1',1,'Security','Copy a survey across brands when it uses the source brand\'s theme and tag','Copy succeeds in target brand without leaking source-brand private theme or tag','Ticket NDC-3594','NDC-3594','PRD'],
  ['AL-10','P1',1,'Security','Audit Log regressions and CSV formula injection in export','Facets API returns 200 (D2); real client IP recorded (D3); 12-month text (D5); meaningful field diffs; exported cells starting with = + - @ are escaped','Build 14 Dec','NDC-3588','Build check'],
  ['RB-10','P1',1,'Functional','Trash list refreshes immediately after Restore and Delete permanently','Rows disappear at once without reload (D4); empty-Trash message and checkbox state stay consistent','Build 14 Dec','NDC-3588','Build check'],
  ['CR-05','P1',1,'Negative','Quick editor malformed input and large paste','Choice line before any question, trailing blank lines and duplicate options show clear errors; 50+ questions create or hit a stated limit without half-creating','Build 14 Dec','NDC-3594','Build check'],
  ['SL-13','P1',1,'Functional','Duplicate a survey that is shared with others','Copy belongs to the duplicator; original shares are not copied; tags handled per PRD','QA check','NDC-3593','QA security'],
  ['SH-09','P1',1,'Security','Share picker cross-brand isolation and revoking a share','Users from another brand are not offered; removing a share revokes UI and API access immediately','Ticket NDC-3588','NDC-3588','PRD'],
  ['LG-17','P0',2,'Logic matrix','Answer Display Logic hides all choices or leaves fewer than the required count','Zoho KB: the whole question auto-hides when all choices are hidden or remaining choices/rows/columns fall below the mandatory requirement','Zoho KB (verified 14 Dec)','NDC-3596','Zoho KB'],
  ['LG-18','P1',2,'Logic matrix','Copy Display Logic from one question to another that already has logic','Zoho KB: saving overwrites the target question\'s previous logic; respondent sees only the new rule','Zoho KB (verified 14 Dec)','NDC-3596','Zoho KB'],
  ['LG-19','P1',2,'Logic matrix','Condition pattern with 3+ conditions ((C1 and C2) or C3)','Zoho KB: Edit pattern appears for >2 conditions; editing the pattern updates the rows and vice versa','Zoho KB (verified 14 Dec)','NDC-3596','Zoho KB'],
  ['VR-08','P0',2,'Functional','Piping with an unassigned variable hides the question','Zoho KB: if a piped variable has no value, the question that uses it is not shown to the respondent','Zoho KB (verified 14 Dec)','NDC-3596','Zoho KB'],
  ['PB-11','P1',3,'Integration','Iframe embed postMessage events and ?target=top','Zoho KB: emits surveySize, moveScroll and zohosurvey_respondentStatus===\'completed\'; ?target=top shows the thank-you page in the top window','Zoho KB','NDC-3602','Zoho KB'],
  ['PB-12','P1',3,'Functional','Pop-up triggers, URL/cookie/script prefill and sizing','Zoho KB: immediately, zsShowPopup(), after N seconds, exit intent, scroll %; prefill from URL/cookie/script; height 350–700 px; minimise and freeze page','Zoho KB','NDC-3602','Zoho KB'],
  ['RS-11','P1',3,'Boundary','Collector end-date timezone and DST','Zoho KB: end date uses author timezone; closing instant is exact across DST changes regardless of respondent timezone','Zoho KB','NDC-3602','Zoho KB'],
  ['RS-12','P1',3,'Functional','Quota precedence: survey vs collector vs conditional balanced quota','Zoho KB: configured precedence decides which "when full" action runs and whether over-quota answers count as complete','Zoho KB','NDC-3602','Zoho KB'],
  ['RS-13','P0',3,'Security','Unique URL CSV (<=1000 rows) and HMAC hash tampering','Zoho KB: UTF-8 CSV <=1000 rows generates one short URL per row with respondent variables; altering the HMAC-SHA1/256/512 hash is rejected and repeat use blocked','Zoho KB','NDC-3602','Zoho KB'],
  ['EM-08','P1',3,'Functional','Invite CSV with duplicate and case-variant emails; reminder suppression','Zoho KB does not deduplicate imported contacts (confirm TAVI rule); reminders go only to non/partial responders, never bounced or unsubscribed','Zoho KB','NDC-3603','Zoho KB'],
  ['EM-09','P1',3,'Functional','Invite email template: header logo/colours, variables, Button vs Question Embed','Zoho KB: saved template renders logo, alignment, colours, first/last/email variables, and embeds the first question when Question Embed is chosen','Zoho KB','NDC-3603','Zoho KB'],
  ['RT-13','P0',1,'Functional','Multi-page respondent navigation: Next, Previous and Submit placement','Zoho KB: pages 1..N-1 show Next (validating required answers on that page); Previous preserves answers; Submit appears only on the last page [Regression for TAVI defect D1]','Zoho KB + Build','NDC-3604','Zoho KB'],
  ['RP-10','P0',4,'Data integrity','Delete a choice or question after responses exist','Zoho KB: historical responses and exports keep the old data; report columns do not shift','Zoho KB','NDC-3605','Zoho KB'],
  ['RP-11','P1',4,'Functional','Response Notes and Trashed custom view','Zoho KB: multiple notes per response (title <=100, rich text <=5000) are exported; trashed responses leave reports and appear in the Trashed view','Zoho KB','NDC-3605','Zoho KB'],
  ['AN-16','P1',4,'Calculation','Cross-tab NPS and CSAT with N/A and skipped answers','Zoho KB: N/A and skipped answers are excluded from denominators; cross-tab counts match a hand-calculated sheet','Zoho KB','NDC-3605','Zoho KB'],
  ['AN-17','P1',4,'Calculation','CSAT positive % by scale size','Zoho KB: positive = top options per scale (3: 3; 4: 3–4; 5: 4–5; 6: 4–6; 7: 5–7; 8: 5–8; 9: 5–9; 10: 6–10; 11: 6–11; NPS: 9–10) divided by answered * 100','Zoho KB','NDC-3605','Zoho KB'],
  ['AN-18','P1',4,'Functional','Export formats and async Exports list','Zoho KB: XLS/XLSX, CSV, SPSS, PDF (orientation, range), ZIP, Tableau WDC; password-protected export appears in the Exports list when ready','Zoho KB','NDC-3605','Zoho KB'],
  ['HB-09','P1',5,'Integration','Webhook retries, idempotency and secret-header redaction','Zoho KB + QA: 500/timeout retries with backoff without duplicate side effects; auth headers never printed in run history','Zoho KB + QA','NDC-3601','Zoho KB'],
  ['HB-10','P1',5,'Integration','Trigger email condition pattern (C1 AND C2) OR C3 with score variables and PDF','Zoho KB: fires only when the full pattern matches; body variables incl scores render; response PDF attached when configured','Zoho KB','NDC-3601','Zoho KB'],
  ['QS-13','P1',1,'Validation','Mandatory Other text and optional-only validation rules','Zoho KB Validation: (1) Mark Other field as mandatory when Other is chosen (MC One/Many, Dropdown One/Many); (2) apply a rule only when the respondent chooses to answer so optional questions stay optional','Zoho KB Validation','NDC-3596','Zoho KB'],
  ['ST-17','P1',2,'Security','Response Preferences links: individual response, file/signature and merged document downloads','Zoho KB: all three link toggles are OFF by default; access options are organization, SAML org, public or password; verify unauthorized users cannot open generated links','Zoho KB Response Preferences','NDC-3596','Zoho KB'],
  ['RS-14','P1',3,'Functional','Quota sync lock and completion notification','Zoho KB: quota cannot be edited while response sync is in progress after question/response/quota changes; only 1 survey quota per survey; completion email notification sent','Zoho KB Quota','NDC-3602','Zoho KB'],
  ['ST-18','P1',2,'Boundary','Timer limits, pop-up/offline constraints and extension requests','Zoho KB: min 5m–4h55m, max 5m–5h; pop-up allows max duration only; offline surveys do not support timers; extension requests queue as Pending/Approved/Rejected/Expired with auto-approve threshold; Previous disabled','Zoho KB Timer','NDC-3596','Zoho KB'],
  ['ST-19','P1',2,'Negative','Save and Continue Later constraints','Zoho KB: works from page 2 onwards only; incompatible with unique-response restrictions; optional response modification after submit; themed Save and Continue band','Zoho KB Save & Continue','NDC-3596','Zoho KB'],
  ['AD-07','P0',6,'Security','Encrypted answer fields: supported types and restricted filter operators','Zoho KB: Short/Long Answer, Email, Date/Time, Number, Full Name, Contact Info, Multiple Textbox, Matrix Textbox/Grid and custom variables encrypt at rest; report filters allow only =, !=, answered, not answered','Zoho KB Encryption','NDC-3588','Zoho KB'],
  ['RT-14','P1',1,'Accessibility','Respondent accessibility: 200% zoom, screen reader and error highlighting','Zoho KB Accessibility: page zoom up to 200%; VoiceOver/NVDA announce fields; invalid fields highlighted by border plus inline error message','Zoho KB Accessibility','NDC-3604','Zoho KB'],
  ['AL-11','P1',1,'Functional','Audit Log coverage: bulk question ops, public preview toggle, transfer accept/cancel and dept scoping','Zoho KB Audit Logs: logs bulk create/trash/restore of questions/variables, public preview activate/deactivate, transfer accept/cancel; Dept Admin sees only own department logs; 365-day retention','Zoho KB Audit Logs','NDC-3588','Zoho KB'],
  ['PU-09','P1',3,'Functional','Close Survey (one collector) vs Close Collector (multiple collectors)','Zoho KB: button reads Close Survey with one collector and Close Collector with multiple; visible only when published; closed link shows custom Closed page until reopened','Zoho KB Close Survey','NDC-3602','Zoho KB'],
  ['PB-13','P1',3,'Data integrity','Offline collector browser-cache persistence and kiosk auto-reload','Zoho KB: offline responses live in browser cache (clearing cache before upload loses them); Admin Console shows connectivity error offline; kiosk reloads a fresh survey after each submit; timer unsupported','Zoho KB Offline','NDC-3603','Zoho KB'],
  ['PB-14','P2',3,'Functional','Pop-up single-click submit for radio-button questions','Zoho KB Website Insert: radio-button questions in pop-up surveys submit on a single click','Zoho KB Website Insert','NDC-3602','Zoho KB'],
  ['CR-06','P1',1,'Boundary','Import Survey plan question limits','Zoho KB Import: Free plan imports up to 10 questions; paid plans up to 50; over-limit input rejected with a clear message','Zoho KB Import','NDC-3594','Zoho KB'],
  ['ST-20','P1',2,'Calculation','Quiz grading scale and Document Merge certificates','Zoho KB Scoring: 0–100% fixed outer bounds, max 10 grades, integer scores only, existing responses re-graded on scale change; certificates merge survey/page/question scores and grade','Zoho KB Grading','NDC-3596','Zoho KB'],
  ['EM-10','P1',3,'Security','Sender domain DKIM verification and invite batch size','Zoho KB: only DKIM-verified domains usable as From (otherwise default sender); up to 1,000 email addresses per batch','Zoho KB Domain Auth','NDC-3603','Zoho KB']
];
const seen = new Set(C.map(c => c[0]));
for (const row of added) {
  if (seen.has(row[0])) throw new Error('Duplicate id ' + row[0]);
  C.push(row);
}
const v3Ids = added.map(r => r[0]);
const allNewIds = [...oldNew, ...v3Ids];

// 3) Recompute ticket table rows.
const devOf = { 'NDC-3587':'mfathy','NDC-3588':'mfathy','NDC-3593':'madly','NDC-3594':'madly','NDC-3596':'madly','NDC-3597':'mfathy','NDC-3590':'madly','NDC-3591':'madly','NDC-3592':'madly','NDC-3595':'madly','NDC-3602':'mfathy','NDC-3604':'madly','NDC-3605':'mfathy' };
const sprint19 = ['NDC-3587','NDC-3588','NDC-3593','NDC-3594','NDC-3596','NDC-3597'];
const sprint20 = ['NDC-3590','NDC-3591','NDC-3592','NDC-3595','NDC-3602','NDC-3604','NDC-3605'];
let tRows = '', totV1 = 0, totV2 = 0, totV3 = 0, totAll = 0, totP0 = 0;
for (const [tk, [label, sp]] of Object.entries(TK)) {
  const rows = C.filter(c => c[7] === tk);
  const v1 = rows.filter(c => !oldNew.has(c[0]) && !v3Ids.includes(c[0])).length;
  const v2 = rows.filter(c => oldNew.has(c[0])).length;
  const v3 = rows.filter(c => v3Ids.includes(c[0])).length;
  const p0 = rows.filter(c => c[1] === 'P0').length;
  totV1 += v1; totV2 += v2; totV3 += v3; totAll += rows.length; totP0 += p0;
  const href = tk ? `<a href="https://app.plane.so/ahmed-hegazy/browse/${tk}/">${tk}</a>` : '—';
  const spName = sp === 19 ? 'Sprint 19' : sp === 20 ? 'Sprint 20' : 'Not in a sprint';
  tRows += `<tr><td>${href}</td><td>${label}</td><td>${spName}</td><td>${devOf[tk] || ''}</td><td class="num">${v1}</td><td class="num">${v2}</td><td class="num">${v3}</td><td class="num">${rows.length}</td><td class="num">${p0}</td></tr>\n`;
}
tRows += `<tr><td></td><td><b>Total</b></td><td></td><td></td><td class="num"><b>${totV1}</b></td><td class="num"><b>${totV2}</b></td><td class="num"><b>${totV3}</b></td><td class="num"><b>${totAll}</b></td><td class="num"><b>${totP0}</b></td></tr>`;
html = html.replace(/(<table id="ticketTable">[\s\S]*?<thead><tr>[\s\S]*?<\/tr><\/thead>\s*<tbody>)[\s\S]*?(<\/tbody>)/, (m, a, b) => a.replace(/<tr>[\s\S]*<\/tr>/, '<tr><th>Ticket</th><th>Feature</th><th>Sprint</th><th>Dev</th><th class="num">v1</th><th class="num">v2</th><th class="num">v3</th><th class="num">Total</th><th class="num">P0</th></tr>') + tRows + b);

// 4) Header, version metadata, Zoho KB map, and Source filter + column.
html = html.replace('<title>TAVI Surveys Test Plan</title>', '<title>TAVI Surveys Test Plan v3 — Zoho Documentation Baseline</title>');
html = html.replace(/<div class="eyebrow">[\s\S]*?<\/div>/, '<div class="eyebrow">QA · TEST PLAN · V3 · 14 DEC 2026 · ZOHO DOCUMENTATION BASELINE</div>');
html = html.replace(/(<h1>TAVI Surveys test plan<\/h1>\s*<p>)[\s\S]*?(<\/p>)/, `$1Version 3 aligns every expected result with <a href="https://help.zoho.com/portal/en/kb/survey">Zoho Survey's official documentation</a> (KB articles checked 14 Dec 2026). Where TAVI's Plane ticket intentionally differs from Zoho, the Zoho behaviour comes first and the <b>[TAVI PRD difference]</b> is noted in brackets — confirm which rule applies before filing a parity bug. Adds <b>${v3Ids.length} cases</b> (${totAll} total), each tagged by source (<code>Zoho KB</code>, <code>PRD</code>, <code>Build check</code> or <code>QA security</code>). Version 2 (10 Dec, ticket-first) is kept in <code>zoho-survey-test-plan.html</code>.$2`);
html = html.replace(/(<div class="meta">)[\s\S]*?(<\/div>)/, '$1<span>Reference: Zoho Survey official KB (help.zoho.com/portal/en/kb/survey)</span><span>Target: NDC-Staging / staging-survey.taviportal.com</span><span>Plane: NDC-3587 to NDC-3605 (Sprint 19, Sprint 20, not in a sprint)</span>$2');

const KB = 'https://help.zoho.com/portal/en/kb/survey';
const covRows = [
  ['overview','Overview','Overview of the 5-stage lifecycle','SL-01, SM-01'],
  ['getting-started','Getting Started','Import Survey, Quick Editor, Scratch, Templates, Copy, AI (read end-to-end)','SL-01..03, CP-01..07, CR-01..06'],
  ['survey-management','Survey Management','Managing Your Surveys; Data Deletion & Account Closure','SL-04..13, LS-01..08, RB-01..10'],
  ['dashboard','Dashboard','Survey Summary View (read end-to-end)','SM-01..09'],
  ['survey-builder','Survey Builder','Questions & Pages, Validation, 28 Question Types, Skip Logic, Custom Script JS/Deluge, Custom Variables, Share, Transfer, Tags (read end-to-end)','PG-01..07, QT-01..41, QS-01..13, LG-01..19, VR-01..08, CR-04, SL-12, AD-02'],
  ['settings','Settings','Preferences, Response Preferences, Variables (+ePHI/encryption), Languages, Intro, T&C, Timer, Save & Continue, Quota, Document Merge, End/Disqualified/Closed pages (read end-to-end)','ST-01..20, LN-01..06, RS-08..14, VR-01..08, AD-05/07'],
  ['themes','Themes','Survey Themes (read end-to-end)','TH-01..05, TM-01..08, ED-13'],
  ['hub','Hub','CRM, Desk, SalesIQ, Trigger Email/SMS/Functions, Webhook, Sheets, Slack, Teams, PowerBI, Zapier (read end-to-end)','HB-01..10, CI-01..16'],
  ['publish','Publish','Collectors, Email/SMS invites, Website Insert (iframe/pop-up), Unique URL, Visibility, Restrictions, Quotas (canonical articles read; channel how-tos indexed)','PB-01..14, PU-01..09, EM-01..10, RS-01..14'],
  ['launch','Launch','Collectors, Close Survey, General/Response/IP/Password Restrictions, Offline Surveys, Website Insert (read end-to-end)','SL-10, PB-01..14, PU-01..09, RS-01..14, HP-04/07'],
  ['reports','Reports','Summary, Individual, CSAT, NPS, Cross-tab, Trend, Filters, Custom Views, Tags, Notes, Trash/Delete, Exports (read end-to-end)','RP-01..11, AN-01..18, RR-01..09'],
  ['dashboard','Dashboard','Summary and custom dashboards, widgets and filters','AN-09, RR-04'],
  ['exports','Exports','Survey Export Management (read end-to-end)','AN-12..14, AN-18, PF-04'],
  ['audit-logs','Audit Logs','Audit Logs (read end-to-end: 365-day retention, bulk ops, preview toggle, dept scoping)','AD-03, AL-01..11, D3/D5'],
  ['setup','Setup','Portal & Department Setup, Roles & Permissions, SAML, White Label, Domain/DKIM (read end-to-end)','BR-01..21, US-01..11, PR-01..11, PM-01..22, EM-10'],
  ['offline-survey-mobile-apps','Offline Survey Mobile Apps','iPad & Android kiosk/offline apps, geolocation, upload, permissions (indexed; offline rules read in Launch/Offline)','PB-13, E2E-06'],
  ['upgrade-downgrade-and-billing','Upgrade, Downgrade & Billing','Plan limits (Free 10q/100 resp; paid 50q import; Enterprise departments/roles/SAML/audit)','CR-03, CR-06, CO-05'],
  ['data-security-privacy','Data Security & Privacy','Custom Field Encryption, Accessibility Controls (200% zoom, NVDA/VoiceOver), HIPAA (read end-to-end)','AD-05, AD-07, RT-11, RT-12, RT-14'],
  ['scoring','Scoring','Correct-Answer & Weighted Scoring, Negative Scores, Grading Scale, Score Statistics, Quiz Certificates (read end-to-end)','ST-12, ST-20, E2E-05'],
  ['faq','Frequently Asked Questions','167 troubleshooting/edge-case Q&As indexed for regression lookup','All areas'],
  ['know-when-to-use','Know When to Use / Glossary','Feature-selection guides and terminology (indexed; non-functional)','Reference only']
];
const covHtml = covRows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('\n');
const kbSection = `<section id="zoho-kb">
<h2>Zoho Survey documentation map &amp; KB coverage</h2>
<p>Expected results in v3 follow the official <a href="${KB}/llms.txt">Zoho Survey knowledge base</a>. On 14 Dec 2026 we crawled all 22 KB section trees (<b>310 index pages, 574 unique articles</b>) and read the canonical rule-defining articles end-to-end. Where TAVI's PRD asks for something else, the difference is stated in brackets in the case's expected result.</p>
<div class="tbl"><table>
<thead><tr><th>Functional area</th><th>Verified Zoho KB articles (read end-to-end)</th><th>Documented behaviour used in v3</th></tr></thead>
<tbody>
<tr><td>Create &amp; Import</td><td><a href="${KB}/getting-started/create-survey/import-survey/articles/import-survey">Import Survey</a> · <a href="${KB}/getting-started/create-survey/quick-editor/articles/create-surveys-using-quick-editor">Quick Editor</a></td><td>Line-gap format (2 blank lines for matrix); Free 10 / paid 50 question import limit</td></tr>
<tr><td>Validation</td><td><a href="${KB}/survey-builder/question-types/backup/articles/validat">Validation</a> · <a href="${KB}/survey-builder/question-types/short-answer/articles/short-answer">Short Answer</a> · <a href="${KB}/survey-builder/question-types/boolean-yes-no/articles/boolean-yes-no">Boolean</a></td><td>Optional-only rules; mandatory Other text; required counts appear when Mandatory is on; Boolean Question message vs Labels mode</td></tr>
<tr><td>Skip logic, piping &amp; autofill</td><td><a href="${KB}/survey-builder/skip-logic/articles/skip-logic">Skip Logic</a> · <a href="${KB}/survey-builder/custom-script-condition/articles/custom-script-using-javascript">Custom Script JS</a></td><td>Hidden mandatory skipped; Answer Display Logic auto-hides empty/under-filled questions; copying logic overwrites; unassigned piping hides question; Autofill initial value / URL param</td></tr>
<tr><td>Variables, sharing &amp; transfer</td><td><a href="${KB}/survey-builder/advanced-options/custom-variables/articles/custom-variables">Custom Variables</a> · <a href="${KB}/survey-builder/advanced-options/share-survey/articles/share-survey">Share Survey</a> · <a href="${KB}/survey-builder/advanced-options/transfer-survey/articles/transfer-survey">Transfer Survey</a></td><td>Choice variable needs >=2 options; collaborator limits (no transfer/copy/custom theme/email); transfer requires recipient acceptance</td></tr>
<tr><td>Preferences, timer, quota &amp; encryption</td><td><a href="${KB}/settings/preferences/response-preferences/articles/response-preferences">Response Preferences</a> · <a href="${KB}/settings/quota/articles/article-3-6-2022">Quota</a> · <a href="${KB}/settings/timer/articles/timer">Timer</a> · <a href="${KB}/settings/save-and-continue-later/articles/save-and-continue-later">Save &amp; Continue</a> · <a href="${KB}/data-security-privacy/custom-field-encryption/articles/custom-field-encryption">Field Encryption</a></td><td>Response links default OFF; quota locked during sync; timer 5m–5h (pop-up max-only, offline none); Save &amp; Continue from page 2 only; encrypted fields filter with =, !=, answered only</td></tr>
<tr><td>Accessibility</td><td><a href="${KB}/data-security-privacy/accessibility/articles/zoho-survey-accessibility-controls">Accessibility Controls</a></td><td>200% zoom, VoiceOver/NVDA support, border + inline error identification</td></tr>
<tr><td>Collectors, restrictions &amp; offline</td><td><a href="${KB}/launch/restrictions/general-restrictions/articles/general-restrictions">General Restrictions</a> · <a href="${KB}/launch/restrictions/response-restriction/articles/response-restriction">Response Restriction</a> · <a href="${KB}/launch/close-survey/articles/close-survey">Close Survey</a> · <a href="${KB}/launch/offline-survey/articles/offline-surveys">Offline Surveys</a> · <a href="${KB}/launch/website-insert/articles/website-insert">Website Insert</a></td><td>Anonymous PII rule; IP rule needs Collect IP on; Close Survey vs Close Collector; offline browser-cache loss; pop-up single-click radio submit</td></tr>
<tr><td>Roles, audit &amp; reports</td><td><a href="${KB}/setup/set-up-department/roles-and-permissions/articles/roles-and-permissions">Roles &amp; Permissions</a> · <a href="${KB}/audit-logs/articles/view-audit-logs">Audit Logs</a> · <a href="${KB}/reports/csat-score/articles/csat-score">CSAT Score</a></td><td>4 fixed roles + cloned custom roles; 365-day audit retention; CSAT positive/answered formula per scale</td></tr>
<tr><td>Scoring &amp; certificates</td><td><a href="${KB}/scoring/correct-answer-scoring/assign-grades-to-scores/articles/assign-grades-to-scores">Assign Grades</a> · <a href="${KB}/scoring/score-statistics/create-certificates-for-a-quiz/articles/create-certificates-for-a-quiz">Quiz Certificates</a></td><td>0–100% fixed bounds, max 10 grades, integer scores, re-grading on change; Document Merge score/grade tags</td></tr>
</tbody></table></div>
<h3>Full KB coverage matrix (22 sections · 574 articles)</h3>
<div class="tbl"><table>
<thead><tr><th>KB section</th><th>Title</th><th>Coverage &amp; canonical articles reviewed</th><th>Mapped test cases</th></tr></thead>
<tbody>${covHtml}</tbody></table></div>
</section>
`;
html = html.replace('<li><a href="#tickets">Ticket map</a></li>', '<li><a href="#zoho-kb">Zoho KB map</a></li>\n    <li><a href="#tickets">Ticket map</a></li>');
html = html.replace('<section id="tickets">', kbSection + '\n<section id="tickets">');
html = html.replace(/(<section id="tickets">[\s\S]*?<p>)[\s\S]*?(<\/p>)/, `$1Each case belongs to one ticket. "v1" = 25 Nov plan (190), "v2" = 10 Dec ticket mapping (197), "v3" = 14 Dec Zoho-documentation and build-verified additions (${v3Ids.length}).$2`);
html = html.replace('<label for="fn">Version<select id="fn"><option value="">All</option><option value="new">New in v2</option><option value="old">From v1</option></select></label>',
  '<label for="fn">Version<select id="fn"><option value="">All</option><option value="v3">New in v3</option><option value="new">New in v2</option><option value="old">From v1</option></select></label>\n  <label for="fsrc">Source<select id="fsrc"><option value="">All sources</option><option>Zoho KB</option><option>PRD</option><option>Build check</option><option>QA security</option></select></label>');
html = html.replace('<thead><tr><th>ID</th><th>Pri</th><th>Case</th><th>Expected</th><th>Type</th><th class="num">Ph</th><th>Ref</th><th>Ticket</th></tr></thead>',
  '<thead><tr><th>ID</th><th>Pri</th><th>Case</th><th>Expected (Zoho KB first; [TAVI PRD difference] in brackets)</th><th>Type</th><th class="num">Ph</th><th>Ref</th><th>Ticket</th><th>Source</th></tr></thead>');

// 5) Replace JS data + render logic.
html = html.replace(/const C = \[[\s\S]*?\n\];/, 'const C = ' + JSON.stringify(C, null, 0).replace(/\],\[/g, '],\n[') + ';');
html = html.replace(/const NEWIDS = new Set\(\[[\s\S]*?\]\);/, 'const NEWIDS = new Set(' + JSON.stringify(allNewIds) + ');\nconst V3IDS = new Set(' + JSON.stringify(v3Ids) + ');');
html = html.replace(/const q = \$\("fq"\)\.value[\s\S]*?const rows = C\.filter[\s\S]*?\.join\(" "\)\.toLowerCase\(\)\.includes\(q\)\)\);/,
`const q = $("fq").value.trim().toLowerCase(), a = $("fa").value, p = $("fp").value, ph = $("fph").value, t = $("ft").value, s = $("fs").value, tk = $("ftk").value, n = $("fn").value, src = $("fsrc").value;
  const rows = C.filter(c => (!a || c[0].split("-")[0] === a) && (!p || c[1] === p) && (!ph || c[2] == ph) && (!t || c[3] === t)
    && (!s || String(TK[c[7]][1]) === s) && (!tk || (tk === "none" ? c[7] === "" : c[7] === tk))
    && (!src || c[8] === src)
    && (!n || (n === "v3" ? V3IDS.has(c[0]) : (n === "new") === NEWIDS.has(c[0]))) && (!q || c.join(" ").toLowerCase().includes(q)));`);
html = html.replace(/<td>\$\{c\[7\] \|\| "—"\}<\/td><\/tr>`\)\.join\(""\) \|\| `<tr><td colspan="8">/,
  '<td>${c[7] || "—"}</td><td><span class="pill t">${esc(c[8])}</span></td></tr>`).join("") || `<tr><td colspan="9">');
html = html.replace(/\["fq","fa","fp","fph","ft","fs","ftk","fn"\]/, '["fq","fa","fp","fph","ft","fs","ftk","fn","fsrc"]');
html = html.replace(/QA test plan v1 25 Nov 2026, v2 10 Dec 2026:[^<]*/, 'QA test plan v1 25 Nov 2026, v2 10 Dec 2026, v3 14 Dec 2026: aligned to Zoho Survey official documentation (help.zoho.com/portal/en/kb/survey), with TAVI PRD differences bracketed.');

fs.writeFileSync(outPath, html, 'utf8');
console.log('Wrote', outPath);
console.log('Total cases:', C.length, '| v1:', totV1, '| v2:', totV2, '| v3:', totV3, '| P0:', totP0);
const bad = C.filter(c => c.length !== 9 || !c[8]);
if (bad.length) console.log('WARN rows missing source:', bad.map(b => b[0]));
