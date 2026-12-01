eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const r = await api('GET', `/modules/${LEADS}/fields?limit=500`); const f = arr(r.j?.data);
const x = f.find(y => y.fieldName === 'lead_source');
return { n: f.length, ls: x && (x.datatypeKey + ' ' + short(x.datatypeOptions, 400)), req: f.filter(y => y.required).map(y => y.fieldName), some: f.slice(0, 60).map(y => y.fieldName).join(',') };
