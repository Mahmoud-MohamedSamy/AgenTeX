eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
const L=arr((await O('GET',`/modules/${TM}/records?limit=20&q=${encodeURIComponent('QA HWA SHOT')}`)).j?.data).map(fl).filter(x=>/^QA HWA SHOT screenshot test/.test(x.subject));
o.found=L.map(x=>({no:x.ticket_number,s:x.subject,att:Object.keys(x).filter(k=>/attach/i.test(k)).map(k=>k+'='+JSON.stringify(x[k]).slice(0,200))}));
for(const x of L){const a=await O('GET','/desk/tickets/'+x.id+'/attachments');o['att_'+x.ticket_number]=a.s+' '+JSON.stringify(arr(a.j?.data).map(z=>z.file_name||z.name)).slice(0,200)}
o.del=[];for(const x of L)o.del.push((await O('DELETE','/modules/'+TM+'/records/'+x.id)).s);
if(L.length){await sleep(3000);const items=[];let cur=null;for(let i=0;i<5;i++){const x=await O('GET','/audit/recycle-bin/items?limit=100'+(cur?'&cursor='+encodeURIComponent(cur):''));items.push(...arr(x.j?.data));cur=x.j?.meta?.next_cursor;if(!cur)break}const m=items.filter(x=>/QA HWA SHOT/.test(String(x.record_label)));o.purge=m.length+':'+(m.length?(await O('POST','/audit/recycle-bin/delete',{ids:m.map(x=>x.id)})).s:'-')}
ledger('CLEANUP 8 Dec screenshot test: '+JSON.stringify({found:o.found.map(x=>x.no),del:o.del,purge:o.purge}));return o;
