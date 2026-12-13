eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();
const setColl=async v=>{const h=(await WT('GET',`/help-centers/${HCS}`)).j.data;const r=await WT('PUT',`/help-centers/${HCS}`,{access:{...h.access,colleague_tickets:v},row_version:h.row_version});return r.s+' '+(r.s>=300?r.t.slice(0,200):'')};
o.on=await setColl(true);ledger('STG: HC e74f2abb access.colleague_tickets → true (3194-08) — REVERT false');
try{
const D=await login(S0.key,{sub:T1+':qa-rt-same',tenant:T1,last_name:'QA RT User D'});const dT=arr((await hcApi(D,'GET','tickets?limit=5')).j?.data?.tickets)[0];setSt({td:dT.id});o.dT='#'+dT.number;
const F=await login(S0.key,{sub:T1+':qa-rt-admin',tenant:T1,org_admin:true,last_name:'QA RT Admin'});o.F_company=F.account?.company_tickets;
const lf=await hcApi(F,'GET','tickets?limit=20&tab=colleagues');o.F_colleagues=lf.s+' '+JSON.stringify(arr(lf.j?.data?.tickets).map(t=>'#'+t.number+' '+t.relation))+' counts='+JSON.stringify(lf.j?.data?.counts);
const ta=await hcApi(F,'GET','tickets?limit=20');o.F_all=JSON.stringify(arr(ta.j?.data?.tickets).map(t=>'#'+t.number+' '+t.relation));
const gd=await hcApi(F,'GET','tickets/'+dT.id);o.F_opens_D=gd.s+' keys='+Object.keys(gd.j?.data||{}).filter(k=>/can|read|relation/.test(k)).map(k=>k+'='+JSON.stringify(gd.j.data[k])).join(',');
const rep=await hcApi(F,'POST',`tickets/${dT.id}/replies`,{content:'QA RT 3194 admin reply attempt'});o.F_reply_D=rep.s+' '+(rep.j?.error?.code||'');
// tenant 2 admin must not see tenant 1
const H=await login(S0.key,{sub:T2+':qa-rt-admin2',tenant:T2,org_admin:true,last_name:'QA RT Admin 2'});const lh=await hcApi(H,'GET','tickets?limit=20&tab=colleagues');o.H_t2_admin=JSON.stringify(arr(lh.j?.data?.tickets).map(t=>'#'+t.number))+' counts='+JSON.stringify(lh.j?.data?.counts);
// claim removed
const G=await login(S0.key,{sub:T1+':qa-rt-admin',tenant:T1,org_admin:false,last_name:'QA RT Admin'});o.G_company=G.account?.company_tickets;
const lg=await hcApi(G,'GET','tickets?limit=20&tab=colleagues');o.G_colleagues=lg.s+' '+JSON.stringify(arr(lg.j?.data?.tickets).map(t=>'#'+t.number))+' counts='+JSON.stringify(lg.j?.data?.counts);o.G_opens_D=(await hcApi(G,'GET','tickets/'+dT.id)).s;
const lf3=await hcApi(F,'GET','tickets?limit=20&tab=colleagues');o.F_oldSession=lf3.s+' '+JSON.stringify(arr(lf3.j?.data?.tickets).map(t=>'#'+t.number))+' counts='+JSON.stringify(lf3.j?.data?.counts);o.F_oldSession_opensD=(await hcApi(F,'GET','tickets/'+dT.id)).s;
}finally{o.off=await setColl(false);ledger('STG: colleague_tickets reverted false '+o.off)}
return o;
