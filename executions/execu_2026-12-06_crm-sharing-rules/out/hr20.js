const R=require('./run.js');const {U,ids,ST,save,access,code,rec,led,err,vals}=R;
(async()=>{const ds=require('../baseline/data-sharing-2026-12-06.json');const t=ds.data.modules.find(m=>m.module_key==='tasks');const TM=t.module_id;console.log('tasks',t.record_visibility);
let id=ST.recs&&ST.recs['QA SR HR Task S'];
if(!id){const r=await U.S('POST','/modules/'+TM+'/records',{data:vals({subject:'QA SR HR Task S'})});id=r.j&&r.j.data&&r.j.data.id;console.log('create',r.s,err(r));if(id){ST.recs['QA SR HR Task S']=id;ST.tasksModule=TM;save();led('task QA SR HR Task S '+id);}}
if(!id)return;const out=[];for(const v of ['M','X1','S','X2','X3']){const a=await access(v,id,'QA SR HR Task S',{mod:TM,edit:false});out.push(v+':'+code(a)+'/'+a.l);}
rec('HR-20',/M:R\??\/Y X1:R\??\/Y S:R\??\/Y X2:-\/N X3:-\/N/.test(out.join(' '))?'Pass':'Fail','Tasks ('+t.record_visibility+'): task owned by S -> '+out.join(' '));})();
