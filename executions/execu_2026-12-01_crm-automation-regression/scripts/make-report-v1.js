// Builds report.html for the CRM automation regression (Phase 1 so far) from out/results.jsonl + the plan.
const fs = require('fs'), path = require('path');
const RUN = path.resolve(__dirname, '..');
const PLAN = path.resolve(RUN, '../../docs/crm-automation-regression/plan-crm-automation-regression.md');
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// case titles from the plan tables
const titles = {}, prio = {};
for (const line of fs.readFileSync(PLAN, 'utf8').split(/\r?\n/)) {
  const m = line.match(/^\| ((AR|RP|WF|AP|BP)-\d+) \| (.+?) \| (.+?) \| (P\d) \|/);
  if (m) { titles[m[1]] = m[3]; prio[m[1]] = m[5]; }
}
// last verdict per case; drop helper rows like RP-05-recheck
const rows = fs.readFileSync(path.join(RUN, 'out/results.jsonl'), 'utf8').trim().split('\n').map(l => { try { return JSON.parse(l); } catch (e) { return null; } }).filter(Boolean);
const last = {}; for (const r of rows) if (/^(AR|RP|WF|AP|BP)-\d+$/.test(r.id)) last[r.id] = r;
const GROUPS = [['AR', 'Assignment Rules', 32], ['RP', 'Review Process', 30], ['WF', 'Workflow Rules + Actions', 46], ['AP', 'Approval Process', 34], ['BP', 'Blueprint', 36]];
const V = ['PASS', 'FAIL', 'BLOCKED', 'INCONCLUSIVE', 'NOT RUN'];
const count = g => { const c = Object.fromEntries(V.map(v => [v, 0])); for (const [id, r] of Object.entries(last)) if (id.startsWith(g + '-')) c[r.verdict] = (c[r.verdict] || 0) + 1; return c; };
const tot = Object.fromEntries(V.map(v => [v, 0])); const per = {};
for (const [g] of GROUPS) { per[g] = count(g); for (const v of V) tot[v] += per[g][v]; }
const all = V.reduce((a, v) => a + tot[v], 0);

