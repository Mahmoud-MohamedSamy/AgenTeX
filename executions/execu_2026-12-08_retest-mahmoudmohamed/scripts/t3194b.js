eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();
const A=await login(S0.key,{sub:'qa-rt-u1',tenant:T1});o.A={s:A.s,err:A.err,acc:A.account&&{id:A.account.id,keys:Object.keys(A.account)},sessKeys:A.sessKeys,cfgKeys:Object.keys(A.cfg||{}),dataKeys:Object.keys(A.data||{})};
o.cfgForms=JSON.stringify(A.cfg?.forms||A.cfg?.ticket_forms||A.cfg?.ticket||null).slice(0,400);
return o;
