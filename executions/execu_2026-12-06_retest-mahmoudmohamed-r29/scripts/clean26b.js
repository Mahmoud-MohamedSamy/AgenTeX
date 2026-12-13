const VO='ff2611f5-4c5b-4cd2-8853-dd8767f401b6',LF='9f189148-feb5-4d70-b1e8-5bd8de533d04',CS='7e1ac409-58b0-41ab-97e1-0e7d5c8c5158';const o={};
const inv=JSON.parse(fs.readFileSync(RUN+'/out/inv26.json','utf8'));
for(const id of ['51fcaaf4-ca80-4592-aa9a-2965cfa096a2','c4051519-bef2-43d6-a305-89357f78fa24']){const r=await api('crm','DELETE','/workflow/approval-processes/'+id);o['ap '+id.slice(0,4)]=r.s<300?r.s:r.s+' '+E(r).slice(0,120);}
let gone=0;for(let i=0;i<inv.lfIds.length;i+=100){const b=inv.lfIds.slice(i,i+100);const r=await api('crm','DELETE',`/modules/${LF}/records/bulk?ids=${b.join(',')}`);if(r.s<300)gone+=b.length;else{o.bulkErr=r.s+' '+E(r).slice(0,200);break;}await sleep(1000);}o.lfRecs=gone;
o.lfLeft=L((await api('crm','GET',`/modules/${LF}/records?limit=100`)).j?.data).length;
if(!o.lfLeft){const r=await api('crm','DELETE',`/modules/${LF}?cascade=true`);o.lfModule=r.s<300?r.s:r.s+' '+E(r).slice(0,150);}
// desk bin: purge RT26 tickets
const ids=new Set(inv.tix.map(t=>t.id));const mine=[];for(let p=0,cur='';p<40;p++){const r=await api('desk','GET',`/audit/recycle-bin/items?app_key=desk&limit=200${cur}`);for(const it of L(r.j?.data))if(ids.has(it.record_id)||/QA RT26/i.test(it.record_label||''))mine.push(it.id);const n=r.j?.meta?.next_cursor;if(!n)break;cur='&cursor='+encodeURIComponent(n);}
let pg=0;for(let i=0;i<mine.length;i+=25){const r=await api('desk','POST','/audit/recycle-bin/delete',{ids:mine.slice(i,i+25)});if(r.s<300)pg+=Math.min(25,mine.length-i);}o.deskBin=pg+'/'+mine.length;
let r=await api('desk','DELETE',`/desk/departments/${VO}`);o.dept=r.s<300?r.s:r.s+' '+E(r).slice(0,220);
log(JSON.stringify(o));led('6 Dec cleanup pass 2: '+JSON.stringify(o));
