eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();
const D=await login(S0.key,{sub:T1+':qa-rt-same',tenant:T1,last_name:'QA RT User D'});const E=await login(S0.key,{sub:T2+':qa-rt-same',tenant:T2,last_name:'QA RT User E'});
o.D=D.s;o.E=E.s;const fid=S0.fid;
const td=await fileTicket(D,fid,'QA RT 3194 D (tenant 1, same user id)');ledger('STG: ticket #'+td.num+' QA RT 3194 D — DELETE');
const ld=await hcApi(D,'GET','tickets?limit=20'),le=await hcApi(E,'GET','tickets?limit=20');
o.D_list=JSON.stringify(arr(ld.j?.data?.tickets).map(t=>'#'+t.number));o.E_list=JSON.stringify(arr(le.j?.data?.tickets).map(t=>'#'+t.number));o.E_gets_D=(await hcApi(E,'GET','tickets/'+td.id)).s;
// 08 org_admin
const F=await login(S0.key,{sub:T1+':qa-rt-admin',tenant:T1,org_admin:true,last_name:'QA RT Admin'});o.F_account_company=F.account?.company_tickets;
const lf=await hcApi(F,'GET','tickets?limit=20&scope=colleagues');o.F_colleagues=lf.s+' '+JSON.stringify(arr(lf.j?.data?.tickets).map(t=>'#'+t.number+' '+t.relation))+' counts='+JSON.stringify(lf.j?.data?.counts);
const lf2=await hcApi(F,'GET','tickets?limit=20&relation=colleagues');o.F_colleagues2=lf2.s+' '+JSON.stringify(arr(lf2.j?.data?.tickets).map(t=>'#'+t.number+' '+t.relation));
const gf=await hcApi(F,'GET','tickets/'+S0.ta.id);o.F_opens_A=gf.s+' '+(gf.j?.data?.can_reply??gf.j?.data?.read_only??'');
const G=await login(S0.key,{sub:T1+':qa-rt-admin',tenant:T1,org_admin:false,last_name:'QA RT Admin'});o.G_account_company=G.account?.company_tickets;
const lg=await hcApi(G,'GET','tickets?limit=20&scope=colleagues');o.G_colleagues=lg.s+' '+JSON.stringify(arr(lg.j?.data?.tickets).map(t=>'#'+t.number+' '+t.relation))+' counts='+JSON.stringify(lg.j?.data?.counts);
o.G_opens_A=(await hcApi(G,'GET','tickets/'+S0.ta.id)).s;
// old session of F after G signed in
const lf3=await hcApi(F,'GET','tickets?limit=20&scope=colleagues');o.F_old_session_after_claim_removed=lf3.s+' '+JSON.stringify(arr(lf3.j?.data?.tickets).map(t=>'#'+t.number))+' counts='+JSON.stringify(lf3.j?.data?.counts);
return o;
