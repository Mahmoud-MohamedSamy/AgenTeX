// Builds a Markdown list of all Tia tickets from out/tia-plane-all.json (plane-fetch-tia.js)
// and the attachments in out/plane-attachments (plane-download-tia-attachments.js).
// Usage: node make-tia-md.js <out.md>
const fs = require('fs'), path = require('path');
const d = JSON.parse(fs.readFileSync(path.join(__dirname, '../out/tia-plane-all.json'), 'utf8'));
const S = Object.fromEntries(d.states.map(s => [s.id, s.name]));
const L = Object.fromEntries(d.labels.map(l => [l.id, l.name]));
const MN = Object.fromEntries(d.members.map(m => [m.id, `${m.first_name || ''} ${m.last_name || ''}`.trim() || m.display_name || '']));
const out = path.resolve(process.argv[2]);
const ATT = path.join(__dirname, '../out/plane-attachments');
const ent = s => s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&amp;/g, '&');

// HTML -> Markdown: keeps numbered and bulleted lists, bold headings and code.
function md(h) {
  if (!h) return '';
  let s = h.replace(/\s*data-[a-z-]+="[^"]*"/g, '').replace(/\s*class="[^"]*"/g, '');
  s = s.replace(/<code>([\s\S]*?)<\/code>/g, (_, c) => '`' + c + '`');
  s = s.replace(/<(strong|b)>([\s\S]*?)<\/\1>/g, '**$2**');
  s = s.replace(/<(em|i)>([\s\S]*?)<\/\1>/g, '*$2*');
  s = s.replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, '[$2]($1)');
  // lists
  s = s.replace(/<ol[^>]*>([\s\S]*?)<\/ol>/g, (_, b) => { let n = 0; return '\n' + b.replace(/<li[^>]*>([\s\S]*?)<\/li>/g, (_, x) => `${++n}. ${x.replace(/<\/?p>/g, ' ').trim()}\n`) + '\n'; });
  s = s.replace(/<ul[^>]*>([\s\S]*?)<\/ul>/g, (_, b) => '\n' + b.replace(/<li[^>]*>([\s\S]*?)<\/li>/g, (_, x) => `- ${x.replace(/<\/?p>/g, ' ').trim()}\n`) + '\n');
  s = s.replace(/<\/p>|<br\s*\/?>|<\/h\d>|<\/div>/g, '\n\n').replace(/<[^>]+>/g, '');
  s = ent(s).replace(/</g, '&lt;');
  return s.split('\n').map(l => l.replace(/[ \t]+/g, ' ').trimEnd()).join('\n').replace(/\n{3,}/g, '\n\n').trim();
}
// Bold-only paragraphs become level-4 headings so each ticket reads in sections.
const sectioned = t => md(t).replace(/^\*\*([^*\n]+)\*\*$/gm, '#### $1');
const cell = s => String(s || '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const dt = s => (s || '').slice(0, 10);
const PRI = { urgent: 1, high: 2, medium: 3, low: 4, none: 5 };
const tia = d.tia.slice().sort((a, b) => a.sequence_id - b.sequence_id);
const pri = t => { const p = t.priority || 'none'; return p[0].toUpperCase() + p.slice(1); };
const count = f => Object.entries(tia.reduce((m, t) => { const k = f(t) || '(none)'; m[k] = (m[k] || 0) + 1; return m; }, {}));
const nC = tia.reduce((a, t) => a + t._comments.length, 0), nA = tia.reduce((a, t) => a + t._attachments.length, 0);
const link = k => `https://app.plane.so/ahmed-hegazy/browse/${k}/`;

const o = [];
o.push('# Tia tickets in Plane (NDC project)', '');
o.push(`Fetched from Plane on ${d.fetched.slice(0, 16).replace('T', ' ')} UTC. Includes every ticket whose title mentions Tia, plus NDC-3352 (teamspace bug found during Tia testing). Older Desk AI items (NDC-1459, 1958, 2003–2006, 2947) are not included.`, '');
o.push(`**${tia.length} tickets · ${nC} comments · ${nA} attachments**`, '');
o.push('## Summary', '');
const sumTable = (title, rows) => { o.push(`| ${title} | Tickets |`, '|---|---:|'); rows.forEach(([k, v]) => o.push(`| ${k} | ${v} |`)); o.push(''); };
sumTable('State', count(t => S[t.state]));
sumTable('Priority', count(pri).sort((a, b) => (PRI[a[0].toLowerCase()] || 9) - (PRI[b[0].toLowerCase()] || 9)));
sumTable('Sprint', count(t => t._cycles.join(', ')));
sumTable('Module', count(t => t._modules.join(', ')).sort((a, b) => b[1] - a[1]));
sumTable('Date created', count(t => dt(t.created_at)).sort());

o.push('## All tickets', '');
o.push('| Ticket | Title | State | Priority | Module | Comments | Attachments |', '|---|---|---|---|---|---:|---:|');
for (const t of tia) {
  const k = `NDC-${t.sequence_id}`;
  o.push(`| [${k}](#${k.toLowerCase()}) | ${cell(t.name)} | ${S[t.state]} | ${pri(t)} | ${t._modules.join(', ')} | ${t._comments.length} | ${t._attachments.length} |`);
}
o.push('');

o.push('## Ticket details', '');
for (const t of tia) {
  const k = `NDC-${t.sequence_id}`;
  o.push(`### ${k}`, '', `**${t.name}**`, '');
  o.push('| Field | Value |', '|---|---|');
  o.push(`| State | ${S[t.state]} |`, `| Priority | ${pri(t)} |`,
    `| Assignees | ${(t.assignees || []).map(a => MN[a] || a).join(', ')} |`,
    `| Labels | ${(t.labels || []).map(l => L[l] || l).join(', ')} |`,
    `| Module | ${t._modules.join(', ')} |`, `| Sprint | ${t._cycles.join(', ')} |`,
    `| Created | ${dt(t.created_at)} by ${MN[t.created_by] || ''} |`, `| Updated | ${dt(t.updated_at)} |`,
    `| Start date | ${t.start_date || ''} |`, `| Plane | [${k}](${link(k)}) |`, '');
  o.push(sectioned(t.description_html), '');
  const cm = t._comments.slice().sort((a, b) => a.created_at.localeCompare(b.created_at));
  if (cm.length) {
    o.push(`#### Comments (${cm.length})`, '');
    for (const c of cm) o.push(`> **${MN[c.actor || c.created_by] || ''}, ${c.created_at.slice(0, 16).replace('T', ' ')}**`, '>', md(c.comment_html).split('\n').map(l => '> ' + l).join('\n').replace(/> $/gm, '>'), '');
  }
  if (t._attachments.length) {
    o.push(`#### Attachments (${t._attachments.length})`, '');
    for (const a of t._attachments) {
      const f = path.join(ATT, k, a.attributes.name);
      // Images are embedded as base64 so the file can be sent on its own.
      const rel = fs.existsSync(f) ? "data:image/png;base64," + fs.readFileSync(f).toString("base64") : "";
      o.push(fs.existsSync(f) ? `![${a.attributes.name}](${rel})` : `${a.attributes.name} (not downloaded)`, '', `*${a.attributes.name}*`, '');
    }
  }
  o.push('[Back to the list](#all-tickets)', '', '---', '');
}
fs.writeFileSync(out, o.join('\n'));
console.log('saved', out, tia.length, 'tickets', nC, 'comments', nA, 'attachments');
