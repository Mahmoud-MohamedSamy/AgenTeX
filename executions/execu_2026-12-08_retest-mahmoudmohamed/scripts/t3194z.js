eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();const e=r=>r.s+' '+(r.j?.error?.code||'')+' '+mask(JSON.stringify(r.j?.error?.details||r.j?.error?.message||'')).slice(0,180);
const HK='hc1.a7a7a7a7000000000000000000000004.rDvrZfW_-TBcbb_XkySGodjzQfiQLj80dsTNfdLteDw';const hk=p=>`/${encodeURIComponent(HK)}/${p}`;
const setA=async ch=>{const h=(await WT('GET',`/help-centers/${HCS}`)).j.data;return (await WT('PUT',`/help-centers/${HCS}`,{access:{...h.access,...ch},row_version:h.row_version})).s};
o.set=await setA({guest_captcha:false,cc_tickets:true});ledger('STG: HC guest_captcha false + cc_tickets true (3194-05/06) — REVERT captcha true, cc_tickets false');
try{
 o.forgot=e(await pf('POST',hk('password/forgot'),{body:{email:X}}));await sleep(4000);
 const accs=arr((await WT('GET',`/help-centers/${HCS}/accounts?limit=50&q=qa.rt.3194`)).j?.data?.accounts).filter(a=>a.email===X);
 o.mailStatus=accs.map(a=>a.id.slice(0,8)+' ns='+a.identity_namespace+' mail='+a.last_email_status);
 for(const [k,c] of [['A',{sub:'qa-rt-u1',tenant:T1,last_name:'QA RT User A'}],['D',{sub:T1+':qa-rt-same',tenant:T1,last_name:'QA RT User D'}]]){const s=await login(S0.key,c);
  const l=await hcApi(s,'GET','tickets?limit=20&tab=cc');o[k+'_cc_tab_on']=JSON.stringify(arr(l.j?.data?.tickets).map(t=>'#'+t.number))+' counts='+JSON.stringify(l.j?.data?.counts);o[k+'_opens']=(await hcApi(s,'GET','tickets/'+S0.tguest)).s}
}finally{o.revert=await setA({guest_captcha:true,cc_tickets:false});ledger('STG: captcha true + cc_tickets false reverted '+o.revert)}
return o;
