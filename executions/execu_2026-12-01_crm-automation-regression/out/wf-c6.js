eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const o = {};
for (const k of ['05 oncreate', 'R1 recheck', '21 task+fu', '08b recurring', '38 massupd']) {
  const r = await api('GET', `/workflow/executions?ruleId=${WS.rules[k]}&take=100`); const it = arr(r.j?.data);
  o[k] = r.s + ' n=' + it.length + ' newest=' + (it.map(x => x.evaluatedAt).sort().slice(-1)[0] || '-') + ' disp=' + (it[0]?.dispatches || []).map(d => (d.actionType || d.type) + ':' + d.status).join(',');
}
const all = await api('GET', '/workflow/executions?take=200'); o.globalTake200 = arr(all.j?.data).length + ' newest=' + arr(all.j?.data).map(x => x.evaluatedAt).sort().slice(-1)[0];
return o;
