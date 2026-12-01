eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const o = {};
for (const q of ['?page=1&per_page=100', '?limit=100', '?page=1', '?per_page=100&sort_by=created_at&sort_dir=desc']) { const r = await api('GET', `/modules/${MOD.tasks}/records${q}`); o[q] = r.s + ' n=' + arr(r.j?.data).length + ' meta=' + short(r.j?.meta, 200); }
const r = await api('GET', `/modules/${MOD.tasks}/records?per_page=100&sort_by=created_at&sort_dir=desc`);
o.mine = arr(r.j?.data).filter(x => JSON.stringify(x.data).includes('QA REG WF')).map(x => x.created_at.slice(11, 19) + ' ' + flat(x.data).subject);
o.newest = arr(r.j?.data).slice(0, 3).map(x => x.created_at + ' ' + flat(x.data).subject);
return o;
