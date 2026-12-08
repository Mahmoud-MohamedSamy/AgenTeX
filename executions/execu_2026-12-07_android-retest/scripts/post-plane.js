// Posts Android retest comments + evidence + state. Usage: node post-plane.js [--go]
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const RUN = path.join(__dirname, '..');
const csv = fs.readFileSync('C:/Users/Dell/Downloads/secret-key-1796199397678.csv', 'utf8').trim().split(/\r?\n/)[1].split(',');
const KEY = csv[3].replace(/"/g, '').trim();
const B = 'https://api.plane.so/api/v1/workspaces/ahmed-hegazy/projects/efce4d84-5876-4015-b472-2efca7ad73f3';
const ATTACH = path.join(RUN, '..', 'execu_2026-12-07_ios-retest', 'scripts', 'plane-attach.js');
const DONE = '11f2d31f-9d01-4463-a1de-ce99521b97aa', BUG = '34a7f4b6-7207-4955-b927-0d8d1dd3c666';
const IDS = {3074:'3992a9f1-ba19-4e52-a7bc-887763a5e903',3075:'28a6c580-0f31-49ad-973a-d6828ec7760a',3078:'be38b3ec-1a3c-4574-8071-e5b629410bee',3079:'0396944c-4356-4a2d-b1ef-6a65e4557101',3092:'b05d96a3-4355-49e9-bbdd-7b70470cc539',3093:'74c3bc9b-7683-43df-b5b4-86c556b4b574',3094:'6b19e445-c00a-486e-b51d-baca46b2fb51',3125:'36916d22-c610-45b9-9dd4-a409c59776a9',3127:'e6381561-dd10-4286-b797-4c27c2a621aa',3128:'09e96054-34d1-4a24-83c0-08d084607e7c',3139:'8d3f0169-bc10-4ab3-88a4-d93c9dc98818',3140:'882d96b8-af94-4b4c-a0f6-e1ea05772442',3141:'d6727b7f-14a2-40c4-a25b-6f1e90a1f6c0',3142:'ed4776ce-0184-4a1b-b170-6050e89ec4fb',3143:'d2619c76-331f-4418-b3d6-28331dbe2725',3144:'c7d54c51-0596-4df9-98b0-3361e613f914',3145:'6b134e0c-92ce-4c06-bbbf-f5e3daf9399b',3146:'60bb5d9b-9394-4410-a58c-7840c121f0cb',3147:'8ec432a9-e4d0-4161-af6c-76ea596b7d66',3148:'d5d734b5-937c-4f7a-a6b9-41c4ead25f38',3149:'6a789644-6a2d-4fb1-9b92-635e3463da50',3377:'677f83dc-814a-413c-9996-275236ed22bd'};
const CUR = {3074:'RFD',3075:'RFD',3078:'Done',3079:'Bug',3092:'Done',3093:'Done',3094:'Done',3125:'Bug',3127:'Done',3128:'Backlog',3377:'Done'};
const KEEP = new Set(['3079']); // iOS fail ruled by user 7 Dec: Android pass gets a comment, status stays Bug
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const md = fs.readFileSync(path.join(RUN, 'plane-drafts.md'), 'utf8');
const go = process.argv.includes('--go'); const SKIP = new Set(['3139','3140','3141','3142']); const NOC = new Set(['3143']); const log = [];
(async () => {
for (const sec of md.split(/\n## /).slice(1)) {
  const [head, ...body] = sec.replace(/\n---\s*$/, '').trim().split('\n');
  const parts = head.split(' · ').map(s => s.trim()); const m = parts[0].match(/^NDC-(\d+)$/); if (!m) continue;
  const n = m[1], id = IDS[n]; const verdict = parts[1]; const img = (parts.find(p => p.startsWith('image ')) || '').slice(6).trim();
  const fail = /FAIL|PARTIAL/.test(verdict); const target = fail ? BUG : DONE;
  const html = body.filter(l => l.trim() && l.trim() !== '---').map(l => { const i = l.indexOf(': '); return i > 0 && i < 40 ? `<p><strong>${esc(l.slice(0, i))}:</strong> ${esc(l.slice(i + 2))}</p>` : `<p>${esc(l)}</p>`; }).join('').replace(/Evidence: ([\w.-]+\.png)/, 'Evidence: $1 (attached)').replace(/<strong>Evidence:<\/strong> ([\w.-]+\.png)(?! \(attached\))/, '<strong>Evidence:</strong> $1 (attached)');
  const cur = CUR[n] || 'RFD'; const moveTo = KEEP.has(n) ? null : ((cur === 'Done' && target === DONE) || (cur === 'Bug' && target === BUG)) ? null : (target === DONE ? 'Done' : 'Bug');
  console.log(`NDC-${n}: comment ${html.length} chars, image ${img || '-'}, state ${cur} -> ${moveTo || 'unchanged'}`);
  if (!go) continue; if (SKIP.has(n)) continue;
  const h = { 'X-API-Key': KEY, 'Content-Type': 'application/json' };
  let r = NOC.has(n) ? { status: 'skipped' } : await fetch(`${B}/issues/${id}/comments/`, { method: 'POST', headers: h, body: JSON.stringify({ comment_html: html }) });
  const c = r.status; let a = '-', s = '-';
  if (img) for (let t = 0; t < 3; t++) { try { a = execFileSync('node', [ATTACH, id, path.join(RUN, 'evidence', img)], { encoding: 'utf8' }).trim().split('\n').pop(); break; } catch (e) { a = 'ERR ' + String(e.stderr || e.message).trim(); } }
  if (moveTo) { r = await fetch(`${B}/issues/${id}/`, { method: 'PATCH', headers: h, body: JSON.stringify({ state: moveTo === 'Done' ? DONE : BUG }) }); s = r.status; }
  const line = `NDC-${n}: comment ${c}, attach ${a}, state ${moveTo || 'unchanged'} ${s}`; console.log('  ' + line); log.push(line);
}
if (go) fs.appendFileSync(path.join(RUN, 'posted-log.txt'), log.join('\n') + '\n');
})();
