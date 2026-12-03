eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const WT0=S('ndc-staging-owner');const WT=async(m,p,b)=>{let r;for(let i=0;i<4;i++){r=await WT0(m,p,b);if(r.s<500)return r;await sleep(4000)}return r};
const H='e74f2abb-e28d-400e-908c-f2c54862e389',B=`/help-centers/${H}/widgets`,OR='http://localhost:8788';const o={};
const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const CON=mods.find(m=>m.moduleKey==='desk_contacts').id;
const mkW=async(name,ns)=>{const w=(await WT('POST',B,{name})).j.data;ledger('STG R4 K3: temp widget '+name+' '+w.id+' — DELETE');const p=await WT('PUT',`${B}/${w.id}`,{name,department_id:null,auth_mode:'jwt',show_in_help_center:false,allowed_origins:[OR],identity_namespace:ns,config:{...w.config,access:{...w.config.access,policy:'open'}},row_version:w.row_version});const s=(await WT('POST',`${B}/${w.id}/jwt-secret`)).j?.data?.secret;const w2=(await WT('GET',`${B}/${w.id}`)).j.data;return {id:w.id,key:w2.key,sec:s,put:p.s}};
const login=async(W,c)=>{const s=await sfetch('POST',`/widgets/${encodeURIComponent(W.key)}/session`,{origin:OR});const ws=s.j?.data?.session,hk=s.j?.data?.help_center_key;const l=await sfetch('POST',`/widgets/${encodeURIComponent(W.key)}/sessions/jwt`,{origin:OR,ws,body:{token:sign(claims(c),W.sec)}});const t=l.s===200?await sfetch('GET',`/${encodeURIComponent(hk)}/tickets?status=all`,{origin:OR,ws,hc:l.hc}):{s:'-'};return {st:reason(l),tickets:t.s}};
const accs=async e=>((await WT('GET',`/help-centers/${H}/accounts?limit=100`)).j?.data?.accounts||[]).filter(a=>a.email===e).map(a=>({id:a.id,status:a.status,contact:(a.contact_id||'').slice(0,8),ns:a.identity_namespace}));
for(const [label,ns,email,sub] of [['with deployment','qa-hw-k3','qa.hw.k3a@example.com','qa-k3a'],['no deployment',null,'qa.hw.k3b@example.com','qa-k3b']]){
 const W=await mkW('QA HW K3 '+(ns?'ns':'nons'),ns);const org={id:'11111111-2222-4333-8444-5555555557'+(ns?'a1':'b2'),name:'QA HW K3 Org '+(ns?'A':'B')};const c={sub,email,name:'QA K3 '+label,org,org_admin:false};
 const x={widget:W.put};x.first=await login(W,c);await sleep(3000);x.accountsBefore=await accs(email);
 const cons=arr((await WT('GET',`/modules/${CON}/records?limit=10&q=${encodeURIComponent(email)}`)).j?.data).map(flat).filter(f=>f.email===email);x.contacts=cons.length;
 for(const f of cons)x.deleteContact=(await WT('DELETE',`/modules/${CON}/records/${f.id}`)).s;await sleep(4000);
 x.accountsAfterDelete=await accs(email);x.second=await login(W,c);await sleep(3000);x.accountsAfterSecond=await accs(email);
 const cons2=arr((await WT('GET',`/modules/${CON}/records?limit=10&q=${encodeURIComponent(email)}`)).j?.data).map(flat).filter(f=>f.email===email);x.contactsAfterSecond=cons2.map(f=>f.id.slice(0,8));o[label]=x;}
fs.writeFileSync(RUN+'/out/r4-k3.json',JSON.stringify(o,null,1));return o;
