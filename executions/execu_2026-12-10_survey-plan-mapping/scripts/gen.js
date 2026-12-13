// Builds test plan v2 (10 Dec 2026): maps every v1 case to a Plane Survey ticket, adds new cases, adds ticket map + Zoho live section.
const fs = require('fs');
const ROOT = 'D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const SRC = ROOT + '/docs/zoho-survey/zoho-survey-test-plan.html';
const OUT = process.argv[2] || SRC;
const html = fs.readFileSync(SRC, 'utf8');

// ---- old cases
const m = html.match(/const C = \[\n([\s\S]*?)\n\];/);
if (!m) throw new Error('case array not found');
const OLD = eval('[' + m[1] + ']');
if (OLD.length !== 190) throw new Error('expected 190 old cases, got ' + OLD.length);

const T = {
  'NDC-3587': ['Brands and the brand switcher', 19, 'mfathy'],
  'NDC-3588': ['Company info, users, profiles, permissions, sharing, audit log, recycle bin', 19, 'mfathy'],
  'NDC-3593': ['Survey list', 19, 'madly'],
  'NDC-3594': ['Create survey page', 19, 'madly'],
  'NDC-3596': ['Editor: Build, logic, Theme, Settings, Translate', 19, 'madly'],
  'NDC-3597': ['CRM integration', 19, 'mfathy'],
  'NDC-3590': ['Themes', 20, 'madly'],
  'NDC-3591': ['Templates', 20, 'madly'],
  'NDC-3592': ['Tags', 20, 'madly'],
  'NDC-3595': ['Survey summary page', 20, 'madly'],
  'NDC-3602': ['Publish page: collector by audience', 20, 'mfathy'],
  'NDC-3604': ['Home page (respondent screen)', 20, 'madly'],
  'NDC-3605': ['Responses, reports and exports', 20, 'mfathy'],
  'NDC-3589': ['Sender emails', 0, ''],
  'NDC-3598': ['Desk integration', 0, ''],
  'NDC-3599': ['Omnichannel integration', 0, ''],
  'NDC-3600': ['Analytics integration', 0, ''],
  'NDC-3601': ['Automations (Hub → Automations)', 0, ''],
  'NDC-3603': ['Collector types: Offline, Email Invites, Website Embed', 0, ''],
  '': ['No ticket yet', 0, '']
};

// ---- ticket for each v1 case
const byId = {
  'SL-06':'NDC-3588','SL-07':'NDC-3588','SL-08':'NDC-3588','SL-12':'NDC-3588',
  'CR-04':'NDC-3596',
  'ST-03':'NDC-3604','ST-10':'NDC-3602',
  'TH-02':'NDC-3590','TH-03':'NDC-3590',
  'LN-03':'NDC-3605',
  'PB-01':'NDC-3602','PB-02':'NDC-3602','PB-03':'NDC-3602','PB-07':'NDC-3602','PB-09':'NDC-3602',
  'PB-04':'NDC-3603','PB-05':'NDC-3603','PB-06':'NDC-3603','PB-08':'NDC-3603',
  'EM-02':'NDC-3589',
  'RS-01':'NDC-3596','RS-02':'NDC-3596',
  'HB-01':'NDC-3597','HB-02':'NDC-3597','HB-07':'NDC-3597','HB-08':'NDC-3597',
  'HB-03':'NDC-3598','HB-04':'NDC-3598','HB-05':'NDC-3601','HB-06':'NDC-3601',
  'AD-01':'NDC-3588','AD-02':'NDC-3588','AD-03':'NDC-3588','AD-04':'NDC-3596','AD-05':'','AD-06':'NDC-3587',
  'API-01':'','API-02':'NDC-3603','API-03':'',
  'PF-01':'NDC-3596','PF-02':'NDC-3605','PF-03':'NDC-3604','PF-04':'NDC-3605'
};
const byArea = {SL:'NDC-3593',CR:'NDC-3594',PG:'NDC-3596',QT:'NDC-3596',QS:'NDC-3596',LG:'NDC-3596',VR:'NDC-3596',ST:'NDC-3596',TH:'NDC-3596',LN:'NDC-3596',PB:'NDC-3602',EM:'NDC-3603',RS:'NDC-3602',RT:'NDC-3604',RP:'NDC-3605',AN:'NDC-3605',HB:'NDC-3597',AD:'NDC-3588',API:'',PF:''};
const ticketOf = id => (id in byId) ? byId[id] : byArea[id.split('-')[0]];

