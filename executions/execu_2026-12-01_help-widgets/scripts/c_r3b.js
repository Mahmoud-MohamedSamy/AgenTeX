const O=P('owner');const o={};let all=[],cur='';for(let i=0;i<10;i++){const r=await O('GET','/audit/recycle-bin/items?limit=100'+(cur?'&cursor='+encodeURIComponent(cur):''));const l=arr(r.j?.data?.items||r.j?.data);all.push(...l);cur=r.j?.data?.next_cursor||r.j?.meta?.next_cursor;if(!cur||!l.length)break}
const mine=all.filter(x=>/^2026-12-02T1[12]:[0-5]/.test(x.deleted_at||'')&&x.deleted_at>'2026-12-02T11:4'&&(x.deleted_by_label==='test-owner afify'||x.module_key==='conversation'));
o.found=mine.map(x=>x.module_key+'@'+x.deleted_at.slice(11,16));if(mine.length&&mine.length<=12){const p=await O('POST','/audit/recycle-bin/delete',{ids:mine.map(x=>x.id)});o.purge=p.s}else o.purge='skipped (unexpected count)';
ledger('CLEANUP R3 purge: '+JSON.stringify(o));return o;
