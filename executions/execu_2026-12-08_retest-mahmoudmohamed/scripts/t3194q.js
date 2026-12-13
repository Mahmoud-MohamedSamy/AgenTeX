eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();
const setColl=async v=>{const h=(await WT('GET',`/help-centers/${HCS}`)).j.data;const r=await WT('PUT',`/help-centers/${HCS}`,{access:{...h.access,colleague_tickets:v},row_version:h.row_version});return r.s};
o.on=await setColl(true);ledger('STG: colleague_tickets → true (3194-08 read-only) — REVERT');
try{const F=await login(S0.key,{sub:T1+':qa-rt-admin',tenant:T1,org_admin:true,last_name:'QA RT Admin'});
const body=c=>({client_reply_id:crypto.randomUUID(),content:c});
const r=await hcApi(F,'POST',`tickets/${S0.td}/replies`,body('QA RT 3194 admin reply on colleague ticket'));o.admin_reply_colleague=r.s+' '+(r.j?.error?.code||'')+' '+JSON.stringify(r.j?.error?.details||'').slice(0,150);
const c=await hcApi(F,'POST',`tickets/${S0.td}/close`,{});o.admin_close_colleague=c.s+' '+(r.j?.error?.code||'');
const d=await hcApi(F,'GET','tickets/'+S0.td);o.detail=d.s+' '+Object.entries(d.j?.data||{}).filter(([k])=>/can_|read_only|relation/.test(k)).map(([k,v])=>k+'='+v).join(',');
}finally{o.off=await setColl(false);ledger('STG: colleague_tickets reverted false '+o.off)}
const D=await login(S0.key,{sub:T1+':qa-rt-same',tenant:T1,last_name:'QA RT User D'});const ow=await hcApi(D,'POST',`tickets/${S0.td}/replies`,{client_reply_id:crypto.randomUUID(),content:'QA RT 3194 own reply'});o.own_reply=ow.s+' '+(ow.j?.error?.code||'');
// 10 name only
const sec=JSON.parse(fs.readFileSync(SF,'utf8')).cur;const now=Math.floor(Date.now()/1000);
const s=await pf('POST',`/widgets/${encodeURIComponent(S0.key)}/session`);const nm=await pf('POST',`/widgets/${encodeURIComponent(S0.key)}/sessions/jwt`,{ws:s.j.data.session,body:{token:sign({sub:T1+':qa-rt-single',email:'qa.rt.3194.single@example.com',email_verified:true,name:'QA RT Single',org:{id:T1,name:'QA RT Co'},iat:now,exp:now+300,jti:crypto.randomUUID()},sec)}});
o.nameOnly_account=nm.s+' '+JSON.stringify({first:nm.j?.data?.account?.first_name,last:nm.j?.data?.account?.last_name});
const se={ws:s.j.data.session,hk:s.j.data.help_center_key,hc:nm.hc};const t=await fileTicket(se,S0.fid,'QA RT 3194 single name');ledger('STG: ticket #'+t.num+' QA RT 3194 single name (contact qa.rt.3194.single) — DELETE');
const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const M=k=>mods.find(m=>m.moduleKey===k).id;
const flat=c=>Object.fromEntries(c.data.map(x=>[x.field,(x.value&&typeof x.value==='object'&&'value' in x.value)?x.value.value:x.value]));
await sleep(2000);const rc=await WT('GET',`/modules/${M('desk_contacts')}/records?limit=5&q=${encodeURIComponent('qa.rt.3194.single')}`);o.nameOnly_contact=arr(rc.j?.data).map(c=>{const f=flat(c);return JSON.stringify({first:f.first_name,last:f.last_name})});
o.sessionKeys=Object.keys(s.j.data);o.loginKeys=Object.keys(nm.j?.data||{});
return o;
