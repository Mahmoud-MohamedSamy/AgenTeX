const x=require('./sa.js');(async()=>{const P=x.st.principal;
const r=await x.imp(['QA SA D2 imp1','QA SA D2 imp2'],{rule:x.st.rule});console.log('import',JSON.stringify(r));
await x.sleep(10000);const L=await x.findLeads('QA SA D2 imp');console.log(JSON.stringify(L.map(z=>[z.name,z.id,z.owner===P?'AGENT':String(z.owner).slice(0,8)])));
x.st.leads=[...(x.st.leads||[]),...L.map(z=>z.id)];x.save();for(const z of L)x.ledger('lead '+z.name+' '+z.id);
await x.sleep(10000);const c=await x.own('GET','/agents/'+x.AG+'/sales/conversations');console.log('conv',JSON.stringify(c.j?.data).slice(0,1500));
const a=await x.own('GET','/agents/'+x.AG+'/sales/activities');console.log('act',JSON.stringify(x.arr(a.j?.data?.activities).filter(z=>z.type!=='settings_changed').map(z=>[z.type,z.reason_code,z.origin,JSON.stringify(z.params).slice(0,200)])));
})();
