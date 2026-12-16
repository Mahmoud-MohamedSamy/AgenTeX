const fs = require('fs');
const path = require('path');
const P = path.resolve(__dirname, '../../..');
const planPath = path.join(P, 'docs/zoho-survey/zoho-survey-test-plan-v3.html');
const sample = process.argv.includes('--sample');
const outPath = path.join(P, 'docs/zoho-survey', sample ? 'zoho-survey-execution-tracker-sample.html' : 'zoho-survey-execution-tracker.html');

const html = fs.readFileSync(planPath, 'utf8');
const grab = (re) => Function('return (' + html.match(re)[1] + ')')();
const ALL_C = grab(/const C = (\[[\s\S]*?\]);\n/);
const NEWIDS = grab(/const NEWIDS = new Set\((\[[\s\S]*?\])\);\n/);
const V3IDS = grab(/const V3IDS = new Set\((\[[\s\S]*?\])\);\n/);
const TK = grab(/const TK = (\{[\s\S]*?\});\n/);
const PH = grab(/const PH = (\{[\s\S]*?\});\n/);
const AREA = grab(/const AREA = (\{[\s\S]*?\});\n/);
const KBMAP = JSON.parse(fs.readFileSync(path.join(P, 'docs/zoho-survey/survey-kb-map.json'), 'utf8'));

const sampleSeed = {
  'SL-01': { status: 'Pass', notes: 'Verified 14 Dec on Anyware org: draft opens in the editor and appears in My Surveys. Note: tags are not in the Create dialog (added via row menu) — listed in the missing-functions draft.', defect: '' },
  'RT-13': { status: 'Fail', notes: 'Defect D1: page 1 of a 2-page survey shows Submit instead of Next. Clicking Submit skips page 2 and bypasses an empty mandatory question, jumping straight to Thank you. Zoho shows Next on page 1 and validates required answers.', defect: 'D1 · NDC-3604' },
  'AL-10': { status: 'Fail', notes: 'D2: GET /api/v1/audit/events/facets?app_key=survey returns HTTP 500. D3: records proxy IP 172.19.0.31 instead of client IP. D5: banner says "last three years" instead of 12 months.', defect: 'D2, D3, D5 · NDC-3588' },
  'RB-10': { status: 'Fail', notes: 'Defect D4: after permanent delete (DELETE 204), the survey stays visible in All Surveys and Copy existing until a full page reload.', defect: 'D4 · NDC-3588' },
  'PU-01': { status: 'Blocked', notes: 'Publish / Hub buttons are disabled in build 14 Dec ("Publishing arrives with the publishing task"). End-to-end respondent collection cannot run yet.', defect: 'Gap draft · NDC-3602' },
  'US-05': { status: 'Blocked', notes: 'Needs a second non-owner test account (Brand Admin / Survey Editor / Contributor / Report Viewer) to verify role boundaries.', defect: 'QA env · NDC-3588' },
  'BR-10': { status: 'Skipped', notes: 'Open product decision BR-10: confirm whether non-admins should still see archived brands in the switcher before executing.', defect: '' },
  'ED-15': { status: 'Pass', notes: 'Manual side-by-side Arabic table saves; Arabic card shows 9% complete while English original shows 100%. Excel/AI translate buttons are disabled ("Coming soon").', defect: '' }
};
const sampleIds = ['SL-01','CR-01','QT-02','ED-15','RT-13','LG-01','ST-01','TH-01','PU-01','US-05','BR-10','AL-10','RB-10','AN-01','HB-01'];
const C = sample ? sampleIds.map(id => ALL_C.find(c => c[0] === id)) : ALL_C;
const seed = sample ? sampleSeed : {};
const storeKey = sample ? 'tavi-survey-tracker-sample-v1' : 'tavi-survey-tracker-v1';
const sampleBanner = sample
  ? '<div class="banner"><b>Sample preview (' + C.length + ' of ' + ALL_C.length + ' cases).</b> ' + C.length + ' representative cases are loaded, with 8 pre-filled using real outcomes from the 14 Dec staging run so you can see each status. The full ' + ALL_C.length + '-case tracker is available at <a href="./zoho-survey-execution-tracker.html">zoho-survey-execution-tracker.html</a>.</div>'
  : '';

