const r = await api('GET', `/modules/${made.acc_mod}/records?limit=100&search=QA%20RT28`); const hits = L(r.j?.data).map(x => ({ id: x.id, v: flat(x.data).account_name })).filter(x => /QA RT28/.test(x.v || ''));
log(E(r), made.acc_mod, hits);
const crm = JSON.parse(fs.readFileSync(RUN + '/scripts/made.json', 'utf8')); log('crm acc mod', crm.acc_mod, 'crm acc', crm.acc);
