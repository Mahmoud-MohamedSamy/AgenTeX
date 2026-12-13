const x=require('./sa.js');(async()=>{const id=x.st.leads[0];
const c=await x.own('GET','/agents/'+x.AG+'/sales/conversations');console.log('conv',JSON.stringify(c.j?.data).slice(0,1400));
const a=await x.own('GET','/agents/'+x.AG+'/sales/activities');console.log('act',JSON.stringify(x.arr(a.j?.data?.activities).filter(z=>z.type!=='settings_changed').map(z=>[z.type,z.reason_code,z.origin])));
const ctl=await x.own('GET','/agents/sales/records/'+id+'/control');console.log('control',JSON.stringify(ctl.j?.data).slice(0,300));
const o=await x.own('GET','/agents/'+x.AG+'/sales/overview');console.log('overview',o.s,JSON.stringify(o.j?.data).slice(0,700));
})();
