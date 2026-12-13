eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const g=await guest();const G={email:'qa.hwa.guest@example.com','contact.last_name':'QA HWA Guest'};
const sub=async s=>{const r=await file(g,s,G);return r};
const own=async r=>{await sleep(9000);const x=await getT(r.tid);const bl=(await O('GET','/desk/tickets/'+r.tid)).j?.data?.in_backlog;return `#${x.ticket_number}→${NM(x.owner)}${bl?' (backlog)':''}`};
const rr=async(k,prefix,pool)=>{if(!IDS[k]){const r=await mkRR('QA HWA '+k,SW(prefix),'sequential',pool||[U.A1,U.A2]);IDS[k]=r.id;saveIds()}};
const wl=async()=>{const w={};for(const k of ['A1','A2','A3']){const r=await O('GET','/desk/agents/'+U[k]+'/workload');w[k]=(r.j?.data?.departments||[]).reduce((a,d)=>a+(d.open_tickets||0)+(d.on_hold_tickets||0),0)}return w};
o.prefs0=await prefsG(IDS.DT);
const tm=(await O('GET',`/desk/teams/${IDS.TEAM}`)).j.data.team;const pu=await O('PUT',`/desk/teams/${IDS.TEAM}`,{name:tm.name,description:tm.description,department_id:IDS.DT,sources:[{kind:'agent',ref_id:U.A1},{kind:'agent',ref_id:U.A3}],color:null,icon:null,is_active:true});o.team=pu.s+' '+JSON.stringify((await O('GET',`/desk/teams/${IDS.TEAM}`)).j.data.member_user_ids?.map(NM));
o.p05=await setP({A1:'on',A2:'on',A3:'on'});o.R05=[];for(let i=11;i<=14;i++)o.R05.push(await own(await sub('QA HWA RR05 '+i)));
// R-06
await rr('RR06','QA HWA RR06');o.p06=await setP({A1:'on',A2:'off',A3:'on'});o.R06=[];for(let i=1;i<=3;i++){const r=await sub('QA HWA RR06 '+i);o.R06.push(await own(r));if(i===2)o.h06=(await hist(r.tid)).slice(-2).map(s=>s.slice(0,260))}
// R-07
o.pr07=await prefsS(IDS.DT,{assign_to_offline_agents:true});await rr('RR07','QA HWA RR07');o.R07=[];for(let i=1;i<=3;i++)o.R07.push(await own(await sub('QA HWA RR07 '+i)));o.pr07b=await prefsS(IDS.DT,{assign_to_offline_agents:false});
// R-18 email channel off
o.p18=await setP({A2:'on',A2_mail:false});await rr('RR18','QA HWA RR18');o.R18=[];for(let i=1;i<=3;i++)o.R18.push(await own(await sub('QA HWA RR18 '+i)));o.p18b=await setP({A2_mail:true});
// R-13 inactive
await rr('RR13','QA HWA RR13');o.off13=await setActive(IDS.RR13,false);o.R13=await own(await sub('QA HWA RR13 1'));o.on13=await setActive(IDS.RR13,true);o.R13b=await own(await sub('QA HWA RR13 2'));
// R-12 master off
const ns=(await O('GET','/desk/assignment/notification-settings')).j.data;o.m12=(await O('PUT','/desk/assignment/notification-settings',{...ns,round_robin_rules_enabled:false})).s;await rr('RR12','QA HWA RR12');o.R12=await own(await sub('QA HWA RR12 1'));o.m12b=(await O('PUT','/desk/assignment/notification-settings',{...ns,round_robin_rules_enabled:true})).s;await sleep(70000);o.R12after=await own({tid:IDS.tids[Object.keys(IDS.tids).pop()]});
save('laneA-t17.json',o);return o;
