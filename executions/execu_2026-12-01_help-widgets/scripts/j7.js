const WT=S('ndc-staging-owner');const o={};const TECH='19510fdc-91f3-4a7a-8888-153f1318b765';const enc=v=>({kind:'string',value:String(v)});
const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const T=mods.find(m=>m.moduleKey==='desk_tickets').id;
const ls=arr((await WT('GET',`/modules/${T}/layouts`)).j?.data?.layouts||(await WT('GET',`/modules/${T}/layouts`)).j?.data);
for(const L of ls){const r=await WT('POST',`/modules/${T}/records`,{data:[['subject','QA HW WT own widget ctl (Desk API)'],['department',TECH],['email','qa.hw.wtctl@example.com'],['channel','web'],['status','Open']].map(([field,v])=>({field,value:enc(v)})),layout_id:L.id});if(r.s<300){o.created='layout '+L.name;ledger('STG: control ticket "QA HW WT own widget ctl (Desk API)" in Tech');break}}
await sleep(7000);o.J3ctl=arr((await WT('GET',`/modules/${T}/records?limit=10&q=QA%20HW%20WT%20own`)).j?.data).map(flat).slice(0,2).map(f=>(f.ticket_number||'?')+' '+f.subject+' src='+f.source+' → '+(f.owner==='3445ec4a-020e-4f12-b156-dd2de7610164'?'AGW (QA rule agent)':(f.owner||'unassigned')));
return o;
