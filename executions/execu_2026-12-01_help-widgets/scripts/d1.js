eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const SEC=JSON.parse(fs.readFileSync(FR+'/qa-secret.json','utf8')).cur;const O=P('owner');const o={};
let l=await O('GET',WB+'/workspaces?offset=0&limit=50');const rows=arr(l.j?.data);o.D2_rows=rows.map(x=>[x.id.slice(0,8),x.workspace_id.slice(-4),x.name,x.status,x.tier,x.people_seen,x.row_version]);o.counts=l.j?.data?.counts||l.j?.data?.total;
const row=rows.find(x=>x.workspace_id==='11111111-2222-4333-8444-555555555501');
if(row){// D7 switch on
 const p=await O('PATCH',WB+'/workspaces/'+row.id,{row_version:row.row_version,status:'on'});o.D7_on=p.s+' '+(p.s<300?p.j?.data?.status+' rv'+p.j?.data?.row_version:p.t.slice(0,300));
 const ws=(await wsession(KEYS.qa)).j.data.session;const now=Math.floor(Date.now()/1000);
 const valid=sign(claims(),SEC);let r=await jwtLogin(KEYS.qa,ws,valid);o.C11_valid=reason(r);fs.writeFileSync(FR+'/qa-hcs.json',JSON.stringify({hc:r.hc||r.j?.data?.session||r.j?.data?.token||null,keys:Object.keys(r.j?.data||{})}));
 o.C11_replayed=reason(await jwtLogin(KEYS.qa,ws,valid));
 o.C11_unverified=reason(await jwtLogin(KEYS.qa,ws,sign(claims({email_verified:false}),SEC)));
 o.C11_noJti=reason(await jwtLogin(KEYS.qa,ws,sign((({jti,...c})=>c)(claims()),SEC)));
 o.C11_wrongSig=reason(await jwtLogin(KEYS.qa,ws,sign(claims(),'x'+SEC.slice(1))));
 o.C11_noOrg=reason(await jwtLogin(KEYS.qa,ws,sign((({org,...c})=>c)(claims()),SEC)));
}
const f=await O('GET',WB+'/sign-in-failures');o.C11_failuresLog=f.s+' n='+arr(f.j?.data).length+' sample='+JSON.stringify(arr(f.j?.data).slice(0,3));
return o;
