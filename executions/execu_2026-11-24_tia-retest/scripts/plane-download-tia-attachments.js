// Read-only: downloads every attachment of the Tia tickets to out/plane-attachments/<NDC-id>/. Key never printed.
const fs = require('fs'), path = require('path');
const DL = 'C:/Users/Dell/Downloads';
const kf = fs.readdirSync(DL).filter(f => /^secret-key-\d+\.csv$/.test(f)).sort().pop();
const KEY = fs.readFileSync(path.join(DL, kf), 'utf8').trim().split(/\r?\n/)[1].split(',')[3].replace(/"/g, '').trim();
const B = 'https://api.plane.so/api/v1/workspaces/ahmed-hegazy/projects/efce4d84-5876-4015-b472-2efca7ad73f3';
const d = require('../out/tia-plane-all.json');
const root = path.join(__dirname, '../out/plane-attachments');
(async () => {
  let ok = 0;
  for (const t of d.tia) for (const a of t._attachments) {
    const dir = path.join(root, 'NDC-' + t.sequence_id); fs.mkdirSync(dir, { recursive: true });
    const f = path.join(dir, a.attributes.name);
    if (fs.existsSync(f) && fs.statSync(f).size === a.attributes.size) { ok++; continue; }
    const r = await fetch(`${B}/work-items/${t.id}/attachments/${a.id}/`, { headers: { 'X-API-Key': KEY }, redirect: 'manual' });
    const loc = r.headers.get('location');
    if (!loc) { console.log('NO LINK', t.sequence_id, a.attributes.name, r.status); continue; }
    const b = Buffer.from(await (await fetch(loc)).arrayBuffer());
    fs.writeFileSync(f, b); ok++;
    console.log('NDC-' + t.sequence_id, a.attributes.name, b.length);
  }
  console.log('downloaded', ok);
})();
