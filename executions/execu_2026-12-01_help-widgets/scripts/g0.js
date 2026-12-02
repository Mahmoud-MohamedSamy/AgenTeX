eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const SEC=JSON.parse(fs.readFileSync(FR+'/qa-secret.json','utf8')).cur;const o={};
const s=await signIn(KEYS.qa,{sub:'qa-user-1',email:'qa.hw.user1@example.com'},SEC);o.st=s.st;o.hc=s.hc?'['+s.hc.length+']':null;o.hk=s.hk?'['+s.hk.length+']':null;
for(const p of ['kb','forms','tickets?tab=mine&status=all','my-tickets','me','kb/search?q=password']){const r=await hcApi(s,'GET',p);o[p]=r.s+' '+r.t.replace(/hw\w*1\.[\w.-]+/g,'<k>').slice(0,500)}
return o;
