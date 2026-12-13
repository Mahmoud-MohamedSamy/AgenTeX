// Builds the 9 Dec Tia retest report page from out/rt9-verdicts.md + out/tia-plane-all.json.
// usage: node make-rt9-report.js <out.html>
const fs = require('fs'), path = require('path');
const RUN = path.resolve(__dirname, '..');
const md = fs.readFileSync(path.join(RUN, 'out/rt9-verdicts.md'), 'utf8');
const plane = require(path.join(RUN, 'out/tia-plane-all.json'));
const P = {}; plane.tia.forEach(t => P[t.sequence_id] = { pr: t.priority, title: t.name.replace(/^[^|]+\|\s*/, '') });
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// parse sections
const sec = {}; let cur = null;
for (const line of md.split('\n')) {
  const h = line.match(/^## (Fixed|Partly fixed|Still failing|Could not confirm)/); if (h) { cur = { 'Fixed': 'fixed', 'Partly fixed': 'partial', 'Still failing': 'fail', 'Could not confirm': 'unc' }[h[1]]; sec[cur] = []; continue; }
  if (/^## /.test(line)) { cur = null; continue; }
  if (!cur || !/^\| \d{4}/.test(line)) continue;
  const c = line.split('|').slice(1, -1).map(s => s.trim()); const id = +c[0].slice(0, 4); if (c[0].includes('(')) continue;
  sec[cur].push(cur === 'partial' ? { id, fixed: c[1], wrong: c[2] } : { id, note: c[1] });
}
const ORDER = ['fail', 'partial', 'unc', 'fixed'];
const LAB = { fixed: 'Fixed', partial: 'Partly fixed', fail: 'Still failing', unc: 'Could not confirm' };
const N = Object.fromEntries(ORDER.map(k => [k, sec[k].length])); const TOTAL = ORDER.reduce((a, k) => a + N[k], 0);
const prRank = { high: 0, medium: 1, low: 2 };
const byPr = {}; for (const k of ORDER) for (const x of sec[k]) { const p = P[x.id]?.pr || 'low'; byPr[p] = byPr[p] || {}; byPr[p][k] = (byPr[p][k] || 0) + 1; }
const tiles = ORDER.map(k => `<div class="grp"><div class="gh"><b>${N[k]}</b> ${LAB[k]}</div><div class="cells">${sec[k].slice().sort((a, b) => prRank[P[a.id].pr] - prRank[P[b.id].pr] || a.id - b.id).map(x => `<a class="cell ${k}${P[x.id].pr === 'high' ? ' hi' : ''}" href="#t${x.id}" title="NDC-${x.id} ${esc(P[x.id].title)}">${String(x.id).slice(2)}</a>`).join('')}</div></div>`).join('');
const prRows = ['high', 'medium', 'low'].map(p => { const r = byPr[p] || {}; const t = ORDER.reduce((a, k) => a + (r[k] || 0), 0); return `<tr><th>${p[0].toUpperCase() + p.slice(1)}</th>${ORDER.map(k => `<td class="num">${r[k] || 0}</td>`).join('')}<td class="num"><b>${t}</b></td><td class="barc"><div class="bar">${ORDER.map(k => `<span class="${k}" style="width:${((r[k] || 0) / t * 100).toFixed(1)}%"></span>`).join('')}</div></td></tr>`; }).join('');
const pill = p => `<span class="pr ${p}">${p[0].toUpperCase() + p.slice(1)}</span>`;
const rowsSimple = k => sec[k].slice().sort((a, b) => prRank[P[a.id].pr] - prRank[P[b.id].pr] || a.id - b.id).map(x => `<tr id="t${x.id}"><td class="id">NDC-${x.id}</td><td>${pill(P[x.id].pr)}</td><td><div class="tt">${esc(P[x.id].title)}</div><div class="seen">${esc(x.note)}</div></td></tr>`).join('');
const rowsPartial = sec.partial.slice().sort((a, b) => prRank[P[a.id].pr] - prRank[P[b.id].pr] || a.id - b.id).map(x => `<tr id="t${x.id}"><td class="id">NDC-${x.id}</td><td>${pill(P[x.id].pr)}</td><td><div class="tt">${esc(P[x.id].title)}</div><div class="seen"><span class="ok">Fixed:</span> ${esc(x.fixed)}</div><div class="seen"><span class="no">Still wrong:</span> ${esc(x.wrong)}</div></td></tr>`).join('');
const table = (k, body, intro) => `<section class="band sec" id="${k}"><h2>${LAB[k]} <span class="cnt">${N[k]}</span></h2><p class="lede">${intro}</p><div class="scroll"><table class="stack"><thead><tr><th>Ticket</th><th>Priority</th><th>Ticket title and what was seen on 9 Dec</th></tr></thead><tbody>${body}</tbody></table></div></section>`;
const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Tia Retest 9 Dec</title>
<meta name="claude:search" content="QA retest report for the Tia staff assistant bug tickets. A tally grid shows every ticket as a cell coloured by verdict: fixed, partly fixed, still failing or could not confirm, with priority breakdown and detailed tables of what was observed. Reads like a test execution summary or release-readiness report.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;600;800&display=swap" rel="stylesheet">
<style>
/* VOICE work: a QA retest summary for the dev team and leads
   IDEA a pharmacy-style label: the verdict tally printed as a ticket grid on flat colour blocks
   PICTURE 78 cells, one per ticket, grouped and coloured by verdict, High tickets ringed
   COLOUR white, emerald #00a86b fixed, pale pink #ffd6e0 block, vermilion for failing, amber partial, black ink
   TYPE Schibsted Grotesk 800 titles + Schibsted Grotesk text
   LAYOUT title and verdict at top; grid full width under it; priority table and run facts side by side; then tables */
:root{color-scheme:light dark;--bg:light-dark(#ffffff,#04140d);--ink:light-dark(#111,#eef5f1);--mute:light-dark(#555,#a9b8b0);--rule:light-dark(#e4e4e4,#1f3a2d);--pink:light-dark(#ffd6e0,#3a1f28);--em:#00a86b;--pa:#e8a317;--fa:#e0402a;--un:light-dark(#9aa3a0,#5f6d67);--panel:light-dark(#f6f7f6,#0b2219)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 "Schibsted Grotesk",system-ui,sans-serif;overflow-x:clip}
.band{padding:clamp(24px,4vw,56px) max(5vw,16px)}
.wrap{max-width:1240px;margin:0 auto}
.top{background:var(--pink)}
h1{font-size:clamp(32px,4.6vw,52px);line-height:1.05;letter-spacing:-.02em;font-weight:800;margin:0 0 12px;text-wrap:balance;max-width:22ch}
.lede{color:var(--mute);max-width:70ch;margin:0 0 8px}
.top .lede{color:var(--ink)}
.figs{display:grid;grid-template-columns:repeat(auto-fit,minmax(9em,1fr));gap:12px;margin:22px 0 0}
.fg{background:var(--bg);padding:14px 16px;border-left:6px solid}
.fg b{display:block;font-size:clamp(30px,4vw,44px);font-weight:800;line-height:1}
.fg span{font-size:14px;color:var(--mute)}
.fg.fixed{border-color:var(--em)}.fg.partial{border-color:var(--pa)}.fg.fail{border-color:var(--fa)}.fg.unc{border-color:var(--un)}
.tally{display:grid;grid-template-columns:minmax(0,1fr);gap:18px}
.gh{font-size:15px;margin-bottom:6px}.gh b{font-size:20px}
.cells{display:flex;flex-wrap:wrap;gap:5px}
.cell{width:44px;height:44px;display:grid;place-items:center;font-weight:600;font-size:14px;text-decoration:none;color:#fff;font-variant-numeric:tabular-nums}
.cell.fixed{background:var(--em)}.cell.partial{background:var(--pa);color:#111}.cell.fail{background:var(--fa)}.cell.unc{background:var(--un);color:#111}
.cell.hi{outline:3px solid var(--ink);outline-offset:-3px}
.cell:focus-visible{outline:3px solid #2563eb;outline-offset:2px}
.key{font-size:14px;color:var(--mute);margin-top:10px}
.two{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:clamp(20px,4vw,48px);align-items:start}
@media(max-width:860px){.two{grid-template-columns:minmax(0,1fr)}}
h2{font-size:26px;line-height:1.15;margin:0 0 8px;font-weight:800;letter-spacing:-.01em}
.cnt{font-size:18px;color:var(--mute);font-weight:600}
table{border-collapse:collapse;width:100%;font-size:15px}
th,td{text-align:left;padding:10px 8px;border-bottom:1px solid var(--rule);vertical-align:top}
thead th{font-size:13px;color:var(--mute);font-weight:600}
td.num,th.num{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.barc{width:38%}
.bar{display:flex;height:14px;background:var(--rule)}.bar span{display:block;height:100%}
.bar .fixed{background:var(--em)}.bar .partial{background:var(--pa)}.bar .fail{background:var(--fa)}.bar .unc{background:var(--un)}
.facts{background:var(--panel);padding:18px 20px}
.facts dl{margin:0;display:grid;grid-template-columns:max-content minmax(0,1fr);gap:6px 14px;font-size:15px}
.facts dt{color:var(--mute)}.facts dd{margin:0}
.id{white-space:nowrap;font-weight:600;font-variant-numeric:tabular-nums}
.tt{font-weight:600;margin-bottom:4px}
.seen{color:var(--ink);font-size:15px}.seen+.seen{margin-top:4px}
.ok{color:var(--em);font-weight:600}.no{color:var(--fa);font-weight:600}
.pr{font-size:13px;padding:2px 8px;white-space:nowrap;border:1px solid var(--rule)}
.pr.high{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.sec{border-top:8px solid}
#fail{border-color:var(--fa)}#partial{border-color:var(--pa)}#unc{border-color:var(--un)}#fixed{border-color:var(--em)}
.nav{display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:18px;font-size:15px}
.nav a{color:var(--ink)}
ul.notes{margin:0;padding-left:20px;max-width:80ch}ul.notes li{margin:6px 0}
.scroll{overflow-x:auto}
html{scroll-padding-top:20px}
@media(max-width:600px){table{font-size:13px}th,td{padding:6px 4px}.stack thead{display:none}.stack tr{display:grid;padding-block:10px}.stack td{display:block;border:0;padding:2px 0}.cell{width:38px;height:38px;font-size:13px}.barc{width:30%}}
</style></head><body>
<header class="band top"><div class="wrap">
<h1>${N.fixed} of ${TOTAL} Tia bugs are fixed; ${N.fail} still fail</h1>
<p class="lede">Retest on 9 Dec 2026 of every Tia ticket filed by Mahmoud Mohamed (NDC-3244 to NDC-3371), all of them in state Bug before the run. Each ticket was repeated with its original steps on NDC-Staging, through the same API calls the Tia panel makes and in the browser where the bug is visual. Plane, 9 Dec: the 44 fixed tickets are in Done, each with a retest comment and an annotated image. The other 34 stay in Bug; comments for the 29 still failing and partly fixed are drafted and waiting for review.</p>
<div class="figs">${ORDER.map(k => `<div class="fg ${k}"><b>${N[k]}</b><span>${LAB[k]}</span></div>`).join('')}</div>
<nav class="nav">${ORDER.map(k => `<a href="#${k}">${LAB[k]} (${N[k]})</a>`).join('')}<a href="#notes">Run notes</a></nav>
</div></header>
<section class="band"><div class="wrap">
<h2>Every ticket, by verdict</h2>
<p class="lede">One cell per ticket, labelled with its last two digits (3244 → 44). A black inner ring marks High priority. Select a cell to jump to its row.</p>
<div class="tally">${tiles}</div>
<p class="key">Three of the eight High bugs are fixed (3245 internal errors, 3330 wrong field written, 3345 runtime settings reset). Three still fail: 3244 and 3254 (open-ticket questions in Desk) and 3318 (update and delete of items Tia created).</p>
</div></section>
<section class="band" style="padding-top:0"><div class="wrap two">
<div><h2>Most of what is left is Medium</h2><p class="lede">Low tickets are mostly fixed (22 of 31); Medium holds 10 of the 15 failures.</p>
<div class="scroll"><table><thead><tr><th>Priority</th>${ORDER.map(k => `<th class="num">${LAB[k]}</th>`).join('')}<th class="num">Total</th><th></th></tr></thead><tbody>${prRows}</tbody></table></div></div>
<div class="facts"><h2 style="font-size:20px">The run</h2><dl>
<dt>Date</dt><dd>9 Dec 2026, about 09:45–11:30 UTC</dd>
<dt>Where</dt><dd>NDC-Staging: CRM, Desk, Omnichannel, Analytics; Tia v27 at start</dd>
<dt>Accounts</dt><dd>Owner; Desk admin (QA Team 1); Desk agents (CES 1, Dev Team 2); CRM Manager user; CRM/Desk admin (Mahmoud Mohamed); Test User 1 (picker check)</dd>
<dt>How</dt><dd>about 210 Tia turns through the chat API, settings API checks, browser checks in Edge and Firefox, Android build 1.0.1 bundle read</dd>
<dt>Changes</dt><dd>Every setting changed for a test was restored; final check equals the morning baseline</dd>
<dt>Cleanup</dt><dd>All QA RT9 records, the test field, the KB file and 136 test chats deleted</dd>
</dl></div>
</div></section>
${table('fail', rowsSimple('fail'), 'Still showing the reported problem, sometimes with a different message than on the original run. Stays in Bug; Plane comment drafted, not posted.')}
${table('partial', rowsPartial, 'Part of the ticket now works; the rest still fails. Stays in Bug; Plane comment drafted, not posted.')}
${table('unc', rowsSimple('unc'), 'The test could not reach the condition the ticket describes, or only part of the ticket could be checked; the fix is not proven. Stays in Bug, no comment yet.')}
${table('fixed', rowsSimple('fixed'), 'Repeated with the original steps; the expected result now happens. Moved to Done in Plane with a retest comment and an annotated image (NDC-xxxx-retest-PASS.png).')}
<section class="band sec" id="notes" style="border-color:var(--ink)"><div class="wrap">
<h2>Run notes</h2>
<ul class="notes">
<li><b>Held back from Done:</b> 3283 and 3349 work for the per-user daily limit, but both tickets also cover the workspace daily cap, which never blocked Tia in this run.</li><li>Re-checked live before posting: 3258 (CRM Admin has ai:tia:use), 3307 (cards saved in chat history), 3260, 3360, 3361, 3362 (keyboard and screen-reader checks in Edge and Firefox).</li><li><b>Possible new issue, not filed:</b> the workspace daily credit cap was set to half of what Tia had already spent today (60,275 vs 120,551 units) and Tia kept answering. The per-user limit blocks correctly.</li>
<li>The Owner used up the 10 strong-model steps per day during the run; the maximum is now 10, so later setup-change checks (3317, 3318, 3250, 3322) were repeated as Mahmoud Mohamed and QA Team 1. The Owner's Desk ticket-create request was not re-run.</li>
<li>Tia can no longer be deleted (409 AGENT_BUILTIN), which closes 3285 and the first point of 3261.</li>
<li>Answers that cannot be built still name internal fields ("missing: layout_id", "record_id", "branches", "state"); counted under 3259.</li>
<li>3365: no open chat existed in Omnichannel at the time, so only the missed-chat case was repeated.</li>
<li>Evidence: raw answers out/rt9-raw.jsonl, screenshots screenshots/raw/RT9-*.png, scripts scripts/cases/rt9/ in the run folder executions/execu_2026-11-24_tia-retest.</li>
</ul></div></section>
</body></html>`;
fs.writeFileSync(process.argv[2], html); console.log('wrote', process.argv[2], html.length, N);
