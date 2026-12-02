const O=P('owner');const r=await O('GET','/audit/recycle-bin/items?limit=100&q=QA%20HW');const l=arr(r.j?.data?.items||r.j?.data);
return {s:r.s,n:l.length,keys:Object.keys(l[0]||{}),sample:l.slice(0,30).map(x=>[x.id,x.title||x.name||x.label,x.module_key||x.entity_type||x.module]).map(String)};
