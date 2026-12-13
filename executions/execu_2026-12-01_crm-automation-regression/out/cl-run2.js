const D = { 'x-app-key': 'desk' }; const dapi = (m, p, b) => api(m, p, b, D);
const T = '88e8ea44-1658-4df3-9930-d0902b91073d';
const LOG = RUN + '/out/cleanup-desk.log'; const L = (...a) => fs.appendFileSync(LOG, new Date().toISOString().slice(0, 19) + ' ' + a.join(' ') + '\n');
const o = {};
// assignment rule QA REG DK c
const AR = '4845dc2b-1d14-44f9-b2c6-1b32fe64e1ba';
for (const p of [`/desk/assignment-rules/${AR}`, `/workflow/assignment-rules/${AR}`]) { const g = await dapi('GET', p); o['get ' + p.split('/')[1] + '/' + p.split('/')[2]] = g.s + ' ' + (g.j?.data?.name || ''); if (g.s === 200 && /^QA REG DK/.test(g.j?.data?.name || '')) { const x = await dapi('DELETE', p); o['del ' + p] = x.s; L('assignment rule delete', g.j.data.name, AR, x.s); } }
const lst = await dapi('GET', '/desk/assignment-rules?type=direct'); o.directList = lst.s + ' ' + arr(lst.j?.data?.items || lst.j?.data).filter(x => /QA REG/.test(x.name || '')).map(x => x.name + ' ' + x.id.slice(0, 8));
// tags per QA department
const depts = ['bc53682c-7271-4fe0-8c32-99eff3a10bb1', 'a373cfd1-85e8-495d-af9a-1a003d2a08a3', '4853562a-0b4d-45cb-ba34-9f2118fcd32c'];
o.tags = [];
for (const d of depts) { const r = await dapi('GET', `/desk/tags?take=500&department_id=${d}`); for (const t of arr(r.j?.data).filter(t => /^QA REG DK/.test(t.name))) { const x = await dapi('DELETE', `/desk/tags/${t.id}?confirm=true`); L('tag delete', t.name, t.id, x.s); o.tags.push(t.name + ' ' + x.s); } }
// baseline comparison (non QA REG items)
const B = JSON.parse(fs.readFileSync(RUN + '/out/baseline-desk.json', 'utf8'));
const now = {};
for (const ep of ['assignment-rules', 'review-processes', 'approval-processes', 'rules', 'actions']) { let all = []; for (let s = 0; s < 1000; s += 100) { const a = arr((await dapi('GET', `/workflow/${ep}?skip=${s}&take=100&app_key=desk`)).j?.data); all = all.concat(a); if (a.length < 100 || ep !== 'rules') break; } now[ep] = all; }
const key = x => x.id; const nm = x => x.name || x.definition?.name; const act = x => x.isActive ?? x.is_active ?? x.active;
const cmp = {};
for (const ep of Object.keys(now)) {
  const before = new Map(B[ep].items.map(x => [key(x), x])), after = new Map(now[ep].map(x => [key(x), x]));
  const gone = [...before.values()].filter(x => !after.has(key(x)) && !/^QA REG/.test(nm(x) || '')).map(nm);
  const added = [...after.values()].filter(x => !before.has(key(x)) && !/^QA REG/.test(nm(x) || '')).map(nm);
  const changedActive = [...before.values()].filter(x => after.has(key(x)) && act(x) !== act(after.get(key(x))) && !/^QA REG/.test(nm(x) || '')).map(x => nm(x) + ' ' + act(x) + '->' + act(after.get(key(x))));
  const qaLeft = [...after.values()].filter(x => /^QA REG/.test(nm(x) || '')).map(nm);
  cmp[ep] = { before: before.size, after: after.size, gone, added: added.slice(0, 10), changedActive, qaRegLeft: qaLeft.slice(0, 10), qaRegLeftCount: qaLeft.length };
}
const bpNow = arr((await dapi('GET', `/modules/${T}/blueprints?includeInactive=true`)).j?.data);
const bpBefore = (B.blueprints[T] || []);
cmp.blueprints = { before: bpBefore.length, after: bpNow.length, gone: bpBefore.filter(x => !bpNow.find(y => y.id === x.id)).map(x => x.definition?.name), added: bpNow.filter(x => !bpBefore.find(y => y.id === x.id)).map(x => x.definition?.name), qaRegLeft: bpNow.filter(x => /QA REG/.test(x.definition?.name || '')).map(x => x.definition?.name) };
o.cmp = cmp;
L('baseline compare', JSON.stringify(cmp).slice(0, 1500));
return o;
