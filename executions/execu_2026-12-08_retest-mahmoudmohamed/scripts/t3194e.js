eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();
const A=await login(S0.key,{sub:'qa-rt-u1',tenant:T1,last_name:'QA RT User A'});const B=await login(S0.key,{sub:'qa-rt-u2',tenant:T2,last_name:'QA RT User B'});
o.loginA=A.s+' '+(A.err||'');o.loginB=B.s+' '+(B.err||'');
const f=await hcApi(A,'GET','forms');const fid=f.j?.data?.departments?.[0]?.forms?.[0]?.id;o.form=f.s+' '+f.j?.data?.departments?.[0]?.name;
const ta=await fileTicket(A,fid,'QA RT 3194 A (tenant 1)');const tb=await fileTicket(B,fid,'QA RT 3194 B (tenant 2)');o.ticketA=ta;o.ticketB=tb;
ledger('STG: tickets #'+ta.num+' "QA RT 3194 A" + #'+tb.num+' "QA RT 3194 B" via QA RT 3194 widget (JWT, email X qa.rt.3194@example.com) — DELETE+PURGE, plus their contacts/accounts');
setSt({ta,tb,fid});
const la=await hcApi(A,'GET','tickets?limit=20');const lb=await hcApi(B,'GET','tickets?limit=20');
const subj=l=>arr(l.j?.data).map(x=>x.subject||x.title);o.listA=la.s+' '+JSON.stringify(subj(la));o.listB=lb.s+' '+JSON.stringify(subj(lb));
o.itemKeys=Object.keys(arr(la.j?.data)[0]||{});const itA=arr(la.j?.data)[0];setSt({itA});
for(const k of ['id','ticket_number','reference']){if(itA?.[k]==null)continue;const r=await hcApi(B,'GET','tickets/'+itA[k]);o['B_gets_A_by_'+k]=r.s+' '+(r.j?.error?.code||(r.s<300?'SUBJECT '+(r.j?.data?.subject||''):''));const r2=await hcApi(A,'GET','tickets/'+itA[k]);o['A_gets_A_by_'+k]=r2.s}
return o;
