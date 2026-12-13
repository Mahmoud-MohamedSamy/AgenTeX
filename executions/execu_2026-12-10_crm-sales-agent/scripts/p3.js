const x=require('./sa.js');(async()=>{const P=x.st.principal;
const l=await x.mkLead('QA SA D2 one');console.log('lead',l.s,l.id,l.err);if(!l.id)return;x.st.leads=[l.id];x.save();
for(let i=0;i<6;i++){await x.sleep(8000);const g=await x.lead(l.id);console.log('t+'+(i+1)*8+'s owner',String(g.owner).slice(0,8),'agent?',g.owner===P);if(g.owner===P)break;if(i==0&&!g.owner)console.log(JSON.stringify(g.raw).slice(0,600));}
const c=await x.own('GET','/agents/'+x.AG+'/sales/conversations');console.log('conv',c.s,JSON.stringify(c.j?.data).slice(0,900));
const a=await x.own('GET','/agents/'+x.AG+'/sales/activities');console.log('act',c.s,JSON.stringify(x.arr(a.j?.data?.activities).map(z=>[z.type,z.reason_code,z.origin,z.params&&JSON.stringify(z.params).slice(0,160)])));
const ex=await x.own('GET','/workflow/executions?recordId='+l.id+'&limit=20');console.log('exec',JSON.stringify(x.arr(ex.j?.data).map(z=>[z.originName,z.outcome,z.triggerKind])).slice(0,500));
})();
