// node gen-graph.js : read the final survey content and render an SVG flow diagram (flow.html + flow.svg).
const fs = require('fs');
const path = require('path');
const OUT = __dirname + '/..';
const content = JSON.parse(fs.readFileSync(OUT + '/build/content-readback.json', 'utf8')).data;

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const qById = new Map();
for (const p of content.pages) for (const q of p.questions) qById.set(q.id, q);
const optLabel = (qid, oid) => qById.get(qid)?.options?.find(o => o.id === oid)?.label ?? '?';
const condText = c => {
  const q = qById.get(c.subject.question_id);
  const qt = q ? q.text : '?';
  let v = c.value;
  if (Array.isArray(v)) v = v.join(' – ');
  else if (v && q && q.options) v = optLabel(q.id, v);
  return `${qt} <tspan font-weight="700">${c.operator.replace(/_/g, ' ')}</tspan> ${esc(v ?? '')}`;
};
const groupText = g => g.conditions.map(condText).join(` <tspan font-weight="700">${g.join === 'any' ? 'OR' : 'AND'}</tspan> `);

const TYPE_LABEL = {
  choice_one: 'Multiple choice (one)', choice_many: 'Multiple choice (many)', dropdown_one: 'Dropdown (one)',
  dropdown_many: 'Dropdown (many)', image_choice: 'Image choice', yes_no: 'Yes / No', ranking: 'Ranking',
  short_text: 'Short answer', long_text: 'Long answer', number: 'Number', email: 'Email', phone: 'Phone',
  date_time: 'Date / time', constant_sum: 'Constant sum', rating_scale: 'Rating scale', star_rating: 'Star rating',
  emoji_rating: 'Emoji rating', nps: 'NPS', csat: 'CSAT', ces: 'CES', slider: 'Slider',
  matrix_choice_one: 'Matrix choice (one)', matrix_choice_many: 'Matrix choice (many)', matrix_likert: 'Matrix Likert',
  matrix_star: 'Matrix star', matrix_dropdown: 'Matrix dropdown', matrix_grid: 'Matrix grid',
  full_name: 'Full name', contact_info: 'Contact info', file_upload: 'File upload', signature: 'Signature',
  heading: 'Heading', consent: 'Consent', hidden_field: 'Hidden field',
};

function cardHeight(p) {
  if (p.kind !== 'questions') return 120;
  let h = 66;
  for (const q of p.questions) {
    h += 24;
    if (q.display_logic) h += 18;
    if (q.answer_display_logic) h += 18 * q.answer_display_logic.length;
    if (q.validation && Object.values(q.validation).some(v => v != null && v !== '')) h += 18;
  }
  if (p.skip_rules.length) h += 20 + 26 * p.skip_rules.length;
  return Math.max(h + 14, 100);
}

const welcome = content.pages.find(p => p.kind === 'welcome');
const end = content.pages.find(p => p.kind === 'end');
const disq = content.pages.find(p => p.kind === 'disqualified');
const questionsPages = content.pages.filter(p => p.kind === 'questions');
const CARD_W = 460;
const pos = {};
{
  let yL = 30;
  for (const p of [welcome, ...questionsPages.slice(0, 3)]) {
    pos[p.id] = { x: 40, y: yL };
    yL += cardHeight(p) + 44;
  }
  let yR = 650;
  for (const p of [...questionsPages.slice(3), end]) {
    pos[p.id] = { x: 640, y: yR };
    yR += cardHeight(p) + 44;
  }
  const p1 = pos[questionsPages[0].id];
  pos[disq.id] = { x: 1240, y: p1.y + cardHeight(questionsPages[0]) / 2 - 60 };
}

const midY = p => { const pp = pos[p.id]; return pp.y + cardHeight(p) / 2; };
const cx = p => pos[p.id].x + CARD_W / 2;

function valText(v) {
  const parts = [];
  if (v.min_value != null || v.max_value != null) parts.push(`value ${v.min_value ?? '…'}–${v.max_value ?? '…'}`);
  if (v.min_length != null || v.max_length != null) parts.push(`length ${v.min_length ?? '…'}–${v.max_length ?? '…'}`);
  if (v.min_selected != null || v.max_selected != null) parts.push(`pick ${v.min_selected ?? '…'}–${v.max_selected ?? '…'}`);
  if (v.min_date || v.max_date) parts.push(`date ${v.min_date ?? '…'} → ${v.max_date ?? '…'}`);
  return parts.join(', ') || 'format check';
}

