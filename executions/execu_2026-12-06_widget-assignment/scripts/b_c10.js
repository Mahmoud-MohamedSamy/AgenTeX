eval(fs.readFileSync(RUN+'/scripts/b-lib.js','utf8'));const o={};await sleep(75000);
const l=await convs();const v5=l.find(c=>c.visitor_display_name==='QA HWA Visitor 5');o.beforeClose=v5?{st:v5.status,op:NAME(v5.assigned_operator_id),audit:await audit(v5.conversation_id)}:'not found';o.ops1=await opState();
const q=await ADM('GET','/salesiq/routing/queue/waiting',undefined,H);o.queue=q.s+' '+JSON.stringify(arr(q.j?.data).map(x=>x.visitor_display_name||x.conversation_id)).slice(0,200);
o.close=(await ADM('POST','/salesiq/conversations/c343139b-f3da-41da-85e8-6f95487925f0/close',{},H)).s;await sleep(25000);
const l2=await convs();const v=l2.find(c=>c.visitor_display_name==='QA HWA Visitor 5');o.afterClose=v?{st:v.status,op:NAME(v.assigned_operator_id),audit:await audit(v.conversation_id)}:'nf';o.ops2=await opState();return o;
