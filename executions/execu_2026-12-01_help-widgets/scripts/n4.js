const O=P('owner');const H={'x-app-key':'salesiq'};const o={};
const d=await O('GET','/salesiq/departments/5c5f3993-0d39-40b1-a0c9-2a122555efd7',undefined,H);o.dept=d.s+' '+JSON.stringify(d.j?.data).slice(0,900);
const ops=arr((await O('GET','/salesiq/operators',undefined,H)).j?.data);o.opKeys=Object.keys(ops[0]||{});o.inSupport=ops.filter(x=>JSON.stringify(x).includes('5c5f3993')).map(x=>x.display_name+' '+x.user_id.slice(0,8));
return o;
