eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();const sec=JSON.parse(fs.readFileSync(SF,'utf8')).cur;const now=Math.floor(Date.now()/1000);
const base={sub:'qa-rt-u1',email:X,email_verified:true,iat:now,exp:now+300};
const V={min:{...base},withName:{...base,name:'QA RT User'},withOrg:{...base,name:'QA RT User',org:{id:T1,name:'QA RT Co'}},withWs:{...base,last_name:'QA RT User',org:{id:T1,name:'QA RT Co'},ws:{id:T1,name:'QA RT Co'}},full:claims({})};
for(const [k,c] of Object.entries(V)){c.jti=crypto.randomUUID();const s=await pf('POST',`/widgets/${encodeURIComponent(S0.key)}/session`);const r=await pf('POST',`/widgets/${encodeURIComponent(S0.key)}/sessions/jwt`,{ws:s.j.data.session,body:{token:sign(c,sec)}});o[k]=r.s>=300?errOf(r)+' '+JSON.stringify(r.j?.error?.details||'').slice(0,200):'OK'}
return o;
