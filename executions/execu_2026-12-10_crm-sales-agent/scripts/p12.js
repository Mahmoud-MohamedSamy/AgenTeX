const x=require('./sa.js');(async()=>{const AG=x.AG,O=x.own,E=r=>r.s+' '+x.err(r);
// K1/K2 pause resume
let r=await O('POST','/agents/'+AG+'/pause',{});const s1=(await O('GET','/agents/sales/status')).j.data;x.ledger('agent paused (K1)');
const ov=(await O('GET','/agents/'+AG+'/sales/overview')).j.data;
r=await O('POST','/agents/'+AG+'/resume',{});const s2=(await O('GET','/agents/sales/status')).j.data;x.ledger('agent resumed (K2)');
const acts=x.arr((await O('GET','/agents/'+AG+'/sales/activities')).j.data.activities).map(z=>z.type+'/'+z.origin);
x.res('K1',s1.paused?'Pass':'Fail','POST pause -> status.paused='+s1.paused+'; overview.paused='+ov.paused);
x.res('K2',!s2.paused&&acts.includes('agent_paused/manual')&&acts.includes('agent_resumed/manual')?'Pass':'Fail','resume '+E(r)+' paused='+s2.paused+'; activity types '+acts.join(','));
// B5 API validation on draft (PUT draft) — build body from current draft
const cur=(await O('GET','/agents/'+AG)).j.data;const base={name:cur.name,description:'',definition:cur.draft_definition};
const tries={leads_m1:{max_new_leads_per_day:-1},leads_1001:{max_new_leads_per_day:1001},open_5001:{max_open_conversations:5001},emails_501:{max_emails_per_day:501},delay_1441:{first_email_delay_minutes:1441},cover_h0:{cover:{...cur.draft_definition.sales.cover,after_hours:0}},cover_h73:{cover:{...cur.draft_definition.sales.cover,after_hours:73}},cover_r11:{cover:{...cur.draft_definition.sales.cover,max_replies:11}},fu_desc:{follow_ups:{after_days:[5,2]}},fu_31:{follow_ups:{after_days:[31]}},leads_str:{max_new_leads_per_day:'5a'},wh_bad:{working_hours:{days:['mon'],start:'17:00',end:'09:00'}},sender_bad:{sender_mode:'company',sender_address:'not-an-email'},lang_xx:{default_language:'xx'},close_0:{close_after_days:0},close_366:{close_after_days:366},cover_company:{sender_mode:'company',sender_address:'sales@anyware.software',cover:{...cur.draft_definition.sales.cover,enabled:true}}};
const out=[];for(const [k,v] of Object.entries(tries)){const b=JSON.parse(JSON.stringify(base));Object.assign(b.definition.sales,v);const p=await O('PUT','/agents/'+AG+'/draft',b);out.push(k+'='+p.s+(p.s>=300?'('+(p.j?.error?.code||'')+')':''));}
// restore draft to deployed definition
const rs=await O('PUT','/agents/'+AG+'/draft',base);const after=(await O('GET','/agents/'+AG)).j.data;x.ledger('draft PUT x'+out.length+' for B5, restored');
const accepted=out.filter(z=>/=2\d\d/.test(z));x.res('B5',accepted.length?'Fail':'Pass','PUT /agents/{id}/draft with invalid sales values: '+out.join(' ')+' | restore '+rs.s+' undeployed='+after.has_undeployed_changes);
console.log(JSON.stringify(out));})();
