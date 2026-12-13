eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();
const A=await login(S0.key,{sub:'qa-rt-u1',tenant:T1,last_name:'QA RT User A'});const B=await login(S0.key,{sub:'qa-rt-u2',tenant:T2,last_name:'QA RT User B'});
for(const [k,v] of [['id',S0.ta.id],['number','8013']]){const r=await hcApi(B,'GET','tickets/'+v);o['B_gets_A_'+k]=r.s+' '+(r.j?.error?.code||'')+(r.s<300?' LEAK subj='+r.j?.data?.subject:'');const r2=await hcApi(A,'GET','tickets/'+v);o['A_gets_A_'+k]=r2.s+(r2.s<300?' subj='+(r2.j?.data?.subject||r2.j?.data?.ticket?.subject):'')}
// write attempts on A's ticket by B
const rep=await hcApi(B,'POST',`tickets/${S0.ta.id}/replies`,{content:'QA RT 3194 cross reply'});o.B_replies_A=rep.s+' '+(rep.j?.error?.code||'');
const cl=await hcApi(B,'POST',`tickets/${S0.ta.id}/close`,{});o.B_closes_A=cl.s+' '+(cl.j?.error?.code||'');
// Desk side
const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const M=k=>mods.find(m=>m.moduleKey===k).id;
const r=await WT('GET',`/modules/${M('desk_contacts')}/records?limit=20&q=${encodeURIComponent('qa.rt.3194')}`);const cs=arr(r.j?.data);
o.contacts=cs.length;o.contactKeys=Object.keys(cs[0]||{});o.contactSample=mask(JSON.stringify(cs.map(c=>{const f=c.data||c.fields||c;return{id:c.id,name:f.full_name||f.last_name,email:f.email,acc:f.account_name||f.account_id,ns:f.identity_namespace||f.namespace,marked:f.marked||f.is_marked||f.identity_key||f.external_identity}}))).slice(0,800);
const ra=await WT('GET',`/modules/${M('desk_accounts')}/records?limit=20&q=${encodeURIComponent('QA RT Co')}`);o.accounts=mask(JSON.stringify(arr(ra.j?.data).map(c=>{const f=c.data||c.fields||c;return{id:c.id,name:f.account_name||f.name}}))).slice(0,500);
const t=await WT('GET',`/modules/${M('desk_tickets')}/records/${S0.ta.id}`);o.ticketRawKeys=Object.keys(t.j?.data||{}).slice(0,30);
return o;
