// Builds bug-drafts.html from bug-drafts.md. Run: node scripts/make-drafts-page.js
const fs = require('fs');
const RUN = __dirname + '/..';
const md = fs.readFileSync(RUN + '/bug-drafts.md', 'utf8');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
function block(text) {
  const out = []; let list = null;
  for (const raw of text.split(/\r?\n/)) {
    const l = raw.trimEnd(); if (!l.trim() || l.trim() === '---') { if (list) { out.push(`</${list}>`); list = null; } continue; }
    const ul = l.match(/^\s*-\s+(.*)/), ol = l.match(/^\s*\d+\.\s+(.*)/);
    if (ul || ol) { const t = ul ? 'ul' : 'ol'; if (list !== t) { if (list) out.push(`</${list}>`); out.push(`<${t}>`); list = t; } out.push(`<li>${inline((ul || ol)[1])}</li>`); continue; }
    if (list) { out.push(`</${list}>`); list = null; }
    out.push(`<p>${inline(l)}</p>`);
  }
  if (list) out.push(`</${list}>`);
  return out.join('\n');
}
const parts = md.split(/^## /m);
const intro = parts[0].replace(/^# .*\n/, '');
const drafts = [], extras = [];
for (const p of parts.slice(1)) {
  const nl = p.indexOf('\n'); const head = p.slice(0, nl).trim(); const body = p.slice(nl + 1);
  const m = head.match(/^(D\d+) \((High|Medium|Low)\): (.*)$/);
  if (m) drafts.push({ id: m[1], sev: m[2], title: m[3], body });
  else extras.push({ head, body });
}
const count = s => drafts.filter(d => d.sev === s).length;
const plain = d => d.body.replace(/\*\*/g, '').replace(/`/g, '').replace(/\n---\s*$/, '').trim();
const html = `<title>CRM Automation Bug Drafts</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap">
<style>
/* Layout: a single reading column of draft tickets, severity stripe on each, filter bar on top */
:root{--bg:#f6f7f9;--surface:#ffffff;--fg:#1c2230;--muted:#5d6678;--line:#dde1e8;--accent:#2f5bd3;
--high:#c23b31;--high-bg:#fbeceb;--med:#b26a00;--med-bg:#fdf3e2;--low:#4a6b8a;--low-bg:#eaf0f6;--pend:#7a5bb5;
--sans:"IBM Plex Sans",system-ui,-apple-system,"Segoe UI",sans-serif;--mono:"IBM Plex Mono",ui-monospace,Consolas,monospace}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#12151c;--surface:#1a1f29;--fg:#e4e8ef;--muted:#9aa3b4;--line:#2c3340;--accent:#7c9cf0;
--high:#f0857c;--high-bg:#3a1f1e;--med:#e8b05a;--med-bg:#36291a;--low:#93b3d2;--low-bg:#1e2a36;--pend:#b9a0ea;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#12151c;--surface:#1a1f29;--fg:#e4e8ef;--muted:#9aa3b4;--line:#2c3340;--accent:#7c9cf0;
--high:#f0857c;--high-bg:#3a1f1e;--med:#e8b05a;--med-bg:#36291a;--low:#93b3d2;--low-bg:#1e2a36;--pend:#b9a0ea;color-scheme:dark}
body{background:var(--bg);color:var(--fg);font-family:var(--sans);font-size:15px;line-height:1.55}
.wrap{max-width:900px;margin:0 auto;padding-block:32px 64px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));display:grid;gap:20px}
h1{font-size:1.7rem;margin:0;text-wrap:balance;letter-spacing:-.01em}
.sub{color:var(--muted);margin:4px 0 0}
.intro{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:14px 18px}
.intro p{margin:.35em 0}
.counts{display:flex;flex-wrap:wrap;gap:8px}
.chip{font:500 13px var(--sans);border:1px solid var(--line);background:var(--surface);color:var(--fg);border-radius:999px;padding:5px 12px;cursor:pointer}
.chip[aria-pressed="true"]{border-color:var(--accent);color:var(--accent)}
.chip:focus-visible,.copy:focus-visible,summary:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.draft{background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--sevc);border-radius:8px;min-width:0}
.draft[data-sev="High"]{--sevc:var(--high);--sevbg:var(--high-bg)}.draft[data-sev="Medium"]{--sevc:var(--med);--sevbg:var(--med-bg)}.draft[data-sev="Low"]{--sevc:var(--low);--sevbg:var(--low-bg)}
.draft summary{list-style:none;cursor:pointer;padding:14px 18px;display:grid;grid-template-columns:auto auto 1fr;gap:10px;align-items:baseline}
.draft summary::-webkit-details-marker{display:none}
.id{font:500 13px var(--mono);color:var(--muted)}
.sev{font:600 11px var(--sans);text-transform:uppercase;letter-spacing:.06em;color:var(--sevc);background:var(--sevbg);border-radius:4px;padding:2px 7px}
.ttl{font-weight:600;min-width:0}
.body{padding:0 18px 16px;border-top:1px solid var(--line);min-width:0;overflow-wrap:anywhere}
.body p{margin:.55em 0}.body ul,.body ol{margin:.3em 0 .6em;padding-left:1.4em}
.pending{color:var(--pend)}
code{font:13px var(--mono);background:var(--bg);border:1px solid var(--line);border-radius:4px;padding:0 4px}
.bar{display:flex;justify-content:flex-end;padding-top:6px}
.copy{font:500 13px var(--sans);background:transparent;color:var(--accent);border:1px solid var(--accent);border-radius:6px;padding:4px 10px;cursor:pointer}
h2{font-size:1.15rem;margin:16px 0 0}
.extra{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:6px 18px 12px}
.foot{color:var(--muted);font-size:13px}
@media (prefers-reduced-motion:no-preference){.chip,.copy{transition:border-color .15s,color .15s}}
</style>
<div class="wrap">
<header><h1>CRM Automation bug drafts</h1><p class="sub">Phase 1 of the go-live regression on NDC-Staging, rechecked at the 10 PM retest (1 Dec) and scoped by the Desk check (2 Dec). <b>Not filed in Plane.</b></p></header>
<div class="intro">${block(intro)}</div>
<div class="counts" role="group" aria-label="Filter by severity">
<button class="chip" id="f-all" aria-pressed="true" data-f="all">All ${drafts.length}</button>
<button class="chip" id="f-high" aria-pressed="false" data-f="High">High ${count('High')}</button>
<button class="chip" id="f-med" aria-pressed="false" data-f="Medium">Medium ${count('Medium')}</button>
<button class="chip" id="f-low" aria-pressed="false" data-f="Low">Low ${count('Low')}</button>
</div>
${drafts.map(d => `<details class="draft" data-sev="${d.sev}" open><summary><span class="id">${d.id}</span><span class="sev">${d.sev}</span><span class="ttl">${inline(d.title)}</span></summary>
<div class="body">${block(d.body).replace(/pending Desk check/g, '<span class="pending">pending Desk check</span>')}
<div class="bar"><button class="copy" data-t="${esc(d.title + '\n\n' + plain(d))}">Copy for Plane</button></div></div></details>`).join('\n')}
${extras.map(e => `<h2>${inline(e.head)}</h2><div class="extra">${block(e.body)}</div>`).join('\n')}
<p class="foot">Built from bug-drafts.md in the run folder on ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC. Scopes come from the Desk check in desk-check-*.md.</p>
</div>
<script>
document.querySelectorAll('.chip').forEach(b=>b.addEventListener('click',()=>{const f=b.dataset.f;document.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll('.draft').forEach(d=>d.hidden=!(f==='all'||d.dataset.sev===f));}));
document.querySelectorAll('.copy').forEach(b=>b.addEventListener('click',()=>{const t=b.dataset.t;const done=()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy for Plane',1500)};
try{navigator.clipboard.writeText(t).then(done,()=>{sel(b)})}catch(e){sel(b)}}));
function sel(b){const r=document.createRange();r.selectNodeContents(b.closest('.body'));const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Selected, press Ctrl+C'}
</script>`;
fs.writeFileSync(RUN + '/bug-drafts.html', html);
console.log('bug-drafts.html', html.length, 'bytes', drafts.length, 'drafts', extras.length, 'extra sections');
