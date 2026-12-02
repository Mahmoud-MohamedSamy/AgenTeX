const O=P('owner');const H={'x-app-key':'salesiq'};const o={};const SD='5c5f3993-0d39-40b1-a0c9-2a122555efd7';
const m=(await O('GET',`/salesiq/operators/${AGID}`,undefined,H)).j.data;o.before=m.department_ids;fs.writeFileSync(RUN+'/out/r3-mahmoud-depts.json',JSON.stringify(m.department_ids));
const u=await O('PUT',`/salesiq/operators/${AGID}/departments`,{department_ids:[...new Set([...m.department_ids,SD])]},H);o.put=u.s+' '+(u.s>=300?u.t.slice(0,300):'');
if(u.s<300)ledger('PROD R3: salesIQ mahmoud departments + Support — REVERT to '+JSON.stringify(m.department_ids));
o.supportOps=(await O('GET',`/salesiq/departments/${SD}`,undefined,H)).j.data.operator_ids;return o;
