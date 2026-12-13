const x=require('./sa.js');(async()=>{const P=x.st.principal,id=x.st.leads[0];
const g=await x.own('GET',`/modules/${x.L}/records/${id}`);const rv=g.j.data.row_version;
let p=await x.own('PATCH',`/modules/${x.L}/records/${id}`,{data:[{field:'owner',value:{kind:'string',value:P}}],row_version:rv});console.log('patch',p.s,x.err(p));
if(p.s>=300){p=await x.own('PUT',`/modules/${x.L}/records/${id}`,{data:[{field:'owner',value:{kind:'string',value:P}}],row_version:rv});console.log('put',p.s,x.err(p));}
x.ledger('lead '+id+' owner -> agent (D8)');await x.sleep(15000);
console.log('owner now',(await x.ownerOf(id))===P?'AGENT':'other');
const c=await x.own('GET','/agents/'+x.AG+'/sales/conversations');console.log('conv',JSON.stringify(c.j?.data).slice(0,1400));
const a=await x.own('GET','/agents/'+x.AG+'/sales/activities');console.log('act',JSON.stringify(x.arr(a.j?.data?.activities).filter(z=>z.type!=='settings_changed').map(z=>[z.type,z.reason_code,z.origin,JSON.stringify(z.params).slice(0,250)])));
const ctl=await x.own('GET','/agents/sales/records/'+id+'/control');console.log('control',ctl.s,JSON.stringify(ctl.j?.data).slice(0,600));
})();
