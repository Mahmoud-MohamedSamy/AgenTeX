eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const O=P('owner');const WT=S('ndc-staging-owner');const o={};const LB=`/help-centers/${HC}/widgets/${LIVE}/workspaces`;
const cur=async()=>arr((await O('GET',LB+'?offset=0&limit=100')).j?.data).find(x=>x.id===WT_ROW);
let c=await cur();o.before=c.tier;const p=await O('PATCH',LB+'/'+WT_ROW,{row_version:c.row_version,tier:'priority'});o.set=p.s;ledger('LIVE R2: Wonder Travel tier → priority (I6)');
let num;try{const s=await wtSignIn(WT);const t=await fileTicket(s,'974e6155-3cf8-45fc-a151-db8fc3a20f42','QA HW R2 I6 priority tier');num=t.num;ledger(`PROD R2: ticket #${num} (I6)`)}
finally{c=await cur();o.revert=(await O('PATCH',LB+'/'+WT_ROW,{row_version:c.row_version,tier:'standard'})).s;ledger('LIVE R2: Wonder Travel tier → standard')}
await sleep(4000);const tk=Object.values(await ticketsByNum(O,[String(num)]))[0]||{};o.ticket={n:num,priority:tk.priority,sla:tk.sla_name,due:tk.due_date,resp:tk.response_due,tags:tk.tags};
// control ticket standard tier
const s2=await wtSignIn(WT);const t2=await fileTicket(s2,'974e6155-3cf8-45fc-a151-db8fc3a20f42','QA HW R2 I6 standard tier control');ledger(`PROD R2: ticket #${t2.num} (I6 control)`);await sleep(4000);
const tk2=Object.values(await ticketsByNum(O,[String(t2.num)]))[0]||{};o.control={n:t2.num,priority:tk2.priority,sla:tk2.sla_name,due:tk2.due_date};
fs.writeFileSync(RUN+'/out/i6.json',JSON.stringify({prio:tk.id,ctl:tk2.id,nums:[num,t2.num]}));return o;
