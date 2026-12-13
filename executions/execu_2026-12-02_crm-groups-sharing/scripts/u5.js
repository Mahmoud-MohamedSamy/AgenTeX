await require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-02_crm-groups-sharing/scripts/route.js')(ctx,log);
const L='841043e1-c078-41f9-8d6e-dfd61bee45c3';const ST=JSON.parse(require('fs').readFileSync('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-02_crm-groups-sharing/out/state2.json'));const out={};
for(const [k,id] of [['list',ST.v1],['kanban',ST.k1]]){await go('/modules/'+L+'/views/'+id+'/edit');await sleep(9000);const t=(await text()).replace(/\s+/g,' ');const i=t.search(/Shar|Visib|Who can/i);out[k]=t.slice(Math.max(0,i-100),i+700);await shot('u5-'+k+'-view-edit');}
await go('/modules/'+L+'/views/new?kind=kanban');await sleep(8000);{const t=(await text()).replace(/\s+/g,' ');const i=t.search(/Shar|Visib|Who can/i);out.kanbanNew=t.slice(Math.max(0,i-100),i+500);}
return out;