function renderCard(p) {
  const { x, y } = pos[p.id];
  const h = cardHeight(p);
  const title = p.kind === 'questions' ? `${p.title || 'Page'}`
    : p.kind === 'welcome' ? 'Welcome page'
    : p.kind === 'end' ? `End page ("${p.title || 'Thank you'}")`
    : 'Disqualification page';
  let s = '';
  const kindColor = { welcome: '#e0e7ff', questions: '#ffffff', end: '#dcfce7', disqualified: '#fee2e2' };
  const border = { welcome: '#6366f1', questions: '#94a3b8', end: '#16a34a', disqualified: '#dc2626' };
  s += `<rect x="${x}" y="${y}" width="${CARD_W}" height="${h}" rx="10" fill="${kindColor[p.kind]}" stroke="${border[p.kind]}" stroke-width="1.6"/>`;
  s += `<text x="${x + 14}" y="${y + 24}" font-size="15" font-weight="700" fill="#0f172a">${esc(title)}</text>`;
  if (p.kind === 'questions') {
    s += `<text x="${x + CARD_W - 14}" y="${y + 24}" font-size="12" fill="#64748b" text-anchor="end">${p.questions.length} questions</text>`;
    let yy = y + 48;
    let qn = 0;
    for (const q of p.questions) {
      qn++;
      const req = q.required ? ' <tspan fill="#dc2626">*</tspan>' : '';
      s += `<text x="${x + 14}" y="${yy}" font-size="12.5" fill="#1e293b"><tspan font-weight="700" fill="#475569">Q${qn}</tspan> ${esc(q.text)}${req} <tspan fill="#94a3b8" font-size="11">· ${TYPE_LABEL[q.type] || q.type}</tspan></text>`;
      yy += 18;
      if (q.display_logic) {
        s += `<text x="${x + 30}" y="${yy}" font-size="11.5" fill="#7c3aed">⧩ display logic: ${q.display_logic.mode === 'show_if' ? 'show if' : 'hide if'} ${groupText(q.display_logic.when)}</text>`;
        yy += 18;
      }
      for (const adl of (q.answer_display_logic || [])) {
        const labels = adl.option_ids.map(oid => optLabel(q.id, oid)).join(', ');
        s += `<text x="${x + 30}" y="${yy}" font-size="11.5" fill="#7c3aed">⧩ option "${esc(labels)}" ${adl.mode === 'show_when' ? 'shown when' : 'hidden when'} ${groupText(adl.when)}</text>`;
        yy += 18;
      }
      if (q.validation && Object.values(q.validation).some(v => v != null && v !== '')) {
        s += `<text x="${x + 30}" y="${yy}" font-size="11.5" fill="#b45309">✓ validation: ${esc(valText(q.validation))}</text>`;
        yy += 18;
      }
    }
    for (const r of p.skip_rules) {
      s += `<text x="${x + 14}" y="${yy + 6}" font-size="12" font-weight="600" fill="#b45309">⤳ page skip: ${groupText(r.when)} → ${r.action.kind === 'disqualify' ? 'DISQUALIFY' : r.action.kind.toUpperCase()}</text>`;
      yy += 26;
    }
  } else {
    s += `<text x="${x + 14}" y="${y + 46}" font-size="12" fill="#475569">${esc(p.description || '')}</text>`;
  }
  return s;
}

function edge(x1, y1, x2, y2, color) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2" marker-end="url(#arrow-${color.replace('#', '')})"/>`;
}
function elbow(d, color, dash) {
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="2" ${dash ? 'stroke-dasharray="7 5"' : ''} marker-end="url(#arrow-${color.replace('#', '')})"/>`;
}
function label(x, y, text, color) {
  return `<text x="${x}" y="${y}" font-size="12" font-weight="700" fill="${color}" text-anchor="middle">${text}</text>`;
}

let edges = '';
for (const [a, b] of [[welcome, questionsPages[0]], [questionsPages[0], questionsPages[1]], [questionsPages[1], questionsPages[2]]]) {
  edges += edge(cx(a), pos[a.id].y + cardHeight(a), cx(b), pos[b.id].y, '#2563eb');
}
edges += elbow(`M ${pos[questionsPages[2].id].x + CARD_W} ${midY(questionsPages[2])} H 570 V ${midY(questionsPages[3])} H ${pos[questionsPages[3].id].x}`, '#2563eb', false);
for (const [a, b] of [[questionsPages[3], questionsPages[4]], [questionsPages[4], end]]) {
  edges += edge(cx(a), pos[a.id].y + cardHeight(a), cx(b), pos[b.id].y, '#2563eb');
}
edges += elbow(`M ${pos[questionsPages[0].id].x + CARD_W} ${midY(questionsPages[0])} H ${pos[disq.id].x}`, '#dc2626', true);
edges += label((pos[questionsPages[0].id].x + CARD_W + pos[disq.id].x) / 2, midY(questionsPages[0]) - 8, 'Q6 = Yes → Disqualify', '#dc2626');
edges += elbow(`M ${cx(questionsPages[2])} ${pos[questionsPages[2].id].y + cardHeight(questionsPages[2])} V 1450 H ${cx(end)} V ${pos[end.id].y + cardHeight(end)}`, '#ea580c', true);
edges += label((cx(questionsPages[2]) + cx(end)) / 2, 1442, 'Q18 NPS 0–6 → End the survey', '#ea580c');

let cards = '';
for (const p of content.pages) cards += renderCard(p);

const W = 1740, H = 1500;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Segoe UI, system-ui, sans-serif">
<defs>
${['2563eb', 'dc2626', 'ea580c'].map(c => `<marker id="arrow-${c}" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L8,4.5 L0,9 z" fill="#${c}"/></marker>`).join('\n')}
</defs>
<rect width="${W}" height="${H}" fill="#f8fafc"/>
${edges}
${cards}
</svg>`;

const html = `<!doctype html><html><head><meta charset="utf-8"><title>QA TAVI QT All Types — survey flow</title>
<style>body{margin:0;background:#f1f5f9}header{background:#0f172a;color:#fff;padding:18px 28px;font-family:Segoe UI,system-ui}
header h1{margin:4px 0;font-size:20px}header p{margin:0;color:#94a3b8;font-size:13px}</style></head>
<body><header><div style="font-size:12px;letter-spacing:.1em;color:#60a5fa;font-weight:700">TAVI SURVEYS · FLOW GRAPH</div>
<h1>QA TAVI QT All Types — survey flow (34 question types, validation &amp; logic)</h1>
<p>staging-survey.taviportal.com · survey id ${content.survey_id} · rendered ${new Date().toISOString().slice(0, 10)}</p></header>
${svg}
</body></html>`;

fs.writeFileSync(OUT + '/flow.html', html);
fs.writeFileSync(OUT + '/flow.svg', svg);
console.log('flow.html + flow.svg written');
console.log('cards:', content.pages.length, 'questions:', content.pages.reduce((n, p) => n + p.questions.length, 0));
