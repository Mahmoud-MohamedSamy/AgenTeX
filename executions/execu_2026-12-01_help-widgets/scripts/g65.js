eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const G6=JSON.parse(fs.readFileSync(FR+'/g6-widget.json','utf8'));const u=await signIn(G6.key,{sub:'qa-g6-user',email:'qa.hw.g6user@example.com',name:'QA G6 User',org:{id:'11111111-2222-4333-8444-5555555556a6',name:'QA HW G6 Org'},org_admin:false},G6.cur);
const fl=await hcApi(u,'GET','forms');return {st:u.st,hk:!!u.hk,forms:fl.s+' '+fl.t.slice(0,400)};
