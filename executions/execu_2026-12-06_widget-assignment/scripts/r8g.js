eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const {D}=JSON.parse(fs.readFileSync(RUN+'/out/r8d-ids.json','utf8'));const AS6B='ce1d8a43-07df-4b37-891c-cc8b2eceec6f';
o.as6b0=(await O('GET','/desk/departments/'+AS6B)).j?.data?.ticket_count;
const d=await O('DELETE',`/desk/departments/${D}?transfer_to_department_id=${AS6B}`);o.del=d.s+' '+(d.s>=300?d.t.slice(0,200):'');o.gone=(await O('GET','/desk/departments/'+D)).s;
o.as6b1=(await O('GET','/desk/departments/'+AS6B)).j?.data?.ticket_count;
await sleep(2000);const items=[];let cur=null;for(let i=0;i<3;i++){const x=await O('GET','/audit/recycle-bin/items?limit=100'+(cur?'&cursor='+encodeURIComponent(cur):''));items.push(...arr(x.j?.data));cur=x.j?.meta?.next_cursor;if(!cur)break}
const m=items.filter(x=>/QA HWA RT8/.test(JSON.stringify(x)));o.purge=m.map(x=>x.module_key)+' '+(m.length?(await O('POST','/audit/recycle-bin/delete',{ids:m.map(x=>x.id)})).s:'-');
ledger('CLEANUP 8 Dec D14 retest dept: '+JSON.stringify(o));return o;
