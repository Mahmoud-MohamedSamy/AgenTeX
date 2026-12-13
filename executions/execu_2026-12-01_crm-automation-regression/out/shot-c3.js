eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
let all = []; for (let s = 0; s < 1000; s += 100) { const a = arr((await api('GET', `/workflow/rules?moduleId=${MOD.leads}&skip=${s}&take=100`)).j?.data); all = all.concat(a); if (a.length < 100) break; }
const r = all.filter(x => /QA REG WF 17 screen/.test(x.name)); const o = { found: r.length };
for (const x of r) {
  o.shape = { criteria: short(x.criteria, 300), conditions: (x.conditions || []).map(c => short(c.criteria, 400)) };
  ledger('WF rule QA REG WF 17 screen (do not save) ' + x.id + ' saved by the screen editor - deleting');
  o.deact = (await api('POST', `/workflow/rules/${x.id}/deactivate`)).s; o.del = (await api('DELETE', `/workflow/rules/${x.id}`)).s;
}
return o;
