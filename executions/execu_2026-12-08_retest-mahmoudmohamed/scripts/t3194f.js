eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();
const A=await login(S0.key,{sub:'qa-rt-u1',tenant:T1,last_name:'QA RT User A'});const B=await login(S0.key,{sub:'qa-rt-u2',tenant:T2,last_name:'QA RT User B'});
const la=await hcApi(A,'GET','tickets?limit=20');const lb=await hcApi(B,'GET','tickets?limit=20');
o.rawA=mask(la.t).slice(0,700);o.rawB=mask(lb.t).slice(0,700);
const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const T=mods.find(m=>m.moduleKey==='desk_tickets').id;
for(const id of [S0.ta.id,S0.tb.id]){const r=await WT('GET',`/modules/${T}/records/${id}`);const d=r.j?.data;const f=d?.data||d?.fields||d;o['desk_'+id.slice(0,4)]=r.s+' '+mask(JSON.stringify({n:f?.ticket_number,st:f?.status,subj:f?.subject,contact:f?.contact_id||f?.contact})).slice(0,300)}
return o;
