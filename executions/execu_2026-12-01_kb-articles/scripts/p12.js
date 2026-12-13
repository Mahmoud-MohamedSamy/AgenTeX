const o={};for(const app of ['desk','crm']){const r=await api.O('GET',`/iam/support/config?app=${app}&language=en`);o[app]=r.s+' '+String(r.t).replace(/hw1\.[\w.-]+/g,m=>'hw1…['+m.length+']').slice(0,600)}
const t=await api.O('POST','/iam/support/widget-token',{});o.token=t.s+' keys='+(t.j?.data?Object.keys(t.j.data).join(','):String(t.t).slice(0,200));
return o;
