eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const {D}=JSON.parse(fs.readFileSync(RUN+'/out/r8d-ids.json','utf8'));const T='edf5403c-3ae6-4acd-81dc-50781d79343e',T2='051eeafe-a9a3-476b-a321-05578c5677ec';
o.delT=[(await O('DELETE','/modules/'+TM+'/records/'+T)).s,(await O('DELETE','/modules/'+TM+'/records/'+T2)).s];await sleep(3000);
const d1=await O('DELETE','/desk/departments/'+D);o.deleteAfterTicketDeleted=d1.s+' '+(d1.s>=300?d1.t.slice(0,200):'');
if(d1.s>=300){const items=[];let cur=null;for(let i=0;i<3;i++){const x=await O('GET','/audit/recycle-bin/items?limit=100'+(cur?'&cursor='+encodeURIComponent(cur):''));items.push(...arr(x.j?.data));cur=x.j?.meta?.next_cursor;if(!cur)break}
 const m=items.filter(x=>/QA HWA RT8d/.test(JSON.stringify(x)));o.purgeT=m.length+':'+(m.length?(await O('POST','/audit/recycle-bin/delete',{ids:m.map(x=>x.id)})).s:'-');await sleep(3000);
 const d2=await O('DELETE','/desk/departments/'+D);o.deleteAfterPurge=d2.s+' '+(d2.s>=300?d2.t.slice(0,200):'')}
o.gone=(await O('GET','/desk/departments/'+D)).s;await sleep(2000);
const items=[];let cur=null;for(let i=0;i<3;i++){const x=await O('GET','/audit/recycle-bin/items?limit=100'+(cur?'&cursor='+encodeURIComponent(cur):''));items.push(...arr(x.j?.data));cur=x.j?.meta?.next_cursor;if(!cur)break}
const m=items.filter(x=>/QA HWA RT8d/.test(JSON.stringify(x)));o.purgeAll=m.map(x=>x.module_key)+' '+(m.length?(await O('POST','/audit/recycle-bin/delete',{ids:m.map(x=>x.id)})).s:'-');
o.ticketsLeft=arr((await O('GET',`/modules/${TM}/records?limit=10&q=${encodeURIComponent('QA HWA RT8d')}`)).j?.data).length;
ledger('CLEANUP 8 Dec D14 retest (Desk screen): '+JSON.stringify(o));return o;
