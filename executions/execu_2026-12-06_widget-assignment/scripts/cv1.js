eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const all=new Map();
for(const q of ['QA HWA Visitor','qa.hwa.v']){for(let pg=1;pg<=3;pg++){const r=await O('GET',`/modules/${CM}/records?limit=100&page=${pg}&q=${encodeURIComponent(q)}`);const L=arr(r.j?.data).map(fl);L.forEach(x=>all.set(x.id,x));if(L.length<100)break}}
const L=[...all.values()];o.found=L.length;
const ours=L.filter(x=>/^qa\.hwa\.v\d+@example\.com$/i.test(String(x.email||''))&&/QA HWA Visitor/i.test(String(x.first_name||'')+' '+String(x.last_name||'')+' '+String(x.name||'')));
o.ours=ours.length;o.others=L.filter(x=>!ours.includes(x)).map(x=>String(x.email||'').replace(/^(.).*@/,'$1…@')+' | '+(x.first_name||x.name||''));
o.emails=ours.map(x=>x.email.match(/v\d+/)[0]).sort().join(',');
if(process.env.DEL==='1'){o.del={};for(const x of ours){const s=(await O('DELETE',`/modules/${CM}/records/${x.id}`)).s;o.del[s]=(o.del[s]||0)+1}
 ledger(`8 Dec: deleted ${ours.length} leftover "QA HWA Visitor" Desk contacts (qa.hwa.vNN@example.com) from 7 Dec chat lane: ${JSON.stringify(o.del)}`);
 await sleep(3000);const items=[];let cur=null;for(let i=0;i<5;i++){const x=await O('GET','/audit/recycle-bin/items?limit=100'+(cur?'&cursor='+encodeURIComponent(cur):''));items.push(...arr(x.j?.data));cur=x.j?.meta?.next_cursor;if(!cur)break}
 const ids=new Set(ours.map(x=>x.id));const m=items.filter(x=>ids.has(x.record_id)||/qa\.hwa\.v\d+@example|QA HWA Visitor/.test(JSON.stringify(x)));o.bin=m.length;o.purge=m.length?(await O('POST','/audit/recycle-bin/delete',{ids:m.map(x=>x.id)})).s:'none';
 ledger('8 Dec: purged '+m.length+' QA HWA Visitor contact bin items ('+o.purge+')')}
return o;
