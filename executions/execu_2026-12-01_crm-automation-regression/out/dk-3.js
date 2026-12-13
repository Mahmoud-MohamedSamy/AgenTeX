eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const D = { 'x-app-key': 'desk' }; const dapi = (m, p, b) => api(m, p, b, D);
let all = []; for (let s = 0; s < 1000; s += 100) { const a = arr((await dapi('GET', `/workflow/rules?skip=${s}&take=100`)).j?.data); all = all.concat(a); if (a.length < 100) break; }
const mine = all.filter(x => /^QA REG DK /.test(x.name));
const o = { list: mine.map(x => ({ n: x.name, id: x.id.slice(0, 8), active: x.isActive, by: (x.createdBy || '').slice(0, 8), at: x.createdAt, depts: x.departmentIds })) };
const r = mine.find(x => x.name === 'QA REG DK 1 actions2');
if (r) { WS.desk.rules['1 actions2'] = r.id; saveWS(); ledger('Desk rule QA REG DK 1 actions2 (found after 409) ' + r.id);
  o.actions = r.actions.map(a => a.type);
  o.exec = arr((await dapi('GET', `/workflow/executions?ruleId=${r.id}&take=50`)).j?.data).map(e => ({ at: e.evaluatedAt, out: e.outcome, disp: (e.dispatches || []).map(d => (d.actionType || d.type) + ':' + d.status + (d.error ? ' ' + String(d.error).slice(0, 80) : '')) }));
  for (const k of ['0 control', '3 chain A2', '3 chain B']) o['exec ' + k] = arr((await dapi('GET', `/workflow/executions?ruleId=${WS.desk.rules[k]}&take=50`)).j?.data).map(e => e.evaluatedAt + ' ' + e.outcome + ' ' + (e.dispatches || []).map(d => (d.actionType || d.type) + ':' + d.status).join(','));
  o.deact = (await dapi('POST', `/workflow/rules/${r.id}/deactivate`)).s; }
const t1 = WS.desk.tickets['1 b']; const T = '88e8ea44-1658-4df3-9930-d0902b91073d';
const tv = flat((await dapi('GET', `/modules/${T}/records/${t1}`)).j?.data?.data); o.t1owner = tv.owner === ST.users.O ? 'owner' : tv.owner; o.t1tags = short((await dapi('GET', `/desk/tickets/${t1}/tags`)).j?.data, 150);
o.newestDeskExec = arr((await dapi('GET', '/workflow/executions?take=200')).j?.data).map(x => x.evaluatedAt).sort().slice(-1)[0];
return o;
