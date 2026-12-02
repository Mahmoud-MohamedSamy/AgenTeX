eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const SEC=JSON.parse(fs.readFileSync(FR+'/qa-secret.json','utf8')).cur;const O=P('owner');const o={};const FORM='4637be59-24ae-43de-8c76-30325543b494';
const u1=await signIn(KEYS.qa,{sub:'qa-user-1',email:'qa.hw.user1@example.com'},SEC);
const u1b=await signIn(KEYS.qa,{sub:'qa-user-1b',email:'qa.hw.user1@example.com',name:'QA HW User 1b'},SEC);
const u2=await signIn(KEYS.qa,{sub:'qa-user-1',email:'qa.hw.user1@example.com',org:{id:'11111111-2222-4333-8444-555555555502',name:'QA HW Org 2'}},SEC);
o.signins=[u1.st,u1b.st,u2.st];
const t1b=await fileTicket(u1b,FORM,'QA HW K1 same email other sub');const t2=await fileTicket(u2,FORM,'QA HW K2 same email other org');ledger(`PROD: tickets #${t1b.num}, #${t2.num} (K1/K2)`);
await sleep(3000);const tk=await ticketsByNum(O,[t1b.num,t2.num,'71']);o.contacts=Object.values(tk).map(f=>f.ticket_number+' contact='+f.contact_id?.slice(0,8)+' email='+f.email);
// lists
const L=async s=>{const r=await hcApi(s,'GET','tickets?tab=mine&status=all');return arr(r.j?.data?.tickets).map(x=>x.ticket_number||x.display_number||x.number).join(',')};
o.list_u1=await L(u1);o.list_u1b=await L(u1b);o.list_u2=await L(u2);
// K3: u2 opens u1's ticket id
const tid=tk['71']?.id;for(const [n,s] of [['u2',u2],['u1b',u1b],['u1',u1]]){const r=await hcApi(s,'GET','tickets/'+tid);o['K3_'+n]=r.s+' '+(r.s<300?'subject='+r.j?.data?.subject:r.j?.error?.code)}
const cc=await hcApi(u2,'GET','tickets?tab=colleagues&status=all');o.K_colleagues_u2=cc.s+' '+arr(cc.j?.data?.tickets).length;
return o;
