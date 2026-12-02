const O=P('owner');const AG='caf1e517-fe36-4df2-94d3-bfcad081f6da';const o={};
const a=await O('POST',`/iam/users/${AG}/profiles`,{profile_id:'44444444-4444-4444-4444-444444444402'});o.assign=a.s+' '+a.t.slice(0,300);
if(a.s<300)ledger('PROD: mahmoud (caf1e517) given Desk Agent profile 44444444-…402 — REMOVE at cleanup');
for(const [name,vis,act] of [['QA HW Dept Public','public',true],['QA HW Dept Private','private',true],['QA HW Dept Inactive','public',false]]){
 const r=await O('POST','/desk/departments',{name,visibility:vis,is_active:act,routing_strategy:'round_robin',agent_user_ids:[O.uid?.()||'0fc744eb-42a2-4382-9546-c84f77b268bc']});
 o[name]=r.s+' '+(r.s<300?r.j?.data?.id+' vis='+r.j?.data?.visibility+' active='+r.j?.data?.is_active:r.t.slice(0,300));if(r.s<300)ledger(`PROD: department "${name}" ${r.j.data.id}`)}
return o;
