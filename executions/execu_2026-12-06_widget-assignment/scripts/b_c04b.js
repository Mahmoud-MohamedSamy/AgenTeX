eval(fs.readFileSync(RUN+'/scripts/b-lib.js','utf8'));const o={};await sleep(55000);
const g=async()=>{const l=await convs('2026-12-07T08:2');const c=l.find(x=>/Visitor 21/.test(x.visitor_display_name));return c?{id:c.conversation_id.slice(0,8),st:c.status,op:NAME(c.assigned_operator_id),audit:await audit(c.conversation_id)}:'nf'};
o.before=await g();ctl({'Dev Team 2':{accept:true}});await sleep(30000);o.after=await g();ctl({'Dev Team 2':{accept:false}});o.ops=await opState();return o;
