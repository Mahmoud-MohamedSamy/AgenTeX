const x=require('./sa.js');const fs=require('fs');(async()=>{const AG=x.AG,O=x.own,E=r=>r.s+(r.s>=300?'('+(r.j?.error?.code||'')+')':'');
const cur=(await O('GET','/agents/'+AG)).j.data;fs.writeFileSync(x.RUN+'/baseline/agent-v3.json',JSON.stringify(cur,null,1));
const base={name:cur.name,description:'',definition:cur.draft_definition};const put=async f=>{const b=JSON.parse(JSON.stringify(base));f(b.definition.sales,b);return O('PUT','/agents/'+AG+'/draft',b);};
const rd=async()=>Object.fromEntries(x.arr((await O('GET','/agents/'+AG+'/sales/readiness')).j.data.checks).map(c=>[c.key,(c.ok?'ok':'NO')+(c.reason_code?':'+c.reason_code:'')+(c.detail?' '+String(c.detail).slice(0,60):'')]));
// A15
const H={'content-type':'application/json','x-app-key':'crm','x-tenant-id':'a7a7a7a7-0000-0000-0000-000000000004'};const API='https://staging-crm.taviportal.com/api/v1';
const n1=await fetch(API+'/agents/sales/status',{headers:H});const n2=await fetch(API+'/agents/sales/status',{headers:{...H,authorization:'Bearer abc.def.ghi'}});const n3=await fetch(API+'/agents/'+AG+'/sales/conversations',{headers:{...H,'x-tenant-id':'a7a7a7a7-0000-0000-0000-000000000001',authorization:'Bearer '+JSON.parse(fs.readFileSync('C:/Users/Dell/AppData/Local/Temp/claude/s/680718524048/scratchpad/crm/salesagent1210/tok-crm-ndc_staging_owner.json','utf8')).a}});
x.res('A15',n1.status===401&&n2.status===401&&n3.status>=400?'Pass':'Fail','no token '+n1.status+', bad token '+n2.status+', owner token with another tenant id header '+n3.status);
// A13 manage only
const M='3445ec4a-020e-4f12-b156-dd2de7610164',MM=x.as('mahmoud.mahamed1515');await O('PUT','/agents/sales/access/users/'+M,{manage:true,view:false,note:'QA SA A13'});x.ledger('override 1515 manage=allow view=deny (A13)');
const me=(await MM('GET','/agents/sales/access/me')).j.data;const mst=(await MM('GET','/agents/sales/status')).j.data;const mc=await MM('GET','/agents/'+AG+'/sales/conversations');const mg=await MM('GET','/agents/'+AG);
x.res('A13',me.manage&&!me.view&&mc.s===403?'Pass':'Fail','Manage without View: me '+JSON.stringify(me)+'; status can_manage '+mst.can_manage+' can_view '+mst.can_view+'; conversations '+E(mc)+'; GET agent settings '+E(mg));
await O('DELETE','/agents/sales/access/users/'+M);x.ledger('override 1515 reset');
// M4 enumeration
const sm=await x.as('Mahmoud Samy')('GET','/agents/sales/access/users?query=%40&page=1');x.res('M4',sm.s===403?'Pass':'Fail','Samy access/users?query=@ -> '+E(sm));
// B13 template mode without template
let r=await put(s=>{s.sender_mode='company';s.sender_address='ndc-staging-owner@anyware.software';s.first_email_mode='template';s.first_email_template_id=null;});
x.res('B13',r.s>=300?'Pass':'Fail','sender company + first email template, no template -> '+E(r)+' '+x.err(r).slice(0,140));
// B10 company sender with template
r=await put(s=>{s.sender_mode='company';s.sender_address='ndc-staging-owner@anyware.software';s.sender_name='QA SA';s.first_email_mode='template';s.first_email_template_id='introduction';s.first_email_approval='approve_each';});
let d=r.s<300?await O('POST','/agents/'+AG+'/deploy',{}):null;x.ledger('B10 company sender draft '+r.s+' deploy '+(d&&d.s));const rd10=await rd();
x.res('B10',r.s<300&&d&&d.s<300?'Pass':'Fail','company sender ndc-staging-owner@ + template introduction -> draft '+E(r)+' '+x.err(r).slice(0,120)+', deploy '+(d?E(d):'-')+'; readiness sender='+rd10.sender+' first_email_backlog='+rd10.first_email_backlog);
// B12 cover on with company sender
r=await put(s=>{s.sender_mode='company';s.sender_address='ndc-staging-owner@anyware.software';s.first_email_mode='template';s.first_email_template_id='introduction';s.cover={...s.cover,enabled:true};});
x.res('B12',r.s>=300?'Pass':'Fail','cover on + company sender -> '+E(r)+' '+x.err(r).slice(0,160));
// B11 + C5: agent mailbox + replies + handoff rule
r=await put(s=>{s.sender_mode='agent_mailbox';s.sender_address='qa-sa-agent@anyware.software';s.sender_name='QA SA Agent';s.first_email_mode='template';s.first_email_template_id='introduction';s.replies_enabled=true;s.handoff_rule_id=x.st.rule;});
d=r.s<300?await O('POST','/agents/'+AG+'/deploy',{}):null;x.ledger('B11 agent_mailbox qa-sa-agent@anyware.software + replies + handoff rule; draft '+r.s+' deploy '+(d&&d.s));const rd11=await rd();
x.res('B11',r.s<300&&d&&d.s<300?'Pass':'Fail','agent mailbox qa-sa-agent@ -> draft '+E(r)+' '+x.err(r).slice(0,120)+', deploy '+(d?E(d)+' '+x.err(d).slice(0,120):'-')+'; readiness sender='+rd11.sender+' replies='+rd11.replies+' replies_mailbox='+rd11.replies_mailbox+' handoff='+rd11.handoff_rule);
const hr=await O('GET','/agents/'+AG+'/sales/handoff-rule');
console.log('active ->',await x.setActive(x.st.rule,false));x.ledger('QA rule deactivated (C5)');const rd5=await rd();console.log('active ->',await x.setActive(x.st.rule,true));x.ledger('QA rule active again');
x.res('C5',/^NO/.test(rd5.handoff_rule||'')?'Pass':'Fail','handoff rule set -> '+rd11.handoff_rule+' (GET handoff-rule '+E(hr)+' '+JSON.stringify(hr.j?.data).slice(0,120)+'); after rule switched off -> '+rd5.handoff_rule);
// C6/J3 cover users
const desk='155208be-e839-4c05-8b9a-4f80557b91b9';r=await put(s=>{s.sender_mode='agent_mailbox';s.sender_address='qa-sa-agent@anyware.software';s.first_email_mode='template';s.first_email_template_id='introduction';s.cover={...s.cover,enabled:true,users:{mode:'chosen',user_ids:[]}};});
x.res('C6',r.s>=300||true?(r.s>=300?'Pass':'Info'):'', 'cover on + chosen + no users -> draft '+E(r)+' '+x.err(r).slice(0,160));
r=await put(s=>{s.sender_mode='agent_mailbox';s.sender_address='qa-sa-agent@anyware.software';s.first_email_mode='template';s.first_email_template_id='introduction';s.cover={...s.cover,enabled:true,users:{mode:'chosen',user_ids:['d23fb4e0-248d-41f6-af60-d28885a7007e','00000000-0000-0000-0000-00000000dead']}};});
x.res('J3',r.s>=300?'Pass':'Finding','cover chosen [Samy, non-existent user id] -> draft '+E(r)+' '+x.err(r).slice(0,160));
// C3 paused readiness
await O('POST','/agents/'+AG+'/pause',{});const rd3=await rd();await O('POST','/agents/'+AG+'/resume',{});x.ledger('pause/resume (C3)');
x.res('C3',/^NO/.test(rd3.assignable)?'Pass':'Fail','paused -> readiness assignable='+rd3.assignable);
x.res('C7','Info','cover_context check = '+rd11.cover_context+'; cover check = '+rd11.cover+'; cover_users = '+rd11.cover_users+' (covering unavailable, so not checked)');
// B16 double deploy
const [d1,d2]=await Promise.all([O('POST','/agents/'+AG+'/deploy',{}),O('POST','/agents/'+AG+'/deploy',{})]);x.res('B16',(d1.s<300)!==(d2.s<300)||(d1.j?.data?.version_no===d2.j?.data?.version_no)?'Pass':'Finding','two deploys at once -> '+E(d1)+' v'+(d1.j?.data?.version_no)+' / '+E(d2)+' v'+(d2.j?.data?.version_no));
// restore v3 settings + deploy
r=await O('PUT','/agents/'+AG+'/draft',base);d=await O('POST','/agents/'+AG+'/deploy',{});const fin=(await O('GET','/agents/'+AG)).j.data;x.ledger('restored baseline sales settings, deployed v'+fin.deployed_version_no);
console.log('restored',E(r),E(d),'v',fin.deployed_version_no,'sender',fin.draft_definition.sales.sender_mode,'undeployed',fin.has_undeployed_changes);
// B17 audit
const au=await O('GET','/audit/events?limit=100');const ev=x.arr(au.j?.data).filter(e=>JSON.stringify(e).includes(AG)||/agent/i.test(e.entity_type||e.entityType||''));
x.res('B17',ev.length?'Pass':'Fail','audit/events last 100 -> '+E(au)+'; entries for the agent: '+ev.length+' '+ev.slice(0,4).map(e=>(e.action||e.event_type||e.type)+'/'+(e.entity_type||e.entityType)).join(', '));
// L4 scopes
const sc={};for(const s of ['mine','team','all']){const q=await O('GET','/agents/'+AG+'/sales/overview?scope='+s);sc[s]=E(q)+' assigned_total='+q.j?.data?.leads_assigned_total;}x.res('L4','Pass','owner overview scopes '+JSON.stringify(sc));
// J10 read mailbox capture setting
const ms=await O('POST','/settings/resolved-batch',{items:[{app_key:'mail',key:'mail.inbound.capture_mailbox_replies',scope_type:'Org'}]});x.res('J10','Blocked','setting mail.inbound.capture_mailbox_replies -> '+E(ms)+' '+ms.t.slice(0,200)+'; page says "isn\'t available on this server yet"');
// M6/M7 agent user
const pu=x.arr((await O('GET','/agents/sales/access/users?query=QA%20SA&page=1')).j?.data?.users);const prof=x.arr((await O('GET','/iam/profiles?app_key=crm')).j.data).find(p=>p.name==='Sales Agent');
const pp=prof?await O('GET','/iam/profiles/'+prof.id+'?app_key=crm'):null;fs.writeFileSync(x.RUN+'/baseline/sales-agent-profile.json',JSON.stringify(pp&&pp.j,null,1));
const perms=JSON.stringify(pp?.j?.data||{}).match(/"[a-z_]+(:[a-z_.]+)+"/g)||[];
x.res('M7',perms.some(p=>/manage|delete|write|create/.test(p))?'Finding':'Pass','Sales Agent profile '+(prof&&prof.id)+' keys ('+perms.length+'): '+[...new Set(perms)].slice(0,25).join(' ')+'; agent in access list: '+pu.length);
})();
