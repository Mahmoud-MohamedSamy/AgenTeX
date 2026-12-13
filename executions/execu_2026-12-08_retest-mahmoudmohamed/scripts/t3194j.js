eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();
// same sub as A, but tenant 2
const C=await login(S0.key,{sub:'qa-rt-u1',tenant:T2,last_name:'QA RT User C'});o.loginC=C.s+' '+(C.err||'');
const lc=await hcApi(C,'GET','tickets?limit=20');o.C_list=lc.s+' '+JSON.stringify(arr(lc.j?.data?.tickets).map(t=>'#'+t.number+' '+t.subject));
const g=await hcApi(C,'GET','tickets/'+S0.ta.id);o.C_gets_A=g.s;
const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const M=k=>mods.find(m=>m.moduleKey===k).id;
const r=await WT('GET',`/modules/${M('desk_contacts')}/records?limit=20&q=${encodeURIComponent('qa.rt.3194')}`);o.contactsNow=arr(r.j?.data).length;
const hca=await WT('GET',`/help-centers/${HCS}/accounts?limit=50&q=qa.rt.3194`);const accs=arr(hca.j?.data?.accounts||hca.j?.data).filter(a=>/qa\.rt\.3194/.test(JSON.stringify(a)));
o.hcAccounts=accs.length;o.hcAccKeys=Object.keys(accs[0]||{});o.hcAcc=accs.map(a=>mask(JSON.stringify({id:a.id,ns:a.identity_namespace||a.namespace,ext:a.external_key||a.subject||a.external_id,tenant:a.tenant_id||a.workspace_id,ws:a.workspace?.name||a.workspace_name,status:a.status,last:a.last_name,first:a.first_name})));
setSt({hcAccIds:accs.map(a=>a.id)});
return o;
