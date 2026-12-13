// 9 Dec Tia retest: post FAIL/PARTIAL comment (approved drafts) + annotated image; state stays Bug. Usage: node plane-post9f.js check | post [ticket] | verify
const fs = require('fs'), path = require('path');
const KEY = fs.readFileSync('C:/Users/Dell/Downloads/secret-key-1796199397678.csv', 'utf8').trim().split(/\r?\n/)[1].split(',')[3].replace(/"/g, '').trim();
const B = 'https://api.plane.so/api/v1/workspaces/ahmed-hegazy/projects/efce4d84-5876-4015-b472-2efca7ad73f3'; const H = { 'X-API-Key': KEY, 'content-type': 'application/json' };
const BUG = '34a7f4b6-7207-4955-b927-0d8d1dd3c666';
const T = require('./ev9f-data.js'); const PL = require('../out/tia-plane-all.json'); const OUT = path.join(__dirname, '../out/rt9-posted-f.json');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// parse drafts: "NDC-xxxx — FAIL" then "Label: text" lines until blank
const D = {}; let cur = null;
for (const l of fs.readFileSync(path.join(__dirname, '../out/rt9-plane-drafts.md'), 'utf8').split(/\r?\n/)) {
  const m = l.match(/^NDC-(\d+) — (FAIL|PARTIAL)$/); if (m) { cur = m[1]; D[cur] = { v: m[2], p: [] }; continue; }
  if (!l.trim() || l.startsWith('#')) { cur = null; continue; }
  if (cur) { const k = l.match(/^([^:]{2,20}):\s(.*)$/); D[cur].p.push(k ? [k[1], k[2]] : ['', l]); } }
const html = t => { const d = D[t]; return `<p><strong>Retest 9 Dec 2026: ${d.v}.</strong> ${esc(T[t].env)}; Tia v27–v37.</p>` + d.p.map(([k, v]) => `<p>${k ? `<strong>${esc(k)}:</strong> ` : ''}${esc(v)}</p>`).join('') + `<p><strong>Evidence:</strong> NDC-${t}-retest-${d.v}.png attached. Test records and chats deleted; Tia settings restored to the morning baseline. Stays in Bug.</p>`; };
const call = async (m, u, b) => { for (let i = 0; i < 6; i++) { let r; try { r = await fetch(B + u, { method: m, headers: H, body: b ? JSON.stringify(b) : undefined }); } catch (e) { await new Promise(z => setTimeout(z, 10000)); continue; } if (r.status === 429 || r.status >= 500) { await new Promise(z => setTimeout(z, 8000 * (i + 1))); continue; } const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch (e) {} return { s: r.status, j, t: t.slice(0, 300) }; } return { s: 'retry-fail' }; };
const attach = async (id, file) => { const buf = fs.readFileSync(file), name = path.basename(file);
  const c = await call('POST', `/work-items/${id}/attachments/`, { name, type: 'image/png', size: buf.length }); if (c.s >= 300) return 'create ' + c.s + ' ' + c.t;
  const up = c.j.upload_data, fd = new FormData(); for (const [k, v] of Object.entries(up.fields || {})) fd.append(k, v); fd.append('file', new Blob([buf], { type: 'image/png' }), name);
  const u = await fetch(up.url, { method: 'POST', body: fd }); if (!u.ok && u.status !== 204) return 'upload ' + u.status;
  const p = await call('PATCH', `/work-items/${id}/attachments/${c.j.asset_id || c.j.attachment?.id}/`, { is_uploaded: true }); return p.s; };
(async () => { const [mode, only] = process.argv.slice(2); const done = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {}; const log = [];
  const miss = Object.keys(T).filter(t => !D[t] || D[t].v !== T[t].verdict); if (miss.length) { console.log('draft/data mismatch', miss); return; }
  if (mode === 'attach') { const id = PL.tia.find(x => x.sequence_id === +only).id; const a = await attach(id, path.join(__dirname, '../screenshots/annotated/NDC-' + only + '-retest-' + T[only].verdict + '.png')); done[only].attach = a; fs.writeFileSync(OUT, JSON.stringify(done, null, 1)); console.log(only, 'image', a); return; }
  if (mode === 'preview') { console.log(html(only || '3244')); return; }
  for (const t of Object.keys(T)) { if (only && only !== t) continue; const id = PL.tia.find(x => x.sequence_id === +t).id; const img = `NDC-${t}-retest-${T[t].verdict}.png`;
    const w = await call('GET', `/work-items/${id}/`); const st = w.j?.state === BUG ? 'Bug' : w.j?.state;
    const c = await call('GET', `/work-items/${id}/comments/`); const has = JSON.stringify(c.j?.results || c.j || []).includes('Retest 9 Dec 2026: ' + T[t].verdict);
    if (mode === 'check') { log.push(`${t} ${st} commented=${has}`); continue; }
    if (mode === 'verify') { const a = await call('GET', `/work-items/${id}/attachments/`); log.push(`${t} state=${st} comment=${has} image=${JSON.stringify(a.j?.results || a.j || []).includes(img)}`); continue; }
    if (done[t] || has) { log.push(t + ' already posted'); continue; }
    if (st !== 'Bug') { log.push(t + ' not in Bug (' + st + ') — skipped'); continue; }
    const p = await call('POST', `/work-items/${id}/comments/`, { comment_html: html(t) });
    const a = p.s < 300 ? await attach(id, path.join(__dirname, '../screenshots/annotated/' + img)) : 'held';
    done[t] = { comment: p.s, attach: a }; fs.writeFileSync(OUT, JSON.stringify(done, null, 1)); log.push(`${t} comment ${p.s} · image ${a}`); }
  console.log(log.join('\n')); })();
