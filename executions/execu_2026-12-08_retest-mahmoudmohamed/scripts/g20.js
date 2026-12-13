const s=S('ndc-staging-owner');const o={};const st=(r)=>r.s+' '+(r.s>=300?r.t.slice(0,300):'');
const me=(await s('GET','/salesiq/operators/me/profile')).j?.data||{};o.meOp=me.user_id?'yes':'no';
let b=await s('POST','/salesiq/brands',{name:'QA RT Help AI',timezone:'Africa/Cairo'});o.brand=st(b);const bid=b.j?.data?.id;if(bid)ledger(`STG: salesiq brand "QA RT Help AI" ${bid} — DELETE`);
let d=await s('POST','/salesiq/departments',{name:'QA RT 3191 Help AI',description:'QA RT r30, delete after',is_public:true,operator_ids:me.user_id?[me.user_id]:[]});o.dept=st(d);const did=d.j?.data?.id;if(did)ledger(`STG: salesiq department "QA RT 3191 Help AI" ${did} — DELETE`);
if(bid&&did){const bd=await s('PUT',`/salesiq/brands/${bid}/departments`,{department_ids:[did]});o.brandDept=st(bd);if(bd.s>=300){const bd2=await s('POST',`/salesiq/brands/${bid}/departments`,{department_ids:[did]});o.brandDept2=st(bd2)}}
const m=await s('GET','/salesiq/desk-integration/departments');o.map=JSON.stringify(arr(m.j?.data?.departments).filter(x=>/QA RT/.test(x.name)));
save('stg-3191-state.json',{bid,did});return o;
