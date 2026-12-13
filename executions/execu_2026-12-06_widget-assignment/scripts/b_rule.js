// env: ACT=create|delete|toggle|list ; TITLE TARGET ALG OPS(comma names) VAL ID ACTIVE
eval(fs.readFileSync(RUN+'/scripts/b-lib.js','utf8'));const E=process.env;
if(E.ACT==='list')return arr((await ADM('GET','/salesiq/settings/chat-routing',undefined,H)).j?.data).filter(r=>r.brand_id===ST.brand).map(r=>[r.id,r.title,r.order,r.is_active,r.routing_target,r.routing_algorithm].join(' | '));
if(E.ACT==='delete'){const r=await ADM('DELETE',`/salesiq/settings/chat-routing/${E.ID}`,undefined,H);if(r.s<300)ledger(`LANE B: chat routing rule ${E.ID} deleted`);return r.s}
if(E.ACT==='toggle'){const r=await ADM('PATCH',`/salesiq/settings/chat-routing/${E.ID}/toggle`,{},H);return r.s+' '+(r.s>=300?r.t.slice(0,300):JSON.stringify(r.j?.data?.is_active))}
const body={title:E.TITLE,brand_id:ST.brand,is_active:true,conditions:[{order:0,field:'VISITOR_QUESTION',operator:'STARTS_WITH',value:E.VAL,connector:null}],routing_target:E.TARGET,routing_algorithm:E.ALG==='none'?'':(E.ALG||'ROUND_ROBIN'),operator_user_ids:(E.OPS?E.OPS.split(','):[]).map(n=>IDS[n]),target_department_ids:E.TARGET==='DEPARTMENT'?[ST.dept]:[]};
const r=await ADM('POST','/salesiq/settings/chat-routing',body,H);if(r.s<300)ledger(`LANE B: chat routing rule "${E.TITLE}" ${r.j.data.id} (QA HWA Brand) — DELETE at cleanup`);return r.s+' '+(r.s<300?r.j.data.id+' order='+r.j.data.order:r.t.slice(0,400));
