const O=P('owner');const o={};const S2=JSON.parse(fs.readFileSync(RUN+'/out/r2-setup.json','utf8'));
let all=[],cur='';for(let i=0;i<10;i++){const r=await O('GET','/audit/recycle-bin/items?limit=100'+(cur?'&cursor='+encodeURIComponent(cur):''));const l=arr(r.j?.data?.items||r.j?.data);all.push(...l);cur=r.j?.data?.next_cursor||r.j?.meta?.next_cursor;if(!cur||!l.length)break}
const mine=all.filter(x=>/^2026-12-02T(09|10)/.test(x.deleted_at||'')&&(x.deleted_by_label==='test-owner afify'||x.module_key==='conversation'));
o.found=JSON.stringify(mine.reduce((g,x)=>(g[x.module_key+'@'+x.deleted_at.slice(11,16)]=(g[x.module_key+'@'+x.deleted_at.slice(11,16)]||0)+1,g),{}));
fs.writeFileSync(RUN+'/out/rb-r2.json',JSON.stringify(mine.map(x=>({id:x.id,m:x.module_key,at:x.deleted_at,label:x.record_label}))));return o;
