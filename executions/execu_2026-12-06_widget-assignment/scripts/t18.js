eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const g=await guest();const G={email:'qa.hwa.guest@example.com','contact.last_name':'QA HWA Guest'};
const sub=async s=>file(g,s,G);
const own=async r=>{await sleep(9000);const x=await getT(r.tid);const bl=(await O('GET','/desk/tickets/'+r.tid)).j?.data?.in_backlog;return `#${x.ticket_number}→${NM(x.owner)}${bl?' (backlog)':''}`};
const rr=async(k,prefix,pool)=>{if(!IDS[k]){const r=await mkRR('QA HWA '+k,SW(prefix),'sequential',pool||[U.A1,U.A2]);IDS[k]=r.id;saveIds()}};
const wl=async()=>{const w={};for(const k of ['A1','A2','A3']){const r=await O('GET','/desk/agents/'+U[k]+'/workload');w[k]=(r.j?.data?.departments||[]).reduce((a,d)=>a+(d.open_tickets||0)+(d.on_hold_tickets||0),0)}return w};
const watch=async(tid,sec)=>{const t0=Date.now();for(;;){const x=await getT(tid);if(x.owner)return NM(x.owner)+' after '+Math.round((Date.now()-t0)/1000)+'s';if(Date.now()-t0>sec*1000)return 'still unassigned after '+sec+'s';await sleep(5000)}};
// R-08 all offline → backlog → A2 online + assign backlogs
o.pr08=await prefsS(IDS.DT,{assign_backlogs:true,assign_to_offline_agents:false});o.p08=await setP({A1:'off',A2:'off',A3:'off'});await rr('RR08','QA HWA RR08');const r8=await sub('QA HWA RR08 1');o.R08=await own(r8);o.p08b=await setP({A2:'on'});o.R08after=await watch(r8.tid,150);
// R-09 department threshold
o.p09=await setP({A1:'on',A2:'on',A3:'on'});o.wl09=await wl();o.pr09=await prefsS(IDS.DT,{department_threshold_enabled:true,department_threshold:Math.max(1,Math.min(o.wl09.A1,o.wl09.A2))});await rr('RR09','QA HWA RR09');const r9=await sub('QA HWA RR09 1');o.R09=await own(r9);o.pr09b=await prefsS(IDS.DT,{department_threshold_enabled:false});o.R09after=await watch(r9.tid,120);
// R-10 agent threshold: A1 at limit, A2 high
const w10=await wl();o.wl10=w10;o.pr10=await prefsS(IDS.DT,{agent_threshold_enabled:true,agent_thresholds:[{user_id:U.A1,threshold:Math.max(1,w10.A1)},{user_id:U.A2,threshold:200}]});await rr('RR10','QA HWA RR10');o.R10=[];for(let i=1;i<=3;i++)o.R10.push(await own(await sub('QA HWA RR10 '+i)));o.pr10b=await prefsS(IDS.DT,{agent_threshold_enabled:false,agent_thresholds:[]});
// R-11 assign on closure: pool A1 only, dept threshold = A1 load, backlogs off
const w11=await wl();o.wl11=w11;o.pr11=await prefsS(IDS.DT,{department_threshold_enabled:true,department_threshold:Math.max(1,w11.A1),assign_backlogs:false,assign_on_closure:true});await rr('RR11','QA HWA RR11',[U.A1]);const r11=await sub('QA HWA RR11 1');o.R11=await own(r11);
const a1t=arr((await O('GET',`/modules/${TM}/records?limit=40&q=${encodeURIComponent('QA HWA RR01')}`)).j?.data).map(fl).find(x=>x.owner===U.A1&&x.status!=='Closed');o.closeTarget='#'+a1t?.ticket_number;
const cl=await agentDo('A1','PATCH','/modules/'+TM+'/records/'+a1t.id,{data:[{field:'status',value:enc('Closed')}]});o.closed=cl.s;o.R11after=await watch(r11.tid,90);
o.pr11b=await prefsS(IDS.DT,{department_threshold_enabled:false,assign_backlogs:true,assign_on_closure:false});
save('laneA-t18.json',o);return o;
