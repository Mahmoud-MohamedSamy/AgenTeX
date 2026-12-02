const O=P('owner');const o={};const items=JSON.parse(fs.readFileSync(RUN+'/out/rb-today.json','utf8'));
o.ids=items.length+' items: '+JSON.stringify(items.reduce((g,x)=>(g[x.module_key]=(g[x.module_key]||0)+1,g),{}));
const p=await O('POST','/audit/recycle-bin/delete',{ids:items.map(x=>x.id)});o.purge=p.s+' '+p.t.slice(0,300);await sleep(5000);
const a=await O('PUT',`/desk/departments/${PUB}/agents`,{agent_user_ids:[]});const r=await O('DELETE',`/desk/departments/${PUB}`);o.dept='agents '+a.s+' / delete '+r.s+' '+(r.s>=300?r.t.slice(0,250):'');
o.qaDeptsLeft=arr((await O('GET','/desk/departments?limit=100')).j?.data).filter(d=>/QA HW/.test(d.name)).map(d=>d.name);
ledger('CLEANUP PROD step 5 (user allowed purge): '+JSON.stringify(o).slice(0,500));return o;