const out = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>TAVI Surveys Test Execution Tracker${sample ? ' — Sample Preview' : ''}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap">
<style>
:root{
  --bg:#f6f8f8; --surface:#ffffff; --fg:#17201f; --muted:#5a6866; --line:#d9e1e0;
  --accent:#0f7a6c; --accent-soft:#e2f2ef; --p0:#9a2f2f; --p0-soft:#fbe6e4; --p1:#7a4b0f; --p1-soft:#fbefdc; --p2:#3d5a80; --p2-soft:#e4ecf6;
  --pass:#177245; --pass-soft:#e1f4ea; --fail:#b3261e; --fail-soft:#fde8e6; --blocked:#9a5b00; --blocked-soft:#fff1d6; --skipped:#5f6b7a; --skipped-soft:#eceff3; --notrun:#6b7775; --notrun-soft:#f1f4f4;
  --font-display:"Space Grotesk",system-ui,sans-serif; --font-body:"IBM Plex Sans",system-ui,-apple-system,"Segoe UI",sans-serif; --font-mono:"IBM Plex Mono",ui-monospace,Consolas,monospace;
}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){
  --bg:#0f1615; --surface:#162120; --fg:#e4ecea; --muted:#9aaba8; --line:#2a3836; --accent:#4cc3b1; --accent-soft:#16332f;
  --p0:#ef8f86; --p0-soft:#3b1d1b; --p1:#e7b46a; --p1-soft:#3a2b16; --p2:#9dbbe6; --p2-soft:#1c2a3d;
  --pass:#6fd69c; --pass-soft:#153324; --fail:#ff8a80; --fail-soft:#3d1b19; --blocked:#f2be66; --blocked-soft:#382a12; --skipped:#b0bac7; --skipped-soft:#242b34; --notrun:#9aa8a5; --notrun-soft:#1c2524; color-scheme:dark}}
:root[data-theme="dark"]{
  --bg:#0f1615; --surface:#162120; --fg:#e4ecea; --muted:#9aaba8; --line:#2a3836; --accent:#4cc3b1; --accent-soft:#16332f;
  --p0:#ef8f86; --p0-soft:#3b1d1b; --p1:#e7b46a; --p1-soft:#3a2b16; --p2:#9dbbe6; --p2-soft:#1c2a3d;
  --pass:#6fd69c; --pass-soft:#153324; --fail:#ff8a80; --fail-soft:#3d1b19; --blocked:#f2be66; --blocked-soft:#382a12; --skipped:#b0bac7; --skipped-soft:#242b34; --notrun:#9aa8a5; --notrun-soft:#1c2524; color-scheme:dark}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font-family:var(--font-body);font-size:14px;line-height:1.55}
.wrap{max-width:1560px;margin:0 auto;padding:26px max(16px,env(safe-area-inset-right,0px)) 56px max(16px,env(safe-area-inset-left,0px))}
header.top{border-bottom:1px solid var(--line);padding-bottom:16px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;align-items:start}
.eyebrow{font-family:var(--font-mono);font-size:12px;color:var(--muted);letter-spacing:.04em}
h1{font-family:var(--font-display);font-size:1.85rem;line-height:1.2;margin:4px 0 6px}
.sub{margin:0;color:var(--muted);max-width:88ch;font-size:13.5px}
a{color:var(--accent)}
.banner{background:var(--p2-soft);color:var(--fg);border:1px solid var(--line);border-left:4px solid var(--p2);border-radius:6px;padding:10px 14px;margin:16px 0;font-size:13.5px}
.stats{display:grid;grid-template-columns:repeat(6,minmax(110px,1fr));gap:10px;margin:16px 0 10px}
.stat{background:var(--surface);border:1px solid var(--line);border-top:3px solid var(--notrun);border-radius:6px;padding:10px 12px;cursor:pointer;text-align:left;font:inherit;color:var(--fg)}
.stat:hover{border-color:var(--accent)}
.stat[aria-pressed="true"]{outline:2px solid var(--accent);outline-offset:1px}
.stat .lbl{font-size:12px;color:var(--muted);display:flex;justify-content:space-between;align-items:center}
.stat .num{font-family:var(--font-display);font-size:1.55rem;font-weight:700;line-height:1.2}
.stat.all{border-top-color:var(--accent)} .stat.Pass{border-top-color:var(--pass)} .stat.Fail{border-top-color:var(--fail)} .stat.Blocked{border-top-color:var(--blocked)} .stat.Skipped{border-top-color:var(--skipped)}
.stat.Pass .num{color:var(--pass)} .stat.Fail .num{color:var(--fail)} .stat.Blocked .num{color:var(--blocked)}
.progress-row{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin:6px 0 16px;font-size:12.5px;color:var(--muted)}
.progress{flex:1;min-width:220px;height:8px;background:var(--line);border-radius:999px;overflow:hidden;display:flex}
.progress i{display:block;height:100%}
.panel{background:var(--surface);border:1px solid var(--line);border-radius:6px;padding:12px 14px;margin-bottom:12px}
.meta-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px}
label{display:grid;gap:3px;font-size:12px;color:var(--muted)}
input,select,textarea{font:inherit;font-size:13px;padding:6px 8px;border:1px solid var(--line);border-radius:5px;background:var(--bg);color:var(--fg);min-width:0}
input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
.filters{display:flex;flex-wrap:wrap;gap:10px;align-items:end}
.filters input[type="search"]{width:230px}
.actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-left:auto}
.btn{font:inherit;font-size:13px;font-weight:500;padding:7px 12px;border:1px solid var(--line);border-radius:5px;background:var(--bg);color:var(--fg);cursor:pointer}
.btn:hover{border-color:var(--accent);color:var(--accent)}
.btn.primary{background:var(--accent);color:#fff;border-color:var(--accent)}
.btn.primary:hover{filter:brightness(1.08);color:#fff}
.btn.danger:hover{border-color:var(--fail);color:var(--fail)}
.saved{font-family:var(--font-mono);font-size:11.5px;color:var(--muted);margin-right:4px}
.tbl{overflow:auto;border:1px solid var(--line);border-radius:6px;background:var(--surface);max-height:calc(100vh - 70px)}
table{border-collapse:separate;border-spacing:0;width:100%;min-width:1380px;font-size:13px}
thead th{position:sticky;top:0;z-index:2;background:var(--accent-soft);font-family:var(--font-display);font-weight:600;font-size:12.5px;text-align:left;padding:9px 12px;border-bottom:1px solid var(--line);white-space:nowrap}
tbody td{vertical-align:top;padding:10px 12px;border-bottom:1px solid var(--line)}
tbody tr:last-child td{border-bottom:0}
tbody tr{box-shadow:inset 4px 0 0 var(--notrun)}
tbody tr[data-status="Pass"]{box-shadow:inset 4px 0 0 var(--pass)}
tbody tr[data-status="Fail"]{box-shadow:inset 4px 0 0 var(--fail)}
tbody tr[data-status="Blocked"]{box-shadow:inset 4px 0 0 var(--blocked)}
tbody tr[data-status="Skipped"]{box-shadow:inset 4px 0 0 var(--skipped)}
.col-case{width:28%}
.col-exp{width:23%}
.col-refs{width:15%}
.col-status{width:125px}
.col-notes{width:22%}
.col-defect{width:145px}
.refs{display:grid;gap:5px;font-size:12px}
.ref-lbl{font-size:10.5px;text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}
.ref-plane{display:inline-flex;align-items:center;gap:5px;font-family:var(--font-mono);font-size:12px;font-weight:500;text-decoration:none;padding:2px 7px;border-radius:4px;background:var(--accent-soft);color:var(--accent);width:fit-content}
.ref-plane:hover{text-decoration:underline}
.ref-none{font-size:12px;color:var(--muted)}
.ref-kb{display:block;line-height:1.35;text-decoration:none}
.ref-kb:hover{text-decoration:underline}
.ref-note{font-size:10.5px;color:var(--muted);font-style:italic}
.cid{font-family:var(--font-mono);font-size:12.5px;font-weight:500;margin-right:6px}
.ctitle{font-weight:600;margin:3px 0 5px}
.cmeta{font-size:11.5px;color:var(--muted);display:flex;flex-wrap:wrap;gap:4px 8px}
.exp{color:var(--muted);font-size:12.5px}
.pill{display:inline-block;font-family:var(--font-mono);font-size:10.5px;font-weight:500;padding:0 6px;border-radius:999px;white-space:nowrap}
.pill.P0{background:var(--p0-soft);color:var(--p0)} .pill.P1{background:var(--p1-soft);color:var(--p1)} .pill.P2{background:var(--p2-soft);color:var(--p2)}
.pill.t{background:var(--accent-soft);color:var(--accent)}
select.st{font-weight:600;font-size:12.5px;padding:5px 6px;cursor:pointer}
select.st[data-s="Pass"]{background:var(--pass-soft);color:var(--pass);border-color:var(--pass)}
select.st[data-s="Fail"]{background:var(--fail-soft);color:var(--fail);border-color:var(--fail)}
select.st[data-s="Blocked"]{background:var(--blocked-soft);color:var(--blocked);border-color:var(--blocked)}
select.st[data-s="Skipped"]{background:var(--skipped-soft);color:var(--skipped);border-color:var(--skipped)}
select.st[data-s="Not Run"]{background:var(--notrun-soft);color:var(--notrun)}
textarea.notes{width:100%;min-height:54px;resize:vertical;line-height:1.45}
input.def{width:100%;font-family:var(--font-mono);font-size:12px}
.upd{font-size:10.5px;color:var(--muted);margin-top:4px;min-height:14px}
.empty{padding:28px;text-align:center;color:var(--muted)}
.toast{position:fixed;bottom:20px;right:20px;background:var(--fg);color:var(--bg);padding:9px 14px;border-radius:6px;font-size:13px;opacity:0;pointer-events:none;transition:opacity .2s}
.toast.show{opacity:1}
footer{margin-top:20px;font-size:12.5px;color:var(--muted);display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px}
@media (max-width:900px){.stats{grid-template-columns:repeat(3,1fr)}.actions{margin-left:0}}
</style>
</head>
<body>
<div class="wrap">
<header class="top">
  <div>
    <div class="eyebrow">QA · EXECUTION TRACKER · V3 BASELINE · ${sample ? 'SAMPLE PREVIEW' : 'FULL SUITE'}</div>
    <h1>TAVI Surveys — Test Execution${sample ? ' (Sample)' : ''}</h1>
    <p class="sub">Interactive execution sheet for <a href="./zoho-survey-test-plan-v3.html">zoho-survey-test-plan-v3.html</a>. Pick <b>Pass</b>, <b>Fail</b>, <b>Skipped</b> or <b>Blocked</b> for each case and record the actual result, defect ID or skip reason. Progress saves automatically in this browser.</p>
  </div>
  <div class="actions">
    <button class="btn" id="themeBtn" type="button" title="Toggle light/dark theme">Theme</button>
    <button class="btn primary" id="csvBtn" type="button">Export CSV</button>
    <button class="btn" id="jsonBtn" type="button">Export JSON</button>
    <button class="btn" id="importBtn" type="button">Import JSON</button>
    <input type="file" id="importFile" accept="application/json,.json" hidden>
  </div>
</header>

${sampleBanner}

<div class="stats" id="stats" role="group" aria-label="Filter by status"></div>
<div class="progress-row">
  <div class="progress" id="bar" aria-hidden="true"></div>
  <span id="progText"></span>
</div>

<div class="panel meta-grid" aria-label="Run details">
  <label>Tester<input id="mTester" type="text" placeholder="Your name" autocomplete="name"></label>
  <label>Environment<input id="mEnv" type="text" value="staging-survey.taviportal.com (Anyware)"></label>
  <label>Build / release<input id="mBuild" type="text" placeholder="e.g. Sprint 19 build 2026-12-15"></label>
  <label>Run date<input id="mDate" type="date"></label>
</div>

<div class="panel filters">
  <label>Search<input id="fq" type="search" placeholder="ID, title, expected, notes, defect…"></label>
  <label>Status<select id="fs"><option value="">All statuses</option><option>Not Run</option><option>Pass</option><option>Fail</option><option>Blocked</option><option>Skipped</option></select></label>
  <label>Area<select id="fa"><option value="">All areas</option></select></label>
  <label>Priority<select id="fp"><option value="">All</option><option>P0</option><option>P1</option><option>P2</option></select></label>
  <label>Phase<select id="fph"><option value="">All phases</option></select></label>
  <label>Ticket<select id="ftk"><option value="">All tickets</option></select></label>
  <label>Source<select id="fsrc"><option value="">All sources</option><option>Zoho KB</option><option>PRD</option><option>Build check</option><option>QA security</option></select></label>
  <div class="actions">
    <span class="saved" id="savedAt"></span>
    <button class="btn danger" id="resetBtn" type="button">Reset results</button>
  </div>
</div>

<div class="tbl">
  <table aria-label="Test cases">
    <thead><tr>
      <th class="col-case">ID &amp; Test case</th>
      <th class="col-exp">Expected result (Zoho KB baseline)</th>
      <th class="col-refs">Plane ticket &amp; Zoho KB</th>
      <th class="col-status">Status</th>
      <th class="col-notes">Actual result / description</th>
      <th class="col-defect">Defect / evidence</th>
    </tr></thead>
    <tbody id="rows"></tbody>
  </table>
</div>

<footer>
  <span><span id="count"></span> · Ctrl/Cmd+S saves to this browser · Data stays on this device unless you Export JSON/CSV.</span>
  <span>Statuses: Not Run → Pass / Fail / Blocked / Skipped</span>
</footer>
</div>
<div class="toast" id="toast" role="status"></div>

<script>
const C = ${JSON.stringify(C)};
const NEWIDS = new Set(${JSON.stringify(NEWIDS)});
const V3IDS = new Set(${JSON.stringify(V3IDS)});
const TK = ${JSON.stringify(TK)};
const PH = ${JSON.stringify(PH)};
const AREA = ${JSON.stringify(AREA)};
const KBMAP = ${JSON.stringify(KBMAP)};
const SEED = ${JSON.stringify(seed)};
const STORE_KEY = ${JSON.stringify(storeKey)};
const STATUSES = ["Not Run", "Pass", "Fail", "Blocked", "Skipped"];
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\\"":"&quot;","'":"&#39;"}[c]));

