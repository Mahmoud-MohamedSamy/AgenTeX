eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const WT=S('ndc-staging-owner');const O=P('owner');const o={};const LB=`/help-centers/${HC}/widgets/${LIVE}/workspaces`;
const cur=async()=>arr((await O('GET',LB+'?offset=0&limit=100')).j?.data).find(x=>x.id===WT_ROW);
let s=await wtSignIn(WT);const host={app:'desk',page:'https://staging-desk.taviportal.com/tickets',build:'qa',browser:'node'};
const t1=await fileTicket(s,'974e6155-3cf8-45fc-a151-db8fc3a20f42','QA HW RULE WT 1 (from Wonder Travel)',{host});o.G1=t1.s+' #'+t1.num+' '+(t1.num?'':t1.t);if(t1.num)ledger(`PROD: ticket #${t1.num} from Wonder Travel via live widget (Support)`);
// G8: workspace department = QA HW Dept Public
let c=await cur();const p=await O('PATCH',LB+'/'+WT_ROW,{row_version:c.row_version,department_id:PUB});o.G8_set=p.s;ledger('LIVE: Wonder Travel row department → QA HW Dept Public (G8)');
let t2;try{s=await wtSignIn(WT);const fm=await hcApi(s,'GET','forms',undefined,s.origin);o.G8_forms=JSON.stringify(fm.j?.data?.departments?.map(d=>d.name));const fid=fm.j?.data?.departments?.[0]?.forms?.[0]?.id;
 t2=await fileTicket(s,fid,'QA HW RRB WT 2 (workspace dept)',{host});o.G8_ticket=t2.s+' #'+t2.num;if(t2.num)ledger(`PROD: ticket #${t2.num} from Wonder Travel (QA dept)`)}
finally{c=await cur();const r=await O('PATCH',LB+'/'+WT_ROW,{row_version:c.row_version,department_id:null});o.G8_restore=r.s;ledger('LIVE: Wonder Travel row department restored to null')}
await sleep(6000);const tk=await ticketsByNum(O,[t1.num,t2?.num].filter(Boolean));
o.tickets=Object.values(tk).map(f=>({n:f.ticket_number,dept:f.department===SUPPORT?'Support':f.department===PUB?'QA-PUB':f.department,owner:f.owner===OWNID?'OWN':f.owner===AGID?'AG2':(f.owner||'unassigned'),channel:f.channel,source:f.source,contact:f.contact_id}));
const ws=await hcApi(s,'GET','tickets?tab=mine&status=all',undefined,s.origin);o.G5_myTickets=ws.s+' '+arr(ws.j?.data?.tickets).map(x=>x.ticket_number||x.display_number||x.number).join(',')+' total='+ws.j?.data?.total;
fs.writeFileSync(RUN+'/out/wt-tickets.json',JSON.stringify(o.tickets));
return o;
