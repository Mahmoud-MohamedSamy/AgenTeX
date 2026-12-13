eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const D = { 'x-app-key': 'desk' }; const dapi = (m, p, b) => api(m, p, b, D);
const T = '88e8ea44-1658-4df3-9930-d0902b91073d'; const DEPT = 'bc53682c-7271-4fe0-8c32-99eff3a10bb1';
let all = []; for (let s = 0; s < 1000; s += 100) { const a = arr((await dapi('GET', `/workflow/rules?skip=${s}&take=100`)).j?.data); all = all.concat(a); if (a.length < 100) break; }
const r = all.find(x => x.name === 'QA REG DK 0 control'); WS.desk.rules['0 control'] = r.id; saveWS();
const o = { rule: r.id };
try {
  o.on = (await dapi('POST', `/workflow/rules/${r.id}/activate`)).s; await sleep(15000);
  const t = await dapi('POST', `/modules/${T}/records`, { data: vals({ subject: 'QA REG DK 0 shot2', status: 'Open', department: DEPT, email: 'mahmoud.mmohamedsamy+qawf@gmail.com', channel: 'web', priority: 'medium' }), layout_id: '1b55c25d-eb27-4046-afd1-b292398b435b' });
  const id = t.j?.data?.id; WS.desk.tickets['0 shot2'] = id; saveWS(); ledger('Desk ticket QA REG DK 0 shot2 ' + id);
  await sleep(25000);
  const tv = flat((await dapi('GET', `/modules/${T}/records/${id}`)).j?.data?.data); o.ticket = { id, no: tv.ticket_number, gl: tv.qa_ndc_gl || null };
  o.deskExecRule = arr((await dapi('GET', `/workflow/executions?ruleId=${r.id}&take=50`)).j?.data).length;
  o.deskNewest = arr((await dapi('GET', '/workflow/executions?take=200')).j?.data).map(x => x.evaluatedAt).sort().slice(-1)[0];
} finally { o.off = (await dapi('POST', `/workflow/rules/${r.id}/deactivate`)).s; }
o.crmNewest = arr((await api('GET', '/workflow/executions?take=200')).j?.data).map(x => x.evaluatedAt).sort().slice(-1)[0];
WS.shots.desk2 = o; saveWS();
return o;
