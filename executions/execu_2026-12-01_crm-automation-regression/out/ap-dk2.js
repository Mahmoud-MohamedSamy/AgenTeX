const LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3'; const SA = JSON.parse(fs.readFileSync(RUN + '/out/state-AP.json', 'utf8'));
const q = arr((await api('GET', '/workflow/approvals/queue?limit=8')).j?.data).slice(0, 6).map(x => ({ at: x.submittedAt || x.submitted_at || x.createdAt, mod: (x.moduleId || x.module_id || '').slice(0, 8), rec: (x.recordId || x.record_id || '').slice(0, 8), proc: x.processName || x.process_name, by: x.submittedByName || x.submitted_by_name, state: x.state || x.status, keys: Object.keys(x).slice(0, 25) }));
const mine = {};
for (const [k, id] of Object.entries(SA.records)) { if (!id) continue; const mod = /ap31/.test(k) ? 'f42cbafd-ab4e-4a6b-a40c-02c1d0ecb430' : /ap32/.test(k) ? 'a9d87b62-b704-4c2e-b2d5-1b745d7c2065' : LEADS; const st = (await api('GET', `/workflow/approvals/records/${mod}/${id}`)).j?.data; mine[k] = (st?.state || '?') + ' ' + (st?.instanceId || '').slice(0, 8); }
return { now: new Date().toISOString(), q, mine };
