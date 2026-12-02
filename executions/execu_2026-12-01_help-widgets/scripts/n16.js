const O=P('owner');const H={'x-app-key':'salesiq'};const o={};
const base={title:'QA HW ROUTE to owner',brand_id:'41fe4515-0196-421d-a744-d2bd567fbf78',is_active:true,conditions:[{order:0,field:'VISITOR_QUESTION',operator:'STARTS_WITH',value:'QA HW ROUTE',connector:null}],routing_target:'SPECIFIC_OPERATORS',operator_user_ids:[OWNID],target_department_ids:[]};
for(const alg of ['ROUND_ROBIN','round_robin','ONE_BY_ONE','LEAST_BUSY']){const r=await O('POST','/salesiq/settings/chat-routing',{...base,routing_algorithm:alg},H);o[alg]=r.s+' '+(r.s<300?'id='+(r.j?.data?.id):r.t.slice(0,300));if(r.s<300){ledger(`PROD R3: salesIQ routing rule ${r.j.data.id} — DELETE`);fs.writeFileSync(RUN+'/out/r3-route-rule.json',JSON.stringify(r.j.data));break}}
return o;
