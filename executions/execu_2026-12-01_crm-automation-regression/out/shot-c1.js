eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const D = { 'x-app-key': 'desk' }; const dapi = (m, p, b) => api(m, p, b, D);
const id = WS.desk.rules['0 control']; const g = await dapi('GET', '/workflow/rules/' + id);
let all = []; for (let s = 0; s < 1000; s += 100) { const a = arr((await dapi('GET', `/workflow/rules?skip=${s}&take=100`)).j?.data); all = all.concat(a); if (a.length < 100) break; }
const T = '88e8ea44-1658-4df3-9930-d0902b91073d';
return { id, get: E(g).slice(0, 120), qaRegDk: all.filter(x => /QA REG DK/.test(x.name)).map(x => x.name + ' ' + x.id.slice(0, 8) + ' ' + x.isActive), ticket: (await dapi('GET', `/modules/${T}/records/${WS.shots.deskTicket}`)).s,
  crmExecR1: arr((await api('GET', `/workflow/executions?ruleId=${WS.shots.R1}&take=20`)).j?.data).map(e => e.evaluatedAt + ' ' + e.recordId.slice(0, 8) + ' ' + (e.dispatches || []).map(d => d.actionType || d.type).join(',')) };
