// Attaches local evidence images to Plane work items through Plane's own API: a private signed upload, never a public link.
// The token is read from the Plane "secret key" CSV export (column "Secret key") and is never printed; signed URLs are not printed either.
//
// Usage: node plane-attach.js <tokenCsv> <workspaceSlug> <projectId> <map.json> [--one]
//   map.json: { "dir": "<folder with the images>", "files": { "NDC-2095-retest-PASS.png": "<work item uuid>", ... } }
//   --one     upload only the first file (a test before the rest).
// Steps per file: POST …/work-items/{id}/attachments/ {name,type,size} → POST the file to the signed storage URL → PATCH {is_uploaded:true}.
const fs = require('fs'); const path = require('path');
const [csvPath, slug, projectId, mapPath, flag] = process.argv.slice(2);
if (!mapPath) { console.log('usage: node plane-attach.js <tokenCsv> <workspaceSlug> <projectId> <map.json> [--one]'); process.exit(1); }
const rows = fs.readFileSync(csvPath, 'utf8').split(/\r?\n/).filter(Boolean).map(l => l.split(',').map(v => v.replace(/^"|"$/g, '')));
const TOKEN = rows[1][rows[0].indexOf('Secret key')];
const API = `https://api.plane.so/api/v1/workspaces/${slug}/projects/${projectId}`;
const map = JSON.parse(fs.readFileSync(mapPath, 'utf8')); const entries = Object.entries(map.files);
const H = { 'X-API-Key': TOKEN, 'Content-Type': 'application/json' };
const safe = t => String(t).replace(/https?:\/\/[^\s"]+/g, u => new URL(u).host + '/…').replace(/plane_api_[A-Za-z0-9]+/g, '<token>').slice(0, 300);
(async () => {
  for (const [f, id] of (flag === '--one' ? entries.slice(0, 1) : entries)) {
    const buf = fs.readFileSync(path.join(map.dir, f)); const type = f.endsWith('.png') ? 'image/png' : 'application/octet-stream';
    let base = null, r;
    for (const p of [`/work-items/${id}/attachments/`, `/issues/${id}/issue-attachments/`]) {
      r = await fetch(API + p, { method: 'POST', headers: H, body: JSON.stringify({ name: f, type, size: buf.length }) });
      if (r.status < 300) { base = p; break; } console.log(f, 'POST', r.status, safe(await r.text()));
    }
    if (!base) { console.log(f, 'FAILED'); continue; }
    const j = await r.json(); const up = j.upload_data || {}; const assetId = j.asset_id || (j.attachment && j.attachment.id);
    const fd = new FormData(); for (const [k, v] of Object.entries(up.fields || {})) fd.append(k, v); fd.append('file', new Blob([buf], { type }), f);
    const s3 = await fetch(up.url, { method: 'POST', body: fd });
    const ok = await fetch(API + base + assetId + '/', { method: 'PATCH', headers: H, body: JSON.stringify({ is_uploaded: true }) });
    console.log(f, 'create', r.status, '| storage', s3.status, '| confirm', ok.status, ok.status >= 300 ? safe(await ok.text()) : '');
  }
})().catch(e => console.log('ERROR', safe(e && e.message)));
