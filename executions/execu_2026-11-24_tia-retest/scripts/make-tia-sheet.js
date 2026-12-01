// Builds the Tia tickets workbook from out/tia-plane-all.json (made by plane-fetch-tia.js).
// Usage: NODE_PATH=<dir with exceljs> node make-tia-sheet.js <out.xlsx>
const fs = require('fs'), path = require('path');
const ExcelJS = require('exceljs');
const d = JSON.parse(fs.readFileSync(path.join(__dirname, '../out/tia-plane-all.json'), 'utf8'));
const S = Object.fromEntries(d.states.map(s => [s.id, s.name]));
const L = Object.fromEntries(d.labels.map(l => [l.id, l.name]));
const MN = Object.fromEntries(d.members.map(m => [m.id, `${m.first_name || ''} ${m.last_name || ''}`.trim() || m.display_name || '']));
const ent = s => s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&amp;/g, '&');
const txt = h => !h ? '' : ent(h.replace(/<li[^>]*>/g, '\n• ').replace(/<\/p>|<br\s*\/?>|<\/h\d>|<\/div>/g, '\n').replace(/<img[^>]*>/g, '[image]').replace(/<[^>]+>/g, '')).replace(/\n\s*\n+/g, '\n').trim();
const MAIN = ['Summary', 'Steps to reproduce', 'Expected result', 'Actual result', 'Environment'];
const sections = h => {
  const parts = (h || '').split(/<p[^>]*>\s*<strong>([^<]+)<\/strong>\s*<\/p>/);
  const out = { _pre: txt(parts[0]) };
  for (let i = 1; i < parts.length; i += 2) out[parts[i].trim().replace(/:$/, '')] = txt(parts[i + 1]);
  return out;
};
const dt = s => (s || '').slice(0, 10);
const cap = s => s.slice(0, 32000);
const PRI = { Urgent: 1, High: 2, Medium: 3, Low: 4, None: 5 };
const tia = d.tia.slice().sort((a, b) => a.sequence_id - b.sequence_id);
const F = 'Arial';
const wb = new ExcelJS.Workbook();

function table(ws, name, headers, rows, widths) {
  ws.addTable({ name, ref: 'A1', headerRow: true, style: { theme: 'TableStyleLight9', showRowStripes: true }, columns: headers.map(h => ({ name: h, filterButton: true })), rows });
  ws.columns.forEach((c, i) => { c.width = widths[i]; });
  ws.eachRow((row, n) => row.eachCell({ includeEmpty: true }, c => {
    c.font = n === 1 ? { name: F, bold: true, color: { argb: 'FFFFFFFF' } } : { name: F, size: 10 };
    if (n === 1) c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF2F4A8A' } };
    c.alignment = { wrapText: true, vertical: n === 1 ? 'middle' : 'top' };
  }));
  ws.views = [{ state: 'frozen', xSplit: 2, ySplit: 1 }];
}

const sm = wb.addWorksheet('Summary');
const ws = wb.addWorksheet('Tickets');
const H = ['Ticket', 'Title', 'Feature', 'State', 'Priority', 'Assignees', 'Labels', 'Module', 'Sprint', 'Created', 'Updated',
  'Start date', 'Created by', 'Summary', 'Steps to reproduce', 'Expected result', 'Actual result', 'Notes',
  'Environment', 'Comments', 'Latest comment', 'Attachments', 'Attachment names', 'Link'];
const rows = tia.map(t => {
  const sec = sections(t.description_html);
  const title = t.name, feat = title.includes('|') ? title.split('|')[0].trim() : '';
  // Every heading that is not a main one (Notes, Additional notes, ...) goes into Notes.
  const notes = Object.entries(sec).filter(([k, v]) => !MAIN.includes(k) && k !== '_pre' && v)
    .map(([k, v]) => (['Notes', 'Additional notes'].includes(k) ? '' : k + ': ') + v).join('\n');
  const summ = MAIN.some(k => k in sec) ? (sec.Summary || sec._pre || '') : txt(t.description_html);
  const cm = t._comments.slice().sort((a, b) => a.created_at.localeCompare(b.created_at));
  const last = cm.length ? dt(cm.at(-1).created_at) + ': ' + txt(cm.at(-1).comment_html) : '';
  const key = `NDC-${t.sequence_id}`, pr = t.priority || 'none';
  return [key, title, feat, S[t.state] || '', pr[0].toUpperCase() + pr.slice(1),
    (t.assignees || []).map(a => MN[a] || a).join(', '), (t.labels || []).map(l => L[l] || l).join(', '),
    t._modules.join(', '), t._cycles.join(', '), dt(t.created_at), dt(t.updated_at), t.start_date || '', MN[t.created_by] || '',
    cap(summ), cap(sec['Steps to reproduce'] || ''), cap(sec['Expected result'] || ''), cap(sec['Actual result'] || ''),
    cap(notes), cap(sec.Environment || ''), cm.length, cap(last), t._attachments.length,
    t._attachments.map(a => a.attributes?.name || '').join(', '),
    { text: `https://app.plane.so/ahmed-hegazy/browse/${key}/`, hyperlink: `https://app.plane.so/ahmed-hegazy/browse/${key}/` }];
});
table(ws, 'Tickets', H, rows, [11, 55, 14, 9, 9, 28, 12, 12, 11, 11, 11, 11, 18, 55, 55, 45, 55, 45, 40, 11, 50, 12, 35, 32]);
for (let i = 2; i <= rows.length + 1; i++) ws.getCell(i, 24).font = { name: F, size: 10, color: { argb: 'FF0563C1' }, underline: true };