// ---- v1 expected results updated by the tickets or by the 10 Dec live check
const upd = {
  'SL-02': ['Blocked with \"Don\'t forget to name your survey\"; nothing created', 'Live 10 Dec'],
  'SL-06': ['Goes to the Recycle Bin (kept 60 days, see RB-01). Zoho: moves to Trash at once with no confirm', 'Ticket + Live 10 Dec'],
  'SL-07': ['Back in its previous state with questions, settings, collectors and responses (see RB-02)', 'Ticket'],
  'SL-08': ['Confirm first; survey, links and responses gone (see RB-03). Zoho: \"Once deleted permanently, you can\'t restore it\"', 'Ticket + Live 10 Dec'],
  'SL-12': ['Hand over to another member of the same brand; survey and reports move (see SH-07). Zoho docs: recipient must accept', 'Ticket'],
  'AD-01': ['Replaced by the TAVI profiles: see PR and PM cases. Each profile sees only what it is allowed', 'Ticket'],
  'AD-02': ['TAVI: Can view / Can edit / reports only, same-brand members only (see SH cases)', 'Ticket + Live 10 Dec'],
  'LN-02': ['English and Arabic both work; translation is done in the Translate tab side by side (see ED-15). Zoho: Google Translate or spreadsheet only', 'Ticket + Live 10 Dec'],
  'TH-01': ['Theme applies to builder preview and respondent page; Apply / Discard (see ED-13)', 'Ticket + Live 10 Dec']
};
const oldRows = OLD.map(c => {
  const r = c.slice(); if (upd[r[0]]) { r[5] = upd[r[0]][0]; r[6] = upd[r[0]][1]; }
  r[7] = ticketOf(r[0]); return r;
});
const NEW = require('./new-cases.js');
NEW.forEach(c => { if (c.length !== 8 || !(c[7] in T)) throw new Error('bad new case ' + c[0]); });
const ALL = oldRows.concat(NEW);
const ids = new Set(); ALL.forEach(c => { if (ids.has(c[0])) throw new Error('dup ' + c[0]); ids.add(c[0]); });

// ---- counts per ticket
const order = ['NDC-3587','NDC-3588','NDC-3593','NDC-3594','NDC-3596','NDC-3597','NDC-3590','NDC-3591','NDC-3592','NDC-3595','NDC-3602','NDC-3604','NDC-3605','NDC-3589','NDC-3598','NDC-3599','NDC-3600','NDC-3601','NDC-3603',''];
const oldIds = new Set(OLD.map(c => c[0]));
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tmapRows = order.map(t => {
  const rows = ALL.filter(c => c[7] === t), o = rows.filter(c => oldIds.has(c[0])).length, n = rows.length - o, p0 = rows.filter(c => c[1] === 'P0').length;
  const [name, sp, dev] = T[t];
  const link = t ? `<a href="https://app.plane.so/ahmed-hegazy/browse/${t}/">${t}</a>` : '—';
  return `<tr><td>${link}</td><td>${esc(name)}</td><td>${sp ? 'Sprint ' + sp : 'Not in a sprint'}</td><td>${esc(dev)}</td><td class="num">${o}</td><td class="num">${n}</td><td class="num">${rows.length}</td><td class="num">${p0}</td></tr>`;
}).join('\n');
const tot = ALL.length, totNew = NEW.length;
const sprintCount = s => ALL.filter(c => T[c[7]][1] === s).length;

