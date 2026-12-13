const R=require('./run.js');const {U,ids,ST,save,led,err,sleep,LEADS,arr}=R;
(async()=>{const L=require('fs').readFileSync(R.E+'/ledger.md','utf8');
// records from ledger
const recs=[...L.matchAll(/(record|task) (QA SR[^\n]*?) ([0-9a-f]{8}-[0-9a-f-]{27})/g)].map(m=>({n:m[2],id:m[3],task:m[1]==='task'}));
for(const r of recs){const mod=r.task?ST.tasksModule:LEADS;const g=await U.ADM('GET','/modules/'+mod+'/records/'+r.id);if(g.s===200){await U.ADM('DELETE','/modules/'+mod+'/records/'+r.id+'/shares');const d=await U.ADM('DELETE','/modules/'+mod+'/records/'+r.id);led('cleanup deleted '+r.n+' '+d.s);console.log('del',r.n,d.s);}}
// groups: any QA SR group on tenant
const gl=arr((await U.ADM('GET','/iam/groups?search=QA%20SR&per_page=100')).j.data);for(const g of gl){const d=await U.ADM('DELETE','/iam/groups/'+g.group_id);led('cleanup deleted group '+g.name+' '+d.s);console.log('group',g.name,d.s,err(d));}
// rules: any QA SR rule on any module
const ds=(await U.ADM('GET','/data-sharing')).j.data.modules;for(const m of ds.filter(m=>m.rules.total)){const rl=arr((await U.ADM('GET','/modules/'+m.module_id+'/sharing-rules')).j.data.rules);rl.filter(r=>/^QA SR/i.test(r.name)).forEach(r=>console.log('LEFT RULE',m.module_key,r.name));console.log('module',m.module_key,m.record_visibility,'rules',rl.map(r=>r.name).join(','));}
ST.groups={};ST.rules={};save();})();
