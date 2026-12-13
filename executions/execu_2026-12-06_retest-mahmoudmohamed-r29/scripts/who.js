const r=await api('crm','GET','/iam/me');log(r.s, r.j?.data?.email?'email len '+r.j.data.email.length:'', Object.keys(r.j?.data||{}).slice(0,12));
const m=await api('crm','GET','/modules');log('crm modules',m.s,L(m.j?.data).length);
const d=await api('desk','GET','/modules');log('desk modules',d.s,L(d.j?.data).length);
