// Adds Hegazy + madly to NDC-3685..3695, keeping existing assignees. Never prints the key.
const fs = require('fs');
const KEY = fs.readFileSync('C:/Users/Dell/Downloads/secret-key-1796199397678.csv', 'utf8').trim().split(/\r?\n/)[1].split(',')[3].replace(/"/g, '').trim();
const B = 'https://api.plane.so/api/v1/workspaces/ahmed-hegazy/projects/efce4d84-5876-4015-b472-2efca7ad73f3';
const ADD = ['9c2ff309-bbdb-4be3-b819-3022d9cf3c3b', '551ac2bc-0cd1-4d42-9ac7-f037dd708e00'];
const call = async (m, u, b) => { for (let k = 0; k < 5; k++) { const r = await fetch(u, { method: m, headers: { 'X-API-Key': KEY, 'Content-Type': 'application/json' }, body: b && JSON.stringify(b) }); if (r.status !== 429 && r.status < 500) return { s: r.status, j: await r.json().catch(() => null) }; await new Promise(z => setTimeout(z, 8000 * (k + 1))); } return { s: 'fail' }; };
(async () => {
  const l = await call('GET', `${B}/work-items/?per_page=30&order_by=-created_at&expand=state`); const items = (l.j?.results || []).filter(x => x.sequence_id >= 3685 && x.sequence_id <= 3695);
  for (const x of items.sort((a, b) => a.sequence_id - b.sequence_id)) {
    const cur = (x.assignees || []).map(a => a.id || a); const want = [...new Set([...cur, ...ADD])];
    const r = await call('PATCH', `${B}/work-items/${x.id}/`, { assignees: want });
    const back = await call('GET', `${B}/work-items/${x.id}/?expand=state,assignees`);
    console.log('NDC-' + x.sequence_id, r.s, 'state', back.j?.state?.name, 'assignees', (back.j?.assignees || []).map(a => a.display_name).join(', '));
    await new Promise(z => setTimeout(z, 1000));
  }
})();
