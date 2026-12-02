const O=P('owner');let all=[],cur='';for(let i=0;i<10;i++){const r=await O('GET','/audit/recycle-bin/items?limit=100'+(cur?'&cursor='+encodeURIComponent(cur):''));const l=arr(r.j?.data?.items||r.j?.data);all.push(...l);cur=r.j?.data?.next_cursor||r.j?.meta?.next_cursor;if(!cur||!l.length)break}
const today=all.filter(x=>/^2026-12-02/.test(x.deleted_at||''));
const g={};for(const x of today){const k=x.module_key+' | '+x.deleted_by_label+' | '+x.deleted_at.slice(11,16);g[k]=(g[k]||0)+1}
fs.writeFileSync(RUN+'/out/rb-today.json',JSON.stringify(today));return {total:all.length,today:today.length,groups:g};
