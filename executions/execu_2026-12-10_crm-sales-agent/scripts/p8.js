const x=require('./sa.js');(async()=>{const S='d23fb4e0-248d-41f6-af60-d28885a7007e',P=x.st.principal;
const setTarget=async u=>{const r=await x.getRule(x.st.rule);r.entries[0].target.members=[{userId:u,order:0,kind:'User'}];const p=await x.own('PATCH','/workflow/assignment-rules/'+x.st.rule,r);return p.s+' '+x.err(p);};
console.log('target S',await setTarget(S));x.ledger('rule target -> Mahmoud Samy (control)');
const r=await x.imp(['QA SA D2 ctl1'],{rule:x.st.rule});console.log('import',JSON.stringify(r));await x.sleep(8000);
const L=await x.findLeads('QA SA D2 ctl1');for(const z of L){x.ledger('lead '+z.name+' '+z.id);x.st.leads.push(z.id);const o=await x.ownerOf(z.id);console.log('ctl owner',o===S?'SAMY':o);
 const ex=await x.own('GET','/workflow/executions?recordId='+z.id+'&limit=20');console.log('  exec',JSON.stringify(x.arr(ex.j?.data).map(q=>[q.originName,q.outcome,q.triggerKind])));}
x.save();console.log('target agent',await setTarget(P));x.ledger('rule target -> agent again');
const sess=await x.own('GET',`/modules/${x.L}/import/9f299261-3327-404d-acdb-fbd420443ae7`);console.log('first import session',JSON.stringify(sess.j?.data).slice(0,900));
})();
