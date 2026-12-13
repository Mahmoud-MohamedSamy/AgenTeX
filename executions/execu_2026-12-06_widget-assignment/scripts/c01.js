eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));
const t=await bySubj('QA HWA DIR T01 signed-in visitor');if(!t)return 'not found';
const a=await O('GET','/desk/tickets/'+t.id+'/activity');const acts=(arr(a.j?.data).length?arr(a.j.data):(a.j?.data?.items||[])).map(x=>(x.action||'')+' '+JSON.stringify(x.summary||x.details||'').replace(/[\w.+-]+@[\w.-]+/g,'<e>').slice(0,260));
const c=t.contact||t.contact_id;return {num:t.ticket_number,owner:NM(t.owner),dept:t.department==='19510fdc-91f3-4a7a-8888-153f1318b765'?'Tech':t.department,channel:t.channel,contactSet:!!c,acts};
