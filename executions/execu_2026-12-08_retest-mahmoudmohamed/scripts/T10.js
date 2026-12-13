eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();const e=r=>r.s+' '+(r.j?.error?.code||'');
const sec=JSON.parse(fs.readFileSync(SF,'utf8')).cur;const now=Math.floor(Date.now()/1000);
const ss=await pf('POST',`/widgets/${encodeURIComponent(S0.key)}/session`);o.sessionKeys=Object.keys(ss.j?.data||{}).join(',');
const em='qa.rt.3194.single2@example.com';
const nm=await pf('POST',`/widgets/${encodeURIComponent(S0.key)}/sessions/jwt`,{ws:ss.j.data.session,body:{token:sign({sub:T1+':qa-rt-single2',email:em,email_verified:true,name:'QA RT Single Two',org:{id:T1,name:'QA RT Co'},iat:now,exp:now+300,jti:crypto.randomUUID()},sec)}});
o.login=e(nm)+' respKeys='+Object.keys(nm.j?.data||{}).join(',')+' refresh='+/refresh/i.test(JSON.stringify(nm.j||{}));
const se={ws:ss.j.data.session,hk:ss.j.data.help_center_key,hc:nm.hc};const t=await fileTicket(se,S0.fid,'QA RT 3194 single name 2 (staging)');o.ticket=t.s+' #'+t.num;
ledger(`STG: ticket #${t.num} QA RT 3194 single name 2 + contact ${em} + HC account — DELETE`);setSt({ts2:t});
await sleep(3000);
const hca=arr((await WT('GET',`/help-centers/${HCS}/accounts?limit=100&q=qa.rt.3194`)).j?.data?.accounts).find(a=>a.email===em);o.hcAccount=hca?JSON.stringify({first:hca.first_name,last:hca.last_name,display:hca.display_name}):'none';
const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const CON=mods.find(m=>m.moduleKey==='desk_contacts').id;
const flat=c=>Object.fromEntries(c.data.map(x=>[x.field,(x.value&&typeof x.value==='object'&&'value' in x.value)?x.value.value:x.value]));
o.contact=JSON.stringify(arr((await WT('GET',`/modules/${CON}/records?limit=20&q=${encodeURIComponent('qa.rt.3194.single2')}`)).j?.data).map(c=>{const f=flat(c);return{first:f.first_name,last:f.last_name}}));
// reuse the same token (jti replay) in a 2nd session
return o;
