eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const g=await guest();const G={email:'qa.hwa.guest@example.com','contact.last_name':'QA HWA Guest'};
const own=async r=>{await sleep(10000);const x=await getT(r.tid);const bl=(await O('GET','/desk/tickets/'+r.tid)).j?.data?.in_backlog;return `#${x.ticket_number}→${NM(x.owner)}${bl?' (backlog)':''}`};
const dtOpen=async u=>{const r=await O('GET','/desk/agents/'+u+'/workload');return (r.j?.data?.departments||[]).find(d=>d.department_id===IDS.DT)?.open_tickets||0};
const watch=async(tid,sec)=>{const t0=Date.now();for(;;){const x=await getT(tid);if(x.owner)return NM(x.owner)+' after '+Math.round((Date.now()-t0)/1000)+'s';if(Date.now()-t0>sec*1000)return 'still unassigned after '+sec+'s';await sleep(4000)}};
// R-10 redo: A1 agent threshold 1
o.pr10=await prefsS(IDS.DT,{agent_threshold_enabled:true,agent_thresholds:[{user_id:U.A1,threshold:1},{user_id:U.A2,threshold:200}]});o.R10=[];for(let i=4;i<=6;i++)o.R10.push(await own(await file(g,'QA HWA RR10 '+i,G)));o.pr10b=await prefsS(IDS.DT,{agent_threshold_enabled:false,agent_thresholds:[]});
// R-11 redo: pool A1 only (RR11 rule), dept threshold = A1 DT open
const n=await dtOpen(U.A1);o.a1open=n;o.pr11=await prefsS(IDS.DT,{department_threshold_enabled:true,department_threshold:n,assign_backlogs:false,assign_on_closure:true});
const r11=await file(g,'QA HWA RR11 2',G);o.R11=await own(r11);
const a1t=arr((await O('GET',`/modules/${TM}/records?limit=40&q=${encodeURIComponent('QA HWA RR02')}`)).j?.data).map(fl).find(x=>x.owner===U.A1&&x.status==='Open'&&x.department===IDS.DT);o.closeTarget='#'+a1t?.ticket_number;
const cl=await agentDo('A1','PATCH','/modules/'+TM+'/records/'+a1t.id,{data:[{field:'status',value:enc('Closed')}]});o.closed=cl.s;o.R11after=await watch(r11.tid,90);
o.pr11b=await prefsS(IDS.DT,{department_threshold_enabled:false,assign_backlogs:true,assign_on_closure:false});
save('laneA-t20.json',o);return o;
