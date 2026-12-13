// Read-only: fetches every Tia work item from Plane with comments, attachments, modules, cycles. Key never printed.
const fs = require('fs'), path = require('path');
const DL = 'C:/Users/Dell/Downloads';
const kf = fs.readdirSync(DL).filter(f => /^secret-key-\d+\.csv$/.test(f)).sort().pop();
const KEY = fs.readFileSync(path.join(DL, kf), 'utf8').trim().split(/\r?\n/)[1].split(',')[3].replace(/"/g, '').trim();
const W = 'https://api.plane.so/api/v1/workspaces/ahmed-hegazy', B = W + '/projects/efce4d84-5876-4015-b472-2efca7ad73f3';
const H = { 'X-API-Key': KEY };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const get = async u => { for (let i = 0; i < 5; i++) { let r; try { r = await fetch(u, { headers: H }); } catch (e) { await sleep(3000 * (i + 1)); continue; } if (r.status === 429 || r.status >= 500) { await sleep(5000 * (i + 1)); continue; } if (!r.ok) return { err: r.status }; return r.json(); } return { err: 429 }; };
const all = async p => { let out = [], cur = ''; for (;;) { const j = await get(B + p + (p.includes('?') ? '&' : '?') + 'per_page=100' + (cur ? '&cursor=' + cur : '')); if (j.err) { console.log('ERR', p, j.err); break; } out.push(...(j.results || [])); if (!j.next_page_results) break; cur = j.next_cursor; } return out; };
(async () => {
  const items = await all('/work-items/');
  console.log('total items', items.length);
  const re = /\bTia\b|TIA Assistant/i;
  const tia = items.filter(x => re.test(x.name) || x.sequence_id === 3352);
  console.log('tia items', tia.length);
  const states = await all('/states/'), labels = await all('/labels/'), modules = await all('/modules/'), cycles = await all('/cycles/');
  const members = await get(W + '/members/');
  const modMap = {}, cycMap = {};
  for (const m of modules) for (const w of await all(`/modules/${m.id}/module-issues/`)) (modMap[w.id || w.issue] ||= []).push(m.name);
  for (const c of cycles) { if (!/1[5-9]|2\d/.test(c.name)) continue; for (const w of await all(`/cycles/${c.id}/cycle-issues/`)) (cycMap[w.id || w.issue] ||= []).push(c.name); }
  for (const t of tia) {
    t._comments = await all(`/work-items/${t.id}/comments/`);
    const a = await get(`${B}/work-items/${t.id}/attachments/`); t._attachments = Array.isArray(a) ? a : (a.results || []);
    t._modules = modMap[t.id] || []; t._cycles = cycMap[t.id] || [];
    await sleep(300);
  }
  if (!tia.length) { console.log('no items, not writing'); process.exit(1); }
  fs.writeFileSync(path.join(__dirname, '../out/tia-plane-all.json'), JSON.stringify({ fetched: new Date().toISOString(), tia, states, labels, members: Array.isArray(members) ? members : members.results, cycles: cycles.map(c => ({ id: c.id, name: c.name })) }, null, 1));
  console.log(tia.map(t => 'NDC-' + t.sequence_id + ' ' + t.name.slice(0, 70)).join('\n'));
})();