const crow = [], arow = [];
for (const t of tia) {
  for (const c of t._comments.slice().sort((a, b) => a.created_at.localeCompare(b.created_at)))
    crow.push([`NDC-${t.sequence_id}`, t.name, MN[c.actor || c.created_by] || '', c.created_at.slice(0, 16).replace('T', ' '), cap(txt(c.comment_html))]);
  for (const a of t._attachments)
    arow.push([`NDC-${t.sequence_id}`, t.name, a.attributes?.name || '', Math.round((a.attributes?.size || 0) / 102.4) / 10, a.created_at.slice(0, 16).replace('T', ' ')]);
}
table(wb.addWorksheet('Comments'), 'Comments', ['Ticket', 'Title', 'Author', 'Date', 'Comment'], crow, [11, 50, 20, 16, 100]);
// Attachments: each screenshot embedded as a picture (downloaded by plane-download-tia-attachments.js).
const ATT = path.join(__dirname, '../out/plane-attachments');
const outDir = path.dirname(path.resolve(process.argv[2]));
for (const a of arow) {
  const f = path.join(ATT, a[0], a[2]);
  a.push(''); // Preview cell, the picture sits on top of it
  a.push(fs.existsSync(f) ? { text: 'Open file', hyperlink: path.relative(outDir, f).replace(/\\/g, '/') } : 'not downloaded');
}
const wa = wb.addWorksheet('Attachments');
table(wa, 'Attachments', ['Ticket', 'Title', 'File name', 'Size (KB)', 'Uploaded', 'Preview', 'Local file'], arow, [11, 40, 34, 10, 16, 70, 12]);
const PW = 480; // preview width in pixels
arow.forEach((a, i) => {
  const f = path.join(ATT, a[0], a[2]);
  if (!fs.existsSync(f)) return;
  const b = fs.readFileSync(f), w = b.readUInt32BE(16), h = b.readUInt32BE(20); // PNG header size
  const ph = Math.round(PW * h / w);
  const id = wb.addImage({ buffer: b, extension: 'png' });
  wa.addImage(id, { tl: { col: 5.05, row: i + 1.05 }, ext: { width: PW, height: ph }, hyperlinks: { hyperlink: a[6].hyperlink } });
  wa.getRow(i + 2).height = ph * 0.75 + 8;
  wa.getCell(i + 2, 7).font = { name: F, size: 10, color: { argb: 'FF0563C1' }, underline: true };
});
table(wb.addWorksheet('Full descriptions'), 'FullDesc', ['Ticket', 'Title', 'Full description'],
  tia.map(t => [`NDC-${t.sequence_id}`, t.name, cap(txt(t.description_html))]), [11, 50, 120]);

// Summary: formulas over the Tickets sheet, with cached results so the values show before Excel recalculates.
const n = rows.length + 1, body = { name: F, size: 10 }, bold = { name: F, bold: true, size: 10 };
sm.getCell('A1').value = 'Tia tickets in Plane (NDC project)'; sm.getCell('A1').font = { name: F, bold: true, size: 14 };
sm.getCell('A2').value = `Fetched from Plane on ${d.fetched.slice(0, 16).replace('T', ' ')} UTC. Includes every ticket whose title mentions Tia, plus NDC-3352 (teamspace bug found during Tia testing). Counts are formulas over the Tickets sheet.`;
sm.getCell('A2').font = { name: F, size: 10, italic: true };
const put = (r, label, formula, result, f = body) => { sm.getCell(r, 1).value = label; sm.getCell(r, 1).font = f; sm.getCell(r, 2).value = { formula, result }; sm.getCell(r, 2).font = body; };
put(4, 'Total tickets', `COUNTA(Tickets!A2:A${n})`, rows.length);
put(5, 'Total comments', `SUM(Tickets!T2:T${n})`, crow.length);
put(6, 'Total attachments', `SUM(Tickets!V2:V${n})`, arow.length);
let r = 8;
const colIdx = { D: 3, E: 4, H: 7, I: 8, J: 9 };
const block = (title, col, sortFn) => {
  sm.getCell(r, 1).value = title; sm.getCell(r, 1).font = bold; sm.getCell(r, 2).value = 'Count'; sm.getCell(r, 2).font = bold; r++;
  const vals = [...new Set(rows.map(x => x[colIdx[col]]))].sort(sortFn);
  for (const v of vals) {
    const cnt = rows.filter(x => x[colIdx[col]] === v).length;
    put(r, v || '(none)', v ? `COUNTIF(Tickets!${col}2:${col}${n},"${v}")` : `COUNTBLANK(Tickets!${col}2:${col}${n})`, cnt); r++;
  }
  r++;
};
block('By state', 'D');
block('By priority', 'E', (a, b) => (PRI[a] || 9) - (PRI[b] || 9));
block('By sprint', 'I');
block('By module', 'H');
block('By date created', 'J');
sm.getColumn(1).width = 40; sm.getColumn(2).width = 10;
sm.getCell('A2').alignment = { wrapText: false };

wb.xlsx.writeFile(process.argv[2]).then(() => console.log('saved', process.argv[2], rows.length, 'tickets', crow.length, 'comments', arow.length, 'attachments'));
