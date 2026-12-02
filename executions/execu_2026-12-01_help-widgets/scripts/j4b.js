eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const K=JSON.parse(fs.readFileSync(FR+'/qawt-keys.json','utf8'));const SEC=JSON.parse(fs.readFileSync(FR+'/qawt-secret.json','utf8')).cur;const o={};const OR='http://localhost:8789';
const s=await sfetch('POST',`/widgets/${encodeURIComponent(K.key)}/session`,{origin:OR});o.session=s.s;const ws=s.j?.data?.session;
for(let i=0;i<4;i++){const r=await sfetch('POST',`/widgets/${encodeURIComponent(K.key)}/sessions/jwt`,{origin:OR,ws,body:{token:sign(claims({sub:'qawt-visitor-1',email:'qa.wt.visitor1@example.com',org:{id:'a7a7a7a7-0000-0000-0000-000000000099',name:'QA Outside Co'}}),SEC)}});o['jwt'+i]=r.s+' '+(r.hc?'signed-in':r.t.slice(0,300));if(r.hc){o.ok=i;break}await sleep(15000)}
return o;
