eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
o.dep7e=(await O('GET','/desk/departments/7e1ac409-58b0-41ab-97e1-0e7d5c8c5158')).j?.data?.name;
const items=[];let cur=null;for(let i=0;i<5;i++){const x=await O('GET','/audit/recycle-bin/items?limit=100'+(cur?'&cursor='+encodeURIComponent(cur):''));items.push(...arr(x.j?.data));cur=x.j?.meta?.next_cursor;if(!cur)break}
const m=items.filter(x=>/QA HWA RT8/.test(JSON.stringify(x)));o.binRT8=m.map(x=>x.module_key+':'+x.record_label);if(m.length)o.purge=(await O('POST','/audit/recycle-bin/delete',{ids:m.map(x=>x.id)})).s;
o.deptsLeft=arr((await O('GET','/desk/departments')).j?.data?.departments||(await O('GET','/desk/departments')).j?.data).filter(d=>/QA HWA RT8/.test(d.name)).length;
o.ticketsLeft=arr((await O('GET',`/modules/${TM}/records?limit=20&q=${encodeURIComponent('QA HWA RT8')}`)).j?.data).length;
const p=(await O('GET','/ai/policy')).j.data;const b=JSON.parse(fs.readFileSync(RUN+'/out/r8-ai-policy-baseline.json','utf8'));o.policySame=JSON.stringify(p.descriptor)===JSON.stringify(b.descriptor);o.policyV=p.version;
const tech=(await O('GET','/desk/departments/19510fdc-91f3-4a7a-8888-153f1318b765')).j?.data;o.techVis=tech?.visibility;
ledger('VERIFY 8 Dec retest D4/D6/D12/D13: '+JSON.stringify(o));return o;
