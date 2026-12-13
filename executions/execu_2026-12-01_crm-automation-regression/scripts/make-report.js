// Builds report.html (Phase 4 final report) for the CRM automation regression from out/results.jsonl + the plan.
// Styles come from scripts/make-report-v1.js (the Phase 1 report) so the page keeps its look.
const fs = require('fs'), path = require('path');
const RUN = path.resolve(__dirname, '..');
const PLAN = path.resolve(RUN, '../../docs/crm-automation-regression/plan-crm-automation-regression.md');
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const HEAD = fs.readFileSync(path.join(__dirname, 'make-report-v1.js'), 'utf8').split('\n').slice(53, 101).join('\n');

// case titles from the plan tables
const titles = {}, prio = {};
for (const line of fs.readFileSync(PLAN, 'utf8').split(/\r?\n/)) {
  let m = line.match(/^\| ((AR|RP|WF|AP|BP|OR)-\d+) \| (.+?) \| (.+?) \| (P\d) \|/);
  if (m) { titles[m[1]] = m[3]; prio[m[1]] = m[5]; continue; }
  m = line.match(/^\| (E2E-\d+) \| (.+?) \|/); if (m) { titles[m[1]] = m[2]; prio[m[1]] = 'P0'; }
}
const rows = fs.readFileSync(path.join(RUN, 'out/results.jsonl'), 'utf8').trim().split('\n').map(l => { try { return JSON.parse(l); } catch (e) { return null; } }).filter(Boolean);
const last = {}; for (const r of rows) if (/^(AR|RP|WF|AP|BP|OR|E2E)-\d+$/.test(r.id)) last[r.id] = r;
const GROUPS = [['AR', 'Assignment Rules', 32], ['RP', 'Review Process', 30], ['WF', 'Workflow Rules + Actions', 46], ['AP', 'Approval Process', 34], ['BP', 'Blueprint', 36], ['OR', 'Execution order (Phase 2)', 22], ['E2E', 'End-to-end journeys (Phase 2)', 5]];
const V = ['PASS', 'FAIL', 'BLOCKED', 'INCONCLUSIVE', 'NOT RUN'];
const count = g => { const c = Object.fromEntries(V.map(v => [v, 0])); for (const [id, r] of Object.entries(last)) if (id.startsWith(g + '-')) c[r.verdict] = (c[r.verdict] || 0) + 1; return c; };
const tot = Object.fromEntries(V.map(v => [v, 0])); const per = {};
for (const [g] of GROUPS) { per[g] = count(g); for (const v of V) tot[v] += per[g][v]; }
const all = V.reduce((a, v) => a + tot[v], 0);

