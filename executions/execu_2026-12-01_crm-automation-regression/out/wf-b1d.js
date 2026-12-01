eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const r = await api('GET', '/activities?per_page=100&sort_dir=desc');
const it = arr(r.j?.data);
const mine = it.filter(x => JSON.stringify(x).includes('QA REG WF'));
return { s: r.s, n: it.length, keys: Object.keys(it[0] || {}).join(','), first: short(it[0], 400), mine: mine.map(x => (x.subject || x.title) + ' ' + (x.relatedRecordId || x.related_record_id || x.relatedTo?.id || '').slice(0, 8) + ' ' + (x.createdAt || x.created_at)) };
