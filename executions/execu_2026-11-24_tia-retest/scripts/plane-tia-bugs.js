// Read-only: all NDC work items in state "Bug" that are Tia tickets (name mentions Tia, or label AI Features). Writes JSON. Never prints the key.
const fs = require('fs');
const KEY = fs.readFileSync('C:/Users/Dell/Downloads/secret-key-1796199397678.csv', 'utf8').trim().split(/\r?\n/)[1].split(',')[3].replace(/"/g, '').trim();
const B = 'https://api.plane.so/api/v1/workspaces/ahmed-hegazy/projects/efce4d84-5876-4015-b472-2efca7ad73f3';
const get = async u => { for (let k = 0; k < 6; k++) { const r = await fetch(u, { headers: { 'X-API-Key': KEY } }); if (r.status !== 429 && r.status < 500) return r.json(); await new Promise(z => setTimeout(z, 8000 * (k + 1))); } };
(async () => {
  const st = await get(`${B}/states/`); const bug = (st.results || st).find(s => s.name === 'Bug'); console.log('bug state', bug && bug.id);
  const lb = await get(`${B}/labels/?per_page=100`); const ai = (lb.results || lb).find(l => l.name === 'AI Features');
  let all = [], cur = ''; for (let p = 0; p < 40; p++) { const j = await get(`${B}/work-items/?per_page=100&expand=assignees,labels${cur ? '&cursor=' + cur : ''}`); all.push(...(j.results || [])); if (!j.next_page_results) break; cur = j.next_cursor; }
  console.log('items', all.length);
  const isTia = x => /\btia\b/i.test(x.name) || (x.labels || []).some(l => (l.id || l) === ai?.id);
  const out = all.filter(x => x.state === bug.id && isTia(x)).map(x => ({ id: x.id, n: x.sequence_id, name: x.name, priority: x.priority, parent: x.parent, assignees: (x.assignees || []).map(a => a.display_name), labels: (x.labels || []).map(l => l.name), created: x.created_at, updated: x.updated_at, desc: x.description_html }));
  // fetch descriptions + last comment
  for (const o of out) { const d = await get(`${B}/work-items/${o.id}/`); o.desc = d.description_html || ''; const c = await get(`${B}/work-items/${o.id}/comments/?per_page=100`); const cs = (c.results || []).sort((a, b) => a.created_at < b.created_at ? 1 : -1); o.lastComment = cs[0] ? { at: cs[0].created_at, html: cs[0].comment_html } : null; o.nComments = cs.length; }
  const pid = new Map(all.map(x => [x.id, x.sequence_id])); out.forEach(o => o.parentN = o.parent ? pid.get(o.parent) : null);
  fs.writeFileSync('../out/tia-bugs-plane.json', JSON.stringify(out, null, 1));
  console.log('tia bugs', out.length, out.map(o => o.n).sort((a, b) => a - b).join(' '));
})();
