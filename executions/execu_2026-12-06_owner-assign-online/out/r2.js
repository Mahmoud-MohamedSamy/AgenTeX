const o = {};
let lh = await api('GET', '/audit/login-history?limit=100');
o.lhStatus = lh.s;
let rows = arr(lh.j?.data);
o.keys = rows[0] ? Object.keys(rows[0]) : short(lh.j, 300);
o.meta = short(lh.j?.meta, 300);
o.sample = rows.slice(0, 2);
return o;
