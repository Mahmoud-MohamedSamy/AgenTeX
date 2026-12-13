eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const t = await api('GET', `/modules/${T}/records/0065295b`.replace('0065295b', (arr((await api('GET', `/modules/${T}/records?page=1`)).j?.data).find(x => /follow-up for QA REG AR UI01b fu imp$/.test(flat(x.data).subject || '')) || {}).id));
const f = flat(t.j?.data?.data);
return { s: t.s, id: t.j?.data?.id, related: Object.fromEntries(Object.entries(f).filter(([k]) => /related|what|who|lead|contact|record/i.test(k))), top: Object.fromEntries(Object.entries(t.j?.data || {}).filter(([k]) => /related|parent|record/i.test(k))) };