const findings = [
  ['High', 'Workflow Rules', 'Only Field Update and Tags actions run. Task, Create Record, Owner Assignment, Webhook, scheduled actions and date-time rules do nothing', 'Since 28 Nov 19:47 UTC. Rechecked after each outage, still the same.', 'WF-11, 12, 21, 24, 25, 27, 29; AR-23; RP-25', 'Likely both apps: Desk "Add Tags" actions have failed since 30 Nov 12:14'],
  ['High', 'Review Process', 'A record is held "Pending for Review" and locked, but no review request is created, so the reviewer can\'t approve or reject it', 'Leads and Deals; screen, API and import. 14 review cases are blocked by it.', 'RP-05, RP-30', 'Same service and same date as NDC-3388'],
  ['High', 'Blueprint', 'No workflow runs after any blueprint transition (regression of NDC-2420)', 'The same On Edit workflow fires within about 3 s on a normal edit, so this is separate from the 28 Nov break.', 'BP-19 (BP-18 blocked)', 'Desk ticket blueprint check pending'],
  ['High', 'Approval Process', 'NDC-3388 (already filed): a record goes to "Pending approval" but no approval request is created', 'Still failing on 1 Dec. 24 approval cases are blocked by it.', 'AP-04', 'Approval lists are shared by both apps'],
  ['Medium', 'Assignment Rules', 'An imported lead is saved with no owner when the chosen assignment rule doesn\'t assign it', 'Happens when the rule is inactive, deleted, API only, "Leave unassigned" with no match, or switched on less than about 90 s before the import. 18 Oct gave the importer as owner.', 'AR-20, AR-26', 'Desk check pending'],
  ['Medium', 'Assignment Rules', 'The follow-up task set on a rule entry is not created when the entry assigns a record', 'Owner is set correctly. Probably the same cause as the first finding.', 'AR-23', ''],
  ['Medium', 'Review Process', 'Editing a lead so it matches the review criteria puts it under review and locks it', 'Review should run only on create (your 19 Oct ruling; Zoho reviews on create only).', 'RP-13', ''],
  ['Medium', 'Workflow Rules', 'Execution History has had no rows since 28 Nov 19:47, although rules still run', 'One new row appeared on 1 Dec 13:15 UTC. Assignment runs never write rows.', 'WF-42', 'Desk keeps logging'],
  ['Medium', 'Workflow Rules', 'Rule chaining stopped: rule A (On Edit) makes rule B match, but B runs only on the next manual edit', 'It chained on 20 Oct. May be a side effect of the first finding.', 'WF-35', ''],
  ['Medium', 'Blueprint', 'Deleting a blueprint that still has records closes the dialog with no message, and the blueprint stays', 'The dialog says records keep their stage. The server refuses with "Revoke those records first", but the screen never shows it.', 'BP-04', ''],
  ['Low', 'Workflow Rules', 'Several conditions in one rule are refused as duplicates when they start with the same check', 'The same conditions in a different order save fine.', 'WF-17', 'Check runs in the shared service: test on Desk'],
  ['Low', 'Blueprint', 'The "Ask Tia" button covers the Publish button in the blueprint designer', 'At 1366, 1600 and 1920 widths.', 'BP-13 area', 'CRM screen only'],
  ['Low', 'Workflow Rules', 'The rules list API returns only 50 rules and ignores page/limit (pages only with skip/take)', 'The settings screen lists all rules, so users aren\'t affected. API only, so deferred under your rule.', 'WF-37', 'Deferred'],
  ['Low', 'Assignment Rules', 'An invalid rule condition returns 500 instead of 400', 'API only.', 'AR-15', 'Deferred'],
  ['Question', 'Blueprint', 'Can a Desk blueprint permission open CRM blueprint settings?', 'Mahmoud Samy (CRM User profile) can manage CRM blueprints; his permissions include Desk blueprint management. Needs an account with only the CRM User profile to settle.', 'BP-36', 'Possible leak between the two apps'],
];
const retestsFixed = [['NDC-2419', 'Import / API assignment sets the owner'], ['NDC-2714', 'Rule saved again still assigns on import'], ['NDC-2298', 'API-only rule not applied to imports'], ['NDC-2411', 'Suspended user skipped in round robin'], ['NDC-2321', 'Timeline names the assignment rule and the workflow update'], ['NDC-2296', 'Lead pending approval can\'t be converted or deleted'], ['NDC-2297', 'Lead held for review can\'t be converted'], ['NDC-2391', '"Lead Owner is" condition matches'], ['NDC-3052', 'Create Record without a required field refused at save'], ['NDC-3217', 'Formula recalculated after workflow and blueprint updates'], ['NDC-3011', 'Validation rule blocks a value typed in a transition form'], ['NDC-2729', 'Create task/call/meeting after-transition settings'], ['NDC-2730', 'Workflow can\'t send a governed lead back a stage'], ['NDC-3182', 'Module names shown in the automation lists']];
const gapsBuilt = ['Workflow triggers on Notes and Score', 'Up to 10 conditions per rule, first match wins', 'Meeting, Call, Function and Create Connected Record actions', 'Scheduled Field Update and Owner Assignment', 'Review event functions and webhook on screen (gap 2.7)', 'Rejection reasons set per review process (gap 2.8)'];

const pill = v => `<span class="pill p-${v.replace(' ', '')}">${esc(v === 'INCONCLUSIVE' ? 'Inconclusive' : v[0] + v.slice(1).toLowerCase())}</span>`;
const bar = c => { const n = V.reduce((a, v) => a + c[v], 0) || 1; return `<div class="bar" role="img" aria-label="${V.map(v => c[v] + ' ' + v.toLowerCase()).join(', ')}">${V.filter(v => c[v]).map(v => `<span class="seg s-${v.replace(' ', '')}" style="width:${(c[v] / n * 100).toFixed(2)}%"></span>`).join('')}</div>`; };