let state = { meta: {}, results: {} };
try {
  const raw = localStorage.getItem(STORE_KEY);
  if (raw) {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") state = { meta: parsed.meta || {}, results: parsed.results || {} };
  }
} catch (e) {}
if (!Object.keys(state.results).length && Object.keys(SEED).length) {
  for (const [id, v] of Object.entries(SEED)) state.results[id] = { ...v, updatedAt: new Date().toISOString() };
}

let saveTimer;
function save(showToast) {
  try {
    state.meta = {
      tester: $("mTester").value.trim(),
      env: $("mEnv").value.trim(),
      build: $("mBuild").value.trim(),
      date: $("mDate").value
    };
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
    $("savedAt").textContent = "Saved " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    if (showToast) toast("Saved to this browser");
  } catch (e) {
    $("savedAt").textContent = "Browser storage full — Export JSON to keep your work";
  }
}
function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => save(false), 300);
}
let toastTimer;
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

function counts() {
  const out = { "Not Run": 0, Pass: 0, Fail: 0, Blocked: 0, Skipped: 0 };
  for (const c of C) {
    const s = state.results[c[0]]?.status;
    out[STATUSES.includes(s) ? s : "Not Run"]++;
  }
  return out;
}
function renderStats() {
  const k = counts();
  const total = C.length, done = total - k["Not Run"];
  const passRate = (k.Pass + k.Fail) ? Math.round(k.Pass / (k.Pass + k.Fail) * 100) : null;
  const cur = $("fs").value;
  $("stats").innerHTML = ["All", ...STATUSES].map(s => {
    const val = s === "All" ? total : k[s];
    const pct = s === "All" ? "" : Math.round(val / total * 100) + "%";
    return \`<button type="button" class="stat \${s === "All" ? "all" : s}" data-st="\${s === "All" ? "" : s}" aria-pressed="\${cur === (s === "All" ? "" : s)}">
      <span class="lbl"><span>\${s}</span><span>\${pct}</span></span><span class="num">\${val}</span></button>\`;
  }).join("");
  const segs = [["Pass","var(--pass)"],["Fail","var(--fail)"],["Blocked","var(--blocked)"],["Skipped","var(--skipped)"]];
  $("bar").innerHTML = segs.map(([s,col]) => \`<i style="width:\${k[s]/total*100}%;background:\${col}"></i>\`).join("");
  $("progText").textContent = \`\${done} / \${total} executed (\${Math.round(done/total*100)}%)\` + (passRate !== null ? \` · \${passRate}% pass rate (of \${k.Pass + k.Fail} passed/failed)\` : "");
}

function populateFilters() {
  Object.entries(AREA).forEach(([k,v]) => { if (C.some(c => c[0].startsWith(k + "-"))) $("fa").insertAdjacentHTML("beforeend", \`<option value="\${k}">\${esc(v)}</option>\`); });
  Object.entries(PH).forEach(([n,name]) => { if (C.some(c => c[2] == n)) $("fph").insertAdjacentHTML("beforeend", \`<option value="\${n}">Phase \${n}: \${esc(name)}</option>\`); });
  Object.keys(TK).filter(t => t && C.some(c => c[7] === t)).forEach(t => $("ftk").insertAdjacentHTML("beforeend", \`<option value="\${t}">\${t} · \${esc(TK[t][0])}</option>\`));
}

function filtered() {
  const q = $("fq").value.trim().toLowerCase(), a = $("fa").value, p = $("fp").value, ph = $("fph").value, s = $("fs").value, tk = $("ftk").value, src = $("fsrc").value;
  return C.filter(c => {
    const r = state.results[c[0]] || {};
    const st = STATUSES.includes(r.status) ? r.status : "Not Run";
    return (!a || c[0].startsWith(a + "-")) && (!p || c[1] === p) && (!ph || c[2] == ph) && (!s || st === s)
      && (!tk || c[7] === tk) && (!src || c[8] === src)
      && (!q || [c.join(" "), (KBMAP[c[0]]?.kb || []).map(k => k.title + " " + k.url).join(" "), st, r.notes, r.defect].join(" ").toLowerCase().includes(q));
  });
}
function renderRows() {
  const rows = filtered();
  $("rows").innerHTML = rows.map(c => {
    const r = state.results[c[0]] || {};
    const st = STATUSES.includes(r.status) ? r.status : "Not Run";
    const ver = V3IDS.has(c[0]) ? '<span class="pill t">v3</span>' : (NEWIDS.has(c[0]) ? '<span class="pill t">v2</span>' : "");
    const ref = KBMAP[c[0]] || { kb: [] };
    const tk = c[7] ? \`<a class="ref-plane" href="https://app.plane.so/ahmed-hegazy/browse/\${c[7]}/" target="_blank" rel="noopener" title="\${esc(TK[c[7]]?.[0] || c[7])}">\${c[7]} ↗</a>\` : '<span class="ref-none">No Plane ticket</span>';
    const kbLinks = ref.kb.length
      ? ref.kb.map(k => \`<a class="ref-kb" href="\${k.url}" target="_blank" rel="noopener" title="\${esc(k.url)}">↗ \${esc(k.title)}</a>\`).join("")
      : '<span class="ref-none">No Zoho KB equivalent</span>';
    const upd = r.updatedAt ? new Date(r.updatedAt).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "";
    return \`<tr data-id="\${c[0]}" data-status="\${st}">
      <td>
        <div><span class="cid">\${c[0]}</span><span class="pill \${c[1]}">\${c[1]}</span> \${ver}</div>
        <div class="ctitle">\${esc(c[4])}</div>
        <div class="cmeta"><span>Ph \${c[2]}</span><span>·</span><span>\${esc(c[3])}</span><span>·</span><span>\${esc(c[8])}</span></div>
      </td>
      <td class="exp">\${esc(c[5])}</td>
      <td><div class="refs"><span class="ref-lbl">Plane</span>\${tk}<span class="ref-lbl">Zoho KB</span>\${kbLinks}\${ref.note ? \`<span class="ref-note">\${esc(ref.note)}</span>\` : ""}</div></td>
      <td>
        <select class="st" data-s="\${st}" data-act="status" aria-label="Status for \${c[0]}">
          \${STATUSES.map(x => \`<option value="\${x}"\${x === st ? " selected" : ""}>\${x}</option>\`).join("")}
        </select>
        <div class="upd">\${upd ? "Updated " + upd : ""}</div>
      </td>
      <td><textarea class="notes" data-act="notes" aria-label="Actual result or description for \${c[0]}" placeholder="Actual behaviour, steps, or reason for block / skip…">\${esc(r.notes || "")}</textarea></td>
      <td><input class="def" data-act="defect" value="\${esc(r.defect || "")}" aria-label="Defect or evidence link for \${c[0]}" placeholder="NDC-xxxx, D1, file.png"></td>
    </tr>\`;
  }).join("") || \`<tr><td colspan="6" class="empty">No cases match these filters.</td></tr>\`;
  $("count").textContent = \`\${rows.length} of \${C.length} cases shown\`;
  renderStats();
}
function renderAll() { renderRows(); }

Object.entries(AREA);
populateFilters();
["mTester","mEnv","mBuild","mDate"].forEach(id => { if (state.meta[id.slice(1).toLowerCase()] !== undefined) $(id).value = state.meta[id.slice(1).toLowerCase()]; });
if (!$("mDate").value) $("mDate").value = new Date().toISOString().slice(0, 10);
["mTester","mEnv","mBuild","mDate"].forEach(id => $(id).addEventListener("change", () => save(false)));

let composing = false;
$("rows").addEventListener("change", e => {
  const el = e.target.closest("[data-act]");
  if (!el || el.dataset.act !== "status") return;
  const id = el.closest("tr").dataset.id;
  state.results[id] = { ...(state.results[id] || {}), status: el.value, updatedAt: new Date().toISOString() };
  save(false);
  renderRows();
});
$("rows").addEventListener("input", e => {
  const el = e.target.closest("[data-act]");
  if (!el || el.dataset.act === "status") return;
  const id = el.closest("tr").dataset.id;
  state.results[id] = { ...(state.results[id] || {}), status: state.results[id]?.status || "Not Run", [el.dataset.act]: el.value };
  scheduleSave();
});
["fq","fa","fp","fph","fs","ftk","fsrc"].forEach(id => $(id).addEventListener(id === "fq" ? "input" : "change", renderRows));
$("stats").addEventListener("click", e => {
  const b = e.target.closest("[data-st]");
  if (!b) return;
  $("fs").value = b.dataset.st;
  renderRows();
});
$("themeBtn").addEventListener("click", () => {
  const cur = document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.documentElement.dataset.theme = cur === "dark" ? "light" : "dark";
});
$("csvBtn").addEventListener("click", () => {
  const q = v => '"' + String(v ?? "").replace(/"/g, '""') + '"';
  const lines = [["ID","Area","Priority","Phase","Type","Plane ticket","Zoho KB article(s)","Zoho KB URL(s)","Version","Source","Title","Expected result","Status","Actual result / description","Defect / evidence","Last updated"].map(q).join(",")];
  for (const c of C) {
    const r = state.results[c[0]] || {};
    const ref = KBMAP[c[0]] || { kb: [] };
    const ver = V3IDS.has(c[0]) ? "v3" : (NEWIDS.has(c[0]) ? "v2" : "v1");
    lines.push([c[0], AREA[c[0].split("-")[0]], c[1], c[2], c[3], c[7] || "", ref.kb.map(k => k.title).join(" | "), ref.kb.map(k => k.url).join(" | "), ver, c[8], c[4], c[5], r.status || "Not Run", r.notes || "", r.defect || "", r.updatedAt || ""].map(q).join(","));
  }
  download("tavi-surveys-execution" + (Object.keys(state.results).length ? "" : "-empty") + ".csv", "\\ufeff" + lines.join("\\r\\n"), "text/csv;charset=utf-8");
});
$("jsonBtn").addEventListener("click", () => {
  save(false);
  download("tavi-surveys-execution.json", JSON.stringify({ app: "tavi-survey-tracker", version: 3, exportedAt: new Date().toISOString(), meta: state.meta, results: state.results }, null, 2), "application/json");
});
function download(name, content, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([content], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast("Downloaded " + name);
}
$("importBtn").addEventListener("click", () => $("importFile").click());
$("importFile").addEventListener("change", async e => {
  const f = e.target.files[0];
  if (!f) return;
  try {
    const data = JSON.parse(await f.text());
    if (!data || typeof data.results !== "object") throw new Error("Invalid file");
    const n = Object.keys(data.results).length;
    if (!confirm(\`Import results for \${n} cases from \${f.name}? This replaces the current statuses and notes in this browser.\`)) return;
    state = { meta: data.meta || {}, results: data.results };
    save(false);
    ["mTester","mEnv","mBuild","mDate"].forEach(id => { $(id).value = state.meta[id.slice(1).toLowerCase()] || ""; });
    renderAll();
    toast("Imported " + n + " case results");
  } catch (err) {
    alert("Could not import: " + err.message);
  } finally {
    e.target.value = "";
  }
});
$("resetBtn").addEventListener("click", () => {
  if (!confirm("Clear all statuses, notes and run details in this browser? Export JSON first if you need a backup.")) return;
  localStorage.removeItem(STORE_KEY);
  state = { meta: {}, results: {} };
  ["mTester","mBuild"].forEach(id => $(id).value = "");
  $("mDate").value = new Date().toISOString().slice(0, 10);
  save(false);
  renderAll();
});
document.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
    e.preventDefault();
    save(true);
  }
});
renderAll();
</script>
</body>
</html>
`;

fs.writeFileSync(outPath, out, 'utf8');
console.log('Wrote', outPath, '| cases:', C.length);