// Filed tickets with their 2 Dec retest (sources: PROGRESS.md, findings-*.md, desk-check-*.md)
const tickets = [
  ['NDC-3388', 'High', 'Approval Process', 'Record goes to "Pending approval" but no request is created', 'CRM (shared processor)', 'INTERMITTENT', 'Requests arrive in 14–18 s while the background processor runs; it stalled 28 Nov 19:47 → 2 Dec 07:27, again 07:27 → 09:40 and 10:13 → 10:32. Comment posted 2 Dec.'],
  ['NDC-3396', 'High', 'Workflow Rules', 'Task, Create Record, Email, Webhook and scheduled actions never run', 'Both', 'PARTIAL', 'CRM: every action type runs since about 09:40. Desk: Add Tags is logged Succeeded but the ticket shows Tags (0).'],
  ['NDC-3397', 'High', 'Blueprint', 'Workflow rules don\'t run after a blueprint transition', 'Both', 'PARTIAL', 'Fixed on Desk (priority set right after the transition). CRM still fails; a plain edit fires the same rule.'],
  ['NDC-3398', 'Medium', 'Assignment Rules', 'Imported or web form lead saved with no owner', 'CRM only (service)', 'PARTIAL', 'Web form now gets the owner. Imports with an inactive, deleted or "leave unassigned" rule still save Lead Owner "—".'],
  ['NDC-3399', 'Medium', 'Review Process', 'Editing a lead into the review criteria locks it for review', 'CRM only (service)', 'STILL FAILS', 'A renamed lead is held at the moment of the edit.'],
  ['NDC-3400', 'Medium', 'Review Process', '"Release them unreviewed" leaves records locked', 'CRM only (service)', 'FIXED', 'Release now unlocks all held records; "Reject all" also unlocks (RP-19 pass). May depend on the processor running.'],
  ['NDC-3401', 'Medium', 'Workflow Rules', 'Execution History gets no new rows', 'Both', 'FIXED', 'New rows on CRM and Desk while the processor runs.'],
  ['NDC-3402', 'Medium', 'Workflow Rules', 'Rule chaining: rule A\'s update doesn\'t trigger rule B', 'Both', 'STILL FAILS', 'CRM and Desk: rule B has no execution for the record.'],
  ['NDC-3403', 'Medium', 'Blueprint', 'Deleting a blueprint with records fails silently', 'CRM only (screen)', 'PARTIAL', 'The reason now shows after Delete; the dialog still promises release and offers no Revoke.'],
  ['NDC-3405', 'Low', 'Blueprint', '"Ask Tia" covers the Publish button', 'CRM only (screen)', 'STILL FAILS', 'At 1366, 1600 and 1920 widths.'],
  ['NDC-3406', 'Medium', 'Blueprint', 'A user without the CRM blueprint permission manages CRM blueprints', 'Both (shared permission check)', 'STILL FAILS', 'No CRM-only account exists to settle whether the Desk permission is accepted or none is checked.'],
  ['NDC-2510', '—', 'Workflow Rules', 'Task action with an invalid status (older ticket)', 'Both', 'PARTIAL', 'Run time now fails with a clear 422 and no task; the rule still saves the invalid status. Comment posted 2 Dec.'],
  ['NDC-3404', 'Low', 'Workflow Rules', 'Conditions sharing criteria refused as duplicates', '—', 'CANCELLED', 'Test error: the screen saves them. Cancelled with a comment.'],
];
const newScope = (() => { try { return JSON.parse(fs.readFileSync(path.join(RUN, 'out/new-scope.json'), 'utf8')); } catch (e) { return {}; } })();
const drafts = [
  ['F-AP1 → NDC-3444', 'Medium', 'Approval Process', 'A user whose profile can\'t approve can be chosen as approver; the record then waits at that level forever', 'The process saves with a Manager- or User-profile approver and no warning. At that level the approver gets 403 workflow:approval:act and the request does not fall back to the process admins as the settings text promises.', 'AP-14'],
  ['OR-F3 → NDC-3445', 'Medium', 'Approval Process', 'An approver set to "record owner" gets the API caller instead of the owner the assignment rule sets', 'Approval runs at create; the assignment rule on API create runs about 15 s later through the background processor. Repeats B-05 from the 19 Oct run.', 'OR-03'],
  ['F-WF-6 → NDC-3446', 'Medium', 'Workflow Rules', 'A task created by a workflow Task action doesn\'t show in the record\'s Activities', 'The task exists and is linked to the lead, but has no related_record_id, and Activities lists only tasks with it. Assignment-rule follow-up tasks do show.', 'WF-21'],
];
const notes = [
  ['OR-F1', 'API only', 'A criteria condition sent with "negate": true is accepted and saved without the negation, reversing its meaning (shared service). Not filed under the API-only rule.'],
  ['F-WF-5', 'API only', 'The rules list API returns 50 and ignores page/limit; the screen lists every rule.'],
  ['AR 500', 'API only', 'An unknown assignment condition kind returns 500 instead of 400 on /workflow/assignment-rules (both apps); Desk\'s own rule API returns 400.'],
  ['Stall loses actions?', 'Recheck', 'Three approvals decided during the 10:15–10:35 stall ran their field updates but never created their final Task action. Recheck once the processor is stable.'],
  ['Status reset', 'Note', 'After an owner status reset the old approval request still reads "approved".'],
  ['Web form links', 'Question', 'Desk web form share links point at the CRM host; on the Desk host they give an nginx 404. For the web form owner.'],
];
const decisions = [
  ['AP-09', 'A CRM Admin can approve a record they submitted themselves. The Oct runs treated this as allowed for admin profiles. Keep as is?'],
  ['NDC-3406', 'Needs a CRM user with no Desk role to tell whether the Desk permission is accepted or no permission is checked.'],
  ['Deploy on 2 Dec', 'Ask the devs whether a staging deploy went out at about 09:40 UTC and what it contained: several tickets changed then without being moved in Plane.'],
];
const differences = [
  ['Review process', 'Exists', 'None (Zoho Desk has no field-level review)'],
  ['Approvals', 'Rule-based approval processes on any module', 'Manual ticket approvals, blueprint approval step and web form hold'],
  ['Assignment rules', 'One rule picked per import; a lead should always get an owner; entries have a follow-up task and "users matching conditions"', 'Own /desk/assignment-rules per department (teams, round robin, skills); a ticket may stay unassigned; rules run on import only with "Trigger automation"'],
  ['Workflow rules', 'Belong to a module and layout; triggers include Record Note, Score, Convert, portal access', 'Belong to departments; ticket triggers (Customer Reply, Agent Response, Happiness Rating, Approval); Resolution is read-only for Field Update'],
  ['Tags', 'Per module', 'Per department'],
  ['Blueprint', 'Any pick list on a module and layout; approval is a separate process', 'Ticket status per department; approval inside a transition; designer has Save Draft / Save and Publish in the top bar'],
  ['Process lists', 'Approval and review process lists ignore the app key: harmless while Desk has no screen for them, worth telling the devs', ''],
];
const timeline = [
  ['28 Nov 19:47', 'Background processor stops with no error: no approval or review requests, only Field Update and Tags actions run, no execution rows.'],
  ['1 Dec', 'Phase 1 runs against the stall; 10 PM retest: nothing changed.'],
  ['2 Dec 07:27', 'Processor runs once and clears the backlog (requests appear back-dated), then stops again.'],
  ['2 Dec ~09:40', 'Processor live again, most likely after a deploy: Task and Create Record start running, several tickets change.'],
  ['2 Dec 10:13–10:32', 'Stalled again for about 20 minutes, then live.'],
  ['2 Dec ~11:00', 'Short full staging outage (sign-in 502), back by 11:03.'],
];
const retestsFixed = [['NDC-2419', 'Import / API assignment sets the owner'], ['NDC-2714', 'Rule saved again still assigns on import'], ['NDC-2298', 'API-only rule not applied to imports'], ['NDC-2411', 'Suspended user skipped in round robin'], ['NDC-2321', 'Timeline names the assignment rule and the workflow update'], ['NDC-2296', 'Lead pending approval can\'t be converted or deleted'], ['NDC-2297', 'Lead held for review can\'t be converted'], ['NDC-2391', '"Lead Owner is" condition matches'], ['NDC-3052', 'Create Record without a required field refused at save'], ['NDC-3217', 'Formula recalculated after workflow and blueprint updates'], ['NDC-3011', 'Validation rule blocks a value typed in a transition form'], ['NDC-2729', 'Create task/call/meeting after-transition settings'], ['NDC-2730', 'Workflow can\'t send a governed lead back a stage'], ['NDC-3182', 'Module names shown in the automation lists'], ['NDC-2539', 'Approval webhook carries record id and owner'], ['NDC-2334', 'Deal enters the blueprint only after approval']];
const gapsBuilt = ['Workflow triggers on Notes and Score', 'Up to 10 conditions per rule, first match wins', 'Meeting, Call, Function and Create Connected Record actions', 'Scheduled Field Update and Owner Assignment', 'Review event functions and webhook on screen (gap 2.7)', 'Rejection reasons set per review process (gap 2.8)'];

