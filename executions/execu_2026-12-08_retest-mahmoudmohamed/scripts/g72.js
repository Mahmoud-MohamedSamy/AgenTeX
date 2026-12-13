const s=S('ndc-staging-owner');const o={};const B='973f5d41-3175-5c1f-b5ed-fc888a60a430';
let r=await s('POST',`/salesiq/zobots/${B}/enable`,{});o.enable=r.s+' '+(r.s>=300?r.t.slice(0,250):'');
let b=(await s('GET','/salesiq/zobots/'+B)).j.data;o.mid={status:b.status,enabled:b.enabled};
if(b.status!=='published'){r=await s('POST',`/salesiq/zobots/${B}/publish`,{});o.pub=r.s+' '+(r.s>=300?r.t.slice(0,250):'')}
b=(await s('GET','/salesiq/zobots/'+B)).j.data;o.after={status:b.status,enabled:b.enabled};
const su=await s('POST','/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/assistant/setup',{department_id:'1c06bdfa-f06a-46f1-9d97-41c2cfa3467b'});o.setup=su.s+' '+JSON.stringify(su.j?.data?.rows?.filter(x=>!x.ok)||su.t.slice(0,200));
ledger('STG: QA bot enable/publish → '+JSON.stringify(o.after)+' setup '+su.s);return o;
