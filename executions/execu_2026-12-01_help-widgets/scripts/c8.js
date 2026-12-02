eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const SF=FR+'/qa-secret.json';let S0=JSON.parse(fs.readFileSync(SF,'utf8'));const O=P('owner');const o={};
// C6 namespace locked
let w=await getW(O);o.C6_locked=w.identity_namespace_locked;let r=await putW(O,{identity_namespace:'qa-hw-1201b'});o.C6_change=r.s+' '+(r.err||'ns='+r.d?.identity_namespace);
// C8 rotate dates
const day=d=>new Date(Date.now()+d*864e5).toISOString().slice(0,10);
for(const [k,d] of [['today',0],['d31',31],['past',-1]]){const x=await O('POST',WB+'/jwt-secret',{keep_previous_until:day(d)});o['C8_'+k]=x.s+' '+(x.s<300?'ROTATED?!':JSON.stringify(x.j?.error).slice(0,200));if(x.s<300&&x.j?.data?.secret){S0={cur:x.j.data.secret,prev:S0.cur};fs.writeFileSync(SF,JSON.stringify(S0))}}
let x=await O('POST',WB+'/jwt-secret',{keep_previous_until:day(30)});o.C8_d30=x.s+' '+(x.s<300?'newLen='+x.j?.data?.secret?.length:JSON.stringify(x.j?.error).slice(0,200));
if(x.s<300){S0={cur:x.j.data.secret,prev:S0.cur};fs.writeFileSync(SF,JSON.stringify(S0))}
w=await getW(O);o.prevUntil=w.jwt_secret_previous_until;o.state=w.jwt_secret_state;
const ws=(await wsession(KEYS.qa)).j.data.session;
o.C8_oldWorks=reason(await jwtLogin(KEYS.qa,ws,sign(claims(),S0.prev)));o.C8_newWorks=reason(await jwtLogin(KEYS.qa,ws,sign(claims(),S0.cur)));
// C10 retire
x=await O('DELETE',WB+'/jwt-secret/previous');o.C10_retire=x.s;
o.C10_oldRefused=reason(await jwtLogin(KEYS.qa,ws,sign(claims(),S0.prev)));o.C10_newWorks=reason(await jwtLogin(KEYS.qa,ws,sign(claims(),S0.cur)));
// C9 rotate stop old now (no keep)
x=await O('POST',WB+'/jwt-secret');if(x.s<300){S0={cur:x.j.data.secret,prev:S0.cur};fs.writeFileSync(SF,JSON.stringify(S0))}o.C9_rotateNow=x.s;
o.C9_oldRefused=reason(await jwtLogin(KEYS.qa,ws,sign(claims(),S0.prev)));o.C9_newWorks=reason(await jwtLogin(KEYS.qa,ws,sign(claims(),S0.cur)));
// C13 company link
const cl={valid:'https://qa.example.com/orgs/{org_id}',noOrg:'https://qa.example.com/orgs',http:'http://qa.example.com/{org_id}',long:'https://qa.example.com/'+'a'.repeat(600)+'/{org_id}',ns:'https://qa.example.com/{namespace}/{org_id}'};
for(const [k,v] of Object.entries(cl)){r=await putW(O,{},{company_link_pattern:v});o['C13_'+k]=r.s+' '+(r.err||'ok')}
r=await putW(O,{},{company_link_pattern:'https://qa.example.com/orgs/{org_id}'});
return o;