const groupTables = GROUPS.map(([g, name, n]) => {
  const ids = Object.keys(last).filter(i => i.startsWith(g + '-')).sort((a, b) => +a.split('-')[1] - +b.split('-')[1]);
  const c = per[g];
  return `<details class="grp" id="g-${g}"><summary><span class="gname">${esc(name)}</span><span class="gcount">${ids.length} cases · ${c.PASS} pass · ${c.FAIL} fail · ${c.BLOCKED} blocked · ${c.INCONCLUSIVE} inconclusive${c['NOT RUN'] ? ' · ' + c['NOT RUN'] + ' not run' : ''}</span>${bar(c)}</summary>
  <div class="tw"><table><thead><tr><th>ID</th><th>Case</th><th>P</th><th>Result</th><th>Note</th></tr></thead><tbody>${ids.map(id => `<tr class="r-${last[id].verdict.replace(' ', '')}"><td class="mono">${id}</td><td>${esc(titles[id] || '')}</td><td class="mono">${prio[id] || ''}</td><td>${pill(last[id].verdict)}</td><td class="note">${esc(last[id].note)}</td></tr>`).join('')}</tbody></table></div></details>`;
}).join('\n');

const html = `<title>CRM Automation Regression</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&family=Sora:wght@500;600&display=swap">
<style>
/* Layout: one reading column; summary first (status, the break, counts), then findings, then per-case detail folded. */
:root{--bg:#f6f7f9;--surface:#ffffff;--fg:#1b2430;--muted:#5b6676;--line:#dde2e8;--accent:#2457a6;
--pass:#1f7a4d;--fail:#b4232c;--blocked:#8a5a00;--inc:#5b5f97;--notrun:#7a828c;
--pass-bg:#e5f3ec;--fail-bg:#fbe7e8;--blocked-bg:#fbf0d9;--inc-bg:#ebebf7;--notrun-bg:#eceef1;--callout:#fff6e5;
--f-display:"Sora","Segoe UI",system-ui,sans-serif;--f-body:"IBM Plex Sans","Segoe UI",system-ui,sans-serif;--f-mono:"IBM Plex Mono",ui-monospace,Consolas,monospace}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#11161d;--surface:#18202a;--fg:#e4e9ef;--muted:#9aa6b4;--line:#2a3542;--accent:#7fa8e8;
--pass:#5cc493;--fail:#ef7d84;--blocked:#e0b04f;--inc:#a7abe6;--notrun:#9aa3ad;--pass-bg:#16342a;--fail-bg:#3a1c20;--blocked-bg:#3a2e12;--inc-bg:#25264a;--notrun-bg:#232b34;--callout:#2e2614;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#11161d;--surface:#18202a;--fg:#e4e9ef;--muted:#9aa6b4;--line:#2a3542;--accent:#7fa8e8;
--pass:#5cc493;--fail:#ef7d84;--blocked:#e0b04f;--inc:#a7abe6;--notrun:#9aa3ad;--pass-bg:#16342a;--fail-bg:#3a1c20;--blocked-bg:#3a2e12;--inc-bg:#25264a;--notrun-bg:#232b34;--callout:#2e2614;color-scheme:dark}
body{background:var(--bg);color:var(--fg);font:15px/1.55 var(--f-body);padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
.wrap{max-width:1080px;margin:0 auto;padding-block:32px 64px;display:flex;flex-direction:column;gap:28px}
h1,h2{font-family:var(--f-display);text-wrap:balance;margin:0}h1{font-size:1.9rem;font-weight:600}h2{font-size:1.25rem;font-weight:600}
.eyebrow{font:500 .75rem var(--f-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.lede{color:var(--muted);max-width:68ch;margin:6px 0 0}
section{display:flex;flex-direction:column;gap:12px;min-width:0}
.meta{display:flex;flex-wrap:wrap;gap:8px 24px;font-size:.88rem;color:var(--muted)}.meta b{color:var(--fg);font-weight:500}
.callout{background:var(--callout);border-left:4px solid var(--blocked);padding:14px 18px;border-radius:6px;display:flex;flex-direction:column;gap:6px}
.callout p{margin:0;max-width:75ch}
.tiles{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}
.tile{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:12px 14px;display:flex;flex-direction:column;gap:2px}
.tile .n{font:600 1.6rem var(--f-display);font-variant-numeric:tabular-nums}.tile .l{font-size:.8rem;color:var(--muted)}
.t-PASS .n{color:var(--pass)}.t-FAIL .n{color:var(--fail)}.t-BLOCKED .n{color:var(--blocked)}.t-INCONCLUSIVE .n{color:var(--inc)}
@media (max-width:640px){.tiles{grid-template-columns:repeat(2,minmax(0,1fr))}}
.tw{overflow-x:auto;background:var(--surface);border:1px solid var(--line);border-radius:8px}
table{border-collapse:collapse;width:100%;font-size:.88rem}th,td{text-align:left;padding:8px 10px;border-bottom:1px solid var(--line);vertical-align:top}
th{font:500 .72rem var(--f-mono);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);background:var(--surface);position:sticky;top:0}
tbody tr:last-child td{border-bottom:0}td.num{font-variant-numeric:tabular-nums;text-align:right}
.mono{font-family:var(--f-mono);font-size:.82rem;white-space:nowrap}.note{color:var(--muted);min-width:260px}
.pill{display:inline-block;font:500 .72rem var(--f-mono);padding:2px 8px;border-radius:999px;white-space:nowrap}
.p-PASS{background:var(--pass-bg);color:var(--pass)}.p-FAIL{background:var(--fail-bg);color:var(--fail)}.p-BLOCKED{background:var(--blocked-bg);color:var(--blocked)}.p-INCONCLUSIVE{background:var(--inc-bg);color:var(--inc)}.p-NOTRUN{background:var(--notrun-bg);color:var(--notrun)}
.sev{font:600 .72rem var(--f-mono);padding:2px 8px;border-radius:4px;white-space:nowrap}
.sev-High{background:var(--fail-bg);color:var(--fail)}.sev-Medium{background:var(--blocked-bg);color:var(--blocked)}.sev-Low{background:var(--notrun-bg);color:var(--notrun)}.sev-Question{background:var(--inc-bg);color:var(--inc)}
.bar{display:flex;height:8px;border-radius:4px;overflow:hidden;background:var(--notrun-bg);width:100%}
.seg{display:block;height:100%}.s-PASS{background:var(--pass)}.s-FAIL{background:var(--fail)}.s-BLOCKED{background:var(--blocked)}.s-INCONCLUSIVE{background:var(--inc)}.s-NOTRUN{background:var(--notrun)}
.grp{background:var(--surface);border:1px solid var(--line);border-radius:8px}
.grp summary{cursor:pointer;padding:12px 16px;display:grid;grid-template-columns:auto 1fr;gap:6px 16px;align-items:center}
.grp summary .bar{grid-column:1/-1}.gname{font:600 1rem var(--f-display)}.gcount{color:var(--muted);font-size:.85rem;text-align:right}
.grp[open] summary{border-bottom:1px solid var(--line)}.grp .tw{border:0;border-radius:0 0 8px 8px}
.grp summary:focus-visible,a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media (max-width:760px){.cols{grid-template-columns:1fr}}
.card{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:14px 16px;display:flex;flex-direction:column;gap:8px;min-width:0}
.card h3{margin:0;font:600 .95rem var(--f-display)}.card ul,.card ol{margin:0;padding-left:1.2em;display:flex;flex-direction:column;gap:4px}
.legend{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:.8rem;color:var(--muted)}.legend span{display:inline-flex;align-items:center;gap:6px}.legend i{width:10px;height:10px;border-radius:2px;display:inline-block}
.small{font-size:.82rem;color:var(--muted)}
</style>
<div class="wrap">
<header>
<div class="eyebrow">NDC-Staging CRM · go-live regression · Phase 1 of 5</div>
<h1>CRM Automation Regression</h1>
<p class="lede">Assignment Rules, Review Process, Workflow Rules + Actions, Approval Process and Blueprint, run on Leads, Deals, Tasks and a QA custom module. This report covers Phase 1 (the five feature groups) and the 10 PM retest of every failed and blocked case. Execution order, the Desk check and cleanup are still to come.</p>
</header>
<div class="meta"><span>Run date <b>1 Dec 2026</b></span><span>Host <b>staging-crm.taviportal.com</b></span><span>Plan <b>v2, 205 cases</b> (178 in Phase 1)</span><span>Accounts <b>Owner, CRM Admin approver, Manager, standard User</b></span><span>Plane <b>nothing filed yet</b></span></div>

<section>
<h2>10 PM retest (1 Dec, 20:00–20:45 UTC)</h2>
<p>All 66 failed and blocked cases were run again on a fresh build check: AR 4, RP 17, WF 17, AP 25, BP 3. <b>Nothing is fixed and nothing new broke.</b> Every case kept its verdict (19 fail, 47 blocked), so the totals below are unchanged.</p>
<div class="tiles">
<div class="tile"><span class="n">66</span><span class="l">Retested</span></div>
<div class="tile t-PASS"><span class="n">0</span><span class="l">Now fixed</span></div>
<div class="tile t-FAIL"><span class="n">19</span><span class="l">Still failing</span></div>
<div class="tile t-BLOCKED"><span class="n">47</span><span class="l">Still blocked</span></div>
</div>
<div class="tw"><table><thead><tr><th>Group</th><th>What the retest showed</th></tr></thead><tbody>
<tr><td>Approval Process</td><td>NDC-3388 still: two fresh leads (API and screen) went to "Pending approval" with no approval request, nothing in the queue or My Approvals. Newest queue item is still 28 Nov 19:47. AP-04 fails; 24 cases stay blocked.</td></tr>
<tr><td>Review Process</td><td>RP-F1 still: a fresh lead and a deal are locked "Pending for Review" with no review request. RP-F2 still: review runs on edit (RP-13). <b>New detail:</b> switching a review process off does not unlock the records it locked, so they stay uneditable.</td></tr>
<tr><td>Workflow Rules</td><td>F-WF-1 still: only Field Update runs; Task, Create Record, Owner Assignment, Webhook, scheduled and date-time actions do nothing. F-WF-2 still: no execution row written all evening (newest 1 Dec 13:15). F-WF-3 chaining still broken. NDC-2510 still open (WF-22).</td></tr>
<tr><td>Assignment Rules</td><td>AR-F1 still: imports leave no owner when no entry matches or the chosen rule is inactive (AR-20, AR-26). AR-23 follow-up task still missing. AR-12 still blocked: the web form share link opens a blank page (possible new finding, to confirm with the web form owner first).</td></tr>
<tr><td>Blueprint</td><td>F-BP-1 still: no workflow runs after any transition, while a plain edit runs it in seconds (BP-19; BP-18 stays blocked). F-BP-2 still: deleting a blueprint with records closes silently and changes nothing (BP-04).</td></tr>
</tbody></table></div>
<p class="small">All QA REG rules, processes and blueprints were checked off through the API after the retest. Each retest verdict is in the result log with a note starting "10 PM retest:".</p>
</section>

<section>
<h2>Phase 1 result</h2>
<div class="tiles">
${['PASS', 'FAIL', 'BLOCKED', 'INCONCLUSIVE'].map(v => `<div class="tile t-${v}"><span class="n">${tot[v]}</span><span class="l">${v === 'INCONCLUSIVE' ? 'Inconclusive' : v[0] + v.slice(1).toLowerCase()}</span></div>`).join('')}
<div class="tile"><span class="n">${all}</span><span class="l">Cases with a verdict</span></div>
</div>
<div class="tw"><table><thead><tr><th>Group</th><th class="num">Pass</th><th class="num">Fail</th><th class="num">Blocked</th><th class="num">Inconcl.</th><th class="num">Total</th><th style="width:30%">Spread</th></tr></thead><tbody>
${GROUPS.map(([g, name]) => { const c = per[g]; const n = V.reduce((a, v) => a + c[v], 0); return `<tr><td><a href="#g-${g}" style="color:inherit">${esc(name)}</a></td><td class="num">${c.PASS}</td><td class="num">${c.FAIL}</td><td class="num">${c.BLOCKED}</td><td class="num">${c.INCONCLUSIVE}</td><td class="num">${n}</td><td>${bar(c)}</td></tr>`; }).join('')}
</tbody></table></div>
<div class="legend"><span><i class="s-PASS"></i>Pass</span><span><i class="s-FAIL"></i>Fail</span><span><i class="s-BLOCKED"></i>Blocked</span><span><i class="s-INCONCLUSIVE"></i>Inconclusive</span></div>
</section>

<section>
<div class="callout">
<strong>One break blocks most of the run: 28 Nov 2026, 19:47 UTC</strong>
<p>Since that minute the shared workflow service has stopped creating approval requests (NDC-3388) and review requests, stopped running every workflow action except Field Update and Tags, and stopped writing the workflow execution log. 47 of the 178 cases are blocked, almost all by this. Blueprints are not affected: their after-transition actions, SLA escalation and timed transitions all ran.</p>
<p>Because CRM and Desk share this service, the fix should be checked on both apps. Desk "Add Tags" actions have also failed since 30 Nov 12:14.</p>
</div>
</section>

<section>
<h2>Findings (${findings.length}, none filed yet)</h2>
<p class="small">The Desk check (Phase 3) will add a scope to each one: both apps, CRM screen only, CRM service only, or by design.</p>
<div class="tw"><table><thead><tr><th>Severity</th><th>Feature</th><th>Finding</th><th>Cases</th><th>CRM / Desk</th></tr></thead><tbody>
${findings.map(f => `<tr><td><span class="sev sev-${f[0]}">${f[0]}</span></td><td>${esc(f[1])}</td><td><b style="font-weight:500">${esc(f[2])}</b><div class="small">${esc(f[3])}</div></td><td class="mono" style="white-space:normal">${esc(f[4])}</td><td class="small">${esc(f[5] || 'Desk check pending')}</td></tr>`).join('')}
</tbody></table></div>
</section>

<section class="cols">
<div class="card"><h3>Earlier fixes that still hold (${retestsFixed.length})</h3><ul>${retestsFixed.map(r => `<li><span class="mono">${r[0]}</span> ${esc(r[1])}</li>`).join('')}</ul><p class="small">Still open: NDC-2510 (Task action with an invalid status). NDC-2511 can't be checked while date rules don't run.</p></div>
<div class="card"><h3>NDC-2294 gap list is out of date</h3><p class="small" style="margin:0">These items are listed as missing but are now on screen:</p><ul>${gapsBuilt.map(g => `<li>${esc(g)}</li>`).join('')}</ul></div>
</section>

<section class="cols">
<div class="card"><h3>Decisions recorded</h3><ul>
<li>Workflow and assignment rule access is set per profile by design. A standard User who can manage rules is expected (WF-46, AR-31 pass).</li>
<li>Review runs on create only (19 Oct ruling), so review on edit is a finding.</li>
<li>Bugs reachable only through the API are deferred.</li>
<li>Zoho comparison from docs and earlier live-Zoho runs only.</li></ul></div>
<div class="card"><h3>Run conditions</h3><ul>
<li>Staging went down three times on 1 Dec (about 11:50, 12:25 and 14:00 UTC): sign-in returned 502 and data calls 500. Agents stopped each time without retrying sign-ins; no rate-limit blocks.</li>
<li>At most 3 agents ran at once (from mid-run, on request).</li>
<li>The approver's inbox wasn't available, so email actions were checked through logs only (BP-15, WF-20).</li>
<li>Hosted web forms return 404, so AR-12 is blocked.</li></ul></div>
</section>

<section>
<h2>Every case</h2>
<p class="small">Open a group to see each case, its priority and the tester's note. Where a case was run more than once, the last result is shown.</p>
${groupTables}
</section>

<section class="cols">
<div class="card"><h3>Next</h3><ol>
<li>Phase 2: execution order and end-to-end (27 cases). About two thirds need a review or approval decision and will stay blocked until the 28 Nov break is fixed.</li>
<li>Phase 3: check every finding on Desk and set its scope.</li>
<li>Phase 4: findings report and Plane drafts for your review.</li>
<li>Phase 5: cleanup and baseline comparison.</li></ol></div>
<div class="card"><h3>Left on staging (all switched off)</h3><ul>
<li>QA REG rules and processes in every feature, QA REG layouts on Leads, Deals and Tasks, and the QA REG Custom module.</li>
<li>About 600 QA REG records, including 400 bulk import leads. Some are locked by review or approval and need a reset before they can be deleted.</li>
<li>Web form "QA REG AR web form", the validation rule and formula field on QA REG Custom, and the contact from the BP-35 conversion.</li>
<li>Mahmoud Samy's reporting manager is set for the run and will be removed.</li></ul></div>
</section>
<p class="small">Generated ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC from the run's result log.</p>
</div>`;
fs.writeFileSync(path.join(RUN, 'report.html'), html);
console.log('report.html', html.length, 'bytes', JSON.stringify(tot), all);
