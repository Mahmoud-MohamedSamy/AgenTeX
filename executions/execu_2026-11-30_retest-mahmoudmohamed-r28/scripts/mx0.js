const out = {};
for (const [app, M] of [['crm', '29d53ef5-1212-4478-81c4-4acd0a2528ee'], ['desk', '1c0925e7-709f-4277-ae69-b2153ab6aa00']]) { setApp(app);
  const r = await api('GET', `/modules/${M}/records?limit=100`); const recs = L(r.j?.data).map(x => ({ id: x.id, ...flat(x.data) }));
  const e = recs.find(x => /edge values/i.test(x.name || '')); out[app] = { s: r.s, n: recs.length, id: e?.id, name: e?.name, in_url: e?.in_url, in_single_line: e?.in_single_line, rollup: e?.in_rollup_summary };
  const lays = await api('GET', `/modules/${M}/layouts`); out[app].layoutHasRollup = /in_rollup_summary/.test(JSON.stringify(lays.j?.data)); }
fs.writeFileSync(RUN + '/out/mx0.json', JSON.stringify(out, null, 1)); log(JSON.stringify(out, null, 1));
