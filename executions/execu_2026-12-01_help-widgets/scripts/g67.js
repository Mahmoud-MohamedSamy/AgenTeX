eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const O=P('owner');const o={};const G6=JSON.parse(fs.readFileSync(FR+'/g6-widget.json','utf8'));const ORG={id:'11111111-2222-4333-8444-5555555556c8',name:'QA HW G6 Org'};
const A=x=>signIn(G6.key,{sub:'qa-g6-admin',email:'qa.hw.g6admin@example.com',name:'QA G6 Admin',org:ORG,org_admin:x},G6.cur);
let a=await A(true);let ac=await hcApi(a,'GET','tickets?tab=colleagues&status=all');const tk=(ac.j?.data?.tickets||[]).find(x=>x.number==='95');o.adminSees=!!tk;
const d=await hcApi(a,'GET',`tickets/${tk.id}`);const tt=d.j?.data?.ticket||{};o.detailFlags=Object.fromEntries(Object.entries(tt).filter(([k])=>/reply|can|read|relation|editable|close/i.test(k)));
const r=await hcApi(a,'POST',`tickets/${tk.id}/replies`,{client_reply_id:crypto.randomUUID(),body:'QA G6 admin reply attempt',file_ids:[]});o.adminReply=r.s+' '+r.t.slice(0,220);
const cl=await hcApi(a,'POST',`tickets/${tk.id}/close`,{});o.adminClose=cl.s+' '+cl.t.slice(0,160);
const a2=await A(false);const c2=await hcApi(a2,'GET','tickets?tab=colleagues&status=all');o.g7_newToken={company_tickets:a2.account?.company_tickets,colleagues:c2.s+' total='+c2.j?.data?.total};
const old=await hcApi(a,'GET','tickets?tab=colleagues&status=all');o.g7_oldSession=old.s+' total='+old.j?.data?.total;const od=await hcApi(a,'GET',`tickets/${tk.id}`);o.g7_oldSessionOpenTicket=od.s;
const a3=await A(true);o.adminAgain=(await hcApi(a3,'GET','tickets?tab=colleagues&status=all')).j?.data?.total;
// revert setting, check again
let h=(await O('GET',`/help-centers/${HC}`)).j.data;const p=await O('PUT',`/help-centers/${HC}`,{...h,access:{...h.access,colleague_tickets:false}});o.revert=p.s;ledger('PROD G6: Ministry HC colleague_tickets reverted false '+p.s);
const a4=await A(true);const c4=await hcApi(a4,'GET','tickets?tab=colleagues&status=all');o.settingOff={company_tickets:a4.account?.company_tickets,colleagues:c4.s+' total='+c4.j?.data?.total};
h=(await O('GET',`/help-centers/${HC}`)).j.data;const B=JSON.parse(fs.readFileSync(RUN+'/out/live-hc-baseline-g6.json','utf8'));o.accessEqualsBaseline=JSON.stringify(h.access)===JSON.stringify(B.access);
fs.writeFileSync(RUN+'/out/g6-api-2.json',JSON.stringify(o,null,1));return o;
