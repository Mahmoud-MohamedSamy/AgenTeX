const o = {}; const ST = {};
const c = await api.O('POST', '/desk/kb/categories', { name: 'IT Help & Troubleshooting', description: 'Sign-in, account access, devices and network help from the Tech team.', department_id: '19510fdc-91f3-4a7a-8888-153f1318b765', hidden_from_help_center: false });
o.cat = E(c) + ' ' + short(c.j?.data, 600); const cid = c.j?.data?.id || c.j?.data?.category?.id;
if (cid) { ledger('KB category "IT Help & Troubleshooting" ' + cid); ST.cat1 = cid;
  const s = await api.O('POST', '/desk/kb/categories/sections', { category_id: cid, name: 'Accounts & Access' }); o.sec = E(s) + ' ' + short(s.j?.data, 400);
  if (s.j?.data?.id) ledger('KB section "Accounts & Access" ' + s.j.data.id); }
fs.writeFileSync(RUN + '/out/state.json', JSON.stringify({ ...ST, sec1: (o.sec.match(/"id":"([^"]+)/) || [])[1] }, null, 1));
return o;
