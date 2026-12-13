const x=require('./sa.js');(async()=>{const id=x.st.leads[0];const r=await x.own('GET',`/modules/${x.L}/records/${id}`);const d=r.j.data;
console.log('top keys',Object.keys(d).join(','));console.log('owner-ish top',JSON.stringify(Object.fromEntries(Object.entries(d).filter(([k])=>/owner|assign/i.test(k)))));
console.log('owner-ish data',JSON.stringify(d.data.filter(f=>/owner|assign/i.test(f.field))));console.log('principal',x.st.principal);
const ex=await x.own('GET','/workflow/executions?limit=10');console.log('recent exec',ex.s,JSON.stringify(x.arr(ex.j?.data).slice(0,5).map(z=>[z.recordId&&z.recordId.slice(0,8),z.originName,z.outcome,z.triggerKind,z.createdAt||z.startedAt])).slice(0,900));
})();
