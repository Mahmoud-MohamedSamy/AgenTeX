(async()=>{const {A,M,S,ids,ST,save,rec,led,X,SM,mkGroup,mkLead,getLead,LEADS,waitFor,arr,err,sleep}=require('./lib2.js');const g=ST.gP2;
async function mkAP(key,name,prefix,mode){if(ST[key])return ST[key];const r=await A('POST','/workflow/approval-processes',{name,description:'QA SR',moduleId:LEADS,executeOnCreate:true,executeOnEdit:false,followsPreviousStage:false,isActive:true,admins:{adminUserIds:[ids.owner],adminRoleIds:[],allowEdit:false,editScope:'all_fields',notifyOriginalApproversEmail:false,notifyOriginalApproversInApp:false},
 rules:[{criteria:SM('first_name','StartsWith',prefix),levels:[{approver:{kind:'user_group',values:[g],mode}}]}]});const id=r.j&&r.j.data&&r.j.data.id;rec('AP create process, group approver mode '+mode,id?'Pass':'Fail',r.s+' '+err(r).slice(0,300));if(id){ST[key]=id;save();led('- approval process '+name+' '+id);}return id;}
const st=async id=>(await A('GET','/workflow/approvals/records/'+LEADS+'/'+id)).j.data||{};
const p1=await mkAP('ap1','QA SR AP group anyone','QA SR AP1','anyone');const p2=await mkAP('ap2','QA SR AP group everyone','QA SR AP2','everyone');
if(p1){const d=(await A('GET','/workflow/approval-processes/'+p1)).j.data;rec('AP stored approver','info',X(JSON.stringify(d.rules[0].levels[0].approver)));}
// anyone
const r1=await mkLead(A,'QA SR AP1 a');const s1=await waitFor(async()=>{const s=await st(r1.id);return s.instanceId?s:null;},90);
rec('AP1 record enters approval',s1?'Pass':'Fail',X(JSON.stringify(s1||{})).slice(0,300));if(!s1)return;
for(const [l,c] of [['M',M],['S',S],['owner',A]]){const q=await c('GET','/workflow/approvals/me');const has=JSON.stringify(q.j).includes(s1.instanceId)||JSON.stringify(q.j).includes(r1.id);rec('AP1 in my approvals: '+l,l==='owner'?(has?'Info':'Pass'):(has?'Pass':'Fail'),q.s+' has='+has);}
let a=await M('POST','/workflow/approvals/'+s1.instanceId+'/approve',{comment:'QA SR ok'});rec('AP1 M (group member) approves',a.s<300?'Pass':'Fail',a.s+' '+err(a).slice(0,200));
await sleep(4000);let s=await st(r1.id);rec('AP1 anyone: one approval completes',/approved/i.test(JSON.stringify(s))?'Pass':'Fail',X(JSON.stringify(s)).slice(0,300));
// non-member cannot approve: owner is admin; use a group without S? S is member. skip
// everyone
const r2=await mkLead(A,'QA SR AP2 a');const s2=await waitFor(async()=>{const s=await st(r2.id);return s.instanceId?s:null;},90);rec('AP2 record enters approval',s2?'Pass':'Fail','');if(!s2)return;
a=await M('POST','/workflow/approvals/'+s2.instanceId+'/approve',{comment:'QA SR ok M'});await sleep(4000);s=await st(r2.id);
rec('AP2 everyone: after M only, still pending',a.s<300&&!/"approved"/i.test(JSON.stringify(s))?'Pass':'Fail','approve '+a.s+' '+err(a).slice(0,150)+' state '+X(JSON.stringify(s)).slice(0,300));
a=await S('POST','/workflow/approvals/'+s2.instanceId+'/approve',{comment:'QA SR ok S'});await sleep(4000);s=await st(r2.id);
rec('AP2 everyone: after S too, approved',a.s<300&&/approved/i.test(JSON.stringify(s))?'Pass':'Fail','approve '+a.s+' '+err(a).slice(0,200)+' state '+X(JSON.stringify(s)).slice(0,300));
const u=await A('GET','/iam/groups/'+g+'/usages');rec('AP usages lists approval processes',/QA SR AP group/.test(u.t)?'Pass':'Fail',X(JSON.stringify((u.j.data.usages||[]).map(x=>x.type+':'+x.name))));
})().catch(e=>console.error('ERR',e.stack));
