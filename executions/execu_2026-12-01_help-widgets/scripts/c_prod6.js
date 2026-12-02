const O=P('owner');const o={};const mine=new Set(JSON.parse(fs.readFileSync(RUN+'/out/rb-today.json','utf8')).map(x=>x.id));
let all=[],cur='';for(let i=0;i<10;i++){const r=await O('GET','/audit/recycle-bin/items?limit=100'+(cur?'&cursor='+encodeURIComponent(cur):''));const l=arr(r.j?.data?.items||r.j?.data);all.push(...l);cur=r.j?.data?.next_cursor||r.j?.meta?.next_cursor;if(!cur||!l.length)break}
const left=all.filter(x=>mine.has(x.id));o.leftBefore=left.length+' '+JSON.stringify(left.reduce((g,x)=>(g[x.module_key]=(g[x.module_key]||0)+1,g),{}));
if(left.length){const p=await O('POST','/audit/recycle-bin/delete',{ids:left.map(x=>x.id)});o.purge=p.s+' '+p.t.slice(0,200);await sleep(8000)}
const r=await O('DELETE',`/desk/departments/${PUB}`);o.dept=r.s+' '+(r.s>=300?r.t.slice(0,200):'');
o.qaDeptsLeft=arr((await O('GET','/desk/departments?limit=100')).j?.data).filter(d=>/QA HW/.test(d.name)).map(d=>d.name);
ledger('CLEANUP PROD step 6: '+JSON.stringify(o).slice(0,400));return o;
