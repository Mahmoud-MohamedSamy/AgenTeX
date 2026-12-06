eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const KEY=fs.readFileSync(RUN+'/out/gt-key.txt','utf8').trim();const s=await wsession(KEY,'http://localhost:8790');
const d=s.j?.data||{};const out={hkTail:String(d.help_center_key).slice(-12),dataKeys:Object.keys(d)};
const x=await pfetch('GET','/hc1.a7a7a7a7000000000000000000000007.UDdEbcaxeP9gW-690O9IoV657kQGiQz7x0Dg-o3hXiI/guided/tree?language=en',{origin:'https://crm.taviportal.com',ws:d.session});out.browserHk=x.s+' '+(x.j?.data?.prompt||x.t.slice(0,100));
const y=await pfetch('GET','/hc1.a7a7a7a7000000000000000000000007.UDdEbcaxeP9gW-690O9IoV657kQGiQz7x0Dg-o3hXiI/guided/tree?language=en',{origin:'https://crm.taviportal.com'});out.browserHkNoWs=y.s+' '+(y.j?.data?.prompt||y.t.slice(0,100));
return out;
