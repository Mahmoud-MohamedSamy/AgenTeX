// Gate-2 writer for r29: posts the approved comment, moves the state, from plane-draft.json. Usage: node plane-post.js check | post [--one]
const fs = require('fs'); const dir = 'C:/Users/Dell/Downloads'; const kf = fs.readdirSync(dir).filter(x => /^secret-key-.*\.csv$/.test(x)).sort().pop();
const KEY = fs.readFileSync(dir + '/' + kf, 'utf8').trim().split(/\r?\n/)[1].split(',')[3].replace(/"/g, '').trim();
const B = 'https://api.plane.so/api/v1/workspaces/ahmed-hegazy/projects/efce4d84-5876-4015-b472-2efca7ad73f3'; const H = { 'X-API-Key': KEY, 'content-type': 'application/json' };
const ST = { RFT: 'f5299bf6-0dfc-4d40-9223-da9c1fab09b1', Done: '11f2d31f-9d01-4463-a1de-ce99521b97aa', Bug: '34a7f4b6-7207-4955-b927-0d8d1dd3c666' };
const draft = { items: JSON.parse(fs.readFileSync(__dirname + '/../plane-draft.json', 'utf8')).map(i => ({ ...i, workitem_id: i.id, state_to: i.action })) };
const call = async (m, u, b) => { const r = await fetch(B + u, { method: m, headers: H, body: b ? JSON.stringify(b) : undefined }); const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch (e) {} return { s: r.status, j, t: t.slice(0, 300) }; };
(async () => { const mode = process.argv[2], one = process.argv.includes('--one'); const log = [];
  const done = fs.existsSync(__dirname + '/../out/posted.json') ? JSON.parse(fs.readFileSync(__dirname + '/../out/posted.json', 'utf8')) : {};
  for (const it of draft.items) {
    const w = await call('GET', `/work-items/${it.workitem_id}/`); const cur = w.j?.state;
    if (mode === 'check') { log.push(`${it.ticket} ${cur === ST.RFT ? 'RFT' : cur} → ${it.state_to}`); continue; }
    if (done[it.ticket]) { log.push(it.ticket + ' already posted, skip'); continue; }
    if (cur !== ST.RFT) { log.push(it.ticket + ' NOT in Ready For Test any more (' + cur + ') — skipped'); continue; }
    const c = await call('POST', `/work-items/${it.workitem_id}/comments/`, { comment_html: it.comment_html });
    const s = it.state_to ? await call('PATCH', `/work-items/${it.workitem_id}/`, { state: ST[it.state_to] }) : { s: '-' };
    done[it.ticket] = { comment: c.s, comment_id: c.j?.id, state: s.s, to: it.state_to }; fs.writeFileSync(__dirname + '/../out/posted.json', JSON.stringify(done, null, 1));
    log.push(`${it.ticket} comment ${c.s}${c.s >= 300 ? ' ' + c.t : ''} · state→${it.state_to} ${s.s}${s.s >= 300 ? ' ' + s.t : ''}`);
    if (one) break; }
  console.log(log.join('\n')); })();
