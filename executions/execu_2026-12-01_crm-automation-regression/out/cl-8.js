const LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3'; const f = JSON.parse(fs.readFileSync(RUN + '/out/cl-failed.json', 'utf8')); const id = f.find(x => /AP 04 10pm/.test(x.raw.name)).raw.record_id;
const raw = flat((await api('GET', `/modules/${LEADS}/records/${id}`)).j?.data?.data); const o = { id, fields: Object.fromEntries(Object.entries(raw).filter(([k]) => /approval/.test(k)).map(([k, v]) => [k, typeof v === 'object' ? short(v, 80) : v])) };
o.reset = E(await api('POST', `/workflow/approvals/records/${LEADS}/${id}/status-reset`, { reason: 'QA REG cleanup' })).slice(0, 160); await sleep(3000);
o.patch = '-';
o.after = flat((await api('GET', `/modules/${LEADS}/records/${id}`)).j?.data?.data).__approval_state__;
o.del = short((await api('POST', `/modules/${LEADS}/records/mass-delete`, { record_ids: [id] })).j?.data, 300);
fs.appendFileSync(RUN + '/out/cleanup-crm.log', new Date().toISOString().slice(11, 19) + ' AP 04 10pm: ' + JSON.stringify(o).slice(0, 600) + '\n');
return o;
