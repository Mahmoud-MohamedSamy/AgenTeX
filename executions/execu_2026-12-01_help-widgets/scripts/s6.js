const O=P('owner');const o={};const AG='caf1e517-fe36-4df2-94d3-bfcad081f6da',OWN='0fc744eb-42a2-4382-9546-c84f77b268bc';
const o2=0;

const cf=await O('GET','/desk/assignment-rules/criteria-fields');o.fields=(cf.j?.data?.fields||[]).map(f=>f.key||f.field_key).join(',');
const b={type:'round_robin',department_id:SUPPORT,name:'QA HW rule to mahmoud',description:'QA help widgets run',is_active:true,execute_on:['create'],targets:[{criteria:{conditions:[{field_key:'subject',operator:'starts_with',value:'QA HW RULE'}],pattern:'1'},method:'sequential',pool:{kind:'agents',user_ids:[AG],team_id:null,excluded_user_ids:[]}}]};
const c=await O('POST','/desk/assignment-rules',b);o.rule=c.s+' '+(c.s<300?c.j?.data?.id+' v'+c.j?.data?.version:c.t.slice(0,400));
if(c.s<300)ledger(`PROD: assignment rule "QA HW rule to mahmoud" ${c.j.data.id} in Support — DELETE at cleanup`);
return o;
