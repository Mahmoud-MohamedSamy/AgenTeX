const fs = require('fs');
const KEY = fs.readFileSync('C:/Users/Dell/Downloads/secret-key-1796199397678.csv', 'utf8').trim().split(/\r?\n/)[1].split(',')[3].replace(/"/g, '').trim();
const B = 'https://api.plane.so/api/v1/workspaces/ahmed-hegazy/projects/efce4d84-5876-4015-b472-2efca7ad73f3';
(async () => { const r = await fetch(`${B}/work-items/?per_page=20&order_by=-created_at`, { headers: { 'X-API-Key': KEY } }); const j = await r.json();
  for (const x of j.results.filter(x => x.sequence_id >= 3685)) console.log('NDC-' + x.sequence_id, x.priority, 'parent', x.parent ? x.parent.slice(0, 8) : '-', 'assignees', (x.assignees || []).length, 'labels', (x.labels || []).length, '|', x.name.slice(0, 70)); })();
