const a=(await api('desk','GET','/desk/sla/policies/ff68b8b4-e45e-4693-aa74-cd215957db84')).j?.data;const b=(await api('desk','GET','/desk/sla/policies/'+made.sla)).j?.data;
const strip=o=>JSON.parse(JSON.stringify(o,(k,v)=>/^(id|name|description|created_at|updated_at|created_by|updated_by|department_id|version)$/.test(k)?undefined:v));
const sa=strip(a),sb=strip(b);const diff=[];const walk=(x,y,p)=>{if(typeof x!=='object'||x===null||typeof y!=='object'||y===null){if(JSON.stringify(x)!==JSON.stringify(y))diff.push(p+': '+JSON.stringify(x)+' vs '+JSON.stringify(y));return;}for(const k of new Set([...Object.keys(x),...Object.keys(y)]))walk(x[k],y[k],p+'.'+k);};walk(sa,sb,'');
log('diff RT26 vs RT29',diff);
const ao=(await api('desk','GET','/desk/sla/policies/4f85146c-a3f6-4774-89be-e57e26e7cf8a')).j?.data;log('AO',JSON.stringify(strip(ao)).slice(0,900));
// dept settings that might matter
for(const d of ['ff2611f5-4c5b-4cd2-8853-dd8767f401b6','7e1ac409-58b0-41ab-97e1-0e7d5c8c5158','93949fbd-f9df-4e2e-ae45-00b8dc38385b']){const r=await api('desk','GET','/desk/sla/policies?department_id='+d);log(d.slice(0,8),'policies',L(r.j?.data).map(p=>p.name+(p.is_active?'':'(off)')+' ord'+(p.order??p.priority??p.sort_order)).join(', '));}
