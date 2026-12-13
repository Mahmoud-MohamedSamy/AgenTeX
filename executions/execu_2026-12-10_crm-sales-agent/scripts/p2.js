const x=require('./sa.js');(async()=>{const P=x.st.principal;
const b={moduleId:x.L,layoutId:null,name:'QA SA rule agent',description:'QA Sales Agent run 10 Dec 2026 (deleted after)',priority:1,allowedChannels:['WebForm','Api','Import'],fallback:{kind:'LeaveUnassigned',userId:null,poolCriteria:null},entries:[x.entry(x.sw('first_name','QA SA'),[P])],isActive:false};
const r=await x.own('POST','/workflow/assignment-rules',b);console.log('create rule',r.s,x.err(r));const id=r.j?.data?.id;if(!id)return;x.ledger('assignment rule QA SA rule agent '+id);x.st.rule=id;x.save();
console.log('activate',await x.setActive(id,true));
const l=await x.mkLead('QA SA D2 one');console.log('lead',l.s,l.id,l.err);x.st.leads=[l.id];x.save();
await x.sleep(15000);const g=await x.lead(l.id);console.log('owner',g.owner,'== agent?',g.owner===P);if(!g.owner)console.log(JSON.stringify(g.raw).slice(0,800));
const c=await x.own('GET','/agents/'+x.AG+'/sales/conversations');console.log('conv',c.s,JSON.stringify(c.j?.data).slice(0,1200));
const a=await x.own('GET','/agents/'+x.AG+'/sales/activities');console.log('act',a.s,JSON.stringify(a.j?.data).slice(0,1200));
})();
