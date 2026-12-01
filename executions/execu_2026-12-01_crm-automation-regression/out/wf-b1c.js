eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const r = await api('GET', `/modules/${MOD.tasks}/records?page=1&per_page=30`);
const newest = arr(r.j?.data).slice(0, 8).map(x => { const f = flat(x.data); return (x.created_at || x.createdAt || '').slice(0, 19) + ' ' + f.subject + ' | ' + f.name + ' rel ' + String(f.related_record_id || f.related_to || '').slice(0, 40); });
const c = await api('GET', `/modules/${MOD.custom}/records?page=1&per_page=10`);
return { newest, rawKeys: Object.keys(arr(r.j?.data)[0] || {}), custom: arr(c.j?.data).map(x => flat(x.data).name), lead12: (await get('leads', WS.recs['leads:12'])).wf_2 || null, lead12dt: (await get('leads', WS.recs['leads:12'])).date_time };
