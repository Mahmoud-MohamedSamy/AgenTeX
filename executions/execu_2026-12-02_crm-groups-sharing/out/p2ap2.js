(async()=>{const {A,M,ids,ST,save,rec,led,X,SM,mkGroup,mkLead,LEADS,waitFor,arr,err,sleep}=require('./lib2.js');
const g=await mkGroup('gOM','QA SR G Owner M',[{kind:'user',id:ids.owner},{kind:'user',id:ids.m1515}]);
const st=async id=>(await A('GET','/workflow/approvals/records/'+LEADS+'/'+id)).j.data||{};
async function mkAP(key,name,prefix,mode){if(ST[key])return ST[key];const r=await A('POST','/workflow/approval-processes',{name,description:'QA SR',moduleId:LEADS,executeOnCreate:true,executeOnEdit:false,followsPreviousStage:false,isActive:true,admins:{adminUserIds:[ids.owner],adminRoleIds:[],allowEdit:false,editScope:'all_fields',notifyOriginalApproversEmail:false,notifyOriginalApproversInApp:false},
 rules:[{criteria:SM('first_name','StartsWith',prefix),levels:[{approver:{kind:'user_group',values:[g],mode}}]}]});const id=r.j&&r.j.data&&r.j.data.id;rec('AP create process, group approver mode '+mode,id?'Pass':'Fail',r.s+' '+err(r).slice(0,300));if(id){ST[key]=id;save();led('- approval process '+name+' '+id);}return id;}
await mkAP('ap3','QA SR AP group owner anyone','QA SR AP3','anyone');await mkAP('ap4','QA SR AP group everyone parallel','QA SR AP4','everyone_parallel');
// turn off ap1 (group with M,S) to avoid noise: it only matches QA SR AP1 anyway
const r3=await mkLead(A,'QA SR AP3 a');const s3=await waitFor(async()=>{const s=await st(r3.id);return s.instanceId?s:null;},90);
const q=await A('GET','/workflow/approvals/me');rec('AP3 in owner\'s My approvals (member of group)',JSON.stringify(q.j).includes(s3.instanceId)||JSON.stringify(q.j).includes(r3.id)?'Pass':'Fail',q.s);
let a=await A('POST','/workflow/approvals/'+s3.instanceId+'/approve',{comment:'QA SR ok'});await sleep(4000);let s=await st(r3.id);
rec('AP3 anyone: one member approves → approved',a.s<300&&s.state==='approved'?'Pass':'Fail','approve '+a.s+' '+err(a).slice(0,150)+' state='+s.state);
const r4=await mkLead(A,'QA SR AP4 a');const s4=await waitFor(async()=>{const s=await st(r4.id);return s.instanceId?s:null;},90);
rec('AP4 everyone_parallel approvers','info','mode='+s4.currentApprovalMode+' required='+(s4.currentRequiredApprovers||[]).length+' approvers='+(s4.currentApprovers||[]).length);
a=await A('POST','/workflow/approvals/'+s4.instanceId+'/approve',{comment:'QA SR ok'});await sleep(4000);s=await st(r4.id);
rec('AP4 everyone: one of two approves → still pending',a.s<300&&s.state==='pending_approval'?'Pass':'Fail','approve '+a.s+' '+err(a).slice(0,150)+' state='+s.state+' approvedBy='+(s.currentApprovedBy||[]).length);
const u=await A('GET','/iam/groups/'+g+'/usages');rec('AP5 usages lists approval process',/QA SR AP group/.test(u.t)?'Pass':'Fail',X(JSON.stringify((u.j.data.usages||[]).map(x=>x.type+':'+x.name+':'+x.blocking))));
const d=await A('DELETE','/iam/groups/'+g);rec('AP6 delete group used by approval refused',d.s===409?'Pass':'Fail',d.s+' '+err(d).slice(0,200));
})().catch(e=>console.error('ERR',e.stack));