// ---- Zoho live differences (10 Dec)
const ZD = [
 ['Brand / Department','Brands are only archived; the last active brand cannot be archived','Departments are deleted for good (\"Deletion is permanent\"); the default department has no Delete','BR-07, BR-08'],
 ['Brand switcher','New brand shows at once','New department appeared in the switcher only after a reload','BR-02'],
 ['Opening another brand\'s survey by address','Clear \"no access\" message','Blocked, but the page spins for ever with no message','BR-13'],
 ['Profiles / Roles','5 profiles incl. Survey Admin; custom profiles in a parent/child tree','4 fixed roles (Department Admin, Member, Contractor, Report Viewer) + custom roles; flat list','PR-01, PR-09'],
 ['Permission values','Grant, Read only, Deny, Inherit; saved together as pending changes','Allow / Deny only, plus on/off switches for Builder access and Reports access; saved per role','PM-02, PM-03'],
 ['Share defaults','Profile decides','A new role starts with Share operations and Share reports set to Deny','PM-11'],
 ['Adding users','Pick from existing platform users','Type any email; Zoho invites it','US-03, US-04'],
 ['Delete a survey','Recycle Bin page, 60 days, \"Expires in N days\"','Trash at once with no confirm; Trashed filter in the list; no expiry shown; purge asks first','RB-01, RB-03'],
 ['Purge refresh','Row disappears at once','Purged survey stayed in the list until a reload','RB-09'],
 ['Tags','Coloured, per brand, merge, delete goes to bin','Plain tags, delete with warning \"removed from all associated surveys\"; tag stays after its surveys are purged','TG-03, TG-06, RB-04'],
 ['Create survey page','5 tabs incl. Copy existing (also from another brand); Import = paste text','4 tabs; Import = upload .docx / .doc / .txt; no Copy tab; clone dialog has no brand choice','CP-01, CP-03, CP-05'],
 ['Editor tabs','Build, Theme, Settings, Translate, Hub, Publish','Editor, Settings, Themes, Hub, Publish + Advanced Options (Custom Variables, Scoring, Share, Send Copy, Transfer, Export PDF, Print)','ED-01'],
 ['Translate','Side-by-side manual translation with % complete','Settings → Languages: Google Translate or spreadsheet download / upload only','ED-15'],
 ['Theme editing','Apply / Discard on the survey','Reset / Save and Apply; leaving the editor gives no unsaved-changes warning','ED-13'],
 ['Empty list','Empty state (to confirm)','Jumps to the Create page when the department has no surveys','LS-05'],
 ['Summary (published)','7 tabs','Left menu Summary, Builder, Responses, Reports, Audit Logs; reports split into Summary / Individual / Dashboard','SM-04'],
 ['Publish audiences','Public Link, Offline Devices, Email Invites, Website Embed','Also Buy Responses, Email via other services, SMS, Unique URL, Org members, SAML members','PU-01'],
 ['Audit log','Brand + survey logs, chips, 12 months','Portal, department and survey logs; filter by user / date / action; 1 year; \"updated\" links to what changed','AL-01, AL-08, AL-09'],
];
const zdRows = ZD.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td class="mono">${esc(r[3])}</td></tr>`).join('\n');

// ---- page text changes
let out = html;
const rep = (a, b) => { if (!out.includes(a)) throw new Error('not found: ' + a.slice(0, 60)); out = out.replace(a, b); };
rep('<div class="eyebrow">QA · TEST PLAN · DRAFT FOR REVIEW · 25 NOV 2026</div>', '<div class="eyebrow">QA · TEST PLAN · V2 · 10 DEC 2026</div>');
rep(/<p>This plan covers the TAVI Surveys module[\s\S]*?<\/p>/.exec(out)[0],
 `<p>This plan covers the TAVI Surveys module, which is modelled on Zoho Survey. It goes with the explainer page <a href="https://claude.ai/artifact/Xoa6RapV4SRd7k14jKFnXd">Zoho Survey, explained for the build team</a>. <b>Version 2</b> maps every case to its Plane ticket and adds ${totNew} cases: the requirements in the Sprint 19 and 20 Survey tickets, and Zoho Survey behaviour seen live on 10 Dec. Where a ticket and Zoho differ, the ticket wins and the Zoho behaviour is noted in the expected result.</p>`);
rep('<span>Plane: no ticket or PRD yet</span>', '<span>Plane: Survey tickets NDC-3587 to NDC-3605 (Sprint 19, Sprint 20, not in a sprint)</span>');
rep('<li><a href="#phases">Coverage by phase</a></li>', '<li><a href="#tickets">Ticket map</a></li>\n    <li><a href="#zoho10">Zoho live check 10 Dec</a></li>\n    <li><a href="#phases">Coverage by phase</a></li>');
rep(/<div class="box"><h4>Questions for product<\/h4><ul>[\s\S]*?<\/ul><\/div>/.exec(out)[0],
 `<div class="box"><h4>Questions for product</h4><ul>
