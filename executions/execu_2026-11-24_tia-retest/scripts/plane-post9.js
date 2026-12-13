// 9 Dec Tia retest: post PASS comment + annotated image, move Bug -> Done. Usage: node plane-post9.js check | post [ticket] | verify
const fs = require('fs'), path = require('path');
const KEY = fs.readFileSync('C:/Users/Dell/Downloads/secret-key-1796199397678.csv', 'utf8').trim().split(/\r?\n/)[1].split(',')[3].replace(/"/g, '').trim();
const B = 'https://api.plane.so/api/v1/workspaces/ahmed-hegazy/projects/efce4d84-5876-4015-b472-2efca7ad73f3'; const H = { 'X-API-Key': KEY, 'content-type': 'application/json' };
const ST = { Done: '11f2d31f-9d01-4463-a1de-ce99521b97aa', Bug: '34a7f4b6-7207-4955-b927-0d8d1dd3c666' };
const T = require('./ev9-data.js'); const PL = require('../out/tia-plane-all.json'); const OUT = path.join(__dirname, '../out/rt9-posted.json');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const call = async (m, u, b) => { for (let i = 0; i < 6; i++) { let r; try { r = await fetch(B + u, { method: m, headers: H, body: b ? JSON.stringify(b) : undefined }); } catch (e) { await new Promise(z => setTimeout(z, 10000)); continue; } if (r.status === 429 || r.status >= 500) { await new Promise(z => setTimeout(z, 8000 * (i + 1))); continue; } const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch (e) {} return { s: r.status, j, t: t.slice(0, 300) }; } return { s: 'retry-fail' }; };
const html = (t, c) => `<p><strong>Retest 9 Dec 2026: PASS.</strong> ${esc(c.env)}; Tia v27–v37.</p><ol>${c.card.map(r => `<li><strong>${esc(r[0])}:</strong> ${esc(r[1])} → ${esc(r[2])}</li>`).join('')}</ol><p><strong>Result:</strong> ${c.rows.map(r => `${esc(r[1])}: ${esc(r[3])} (${r[4]})`).join('; ')}.</p><p><strong>Evidence:</strong> NDC-${t}-retest-PASS.png attached. Test records and chats deleted; Tia settings restored to the morning baseline.</p>`;
const attach = async (id, file) => { const buf = fs.readFileSync(file), name = path.basename(file);
  const c = await call('POST', `/work-items/${id}/attachments/`, { name, type: 'image/png', size: buf.length }); if (c.s >= 300) return 'create ' + c.s + ' ' + c.t;
  const up = c.j.upload_data, fd = new FormData(); for (const [k, v] of Object.entries(up.fields || {})) fd.append(k, v); fd.append('file', new Blob([buf], { type: 'image/png' }), name);
  const u = await fetch(up.url, { method: 'POST', body: fd }); if (!u.ok && u.status !== 204) return 'upload ' + u.status;
  const p = await call('PATCH', `/work-items/${id}/attachments/${c.j.asset_id || c.j.attachment?.id}/`, { is_uploaded: true }); return p.s; };
(async () => { const [mode, only] = process.argv.slice(2); const done = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {}; const log = [];
  for (const t of Object.keys(T)) { if (only && only !== t) continue; const id = PL.tia.find(x => x.sequence_id === +t).id;
    const w = await call('GET', `/work-items/${id}/`); const cur = w.j?.state; const nm = cur === ST.Bug ? 'Bug' : cur === ST.Done ? 'Done' : cur;
    if (mode === 'check') { log.push(`${t} ${nm}`); continue; }
    if (mode === 'verify') { const c = await call('GET', `/work-items/${id}/comments/`); const a = await call('GET', `/work-items/${id}/attachments/`); const cm = (c.j?.results || c.j || []); const at = (a.j?.results || a.j || []);
      log.push(`${t} state=${nm} comment=${JSON.stringify(cm).includes('Retest 9 Dec 2026: PASS')} image=${JSON.stringify(at).includes('NDC-' + t + '-retest-PASS.png')}`); continue; }
    if (done[t]) { log.push(t + ' already posted'); continue; }
    if (cur !== ST.Bug) { log.push(t + ' not in Bug (' + nm + ') — skipped'); continue; }
    const c = await call('POST', `/work-items/${id}/comments/`, { comment_html: html(t, T[t]) });
    const a = await attach(id, path.join(__dirname, '../screenshots/annotated/NDC-' + t + '-retest-PASS.png'));
    const s = (c.s < 300 && (a === 200 || a === 204)) ? await call('PATCH', `/work-items/${id}/`, { state: ST.Done }) : { s: 'held' };
    done[t] = { comment: c.s, attach: a, state: s.s }; fs.writeFileSync(OUT, JSON.stringify(done, null, 1)); log.push(`${t} comment ${c.s} · image ${a} · Done ${s.s}`); }
  console.log(log.join('\n')); })();