const pill = v => `<span class="pill p-${v.replace(' ', '')}">${esc(v === 'INCONCLUSIVE' ? 'Inconclusive' : v[0] + v.slice(1).toLowerCase())}</span>`;
const tpill = v => `<span class="tp tp-${v.replace(/ /g, '')}">${esc(v[0] + v.slice(1).toLowerCase())}</span>`;
const bar = c => { const n = V.reduce((a, v) => a + c[v], 0) || 1; return `<div class="bar" role="img" aria-label="${V.map(v => c[v] + ' ' + v.toLowerCase()).join(', ')}">${V.filter(v => c[v]).map(v => `<span class="seg s-${v.replace(' ', '')}" style="width:${(c[v] / n * 100).toFixed(2)}%"></span>`).join('')}</div>`; };
const groupTables = GROUPS.map(([g, name]) => {
  const ids = Object.keys(last).filter(i => i.startsWith(g + '-')).sort((a, b) => +a.split('-')[1] - +b.split('-')[1]);
  const c = per[g];
  return `<details class="grp" id="g-${g}"><summary><span class="gname">${esc(name)}</span><span class="gcount">${ids.length} cases · ${c.PASS} pass · ${c.FAIL} fail · ${c.BLOCKED} blocked · ${c.INCONCLUSIVE} inconclusive</span>${bar(c)}</summary>
  <div class="tw"><table><thead><tr><th>ID</th><th>Case</th><th>P</th><th>Result</th><th>Note</th></tr></thead><tbody>${ids.map(id => `<tr class="r-${last[id].verdict.replace(' ', '')}"><td class="mono">${id}</td><td>${esc(titles[id] || '')}</td><td class="mono">${prio[id] || ''}</td><td>${pill(last[id].verdict)}</td><td class="note">${esc(last[id].note)}</td></tr>`).join('')}</tbody></table></div></details>`;
}).join('\n');
const tc = s => tickets.filter(t => t[5] === s).length;

