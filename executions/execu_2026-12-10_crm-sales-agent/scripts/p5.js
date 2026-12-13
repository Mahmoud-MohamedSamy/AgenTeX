const x=require('./sa.js');(async()=>{const id=x.st.leads[0];
const ex=await x.own('GET','/workflow/executions?recordId='+id+'&limit=50');console.log('exec for lead',ex.s,JSON.stringify(ex.j).slice(0,700));
const rs=await x.own('GET','/workflow/assignment-rules?module_key=leads');const L=x.arr(rs.j.data).filter(r=>r.moduleId===x.L);
console.log('lead rules',L.map(r=>[r.name,r.isActive,r.priority,r.allowedChannels.join('/'),r.id.slice(0,8)].join(' | ')).join('\n'));
const me=await x.getRule(x.st.rule);console.log('mine',JSON.stringify(me).slice(0,900));
})();