<li>Archived brand: do non-admins still see it in the switcher? (BR-10)</li>
<li>Empty survey list: empty state, or jump to Create like Zoho? (LS-05)</li>
<li>Deleting a parent profile with children (PR-11)</li>
<li>Responses collected while a CRM integration is paused: sent later or never? (CI-15)</li>
<li>Arabic text after the English changes: marked outdated? (ED-17)</li>
<li>The developers' spec files (survey-functional-spec.md, survey-settings-and-brands.md, survey-users-roles-permissions.md) and the design demo link, for exact limits and texts</li>
</ul></div>`);
rep('<li><b>Zoho is the oracle.</b> Where the PRD says nothing,', '<li><b>The ticket comes first, then Zoho.</b> Each case names its Plane ticket. Where the ticket says nothing,');
rep('<li>Zoho Survey trial (portal 948695391) for comparison. The trial ends early December 2026; ask for a new trial before Phase 3</li>',
 '<li>Zoho Survey trial portal 950309646 (account from 6 Dec, Enterprise trial to 14 Dec 2026). Live check done 10 Dec with create and delete allowed; everything was cleaned up (ledger at zero). Ask for a new trial before Sprint 20 testing</li>');
rep('<li>Owner/admin</li>\n<li>Department admin, user, contractor, report viewer (or the TAVI equivalents)</li>',
 '<li>Survey Admin</li>\n<li>Brand Admin, Survey Editor, Survey Contributor, Report Viewer, and one custom profile</li>\n<li>A user in two brands and a user in one brand (switcher cases)</li>');
rep('<li>PRD or ticket for the phase exists, or product confirms "match Zoho"</li>', '<li>Ticket moved to Ready For Test (or the devs hand the feature over)</li>');
rep('<tr><td>No PRD yet</td><td>Expected results may change</td><td>Mark every case "Zoho behaviour"; review with product before Phase 1 testing</td></tr>',
 '<tr><td>Dev spec files and design demo not shared with QA</td><td>Exact limits, texts and screens unknown</td><td>Ask the devs for the three spec files and the demo link; update cases before Sprint 19 testing</td></tr>\n<tr><td>Brand isolation done only in the screen</td><td>Data from one brand leaks into another</td><td>API cases BR-13 to BR-16, CP-04, TM-06, TP-06, TG-04, CI-16</td></tr>');
rep('<tr><td>Zoho trial expiry</td><td>No live oracle</td><td>Capture screenshots now; request a new trial before Phase 3</td></tr>',
 '<tr><td>Zoho trial expiry (14 Dec)</td><td>No live oracle for Sprint 20</td><td>Screens captured 10 Dec in the run folder; request a new trial if more checks are needed</td></tr>');

// new sections before Coverage by phase
rep('<section id="phases">', `<section id="tickets">
<h2>Ticket map</h2>
<p>Each case belongs to one ticket. "v1" is the count of cases from the 25 Nov plan; "New" is added in this version. Sprint 19 has ${sprintCount(19)} cases and Sprint 20 has ${sprintCount(20)}. Tickets that are not in a sprint keep their v1 cases; new cases will be added when they are planned.</p>
<div class="tbl"><table id="ticketTable">
<thead><tr><th>Ticket</th><th>Feature</th><th>Sprint</th><th>Dev</th><th class="num">v1</th><th class="num">New</th><th class="num">Total</th><th class="num">P0</th></tr></thead>
<tbody>
${tmapRows}
<tr><td></td><td><b>Total</b></td><td></td><td></td><td class="num"><b>${OLD.length}</b></td><td class="num"><b>${totNew}</b></td><td class="num"><b>${tot}</b></td><td class="num"><b>${ALL.filter(c => c[1] === 'P0').length}</b></td></tr>
</tbody></table></div>
<p>"No ticket yet" holds the encrypted answer fields, the survey API list and paging, and API rate limits. They stay in the plan in case product adds them later.</p>
</section>

