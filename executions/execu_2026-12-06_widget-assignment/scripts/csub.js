eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
const L=arr((await O('GET',`/modules/${TM}/records?limit=20&q=${encodeURIComponent('QA HWA SUB attachment test')}`)).j?.data).map(fl).filter(x=>/^QA HWA SUB attachment test( fast)?$/.test(x.subject));
o.found=L.map(x=>x.ticket_number);o.del=[];for(const x of L)o.del.push((await O('DELETE','/modules/'+TM+'/records/'+x.id)).s);await sleep(3000);
const items=arr((await O('GET','/audit/recycle-bin/items?limit=100')).j?.data);const ids=new Set(L.map(x=>x.id));const m=items.filter(x=>ids.has(x.record_id)||/QA HWA SUB attachment/.test(JSON.stringify(x)));o.purge=m.length+':'+(m.length?(await O('POST','/audit/recycle-bin/delete',{ids:m.map(x=>x.id)})).s:'-');
o.left=arr((await O('GET',`/modules/${TM}/records?limit=20&q=${encodeURIComponent('QA HWA SUB')}`)).j?.data).length;ledger('CLEANUP 8 Dec Jam 9e370df9 repro tickets: '+JSON.stringify(o));return o;
