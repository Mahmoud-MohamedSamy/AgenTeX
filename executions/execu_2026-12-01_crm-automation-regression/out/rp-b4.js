eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = {};
for (const id of ['4fdf9f84-d541-4928-9925-3704f0f976fa']) { const r = await api('GET', `/modules/${LEADS}/records/${id}`); o[id] = { s: r.s, cs: r.j?.data?.compliance_state, src: r.j?.data?.source, st: await rstate(id) }; }
// find the first screen lead too
const l = arr((await api('GET', `/modules/${LEADS}/records?page=1`)).j?.data).filter(x => /QA REG RP/.test(JSON.stringify(x.data))).map(x => x.id + ' ' + flat(x.data).first_name + ' ' + x.source);
o.list = l; RS.leads.r05s2 = '4fdf9f84-d541-4928-9925-3704f0f976fa'; saveRS();
return o;
