// Renders evidence images for Plane: an annotated screenshot (red boxes + caption) or a table card built from API data.
// Usage: node scripts/evidence-card.js <spec.json> <out.png>
// spec: { title, caption, image?: path, boxes?: [{x,y,w,h,label}], table?: {head:[], rows:[[]], hi?: [rowIndex]}, notes?: [] }
const path = require('path'), fs = require('fs');
const P = path.resolve(__dirname, '../../..');
const pw = require(path.join(P, 'node_modules/playwright-core'));
const [specFile, out] = process.argv.slice(2);
const s = JSON.parse(fs.readFileSync(specFile, 'utf8'));
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
let img = '';
if (s.image) {
  const b64 = fs.readFileSync(path.resolve(path.dirname(specFile), s.image)).toString('base64');
  img = `<div class="shot"><img src="data:image/png;base64,${b64}">${(s.boxes || []).map(b => `<div class="box" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px">${b.label ? `<span>${esc(b.label)}</span>` : ''}</div>`).join('')}</div>`;
}
const table = s.table ? `<table><thead><tr>${s.table.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map((r, i) => `<tr class="${(s.table.hi || []).includes(i) ? 'hi' : ''}">${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
const html = `<html><head><style>
body{margin:0;font:14px/1.45 "Segoe UI",Arial,sans-serif;color:#1c2230;background:#fff}
.wrap{padding:18px 22px;display:inline-block}
h1{font-size:18px;margin:0 0 4px}.cap{color:#444;margin:0 0 12px;max-width:1600px}
.shot{position:relative;display:inline-block;border:1px solid #ccd}
.shot img{display:block}
.box{position:absolute;border:3px solid #e0201b;border-radius:4px;box-shadow:0 0 0 2px rgba(255,255,255,.7)}
.box span{position:absolute;left:-3px;bottom:100%;margin-bottom:3px;background:#e0201b;color:#fff;font:600 13px "Segoe UI",Arial;padding:2px 7px;border-radius:3px;white-space:nowrap}
table{border-collapse:collapse;font:13px Consolas,monospace;margin-top:4px}
th,td{border:1px solid #ccd;padding:4px 10px;text-align:left;white-space:nowrap}th{background:#eef1f6;font-family:"Segoe UI",Arial}
tr.hi td{background:#fdecea;color:#a01510;font-weight:600}
ul{margin:10px 0 0;padding-left:20px;max-width:1500px}
</style></head><body><div class="wrap"><h1>${esc(s.title)}</h1><p class="cap">${esc(s.caption || '')}</p>${img}${table}${s.notes ? `<ul>${s.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}</div></body></html>`;
(async () => {
  const b = await pw.chromium.launch({ headless: true, channel: 'msedge' });
  const pg = await b.newPage({ viewport: { width: 1700, height: 900 } });
  await pg.setContent(html);
  await pg.locator('.wrap').screenshot({ path: out });
  await b.close(); console.log('wrote', out);
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
