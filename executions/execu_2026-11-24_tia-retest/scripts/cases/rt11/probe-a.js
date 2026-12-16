const S = v => ({ kind: 'string', value: String(v) }); const recData = o => Object.entries(o).map(([field, v]) => ({ field, value: S(v) }));
const r = await api('POST', `/modules/${M.leads}/records`, { data: recData({ name: 'QA RT11 Lead A', first_name: 'QA RT11', last_name: 'Lead A', company: 'QA RT11 Co', lead_source: 'Web', single_line_3_9: 'QA' }) });
console.log(r.s, r.t.slice(0, 600)); if (r.j?.data?.id) { fs.writeFileSync(RUN + '/out/rt11-ids.json', JSON.stringify({ ...JSON.parse(fs.readFileSync(RUN + '/out/rt11-ids.json', 'utf8')), leadA: r.j.data.id }, null, 1)); ledger('RT11u: lead QA RT11 Lead A ' + r.j.data.id + ' — delete in cleanup'); }
const t = await api('POST', '/desk/tickets', {}); console.log('desk tickets POST', t.s);
