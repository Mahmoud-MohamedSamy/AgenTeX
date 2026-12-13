eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();const sec=JSON.parse(fs.readFileSync(SF,'utf8')).cur;
for(const [t,n] of [[T1,'QA RT Tenant 1'],[T2,'QA RT Tenant 2']]){const a=await WT('POST',`${WB}/${S0.wid}/workspaces`,{workspace_id:t,name:n});o['add'+n.slice(-1)]=a.s+' '+(a.s<300?a.j?.data?.status:a.t.slice(0,200))}
const rows=arr((await WT('GET',`${WB}/${S0.wid}/workspaces?offset=0&limit=10`)).j?.data);
for(const r of rows)if(r.status!=='on'){const p=await WT('PATCH',`${WB}/${S0.wid}/workspaces/${r.id}`,{row_version:r.row_version,status:'on'});o['on_'+r.name]=p.s}
o.rows=arr((await WT('GET',`${WB}/${S0.wid}/workspaces?offset=0&limit=10`)).j?.data).map(r=>r.name+' '+r.status+' '+Object.keys(r).join('/'));
ledger('STG: QA RT 3194 widget workspaces QA RT Tenant 1/2 added + on (deleted with the widget)');
const now=Math.floor(Date.now()/1000);const base={sub:'qa-rt-u1',email:X,email_verified:true,iat:now,exp:now+300};
const V={withOrg:{...base,name:'QA RT User',org:{id:T1,name:'QA RT Co'}},wsOnly:{...base,ws:{id:T1,name:'QA RT Co'}},full:claims({})};
for(const [k,c] of Object.entries(V)){c.jti=crypto.randomUUID();const s=await pf('POST',`/widgets/${encodeURIComponent(S0.key)}/session`);const r=await pf('POST',`/widgets/${encodeURIComponent(S0.key)}/sessions/jwt`,{ws:s.j.data.session,body:{token:sign(c,sec)}});o[k]=r.s>=300?errOf(r):'OK acc='+JSON.stringify(r.j?.data?.account||Object.keys(r.j?.data||{})).replace(/[\w.+-]+@[\w.-]+/g,'<email>').slice(0,300)}
return o;
