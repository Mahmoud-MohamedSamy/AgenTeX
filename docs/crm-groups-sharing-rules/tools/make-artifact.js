// Builds crm-groups-sharing-rules.html (one page, five tabs) from the files in this folder.
// Usage: node docs/crm-groups-sharing-rules/tools/make-artifact.js
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const rd = f => fs.readFileSync(path.join(root, f), 'utf8').replace(/\r\n/g, '\n');

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const slug = s => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const TAGS = 'ui|api|data|neg|sec|perf|a11y|i18n|mobile|conc|undoc|today|inferred';

function inline(s) {
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
  s = esc(s);
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  s = s.replace(new RegExp(`\\[(${TAGS})\\]`, 'g'), '<span class="tag t-$1">$1</span>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => {
    const c = codes[+i];
    const t = c.match(new RegExp(`^\\[(${TAGS})\\]$`));
    return t ? `<span class="tag t-${t[1]}">${t[1]}</span>` : `<code>${esc(c)}</code>`;
  });
  s = s.replace(/🔒/g, '<span class="tag t-sec" title="security-sensitive">lock</span>');
  return s;
}
const cells = l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());

// Markdown → HTML. prefix keeps heading ids unique per tab. skipH1 drops the file's own title.
function md2html(md, prefix, opts = {}) {
  const lines = md.split('\n');
  let html = '', i = 0;
  const toc = [];
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    let m;
    if ((m = l.match(/^(#{1,3}) (.*)$/))) {
      const lvl = m[1].length, text = m[2];
      if (lvl === 1) { if (!opts.skipH1) html += `<h2>${inline(text)}</h2>`; i++; continue; }
      const id = prefix + '-' + slug(text);
      if (lvl === 2) toc.push({ id, text });
      html += `<h${lvl + 1} id="${id}">${inline(text)}</h${lvl + 1}>`;
      i++; continue;
    }
    if (/^---+$/.test(l.trim())) { html += '<hr>'; i++; continue; }
    if (l.trim().startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(lines[i++]);
      const head = cells(rows[0]);
      const body = rows.slice(2).map(cells);
      const isMeta = head.every(h => !h);
      const scen = ['ID', 'Z', '#'].includes(head[0]);
      html += `<div class="tw"><table class="${isMeta ? 'meta' : ''}${scen ? ' scen' : ''}">`;
      if (!isMeta) html += '<thead><tr>' + head.map(h => `<th>${inline(h)}</th>`).join('') + '</tr></thead>';
      html += '<tbody>' + body.map(r => '<tr>' + r.map((c, k) =>
        `<td${scen && k === 0 ? ' class="id"' : ''}>${inline(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>';
      continue;
    }
    if (/^\s*(- |\d+\. )/.test(l)) {
      const stack = [];
      while (i < lines.length && /^\s*(- |\d+\. )/.test(lines[i])) {
        const mm = lines[i].match(/^(\s*)(- |(\d+)\. )(.*)$/);
        const ind = mm[1].length, type = mm[2] === '- ' ? 'ul' : 'ol';
        while (stack.length && stack[stack.length - 1].ind > ind) html += `</li></${stack.pop().type}>`;
        if (!stack.length || stack[stack.length - 1].ind < ind) {
          html += type === 'ol' ? `<ol start="${mm[3]}">` : '<ul>';
          stack.push({ type, ind });
        } else html += '</li>';
        html += `<li>${inline(mm[4])}`;
        i++;
      }
      while (stack.length) html += `</li></${stack.pop().type}>`;
      continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#|\||- |\d+\. |---)/.test(lines[i].trim())) para.push(lines[i++].trim());
    html += `<p>${inline(para.join(' '))}</p>`;
  }
  return { html, toc };
}

const gapsMd = rd('crm-groups-sharing-rules-requirements.md');
const specMd = rd('spec-crm-groups-sharing-rules.md');
const zohoMd = rd('reference/zoho-docs-inventory.md');
const ticket = rd('plane-draft/description.html').replace(/<!--[\s\S]*?-->\s*/, '');

const gaps = md2html(gapsMd, 'r', { skipH1: true });
const spec = md2html(specMd, 's', { skipH1: true });
const zoho = md2html(zohoMd, 'z', { skipH1: true });

// Gap counts per "Missing — …" group, read from the list itself.
const groups = [];
let cur = null;
for (const l of gapsMd.split('\n')) {
  const h = l.match(/^### Part \d+ — (.*)$/);
  if (h) { cur = { name: h[1], n: 0, first: null }; groups.push(cur); continue; }
  if (/^##+ /.test(l)) { cur = null; continue; }
  const n = l.match(/^(\d+)\. /);
  if (cur && n) { cur.n++; if (cur.first === null) cur.first = +n[1]; }
}
const gapTotal = groups.reduce((a, g) => a + g.n, 0);
const specRows = (specMd.match(/^\| (?:[A-LY]\d+|E2E-\d+|Z\d+) \|/gm) || []).length;
const zohoItems = (zohoMd.match(/^\| (?:[GDS]-\d+(?:\/\d+|\.\.[GDS]?-?\d+)?) \|/gm) || []).length;

const tocHtml = t => t.map(x => `<a href="#${x.id}" data-jump>${inline(x.text)}</a>`).join('');

const overview = `
<section class="hero">
  <p class="eyebrow">TAVI CRM · compared with Zoho CRM · 29 November 2026</p>
  <h1>Groups and Sharing Rules</h1>
  <p class="lede">The whole feature is missing from TAVI CRM. There is no Groups page, no data sharing page, no permission and no API, and every route returns 404 on NDC-Staging. This page holds the requirements to build (based on Zoho CRM), the acceptance tests, the Plane feature ticket draft and the Zoho reference.</p>
  <div class="status"><span class="pill warn">Feature missing entirely</span><span class="pill">No PRD in Plane</span><span class="pill">Plane: NDC-3382 (filed 29 Nov)</span><span class="pill">Read-only check, tenant unchanged</span></div>
</section>
<div class="stats">
  <div><b>${gapTotal}</b><span>requirements in ${groups.length} parts</span></div>
  <div><b>${specRows}</b><span>acceptance test rows</span></div>
  <div><b>9</b><span>rows runnable today (Group Y)</span></div>
  <div><b>3</b><span>open questions for you / devs</span></div>
</div>
<h2>What to build</h2>
<div class="gapgrid">${groups.map(g => `<a class="gapcard" href="#reqs" data-tab="reqs"><span class="num">R${g.first}–R${g.first + g.n - 1}</span><b>${esc(g.name[0].toUpperCase() + g.name.slice(1))}</b><span class="cnt">${g.n} item${g.n > 1 ? 's' : ''}</span></a>`).join('')}</div>
<h2>What the current build answers</h2>
<div class="tw"><table><thead><tr><th>Call on NDC-Staging</th><th>Answer</th><th>Req.</th></tr></thead><tbody>
<tr><td><code>/iam/groups</code>, <code>/iam/user-groups</code>, <code>/groups</code>, <code>/settings/groups</code></td><td><span class="code404">404</span> not found</td><td>1, 32</td></tr>
<tr><td><code>/iam/sharing-rules</code>, <code>/modules/{id}/sharing-rules</code>, <code>/settings/data-sharing</code></td><td><span class="code404">404</span> not found</td><td>17, 33, 34</td></tr>
<tr><td><code>/modules/{id}/records/{rid}/shares</code></td><td><span class="code404">404</span> not found</td><td>35</td></tr>
<tr><td><code>GET /modules/{id}/record-visibility</code></td><td><span class="code4xx">405</span> only PUT <code>{mode: public | hierarchy}</code> exists</td><td>16</td></tr>
<tr><td><code>/reporting/share-principals?kind=group</code></td><td><span class="code4xx">400</span> "kind must be one of: user, role, team."</td><td>12</td></tr>
<tr><td><code>/modules/{leads}/records?view=shared_with_me</code></td><td><span class="code200">200</span> parameter ignored: all 11,872 leads</td><td>30</td></tr>
<tr><td><code>GET /modules</code></td><td><span class="code200">200</span> Leads = hierarchy, the other 17 modules = public</td><td>15</td></tr>
</tbody></table></div>
<h2>Why it matters for NDC</h2>
<p class="callout">NDC's live Zoho keeps <strong>Agencies and Tasks Private</strong>, then opens them up with 15 owner-based Agency rules built on groups (for example group "Cairo" to group "Cairo") and 6 Tasks rules. TAVI production has Agencies <strong>public</strong>. Without Groups and Sharing Rules, area managers cannot be limited to their own area's agencies.</p>
<h2>Questions for the devs and you</h2>
<ol class="qs">
<li><strong>Role mapping.</strong> Will sharing rules target org units, profiles, or both? The spec assumes org units, because NDC prod org units copy the Zoho role tree. Role-mode visibility today follows profile rank (NDC-2412).</li>
<li><strong>Test users.</strong> The spec needs about 8 users across new <code>QA SR</code> org units. Staging has only 3 known low-privilege CRM logins, so the rest must be created with your OK.</li>
<li><strong>Zoho org for screenshots.</strong> Which Zoho CRM org may be opened read-only to add side-by-side images? Everything on the Zoho side is from Zoho's documentation for now.</li>
</ol>
<h2>Related Plane items</h2>
<ul>
<li>NDC-2417 items 16 and 17 mention this feature in one line each. Item 5 (Share Data with Peers) is not repeated here.</li>
<li>NDC-2412: visibility follows profile rank tenant-wide.</li>
<li>Desk-only sharing bugs NDC-2300 and NDC-2301.</li>
</ul>
<h2>Files in the QA repository</h2>
<ul class="files">
<li><code>docs/crm-groups-sharing-rules/crm-groups-sharing-rules-requirements.md</code></li>
<li><code>docs/crm-groups-sharing-rules/spec-crm-groups-sharing-rules.md</code></li>
<li><code>docs/crm-groups-sharing-rules/plane-draft/description.html</code></li>
<li><code>docs/crm-groups-sharing-rules/reference/zoho-docs-inventory.md</code></li>
<li><code>docs/crm-groups-sharing-rules/reference/tavi-modules-visibility-baseline-2026-11-29.json</code></li>
</ul>`;

const page = `<title>CRM Groups and Sharing Rules</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans+Condensed:wght@600;700&display=swap">
<style>
/* Layout: a settings-console page — sticky tab strip, then one column of reading text with a side contents list on wide screens. */
:root{
  --bg:#f3f5f7; --surface:#ffffff; --ink:#18202b; --mute:#5a6575; --line:#dde2e8; --head:#eaeef3;
  --accent:#0f6b6f; --accent-soft:#dcefee; --warn:#9a5b00; --warn-soft:#fdf0d9; --bad:#a3302a; --bad-soft:#fbe5e3; --ok:#1d6b3f; --ok-soft:#e0f2e7;
  --code:#edf0f3;
  --f-display:"IBM Plex Sans Condensed","IBM Plex Sans","Segoe UI",system-ui,sans-serif;
  --f-body:"IBM Plex Sans","Segoe UI",system-ui,sans-serif;
  --f-mono:"IBM Plex Mono",Consolas,"Courier New",monospace;
}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){
  --bg:#11161c; --surface:#171d25; --ink:#e3e8ee; --mute:#97a2b1; --line:#29323d; --head:#1f2730;
  --accent:#5cc2c4; --accent-soft:#16393b; --warn:#e8b25c; --warn-soft:#3a2d14; --bad:#f08a82; --bad-soft:#3d1d1b; --ok:#76cf9a; --ok-soft:#173326;
  --code:#222a34; color-scheme:dark}}
:root[data-theme="dark"]{
  --bg:#11161c; --surface:#171d25; --ink:#e3e8ee; --mute:#97a2b1; --line:#29323d; --head:#1f2730;
  --accent:#5cc2c4; --accent-soft:#16393b; --warn:#e8b25c; --warn-soft:#3a2d14; --bad:#f08a82; --bad-soft:#3d1d1b; --ok:#76cf9a; --ok-soft:#173326;
  --code:#222a34; color-scheme:dark}
*{box-sizing:border-box}
body{background:var(--bg);color:var(--ink);font:15px/1.6 var(--f-body)}
body::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);z-index:10;background:var(--surface)}
.tabs{position:sticky;top:env(safe-area-inset-top,0px);z-index:5;background:var(--surface);border-bottom:1px solid var(--line);
  padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
.tabs-in{max-width:1320px;margin:0 auto;display:flex;gap:4px;overflow-x:auto;scrollbar-width:none}
.tabs a{flex:0 0 auto;padding:12px 14px;color:var(--mute);text-decoration:none;font:600 14px var(--f-body);border-bottom:3px solid transparent}
.tabs a:hover{color:var(--ink)}
.tabs a[aria-current="page"]{color:var(--accent);border-bottom-color:var(--accent)}
.tabs a span{font:500 12px var(--f-mono);color:var(--mute);margin-left:6px}
.page{max-width:1320px;margin:0 auto;padding-block:24px 80px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
.view{display:grid;grid-template-columns:230px minmax(0,1fr);gap:32px}
.view.solo{grid-template-columns:minmax(0,1fr)}
.side{position:sticky;top:calc(env(safe-area-inset-top,0px) + 64px);align-self:start;max-height:calc(100vh - 90px);overflow:auto;display:flex;flex-direction:column;gap:2px}
.side b{font:600 12px var(--f-body);text-transform:uppercase;letter-spacing:.06em;color:var(--mute);margin-bottom:6px}
.side a{color:var(--mute);text-decoration:none;font-size:13.5px;padding:3px 8px;border-radius:4px;line-height:1.35}
.side a:hover{background:var(--head);color:var(--ink)}
.body{min-width:0;max-width:980px}
h1,h2,h3,h4{font-family:var(--f-display);text-wrap:balance;line-height:1.2}
h1{font-size:40px;margin:0 0 10px;letter-spacing:-.01em}
h2{font-size:24px;margin:36px 0 12px}
h3{font-size:19px;margin:30px 0 10px;padding-top:14px;border-top:1px solid var(--line)}
h4{font-size:16px;margin:20px 0 8px}
p,li{max-width:72ch}
a{color:var(--accent)}
hr{border:0;border-top:1px solid var(--line);margin:24px 0}
code{font:13px var(--f-mono);background:var(--code);padding:1px 5px;border-radius:4px;overflow-wrap:anywhere}
.hero{padding:8px 0 4px}
.eyebrow{font:600 12px var(--f-body);text-transform:uppercase;letter-spacing:.08em;color:var(--accent);margin:0 0 8px}
.lede{font-size:17px;color:var(--ink);max-width:68ch}
.status{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.pill{font:500 12.5px var(--f-body);padding:3px 10px;border-radius:999px;background:var(--head);color:var(--mute);border:1px solid var(--line)}
.pill.warn{background:var(--warn-soft);color:var(--warn);border-color:transparent;font-weight:600}
.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:24px 0 8px}
.stats div{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:14px 16px;display:flex;flex-direction:column;gap:2px}
.stats b{font:700 30px var(--f-display);font-variant-numeric:tabular-nums}
.stats span{color:var(--mute);font-size:13px}
.gapgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px}
.gapcard{display:flex;flex-direction:column;gap:2px;padding:12px 14px;border:1px solid var(--line);border-left:4px solid var(--bad);border-radius:6px;background:var(--surface);color:var(--ink);text-decoration:none}
.gapcard:hover{border-color:var(--accent);border-left-color:var(--accent)}
.gapcard .num{font:500 12px var(--f-mono);color:var(--mute)}
.gapcard .cnt{font-size:13px;color:var(--mute)}
.callout{background:var(--accent-soft);border-radius:8px;padding:14px 16px;max-width:none}
.qs li{margin-bottom:8px}
.files{list-style:none;padding:0;display:flex;flex-direction:column;gap:6px}
.code404,.code4xx,.code200{font:600 12px var(--f-mono);padding:1px 6px;border-radius:4px;margin-right:4px}
.code404{background:var(--bad-soft);color:var(--bad)}.code4xx{background:var(--warn-soft);color:var(--warn)}.code200{background:var(--ok-soft);color:var(--ok)}
.tw{overflow-x:auto;margin:10px 0 18px;background:var(--surface);border:1px solid var(--line);border-radius:8px}
table{border-collapse:collapse;width:100%;font-size:14px}
th,td{text-align:left;vertical-align:top;padding:8px 11px;border-bottom:1px solid var(--line)}
th{background:var(--head);font-weight:600;white-space:nowrap}
tr:last-child td{border-bottom:0}
table.meta td:first-child{font-weight:600;white-space:nowrap;width:150px;color:var(--mute)}
td.id{font:600 13px var(--f-mono);white-space:nowrap;color:var(--accent)}
.tag{display:inline-block;font:500 11px var(--f-mono);padding:0 6px;border-radius:9px;margin:1px 2px 1px 0;background:var(--code);color:var(--mute);border:1px solid var(--line)}
.t-sec{background:var(--bad-soft);color:var(--bad);border-color:transparent}
.t-undoc,.t-inferred{background:var(--warn-soft);color:var(--warn);border-color:transparent}
.t-today{background:var(--ok-soft);color:var(--ok);border-color:transparent}
.t-api,.t-data{background:var(--accent-soft);color:var(--accent);border-color:transparent}
.bar{position:sticky;top:calc(env(safe-area-inset-top,0px) + 46px);z-index:3;background:var(--bg);padding:10px 0;display:flex;gap:12px;align-items:center;flex-wrap:wrap}
.bar input{flex:1;min-width:0;padding:9px 11px;border:1px solid var(--line);border-radius:6px;background:var(--surface);color:var(--ink);font:inherit}
.bar input:focus-visible,a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.bar span{color:var(--mute);font-size:13px;font-variant-numeric:tabular-nums}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chips button{font:500 12px var(--f-mono);padding:3px 9px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--mute);cursor:pointer}
.chips button[aria-pressed="true"]{background:var(--accent);color:var(--surface);border-color:var(--accent)}
tr.hide{display:none}
.ticket{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:8px 24px 20px}
.ticket-title{font:700 20px var(--f-display);margin:12px 0 2px}
.draftnote{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:14px}
.copy{font:600 13px var(--f-body);padding:7px 12px;border-radius:6px;border:1px solid var(--accent);background:var(--surface);color:var(--accent);cursor:pointer}
.copy:hover{background:var(--accent-soft)}
.view[hidden]{display:none!important}
.body.wide{max-width:1180px}
.pl{background:var(--surface);border:1px solid var(--line);border-radius:10px;overflow:hidden}
.pl-crumbs{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:10px 20px;border-bottom:1px solid var(--line);font-size:13px;color:var(--mute)}
.pl-crumbs .sep{opacity:.6}.pl-crumbs b{color:var(--ink);font:500 13px var(--f-mono)}
.pl-grid{display:grid;grid-template-columns:minmax(0,1fr) 290px}
.pl-main{padding:22px 28px 28px;min-width:0}
.pl-title{font:600 26px var(--f-body);letter-spacing:0;margin:0 0 14px}
.pl-desc{font-size:15px;line-height:1.65}
.pl-desc p{margin:6px 0;max-width:none}
.pl-desc p strong{display:block;font-size:15.5px;margin-top:18px}
.pl-desc ol,.pl-desc ul{margin:4px 0 8px;padding-left:26px}
.pl-desc li{margin:3px 0;max-width:none}
.pl-desc li p{margin:0}
.pl-activity{margin-top:28px;padding-top:16px;border-top:1px solid var(--line)}
.pl-h{font:600 13px var(--f-body);color:var(--ink);margin:0 0 10px}
.pl-muted{color:var(--mute);font-size:13px;margin:4px 0}
.pl-props{border-left:1px solid var(--line);padding:20px;background:var(--bg)}
.pl-props dl{display:grid;grid-template-columns:96px minmax(0,1fr);gap:10px 10px;margin:0 0 22px;font-size:13.5px}
.pl-props dt{color:var(--mute)}
.pl-props dd{margin:0}
.pl-props dd.unset{color:var(--warn)}
@media (max-width:900px){.pl-grid{grid-template-columns:minmax(0,1fr)}.pl-props{border-left:0;border-top:1px solid var(--line)}.pl-main{padding:18px 16px}}
@media (max-width:960px){.view{grid-template-columns:minmax(0,1fr)}.side{display:none}.stats{grid-template-columns:repeat(2,minmax(0,1fr))}h1{font-size:32px}}
@media (prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
</style>
<nav class="tabs" aria-label="Sections"><div class="tabs-in">
<a href="#overview" data-tab="overview">Overview</a>
<a href="#reqs" data-tab="reqs">Requirements<span>${gapTotal}</span></a>
<a href="#spec" data-tab="spec">Acceptance tests<span>${specRows}</span></a>
<a href="#ticket" data-tab="ticket">Plane ticket</a>
<a href="#zoho" data-tab="zoho">Zoho reference<span>${zohoItems}</span></a>
</div></nav>
<div class="page">
<section class="view solo" data-view="overview"><div class="body">${overview}</div></section>
<section class="view" data-view="reqs" hidden><aside class="side"><b>Requirements</b>${tocHtml(gaps.toc)}</aside><div class="body"><h1>Requirements</h1>${gaps.html}</div></section>
<section class="view" data-view="spec" hidden><aside class="side"><b>Acceptance tests</b>${tocHtml(spec.toc)}</aside><div class="body"><h1>Acceptance tests</h1>
<div class="bar"><input id="q" type="search" placeholder="Filter spec rows by id, text or tag" aria-label="Filter spec rows"><span id="n">${specRows} rows</span>
<div class="chips" id="chips">${['today', 'undoc', 'sec', 'api', 'data', 'neg', 'perf', 'mobile', 'conc'].map(t => `<button type="button" data-t="${t}" aria-pressed="false">${t}</button>`).join('')}</div></div>
${spec.html}</div></section>
<section class="view solo" data-view="ticket" hidden><div class="body wide">
<div class="draftnote"><span class="pill">Filed as NDC-3382 · Backlog · Urgent · CRM · Sprint 18</span><button class="copy" id="copyHtml" type="button">Copy description HTML</button><span id="copied" class="pill" hidden>Copied</span></div>
<div class="pl">
  <div class="pl-crumbs"><span>Ahmed Hegazy</span><span class="sep">/</span><span>NDC</span><span class="sep">/</span><span>Work items</span><span class="sep">/</span><b>NDC-3382</b></div>
  <div class="pl-grid">
    <article class="pl-main">
      <h1 class="pl-title">CRM Groups and Sharing Rules</h1>
      <div class="pl-desc">${ticket}</div>
      <div class="pl-activity"><p class="pl-h">Activity</p><p class="pl-muted">Created 29 Nov 2026 through the Plane API. No comments, no relations.</p></div>
    </article>
    <aside class="pl-props" aria-label="Properties">
      <p class="pl-h">Properties</p>
      <dl><dt>State</dt><dd>Backlog</dd><dt>Assignees</dt><dd>Mahmoud Mohamed, Ahmed Hegazy, Eslam Ahmed</dd><dt>Priority</dt><dd>Urgent</dd><dt>Start date</dt><dd>29 Nov 2026</dd><dt>Due date</dt><dd>None</dd><dt>Modules</dt><dd>CRM</dd><dt>Cycle</dt><dd>Sprint 18 (29 Nov – 3 Dec)</dd><dt>Labels</dt><dd>None</dd><dt>Parent</dt><dd>None</dd></dl>
      <p class="pl-h">Relations</p>
      <p class="pl-muted">None</p>
    </aside>
  </div>
</div>
<textarea id="ticketSrc" hidden>${esc(ticket)}</textarea></div></section>
<section class="view" data-view="zoho" hidden><aside class="side"><b>Zoho reference</b>${tocHtml(zoho.toc)}</aside><div class="body"><h1>Zoho CRM reference</h1>${zoho.html}</div></section>
</div>
<script>
(function(){
  const views=[...document.querySelectorAll('[data-view]')], tabs=[...document.querySelectorAll('.tabs a')];
  const names=views.map(v=>v.dataset.view);
  function show(name,anchor){
    if(!names.includes(name)) name='overview';
    views.forEach(v=>v.hidden=v.dataset.view!==name);
    tabs.forEach(t=>{if(t.dataset.tab===name)t.setAttribute('aria-current','page');else t.removeAttribute('aria-current')});
    if(anchor){const el=document.getElementById(anchor); if(el){el.scrollIntoView(); window.scrollBy(0,-70);} } else window.scrollTo(0,0);
  }
  function route(){const h=location.hash.slice(1); if(names.includes(h)) show(h); else if(h){const el=document.getElementById(h); const v=el&&el.closest('[data-view]'); show(v?v.dataset.view:'overview',v?h:null);} else show('overview');}
  window.addEventListener('hashchange',route); route();
  document.querySelectorAll('[data-jump]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault(); const id=a.getAttribute('href').slice(1); const el=document.getElementById(id); if(el){el.scrollIntoView(); window.scrollBy(0,-70);}}));
  // spec filter
  const q=document.getElementById('q'), n=document.getElementById('n'), rows=[...document.querySelectorAll('[data-view="spec"] table.scen tbody tr')];
  const on=new Set();
  function filter(){const v=q.value.trim().toLowerCase(); let c=0; rows.forEach(r=>{const t=r.textContent.toLowerCase(); const tags=[...r.querySelectorAll('.tag')].map(x=>x.textContent); const hit=(!v||t.includes(v))&&[...on].every(x=>tags.includes(x)); r.classList.toggle('hide',!hit); if(hit)c++}); n.textContent=(v||on.size)?c+' of '+rows.length+' rows':rows.length+' rows';}
  q.addEventListener('input',filter);
  document.querySelectorAll('#chips button').forEach(b=>b.addEventListener('click',()=>{const t=b.dataset.t; if(on.has(t)){on.delete(t);b.setAttribute('aria-pressed','false')}else{on.add(t);b.setAttribute('aria-pressed','true')} filter();}));
  // copy ticket
  const btn=document.getElementById('copyHtml'), src=document.getElementById('ticketSrc'), ok=document.getElementById('copied');
  btn.addEventListener('click',()=>{const text=src.value; const done=()=>{ok.hidden=false; setTimeout(()=>ok.hidden=true,2000)};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done).catch(fallback)} else fallback();
    function fallback(){src.hidden=false; src.style.cssText='width:100%;height:160px;margin-top:10px;font:12px monospace'; src.select();}});
})();
</script>`;

const out = path.join(root, 'crm-groups-sharing-rules.html');
fs.writeFileSync(out, page);
console.log('wrote', out, '| gaps', gapTotal, '| groups', groups.length, '| spec rows', specRows, '| zoho rows', zohoItems, '| bytes', page.length);
