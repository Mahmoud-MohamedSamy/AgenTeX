eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8')); const o = {};
const DL = '377a91b1-c103-4e00-a72e-3423cb7da23f';
const pr = await api('GET', `/modules/${DEALS}/pipelines?layout_id=${DL}`); o.ps = E(pr); const p = arr(pr.j?.data)[0] || {};
o.pipe = p.id; o.stages = short((p.stages || p.values || []).map(x => x.value || x.key || x.apiName || x.name || x), 400);
const bl = await api('GET', `/modules/${DEALS}/blueprints`); o.bs = E(bl);
const ex = arr(bl.j?.data).find(x => /QA AEO SG G-12 BP/.test(x.definition?.name)); if (ex) o.example = short({ states: ex.definition.states, tr: ex.definition.transitions?.slice(0, 1) }, 900);
return o;
