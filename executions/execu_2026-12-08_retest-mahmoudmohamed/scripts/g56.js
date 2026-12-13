const s=S('ndc-staging-owner');const o={};const st=r=>r.s+' '+(r.s>=300?r.t.slice(0,300):'');
const a=await s('GET','/salesiq/articles?page=1&page_size=50&q=QA%20RT');o.raw=a.s+' '+JSON.stringify(a.j?.data).slice(0,600);
const items=arr(a.j?.data?.articles||a.j?.data?.items||a.j?.data);const it=items.find(x=>/QA RT 3191/.test(x.title));
if(it){o.it={id:it.id,status:it.status};ledger(`STG: chat (salesiq) article synced "${it.title}" ${it.id} — goes with the Desk article (withdraw/delete)`);
 if(it.status!=='published'){const p=await s('POST',`/salesiq/articles/${it.id}/publish`,{});o.pub=st(p)}
 const su=await s('POST','/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/assistant/setup',{department_id:'1c06bdfa-f06a-46f1-9d97-41c2cfa3467b'});o.setupRows=su.j?.data?.rows?.map(x=>x.key+':'+(x.ok?'ok':x.reason))}
return o;
