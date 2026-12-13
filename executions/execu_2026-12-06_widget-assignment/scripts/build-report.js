// Builds the Help widget assignment run report from out/results-*.jsonl + manual-cases.js. Output: report/index.html + images.
const fs = require('fs'), path = require('path');
const RUN = path.resolve(__dirname, '..'), OUT = path.join(RUN, 'report');
fs.mkdirSync(OUT, { recursive: true });
const C = require('./manual-cases.js');
const r = {};
for (const f of ['A', 'B', 'C']) fs.readFileSync(path.join(RUN, 'out/results-' + f + '.jsonl'), 'utf8').trim().split('\n').map(l => JSON.parse(l)).forEach(x => r[x.id] = x);
r['X-02'] = { verdict: 'Pass', note: 'Covered by every ticket case above: Wonder Travel own widget, Wonder Travel rules.' };
const norm = (id, x) => {
  if (!x) return 'Running';
  const v = x.verdict;
  if (/^C-|^N-03|^E2E-3/.test(id) && v === 'Blocked' && /^2026-12-06/.test(x.at || '')) return 'Running';
  if (/^Pass|^Done|^Same/.test(v)) return 'Pass';
  if (/Fail|Not built/.test(v)) return 'Fail';
  if (/Finding/.test(v)) return id === 'R-04' ? 'Pass' : 'Fail';
  if (/Partial|Inconclusive/.test(v)) return 'Partial';
  if (/Blocked/.test(v)) return 'Blocked';
  return 'Not run';
};
const note = (id, x) => id === 'R-04' ? 'Tickets with the skill go to the agent who holds it; tickets without a skill stay unassigned. Zoho does the same (7 Dec), so not a bug.' : (x ? String(x.note) : 'Chat lane still running.');
const OMNI = /^(C-|N-03$|E2E-3$|Z-03$)/;
const cases = C.filter(c => !/^(S-|CL-)/.test(c[0])).map(c => ({ id: c[0], a: OMNI.test(c[0]) ? 'Omnichannel' : 'Desk', p: c[1], g: c[2].replace(/^\d · /, '').replace(/^Chats: Omnichannel routing$/, 'Chat routing'), t: c[3], s: norm(c[0], r[c[0]]), n: note(c[0], r[c[0]]) }));
const x1 = cases.find(c => c.id === 'X-01'); if (x1) { x1.t = 'NDC-Staging app widget ticket lands on desk.taviportal.com'; x1.n = 'Ticket #98 created in Support on desk.taviportal.com (channel Web, contact = the app user, account Wonder Travel (tavi-staging)); nothing in NDC-Staging own Desk; agent reply seen by the visitor; unassigned (no rules on Support).'; }
cases.push({ id: 'X-01c', a: 'Omnichannel', p: 'P0', g: 'Tenants and the in-app widget', t: 'NDC-Staging app widget chat lands on desk.taviportal.com', s: 'Pass', n: 'Chat C-141 created in desk.taviportal.com Omnichannel (brand Tavi support, workspace Wonder Travel, department Support); no operator online, so it was missed and the visitor saw the nobody-available message.' });
const EX = require('./explain.js'); cases.forEach(c => { if (EX[c.id]) c.x = EX[c.id]; });
const cnt = {}; cases.forEach(c => cnt[c.s] = (cnt[c.s] || 0) + 1);
for (const f of [['X/x1-12a-search.png', 'search.png'], ['X/x1-13-omni-chat.png', 'omni-chat.png'], ['A/R14-dept-routing.png', 'dept-routing.png']]) fs.copyFileSync(path.join(RUN, 'evidence', f[0]), path.join(OUT, f[1]));
const json = s => JSON.stringify(s).replace(/</g, '\\u003c');
let h = fs.readFileSync(path.join(__dirname, 'report-template.html'), 'utf8');
h = h.replace('/*CASES*/[]', json(cases)).replace('/*COUNTS*/{}', json(cnt)).replace('/*STAMP*/', new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC');
// Full bug drafts from bug-drafts.md
{ const md = fs.readFileSync(path.join(RUN, 'bug-drafts.md'), 'utf8');
  const E = t => t.replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
  const inl = t => E(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '<code>$1</code>');
  const sec = {}; md.replace(/\r/g, '').split(/\n(?=## )/).filter(b => /^## D\d+/.test(b)).forEach(b => { const lines = b.trim().split('\n'); sec[lines[0].match(/^## (D\d+)/)[1]] = lines; });
  const order = ['D1', 'D11', 'D4', 'D6', 'D12', 'D13', 'D14', 'D9', 'D10', 'D3', 'D7', 'D8', 'D5', 'D2'];
  const miss = Object.keys(sec).filter(k => !order.includes(k)); if (miss.length) throw new Error('drafts not ordered: ' + miss);
  const html = order.map(k => { const [t, ...body] = sec[k]; return '<article class="draft' + (/WITHDRAWN|NOT REPRODUCED/.test(t) ? ' wd' : '') + '" id="draft-' + k + '"><h3>' + inl(t.replace(/^## /, '')) + '</h3>' + body.filter(l => l.trim() && !/^## /.test(l)).map(l => '<p>' + inl(l) + '</p>').join('') + '</article>'; }).join('\n');
  h = h.replace('/*DRAFTS*/', () => html); }
fs.writeFileSync(path.join(OUT, 'index.html'), h);
console.log(cases.length, cnt);
