// Files the RT11 child tickets from out/rt11-file-children.json. Skips any whose title already exists (idempotent). Never prints the key.
const fs = require('fs');
const KEY = fs.readFileSync('C:/Users/Dell/Downloads/secret-key-1796199397678.csv', 'utf8').trim().split(/\r?\n/)[1].split(',')[3].replace(/"/g, '').trim();
const B = 'https://api.plane.so/api/v1/workspaces/ahmed-hegazy/projects/efce4d84-5876-4015-b472-2efca7ad73f3';
const PARENT = '64309848-8743-4143-bbb3-05eb01d1c3d6', ME = 'e1364b0b-d3cd-4167-8261-6194577a480a', LBL = 'f251a7db-63d3-4635-b5fb-d3ce7325afc5';
const call = async (m, u, b) => { for (let k = 0; k < 5; k++) { const r = await fetch(u, { method: m, headers: { 'X-API-Key': KEY, 'Content-Type': 'application/json' }, body: b && JSON.stringify(b) }); if (r.status !== 429 && r.status < 500) return { s: r.status, j: await r.json().catch(() => null) }; await new Promise(z => setTimeout(z, 8000 * (k + 1))); } return { s: 'fail' }; };
(async () => {
  const items = JSON.parse(fs.readFileSync('../out/rt11-file-children.json', 'utf8'));
  const ex = await call('GET', `${B}/work-items/?per_page=100&order_by=-created_at`); const have = new Map((ex.j?.results || []).map(x => [x.name, x.sequence_id]));
  const res = [];
  for (const x of items) {
    if (have.has(x.name)) { res.push({ n: x.n, ndc: 'NDC-' + have.get(x.name), note: 'already existed' }); continue; }
    const html = x.html.replace(/\\"/g, '"').replace(/&#39;/g, "'");
    const r = await call('POST', `${B}/work-items/`, { name: x.name, description_html: html, priority: x.priority, assignees: [ME], labels: [LBL], parent: PARENT });
    res.push({ n: x.n, s: r.s, ndc: r.j?.sequence_id ? 'NDC-' + r.j.sequence_id : null, err: r.s >= 300 ? JSON.stringify(r.j).slice(0, 200) : undefined });
    await new Promise(z => setTimeout(z, 1500));
  }
  fs.writeFileSync('../out/rt11-filed.json', JSON.stringify(res, null, 1)); console.log(JSON.stringify(res));
})();
