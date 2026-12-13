const x=require('./sa.js');(async()=>{const P=x.st.principal;for(const id of x.st.leads){const o=await x.ownerOf(id);console.log(id.slice(0,8),o===P?'AGENT':o);
const ex=await x.own('GET','/workflow/executions?recordId='+id+'&limit=20');console.log('  exec',JSON.stringify(x.arr(ex.j?.data).map(z=>[z.originName,z.outcome,z.triggerKind,z.assignmentRuleId&&z.assignmentRuleId.slice(0,8),z.error||z.message||''])).slice(0,600));}
})();
