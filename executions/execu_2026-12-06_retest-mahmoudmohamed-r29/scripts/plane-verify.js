const fs = require('fs'); const dir = 'C:/Users/Dell/Downloads'; const kf = fs.readdirSync(dir).filter(x => /^secret-key-.*\.csv$/.test(x)).sort().pop();
const KEY = fs.readFileSync(dir + '/' + kf, 'utf8').trim().split(/\r?\n/)[1].split(',')[3].replace(/"/g, '').trim();
const B = 'https://api.plane.so/api/v1/workspaces/ahmed-hegazy/projects/efce4d84-5876-4015-b472-2efca7ad73f3'; const H = { 'X-API-Key': KEY };
const SN = { '11f2d31f-9d01-4463-a1de-ce99521b97aa': 'Done', '34a7f4b6-7207-4955-b927-0d8d1dd3c666': 'Bug', 'f5299bf6-0dfc-4d40-9223-da9c1fab09b1': 'RFT' };
const get = async u => (await fetch(B + u, { headers: H })).json();
(async () => { const d = { items: JSON.parse(fs.readFileSync(__dirname + '/../plane-draft.json', 'utf8')).map(i => ({ ...i, workitem_id: i.id, state_to: i.action, attach: [i.image] })) }; const tally = {}; let bad = 0;
  for (const it of d.items) { const w = await get(`/work-items/${it.workitem_id}/`); const c = await get(`/work-items/${it.workitem_id}/comments/`); const a = await get(`/work-items/${it.workitem_id}/attachments/`);
    const st = SN[w.state] || w.state; const hasC = (c.results || c || []).some(x => /Retest (PASS|FAIL|PARTIAL) — 06 Dec 2026/.test(x.comment_html || '')); const hasA = (a.results || a || []).some(x => (x.attributes?.name || x.name) === it.attach[0] && x.is_uploaded);
    const ok = st === it.state_to && hasC && hasA; if (!ok) bad++; tally[st] = (tally[st] || 0) + 1; console.log(it.ticket, st, 'comment', hasC, 'image', hasA, ok ? 'OK' : 'CHECK'); }
  console.log(JSON.stringify(tally), 'problems', bad); })();
