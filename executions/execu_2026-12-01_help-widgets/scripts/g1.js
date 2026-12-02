eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const SEC=JSON.parse(fs.readFileSync(FR+'/qa-secret.json','utf8')).cur;const O=P('owner');const o={};
const s=await signIn(KEYS.qa,{sub:'qa-user-1',email:'qa.hw.user1@example.com'},SEC);
const f=await hcApi(s,'GET','forms/4637be59-24ae-43de-8c76-30325543b494');o.form=f.s+' '+JSON.stringify(f.j?.data).slice(0,2500);
const a=await O('PUT',`/desk/departments/${PUB}/agents`,{agent_user_ids:[OWNID,AGID]});o.pubAgents=a.s+' '+JSON.stringify(a.j?.data?.agent_user_ids);
const d=(await O('GET',`/desk/departments/${PUB}`)).j.data;o.pubRouting=d.routing_strategy;
return o;
