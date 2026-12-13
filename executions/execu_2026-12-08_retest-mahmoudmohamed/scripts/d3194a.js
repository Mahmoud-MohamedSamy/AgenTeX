const o={};const s=S('ndc-staging-owner');
for(const p of ['/iam/me','/iam/auth/me','/iam/me/tenants','/iam/tenants','/iam/auth/tenants','/iam/users/me/tenants'])
{const r=await s('GET',p);o[p]=r.s+' '+(r.s<300?JSON.stringify(r.j?.data).replace(/[\w.+-]+@[\w.-]+/g,'<email>').slice(0,500):'')}
const t=await s('POST','/iam/support/widget-token',{});o.tokStatus=t.s;const tok=t.j?.data?.token;
if(tok){const c=JSON.parse(Buffer.from(tok.split('.')[1],'base64url').toString());const mask=v=>typeof v==='string'&&/@/.test(v)?'<email '+v.length+'>':v;o.claimKeys=Object.keys(c);o.claims=Object.fromEntries(Object.entries(c).map(([k,v])=>[k,['sub','name','jti'].includes(k)?'<'+String(v).length+'>':typeof v==='object'?JSON.stringify(v).replace(/[\w.+-]+@[\w.-]+/g,'<email>'):mask(v)]));o.tokOther=Object.keys(t.j.data)}
else o.tokBody=t.t.slice(0,300);
const p=P('owner');const w=(await p('GET',`/help-centers/${HC}/widgets/${LIVE}`)).j?.data;
o.live={name:w?.name,auth:w?.auth_mode,ns:w?.identity_namespace,origins:w?.allowed_origins,keys:Object.keys(w||{})};
const ws=await p('GET',`/help-centers/${HC}/widgets/${LIVE}/workspaces`);o.workspaces=ws.s+' '+JSON.stringify(arr(ws.j?.data).map(x=>({id:x.id,name:x.name||x.tenant_name,tenant:x.tenant_id||x.external_tenant_id,on:x.enabled??x.status}))).slice(0,800);
return o;
