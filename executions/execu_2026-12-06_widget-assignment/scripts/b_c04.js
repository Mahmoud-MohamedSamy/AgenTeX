eval(fs.readFileSync(RUN+'/scripts/b-lib.js','utf8'));const o={};await sleep(60000);
const l=await convs('2026-12-07T08:2');const c=l.find(x=>/Visitor 20/.test(x.visitor_display_name));o.at60=c?{st:c.status,op:NAME(c.assigned_operator_id),q:c.in_queue_since,audit:await audit(c.conversation_id)}:'nf';o.ops=await opState();
const q=await ADM('GET','/salesiq/routing/queue/waiting',undefined,H);o.queue=JSON.stringify(arr(q.j?.data).map(x=>x.visitor_display_name)).slice(0,200);
ctl({'Dev Team 2':{accept:true}});await sleep(30000);const l2=await convs('2026-12-07T08:2');const c2=l2.find(x=>/Visitor 20/.test(x.visitor_display_name));o.afterAccept=c2?{st:c2.status,op:NAME(c2.assigned_operator_id),audit:await audit(c2.conversation_id)}:'nf';ctl({'Dev Team 2':{accept:false}});return o;
