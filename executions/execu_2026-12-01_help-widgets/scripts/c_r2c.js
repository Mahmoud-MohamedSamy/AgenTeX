const O=P('owner');const o={};const S2=JSON.parse(fs.readFileSync(RUN+'/out/r2-setup.json','utf8'));const ids=JSON.parse(fs.readFileSync(RUN+'/out/rb-r2.json','utf8')).map(x=>x.id);
const p=await O('POST','/audit/recycle-bin/delete',{ids});o.purge=p.s+' '+p.t.slice(0,150);await sleep(6000);
await O('PUT',`/desk/departments/${S2.D2}/agents`,{agent_user_ids:[]});let d=await O('DELETE',`/desk/departments/${S2.D2}`);
if(d.s>=300){await sleep(15000);d=await O('DELETE',`/desk/departments/${S2.D2}`)}o.dept=d.s+' '+(d.s>=300?d.t.slice(0,200):'');
o.qaDepts=arr((await O('GET','/desk/departments?limit=100')).j?.data).filter(x=>/QA HW/.test(x.name)).map(x=>x.name);ledger('CLEANUP R2 PROD purge+dept: '+JSON.stringify(o));return o;
