const s=S('ndc-staging-owner');const o={};const B='973f5d41-3175-5c1f-b5ed-fc888a60a430';
const b=(await s('GET','/salesiq/zobots/'+B)).j.data;o.before={status:b.status,enabled:b.enabled,unpub:b.has_unpublished_changes,ver:b.current_published_version_id};
let r=await s('PUT',`/salesiq/zobots/${B}/config`,{...b.config});o.cfg=r.s+' '+(r.s>=300?r.t.slice(0,200):'');
r=await s('POST',`/salesiq/zobots/${B}/publish`,{});o.pub=r.s+' '+(r.s>=300?r.t.slice(0,200):'');
if(r.s>=300){const su=await s('POST','/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/assistant/setup',{department_id:'1c06bdfa-f06a-46f1-9d97-41c2cfa3467b'});o.setup=su.s+' '+JSON.stringify(su.j?.data?.rows?.filter(x=>!x.ok))+' '+(su.s>=300?su.t.slice(0,300):'')}
const b2=(await s('GET','/salesiq/zobots/'+B)).j.data;o.after={status:b2.status,enabled:b2.enabled};const all=arr((await s('GET','/salesiq/zobots')).j?.data).filter(x=>/QA RT/.test(x.name)).map(x=>x.id+' '+x.name+' '+x.status);o.qaBots=all;
ledger(`STG: QA bot restore attempt → ${JSON.stringify(o.after)} bots=${JSON.stringify(all)}`);return o;
