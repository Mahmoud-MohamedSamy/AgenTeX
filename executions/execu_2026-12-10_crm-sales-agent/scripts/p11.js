const x=require('./sa.js');(async()=>{const r=await x.own('GET','/agents/'+x.AG+'/sales/runs?limit=5');console.log('runs',r.s,r.t.slice(0,300));
const ex=await x.own('GET','/workflow/executions?recordId='+x.st.leads[1]+'&limit=20');console.log('exec imp2',JSON.stringify(x.arr(ex.j?.data).map(q=>[q.originName,q.outcome,q.triggerKind])));
const rd=await x.own('GET','/agents/'+x.AG+'/sales/readiness');console.log('readiness',rd.s,JSON.stringify(rd.j?.data).slice(0,600));})();
