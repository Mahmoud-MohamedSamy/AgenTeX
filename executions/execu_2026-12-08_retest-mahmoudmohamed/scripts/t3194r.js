eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();
const setColl=async v=>{const h=(await WT('GET',`/help-centers/${HCS}`)).j.data;const r=await WT('PUT',`/help-centers/${HCS}`,{access:{...h.access,colleague_tickets:v},row_version:h.row_version});return r.s};
o.on=await setColl(true);ledger('STG: colleague_tickets → true (3194-08 reply) — REVERT');
try{const F=await login(S0.key,{sub:T1+':qa-rt-admin',tenant:T1,org_admin:true,last_name:'QA RT Admin'});
const r=await hcApi(F,'POST',`tickets/${S0.td}/replies`,{client_reply_id:crypto.randomUUID(),upload_ids:[],body_text:'QA RT 3194 admin reply on colleague ticket'});o.admin_reply_colleague=r.s+' '+(r.j?.error?.code||'')+' '+JSON.stringify(r.j?.error?.details||r.j?.error?.message||'').slice(0,150);
}finally{o.off=await setColl(false);ledger('STG: colleague_tickets reverted false '+o.off)}
const D=await login(S0.key,{sub:T1+':qa-rt-same',tenant:T1,last_name:'QA RT User D'});const ow=await hcApi(D,'POST',`tickets/${S0.td}/replies`,{client_reply_id:crypto.randomUUID(),upload_ids:[],body_text:'QA RT 3194 own reply'});o.own_reply=ow.s+' '+(ow.j?.error?.code||'');
const B=await login(S0.key,{sub:'qa-rt-u2',tenant:T2,last_name:'QA RT User B'});const xb=await hcApi(B,'POST',`tickets/${S0.td}/replies`,{client_reply_id:crypto.randomUUID(),upload_ids:[],body_text:'QA RT 3194 cross reply'});o.other_tenant_reply=xb.s+' '+(xb.j?.error?.code||'');
return o;
