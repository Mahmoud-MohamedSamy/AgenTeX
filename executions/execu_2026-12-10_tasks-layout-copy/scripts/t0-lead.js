const LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3';
let r = await api('POST', `/modules/${LEADS}/records`, { data: data({ last_name: 'QA NDC-TASKS Lead', first_name: 'QA', company: 'QA NDC-TASKS Co' }) });
if (r.s === 201) { const id = r.j.data.id || r.j.data.record_id; fs.writeFileSync(RUN + '/out/lead.txt', id); ledger('created lead QA NDC-TASKS Lead ' + id); return 'lead ' + id; }
return r.s + ' ' + msg(r);
