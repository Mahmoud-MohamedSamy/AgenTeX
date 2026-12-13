const x=require('./sa.js');(async()=>{const O=x.own;let cur='',found=null,n=0;
for(let i=0;i<20&&!found;i++){const r=await O('GET','/audit/recycle-bin/items?limit=100'+(cur?'&cursor='+encodeURIComponent(cur):'')+'&app_key=agents');const L=x.arr(r.j?.data);n+=L.length;found=L.find(z=>z.record_id===x.AG||/QA SA Sales Agent/.test(z.record_label||''));cur=r.j?.meta?.next_cursor;if(!cur)break;}
console.log('scanned',n,'found',found&&JSON.stringify(found).slice(0,300));
const f=await O('GET','/audit/recycle-bin/facets');console.log('facets',f.t.slice(0,600));
const ag=await O('GET','/agents/'+x.AG);console.log('GET agent',ag.s,x.err(ag));const all=await O('GET','/agents');console.log('agents',x.arr(all.j.data).map(a=>a.name+':'+a.status).join(', '));})();
