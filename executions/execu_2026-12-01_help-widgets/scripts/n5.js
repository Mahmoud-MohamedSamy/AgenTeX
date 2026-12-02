const O=P('owner');const H={'x-app-key':'salesiq'};const o={};const SD='5c5f3993-0d39-40b1-a0c9-2a122555efd7';
const d=(await O('GET',`/salesiq/departments/${SD}`,undefined,H)).j.data;fs.writeFileSync(RUN+'/out/salesiq-support-before.json',JSON.stringify(d));
let u=await O('PATCH',`/salesiq/departments/${SD}`,{operator_ids:[...d.operator_ids,AGID]},H);if(u.s>=300)u=await O('PUT',`/salesiq/departments/${SD}`,{...d,operator_ids:[...d.operator_ids,AGID]},H);
o.addOp=u.s+' '+(u.s>=300?u.t.slice(0,300):JSON.stringify(u.j?.data?.operator_ids));if(u.s<300)ledger('PROD R3: salesIQ Support operators + mahmoud — REVERT to [owner]');
const brands=arr((await O('GET','/salesiq/brands',undefined,H)).j?.data);o.brands=brands.map(b=>[b.id,b.name]);
fs.writeFileSync(RUN+'/out/r3-salesiq.json',JSON.stringify({SD,brands:o.brands}));return o;
