const LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3'; const id = process.env.RID;
const r = await api('GET', `/modules/${LEADS}/records/${id}`); const f = flat(r.j?.data?.data);
const st = await api('GET', `/workflow/approvals/records/${LEADS}/${id}`);
return { name: f.name, full: f.full_name, first: f.first_name, last: f.last_name, appr: f.approval_status, layout: r.j?.data?.layout_id || r.j?.data?.layoutId, state: short(st.j?.data, 200), keys: Object.keys(r.j?.data || {}) };