const html = `<title>CRM Automation Regression</title>
${HEAD.replace(/^<title>.*$/m, '')}
<style>
.tp{display:inline-block;font-size:.72rem;font-weight:600;letter-spacing:.03em;padding:2px 8px;border-radius:999px;white-space:nowrap}
.tp-FIXED{background:var(--pass-bg);color:var(--pass)}.tp-PARTIAL{background:var(--blocked-bg);color:var(--blocked)}.tp-STILLFAILS{background:var(--fail-bg);color:var(--fail)}
.tp-INTERMITTENT{background:var(--inc-bg);color:var(--inc)}.tp-CANCELLED{background:var(--notrun-bg);color:var(--notrun)}
.tl{display:grid;grid-template-columns:minmax(120px,auto) 1fr;gap:6px 16px;margin:8px 0 0}.tl dt{font-family:"IBM Plex Mono",monospace;font-size:.85rem;color:var(--muted)}.tl dd{margin:0}
</style>
<div class="wrap">
<header>
<div class="eyebrow">NDC-Staging CRM · go-live regression · Phases 0–3 done · Phase 4 report for your review</div>
<h1>CRM Automation Regression</h1>
<p class="lede">Assignment Rules, Review Process, Workflow Rules + Actions, Approval Process and Blueprint on Leads, Deals, Tasks and a QA custom module, plus the order of all five together and five end-to-end journeys. Every finding was also checked on Desk, because CRM and Desk share one workflow service.</p>
</header>
<div class="meta"><span>Run <b>1–2 Dec 2026</b></span><span>Host <b>staging-crm.taviportal.com</b></span><span>Plan <b>v2, 205 cases</b></span><span>Plane <b>14 filed (13 open, 1 cancelled), 2 comments</b></span><span>Cleanup <b>pending (Phase 5)</b></span></div>

<section>
<h2>Result</h2>
<div class="tiles">
${['PASS', 'FAIL', 'BLOCKED', 'INCONCLUSIVE'].map(v => `<div class="tile t-${v}"><span class="n">${tot[v]}</span><span class="l">${v === 'INCONCLUSIVE' ? 'Inconclusive' : v[0] + v.slice(1).toLowerCase()}</span></div>`).join('')}
<div class="tile"><span class="n">${all}</span><span class="l">Cases with a verdict</span></div>
</div>
<div class="tw"><table><thead><tr><th>Group</th><th class="num">Pass</th><th class="num">Fail</th><th class="num">Blocked</th><th class="num">Inconcl.</th><th class="num">Total</th><th style="width:30%">Spread</th></tr></thead><tbody>
${GROUPS.map(([g, name]) => { const c = per[g]; const n = V.reduce((a, v) => a + c[v], 0); return `<tr><td><a href="#g-${g}" style="color:inherit">${esc(name)}</a></td><td class="num">${c.PASS}</td><td class="num">${c.FAIL}</td><td class="num">${c.BLOCKED}</td><td class="num">${c.INCONCLUSIVE}</td><td class="num">${n}</td><td>${bar(c)}</td></tr>`; }).join('')}
</tbody></table></div>
<div class="legend"><span><i class="s-PASS"></i>Pass</span><span><i class="s-FAIL"></i>Fail</span><span><i class="s-BLOCKED"></i>Blocked</span><span><i class="s-INCONCLUSIVE"></i>Inconclusive</span></div>
<p class="small">Each case shows its latest verdict. Cases blocked on 1 Dec were rerun on 2 Dec while the background processor was running.</p>
</section>

<section>
<div class="callout">
<strong>Go-live risk: the workflow background processor stalls without any error</strong>
<p>Approval requests, review requests, Owner Assignment, Task, Create Record, Email, Webhook, scheduled actions, assignment on API create and Execution History all wait on it. When it stalls, records still lock as "Pending for Review" or "Pending approval", but nobody can act on them. Tracked on NDC-3388.</p>
<dl class="tl">${timeline.map(t => `<dt>${esc(t[0])}</dt><dd>${esc(t[1])}</dd>`).join('')}</dl>
</div>
</section>

<section>
<h2>Filed tickets and their 2 Dec retest</h2>
<p class="small">${tc('FIXED')} fixed, ${tc('PARTIAL')} partly fixed, ${tc('STILL FAILS')} still failing, ${tc('INTERMITTENT')} intermittent, ${tc('CANCELLED')} cancelled. No ticket was moved in Plane by the devs; the changes appeared around 09:40 UTC on 2 Dec. "Fixed" for NDC-3400 and NDC-3401 may depend on the processor running.</p>
<div class="tw"><table><thead><tr><th>Ticket</th><th>Sev</th><th>Feature</th><th>Bug</th><th>Applies to</th><th>2 Dec retest</th></tr></thead><tbody>
${tickets.map(t => `<tr><td class="mono">${t[0]}</td><td><span class="sev sev-${t[1] === '—' ? 'Question' : t[1]}">${esc(t[1])}</span></td><td>${esc(t[2])}</td><td><b style="font-weight:500">${esc(t[3])}</b><div class="small">${esc(t[6])}</div></td><td class="small">${esc(t[4])}</td><td>${tpill(t[5])}</td></tr>`).join('')}
</tbody></table></div>
</section>

<section>
<h2>New findings filed 2 Dec (${drafts.length})</h2>
<div class="tw"><table><thead><tr><th>ID</th><th>Sev</th><th>Feature</th><th>Finding</th><th>Case</th><th>Applies to</th></tr></thead><tbody>
${drafts.map(d => `<tr><td class="mono">${d[0]}</td><td><span class="sev sev-${d[1]}">${d[1]}</span></td><td>${esc(d[2])}</td><td><b style="font-weight:500">${esc(d[3])}</b><div class="small">${esc(d[4])}</div></td><td class="mono">${d[5]}</td><td class="small">${esc(newScope[d[0]] || 'Desk check in progress')}</td></tr>`).join('')}
</tbody></table></div>
</section>

<section class="cols">
<div class="card"><h3>Needs your decision</h3><ul>${decisions.map(d => `<li><b>${esc(d[0])}:</b> ${esc(d[1])}</li>`).join('')}</ul></div>
<div class="card"><h3>Notes, not filed</h3><ul>${notes.map(n => `<li><b>${esc(n[0])}</b> <span class="small">(${esc(n[1])})</span>: ${esc(n[2])}</li>`).join('')}</ul></div>
</section>

<section>
<h2>Meant to differ between CRM and Desk</h2>
<p class="small">Don't "align" these when fixing a shared-service bug.</p>
<div class="tw"><table><thead><tr><th>Area</th><th>CRM</th><th>Desk</th></tr></thead><tbody>
${differences.map(d => `<tr><td><b style="font-weight:500">${esc(d[0])}</b></td><td>${esc(d[1])}</td><td>${esc(d[2])}</td></tr>`).join('')}
</tbody></table></div>
</section>

<section class="cols">
<div class="card"><h3>Earlier fixes that still hold (${retestsFixed.length})</h3><ul>${retestsFixed.map(r => `<li><span class="mono">${r[0]}</span> ${esc(r[1])}</li>`).join('')}</ul></div>
<div class="card"><h3>NDC-2294 gap list is out of date</h3><p class="small" style="margin:0">These items are listed as missing but are now on screen:</p><ul>${gapsBuilt.map(g => `<li>${esc(g)}</li>`).join('')}</ul></div>
</section>

<section class="cols">
<div class="card"><h3>Decisions recorded</h3><ul>
<li>Workflow and assignment rule access is set per profile by design (WF-46, AR-31 pass).</li>
<li>Review runs on create only (19 Oct ruling), so review on edit is a bug.</li>
<li>Bugs reachable only through the API are noted, not filed.</li>
<li>Zoho comparison from docs and earlier live-Zoho runs only.</li></ul></div>
<div class="card"><h3>Run conditions</h3><ul>
<li>Staging outages on 1 Dec (about 11:50, 12:25 and 14:00 UTC) and 2 Dec (about 11:00 UTC); CRM screens slow from about 10:50 on 2 Dec. No sign-in retry loops, no rate-limit blocks.</li>
<li>At most 3 agents at once.</li>
<li>The approver's inbox wasn't available, so emails were checked through logs only (BP-15, WF-20).</li>
<li>No customer portal is set up, so portal-access actions couldn't be tested (WF-28).</li></ul></div>
</section>

<section>
<h2>Every case</h2>
<p class="small">Open a group to see each case, its priority and the tester's note.</p>
${groupTables}
</section>

<section class="cols">
<div class="card"><h3>Next</h3><ol>
<li>Your review of this report: decisions above, and which drafts to file.</li>
<li>Retest comments on the filed tickets (on your go).</li>
<li>Phase 5 cleanup: delete every QA REG record, rule, process, blueprint, layout and the QA REG Custom module on CRM and Desk; restore Mahmoud Samy's reporting manager; compare with the Phase 0 baseline.</li></ol></div>
<div class="card"><h3>Left on staging (all switched off)</h3><ul>
<li>QA REG rules, processes, blueprints and layouts on CRM; QA REG DK rules, blueprints and tickets on Desk.</li>
<li>About 700 QA REG records, including 400 bulk import leads, converted contacts, accounts and deals.</li>
<li>Web form "QA REG AR web form", the validation rule and formula field on QA REG Custom.</li>
<li>Mahmoud Samy's reporting manager is set for the run and will be removed.</li></ul></div>
</section>
<p class="small">Generated ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC from the run's result log.</p>
</div>`;
fs.writeFileSync(path.join(RUN, 'report.html'), html);
console.log('report.html', html.length, 'bytes', JSON.stringify(tot), all);
