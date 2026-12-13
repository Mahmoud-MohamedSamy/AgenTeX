const LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3'; const id = process.env.RID; const t0 = Date.parse(process.env.T0); const A = as('Mahmoud Mohamed'); const seen = {};
const end = Date.now() + 300000;
while (Date.now() < end && Object.keys(seen).length < 3) {
  if (!seen.record) { const s = (await api('GET', `/workflow/approvals/records/${LEADS}/${id}`)).j?.data; if (s?.state && s.state !== 'none') seen.record = ((Date.now() - t0) / 1000).toFixed(0) + 's state ' + s.state + ' inst ' + String(s.instanceId).slice(0, 8); }
  if (!seen.queue) { const q = arr((await api('GET', '/workflow/approvals/queue?limit=20')).j?.data); if (q.some(x => x.recordId === id)) seen.queue = ((Date.now() - t0) / 1000).toFixed(0) + 's'; }
  if (!seen.myApprovals) { const m = arr((await A('GET', '/workflow/approvals/me?limit=50')).j?.data); if (m.some(x => JSON.stringify(x).includes(id))) seen.myApprovals = ((Date.now() - t0) / 1000).toFixed(0) + 's'; }
  await sleep(3000);
}
ledger('AP lane 2 Dec lead QA REG AP 04 screen 2dec ' + id);
const SA = JSON.parse(fs.readFileSync(RUN + '/out/state-AP.json', 'utf8')); SA.records.ap04_2dec = id; fs.writeFileSync(RUN + '/out/state-AP.json', JSON.stringify(SA, null, 1));
return seen;
