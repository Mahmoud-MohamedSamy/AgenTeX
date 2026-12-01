const LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3'; const U = as('Mahmoud Samy');
const r = await U('POST', `/modules/${LEADS}/records`, { data: vals({ first_name: 'QA REG AP 03 inactive' }) }); const id = r.j?.data?.id; ledger('AP lane lead QA REG AP 03 inactive ' + id);
await sleep(4000); const s = flat((await api('GET', `/modules/${LEADS}/records/${id}`)).j?.data?.data).approval_status;
const SA = JSON.parse(fs.readFileSync(RUN + '/out/state-AP.json', 'utf8')); SA.records.ap03_inactive = id; fs.writeFileSync(RUN + '/out/state-AP.json', JSON.stringify(SA, null, 1));
return { id, s };
