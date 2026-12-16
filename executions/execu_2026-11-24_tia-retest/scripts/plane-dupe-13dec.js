// read-only: pull all NDC work items (name + description text) and search for duplicates of the Jam 05330b9b findings
const fs = require('fs'), path = require('path');
const KEY = fs.readFileSync('C:/Users/Dell/Downloads/secret-key-1796199397678.csv', 'utf8').trim().split(/\r?\n/)[1].split(',')[3].replace(/"/g, '').trim();
const B = 'https://api.plane.so/api/v1/workspaces/ahmed-hegazy/projects/efce4d84-5876-4015-b472-2efca7ad73f3';
const PL = require('../out/tia-plane-all.json'); const SN = Object.fromEntries((PL.states || []).map(s => [s.id, s.name]));
(async () => { let all = [], cur = null;
  for (let i = 0; i < 80; i++) { const u = `${B}/work-items/?per_page=100&fields=id,sequence_id,name,description_stripped,state,created_at${cur ? '&cursor=' + cur : ''}`;
    let r; for (let k = 0; k < 5; k++) { r = await fetch(u, { headers: { 'X-API-Key': KEY } }); if (r.status !== 429 && r.status < 500) break; await new Promise(z => setTimeout(z, 8000 * (k + 1))); }
    const j = await r.json(); all.push(...(j.results || [])); if (!j.next_page_results) break; cur = j.next_cursor; }
  fs.writeFileSync(path.join(__dirname, '../out/plane-all-items-13dec.json'), JSON.stringify(all));
  console.log('items', all.length);
const Q = { edit: /(edit|change|rename|update|modif)[^.]{0,60}(workflow|automation|approval|review process|blueprint|assignment rule|action)/i, deactivate: /(deactivat|switch off|turn off|disable)[^.]{0,40}(rule|workflow)|mode[^.]{0,20}(recurring|one ?time)/i, history: /(run history|execution|how many times|ran|triggered|workflow rule runs|statistic)/i };
  for (const [k, re] of Object.entries(Q)) { console.log('\n== ' + k);
    for (const w of all) { const t = (w.name || '') + ' ' + (w.description_stripped || ''); if (!/tia|assistant|zia|card|proposal/i.test(t)) continue;
      if (re.test(t)) console.log(`NDC-${w.sequence_id} [${SN[w.state] || w.state?.slice?.(0, 8)}] ${w.name.slice(0, 150)}`); } } })();
