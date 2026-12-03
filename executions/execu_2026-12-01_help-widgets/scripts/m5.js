const WT=S('ndc-staging-owner');const t=JSON.parse(fs.readFileSync(RUN+'/out/r4-ticket.json','utf8'));
const r=await WT('POST',`/desk/tickets/${t.id}/replies`,{to:['mmohamed@anyware.software'],subject:'Re: QA HW mail check 3 Dec',body_html:'<p>QA HW 3 Dec: agent reply to check that the email reaches a real inbox (test, will be deleted).</p>'});
const at=new Date().toISOString();ledger('STG R4: agent reply on #'+t.num+' '+r.s+' at '+at);
await sleep(15000);const th=await WT('GET',`/desk/tickets/${t.id}/thread?limit=20`);const items=arr(th.j?.data);
return {reply:r.s+(r.s>=300?' '+r.t.slice(0,200):''),at,thread:th.s+' '+JSON.stringify(items.slice(0,4).map(x=>({k:x.kind||x.type,dir:x.direction,st:x.delivery_status||x.status||x.email_status,to:x.to}))).slice(0,500)};
