eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const O=P('owner');const o={};const G6=JSON.parse(fs.readFileSync(FR+'/g6-widget.json','utf8'));const SEC=G6.cur;KEYS.qa=G6.key;
const ORG={id:'11111111-2222-4333-8444-5555555556c8',name:'QA HW G6 Org'};
// before: setting off -> admin has no company tab
let a0=await signIn(KEYS.qa,{sub:'qa-g6-admin',email:'qa.hw.g6admin@example.com',name:'QA G6 Admin',org:ORG,org_admin:true},SEC);o.before_admin={st:a0.st,company_tickets:a0.account?.company_tickets,colleagues:(await hcApi(a0,'GET','tickets?tab=colleagues&status=all')).s};
// turn on
o.turnOn='already on';
// user files a ticket
const u=await signIn(KEYS.qa,{sub:'qa-g6-user',email:'qa.hw.g6user@example.com',name:'QA G6 User',org:ORG,org_admin:false},SEC);o.user={st:u.st,company_tickets:u.account?.company_tickets};
const fl=await hcApi(u,'GET','forms');const FORM=(fl.j?.data?.departments||[]).flatMap(d=>d.forms.map(f=>({...f,dep:d.name})))[0];o.form=FORM?.dep+' / '+FORM?.name;const t=await fileTicket(u,FORM.id,'QA HW G6 colleague ticket');o.ticket=t.s+' #'+t.num;if(t.num)ledger(`PROD G6: ticket #${t.num} "QA HW G6 colleague ticket" (qa.hw.g6user) — DELETE`);
await sleep(5000);
const uc=await hcApi(u,'GET','tickets?tab=colleagues&status=all');o.user_colleagues=uc.s+' total='+uc.j?.data?.total;
const um=await hcApi(u,'GET','tickets?status=all');o.user_mine=um.s+' '+JSON.stringify((um.j?.data?.tickets||[]).map(x=>'#'+x.number));
// admin sees it
const a=await signIn(KEYS.qa,{sub:'qa-g6-admin',email:'qa.hw.g6admin@example.com',name:'QA G6 Admin',org:ORG,org_admin:true},SEC);o.admin={st:a.st,company_tickets:a.account?.company_tickets};
const ac=await hcApi(a,'GET','tickets?tab=colleagues&status=all');const list=ac.j?.data?.tickets||[];o.admin_colleagues=ac.s+' total='+ac.j?.data?.total+' '+JSON.stringify(list.map(x=>({n:x.number,s:x.subject,rel:x.relation})));
const tk=list.find(x=>x.subject==='QA HW G6 colleague ticket');
if(tk){const d=await hcApi(a,'GET',`tickets/${tk.id}`);o.admin_open=d.s+' keys='+Object.keys(d.j?.data||{}).join(',').slice(0,200)+' can_reply='+JSON.stringify(d.j?.data?.can_reply??d.j?.data?.permissions??d.j?.data?.ticket?.can_reply);
 const r=await hcApi(a,'POST',`tickets/${tk.id}/replies`,{body:'QA G6 admin reply attempt — should be refused'});o.admin_reply=r.s+' '+r.t.slice(0,160);
 const am=await hcApi(a,'GET','tickets?status=all');o.admin_mine=am.s+' '+JSON.stringify((am.j?.data?.tickets||[]).map(x=>'#'+x.number));}
// other company admin must not see it
const x=await signIn(KEYS.qa,{sub:'qa-g6-other',email:'qa.hw.g6other@example.com',name:'QA G6 Other',org:{id:'11111111-2222-4333-8444-5555555556d9',name:'QA HW G6 Other Org'},org_admin:true},SEC);const xc=await hcApi(x,'GET','tickets?tab=colleagues&status=all');o.otherOrgAdmin=xc.s+' total='+xc.j?.data?.total;
// G7: same admin, next token without org_admin
const a2=await signIn(KEYS.qa,{sub:'qa-g6-admin',email:'qa.hw.g6admin@example.com',name:'QA G6 Admin',org:ORG,org_admin:false},SEC);o.g7={company_tickets:a2.account?.company_tickets,colleagues:(await hcApi(a2,'GET','tickets?tab=colleagues&status=all')).s};
const oldSess=await hcApi(a,'GET','tickets?tab=colleagues&status=all');o.g7_oldSession=oldSess.s+' total='+oldSess.j?.data?.total;
fs.writeFileSync(RUN+'/out/g6-api.json',JSON.stringify(o,null,1));return o;