<section id="zoho10">
<h2>Zoho live check 10 Dec</h2>
<p>Done in a Zoho Survey trial with one survey built from the airline template, a public link, 3 answers (1 complete, 2 partial), a second department, a custom role and a tag. Everything was deleted afterwards and checked through Zoho's API. Where the ticket asks for something else, the ticket wins; these rows tell you what you will see if you compare with Zoho.</p>
<div class="tbl"><table>
<thead><tr><th>Area</th><th>Ticket says</th><th>Zoho does</th><th>Cases</th></tr></thead>
<tbody>
${zdRows}
</tbody></table></div>
</section>

<section id="phases">`);

// catalogue intro + filters + columns
rep('"Ref" says where the expected behaviour comes from: <b>Live</b> (seen in Zoho on 25 Nov) or <b>Docs</b> (Zoho help centre).',
 '"Ref" says where the expected behaviour comes from: <b>Ticket</b> (the Plane ticket), <b>Live 10 Dec</b> or <b>Live</b> (seen in Zoho on 10 Dec or 25 Nov) or <b>Docs</b> (Zoho help centre). "Ticket" is the Plane item the case belongs to.');
rep('<label for="ft">Type<select id="ft"><option value="">All</option></select></label>',
 '<label for="ft">Type<select id="ft"><option value="">All</option></select></label>\n  <label for="fs">Sprint<select id="fs"><option value="">All</option><option value="19">Sprint 19</option><option value="20">Sprint 20</option><option value="0">Not in a sprint</option></select></label>\n  <label for="ftk">Ticket<select id="ftk"><option value="">All tickets</option></select></label>\n  <label for="fn">Version<select id="fn"><option value="">All</option><option value="new">New in v2</option><option value="old">From v1</option></select></label>');
rep('<thead><tr><th>ID</th><th>Pri</th><th>Case</th><th>Expected</th><th>Type</th><th class="num">Ph</th><th>Ref</th></tr></thead>',
 '<thead><tr><th>ID</th><th>Pri</th><th>Case</th><th>Expected</th><th>Type</th><th class="num">Ph</th><th>Ref</th><th>Ticket</th></tr></thead>');
rep('#cases td.exp{color:var(--muted)}', '#cases td.exp{color:var(--muted)}\n#cases td:nth-child(7){min-width:118px}\n#cases td:nth-child(8),td.mono{font-family:var(--font-mono);font-size:12px;white-space:nowrap}\n.pill.new{background:var(--p2-soft);color:var(--p2);margin-left:4px}');
rep('<li>Bug titles follow <code>Surveys | Descriptive title</code>.', '<li>Bug titles follow <code>Surveys | Descriptive title</code> and link the ticket the case belongs to.');
rep('<footer>Draft by QA, 25 Nov 2026. Expected results come from Zoho Survey (live trial and help centre) until a TAVI PRD exists.</footer>',
 '<footer>QA test plan v1 25 Nov 2026, v2 10 Dec 2026: mapped to the Plane Survey tickets, new cases from the Sprint 19 and 20 tickets and from a live Zoho Survey check on 10 Dec.</footer>');

// script
const AREA = {SL:"Survey list",CR:"Create methods",PG:"Pages",QT:"Question types",QS:"Question settings",LG:"Logic",VR:"Variables",ST:"Settings",TH:"Themes",LN:"Languages / RTL",PB:"Publishing",EM:"Email invites",RS:"Restrictions",RT:"Respondent page",RP:"Responses",AN:"Reports",HB:"Integrations",AD:"Admin / roles",API:"API",PF:"Performance",
  BR:"Brands",CO:"Company info",US:"Users",PR:"Profiles",PM:"Permissions",SH:"Sharing",AL:"Audit log",RB:"Recycle bin",LS:"List (v2)",CP:"Create page",ED:"Editor",TM:"Themes (v2)",TP:"Templates",TG:"Tags",SM:"Summary page",PU:"Publish page",HP:"Respondent (v2)",RR:"Responses (v2)",CI:"CRM integration"};
const TK = {}; order.forEach(t => TK[t] = [T[t][0], T[t][1]]);
const data = ALL.map(c => JSON.stringify(c)).join(',\n');
const script = `<script>
// [id, priority, phase, type, case, expected, ref, ticket]
const C = [
${data}
];
const NEWIDS = new Set(${JSON.stringify(NEW.map(c => c[0]))});
const TK = ${JSON.stringify(TK)};
const PH = {1:"Core builder and runtime",2:"Logic and settings",3:"Distribution",4:"Analytics",5:"TAVI integrations",6:"Advanced"};
const AREA = ${JSON.stringify(AREA)};
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\\"":"&quot;"}[c]));
Object.entries(AREA).forEach(([k,v]) => $("fa").insertAdjacentHTML("beforeend", \`<option value="\${k}">\${esc(v)}</option>\`));
[...new Set(C.map(c => c[3]))].sort().forEach(t => $("ft").insertAdjacentHTML("beforeend", \`<option>\${esc(t)}</option>\`));
Object.keys(TK).filter(Boolean).forEach(t => $("ftk").insertAdjacentHTML("beforeend", \`<option value="\${t}">\${t} \${esc(TK[t][0])}</option>\`));
$("ftk").insertAdjacentHTML("beforeend", '<option value="none">No ticket yet</option>');
const ptb = $("phaseTable").querySelector("tbody");
Object.entries(PH).forEach(([n,name]) => {
  const r = C.filter(c => c[2] == n), k = p => r.filter(c => c[1] === p).length;
  ptb.insertAdjacentHTML("beforeend", \`<tr><td>\${n}</td><td>\${esc(name)}</td><td class="num">\${r.length}</td><td class="num">\${k("P0")}</td><td class="num">\${k("P1")}</td><td class="num">\${k("P2")}</td></tr>\`);
});
const k = p => C.filter(c => c[1] === p).length;
ptb.insertAdjacentHTML("beforeend", \`<tr><td></td><td><b>Total</b></td><td class="num"><b>\${C.length}</b></td><td class="num">\${k("P0")}</td><td class="num">\${k("P1")}</td><td class="num">\${k("P2")}</td></tr>\`);
function render(){
  const q = $("fq").value.trim().toLowerCase(), a = $("fa").value, p = $("fp").value, ph = $("fph").value, t = $("ft").value, s = $("fs").value, tk = $("ftk").value, n = $("fn").value;
  const rows = C.filter(c => (!a || c[0].split("-")[0] === a) && (!p || c[1] === p) && (!ph || c[2] == ph) && (!t || c[3] === t)
    && (!s || String(TK[c[7]][1]) === s) && (!tk || (tk === "none" ? c[7] === "" : c[7] === tk))
    && (!n || (n === "new") === NEWIDS.has(c[0])) && (!q || c.join(" ").toLowerCase().includes(q)));
  $("cases").querySelector("tbody").innerHTML = rows.map(c => \`<tr><td>\${c[0]}\${NEWIDS.has(c[0]) ? '<span class="pill new">new</span>' : ''}</td><td><span class="pill \${c[1]}">\${c[1]}</span></td><td>\${esc(c[4])}</td><td class="exp">\${esc(c[5])}</td><td><span class="pill t">\${esc(c[3])}</span></td><td class="num">\${c[2]}</td><td>\${esc(c[6])}</td><td>\${c[7] || "—"}</td></tr>\`).join("") || \`<tr><td colspan="8">No cases match these filters.</td></tr>\`;
  $("count").textContent = \`\${rows.length} of \${C.length} cases\`;
}
["fq","fa","fp","fph","ft","fs","ftk","fn"].forEach(id => $(id).addEventListener(id === "fq" ? "input" : "change", render));
render();
</script>`;
const si = out.lastIndexOf('<script>');
if (si < 0) throw new Error('no script');
const se = out.indexOf('</script>', si) + 9;
out = out.slice(0, si) + script + out.slice(se);
fs.writeFileSync(OUT, out);
console.log('written', OUT, 'cases', tot, 'old', OLD.length, 'new', totNew, 'S19', sprintCount(19), 'S20', sprintCount(20), 'P0', ALL.filter(c => c[1] === 'P0').length);
order.forEach(t => console.log((t || 'none').padEnd(9), ALL.filter(c => c[7] === t).length));
