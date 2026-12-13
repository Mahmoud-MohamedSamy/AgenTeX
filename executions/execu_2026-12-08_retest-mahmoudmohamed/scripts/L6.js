eval(fs.readFileSync(path.join(RUN,"scripts/liblive.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();const e=r=>r.s+' '+(r.j?.error?.code||'')+' '+mask(JSON.stringify(r.j?.error?.details?.[0]?.reason||r.j?.error?.message||'')).slice(0,140);
const CON=S0.mods.c;const flat=c=>Object.fromEntries(c.data.map(x=>[x.field,(x.value&&typeof x.value==='object'&&'value' in x.value)?x.value.value:x.value]));
const cs=arr((await WT('GET',`/modules/${CON}/records?limit=20&q=${encodeURIComponent('qa.rt.3194@')}`)).j?.data).map(c=>({id:c.id,...flat(c)}));
const m1=cs.find(c=>c.external_key===`qa-rt-3194:${T1}:qa-rt-same`),m2=cs.find(c=>c.external_key===`qa-rt-3194:${T2}:qa-rt-same`),m3=cs.find(c=>c.external_key==='qa-rt-3194:qa-rt-u1');
// 04 merge
o['04_preview_m1<-m2']=e(await WT('POST',`/modules/${CON}/records/${m1.id}/merge/preview`,{duplicate_ids:[m2.id]}));
o['04_merge_m1<-m2']=e(await WT('POST',`/modules/${CON}/records/${m1.id}/merge`,{duplicate_ids:[m2.id]}));
o['04_merge_m1<-m3']=e(await WT('POST',`/modules/${CON}/records/${m1.id}/merge`,{duplicate_ids:[m3.id]}));
o['04_contacts_after']=arr((await WT('GET',`/modules/${CON}/records?limit=20&q=${encodeURIComponent('qa.rt.3194@')}`)).j?.data).length;
// 05 CC: ticket from another person, CC X
const C=await login(S0.key,{sub:T1+':qa-rt-other',tenant:T1,email:'qa.rt.3194.other@example.com',last_name:'QA RT Other'});
const tc=await fileTicket(C,S0.fid,'QA RT 3194 CC (other person, live)');o['05_ticket']=tc.s+' #'+tc.num;setSt({tc});ledger(`LIVE: ticket #${tc.num} QA RT 3194 CC + contact/HC account qa.rt.3194.other@example.com — DELETE`);
const cc=await WT('POST',`/desk/tickets/${tc.id}/cc`,{address:X});o['05_cc_add']=e(cc);
const A=await login(S0.key,{sub:T1+':qa-rt-same',tenant:T1,last_name:'QA RT User A'});
const la=await hcApi(A,'GET','tickets?limit=20');o['05_A_list']=JSON.stringify(arr(la.j?.data?.tickets||la.j?.data).map(t=>t.subject))+' counts='+JSON.stringify(la.j?.data?.counts);
o['05_A_cc_tab']=e(await hcApi(A,'GET','tickets?limit=20&tab=cc'))+' n='+arr((await hcApi(A,'GET','tickets?limit=20&tab=cc')).j?.data?.tickets).length;
o['05_A_opens']=e(await hcApi(A,'GET','tickets/'+tc.id));
// 06 email flows
const hk=p=>`/${encodeURIComponent(A.hk)}/${p}`;
o['06_signin_pw']=e(await pf('POST',hk('sign-in'),{body:{email:X,password:'QaRt-3194-NotSet!'}}));
o['06_forgot']=e(await pf('POST',hk('password/forgot'),{body:{email:X}}));
const accX=async()=>arr((await WT('GET',`/help-centers/${HCS}/accounts?limit=100&q=qa.rt.3194`)).j?.data?.accounts).filter(a=>a.email===X);
const before=await accX();const inv=await WT('POST',`/help-centers/${HCS}/invitations`,{emails:[X]});o['06_invite']=inv.s;ledger('LIVE: HC invitation to qa.rt.3194@example.com (3194-06) — DELETE the new non-namespaced HC account');
await sleep(3000);const after=await accX();const nw=after.filter(a=>!before.some(b=>b.id===a.id));o['06_new_accounts']=nw.map(a=>a.id.slice(0,8)+' ns='+a.identity_namespace+' st='+a.status);setSt({invAcc:nw.map(a=>a.id)});
o['06_marked_unchanged']=after.filter(a=>a.identity_namespace==='qa-rt-3194').map(a=>a.id.slice(0,8)+' st='+a.status);
// 10 name only
const sec=JSON.parse(fs.readFileSync(SF,'utf8')).cur;const now=Math.floor(Date.now()/1000);
const ss=await pf('POST',`/widgets/${encodeURIComponent(S0.key)}/session`);
const nm=await pf('POST',`/widgets/${encodeURIComponent(S0.key)}/sessions/jwt`,{ws:ss.j.data.session,body:{token:sign({sub:T1+':qa-rt-single',email:'qa.rt.3194.single@example.com',email_verified:true,name:'QA RT Single',org:{id:T1,name:'QA RT Co'},iat:now,exp:now+300,jti:crypto.randomUUID()},sec)}});
o['10_login']=e(nm)+' sessionKeys='+Object.keys(nm.j?.data||{}).join(',');
const se={ws:ss.j.data.session,hk:ss.j.data.help_center_key,hc:nm.hc};const ts=await fileTicket(se,S0.fid,'QA RT 3194 single name (live)');setSt({ts});ledger(`LIVE: ticket #${ts.num} QA RT 3194 single name + contact qa.rt.3194.single — DELETE`);
await sleep(3000);
const hca=arr((await WT('GET',`/help-centers/${HCS}/accounts?limit=100&q=qa.rt.3194`)).j?.data?.accounts).find(a=>a.email==='qa.rt.3194.single@example.com');o['10_hc_account']=hca?JSON.stringify({first:hca.first_name,last:hca.last_name,display:hca.display_name}):'none';
const sc=arr((await WT('GET',`/modules/${CON}/records?limit=20&q=${encodeURIComponent('qa.rt.3194.single')}`)).j?.data).map(c=>flat(c));o['10_contact']=JSON.stringify(sc.map(c=>({first:c.first_name,last:c.last_name})));
return o;
