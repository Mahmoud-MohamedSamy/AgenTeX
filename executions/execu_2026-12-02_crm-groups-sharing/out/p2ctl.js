(async()=>{const {A,ids,ST,save,rec,led,X,SM,mkGroup,mkLead,LEADS,waitFor,arr,err,sleep}=require('./lib2.js');
const st=async id=>(await A('GET','/workflow/approvals/records/'+LEADS+'/'+id)).j.data||{};
const aps=async id=>{const r=await A('GET','/modules/'+LEADS+'/records/'+id);const f=(r.j.data.data||[]).find(f=>f.field==='approval_status');return f&&f.value&&f.value.value;};
const adm={adminUserIds:[ids.owner],adminRoleIds:[],allowEdit:false,editScope:'all_fields',notifyOriginalApproversEmail:false,notifyOriginalApproversInApp:false};
const g=await mkGroup('gCtl','QA SR G Ctl',[{kind:'user',id:ids.owner}]);
const res={};
for(const [k,appr] of [['user',{kind:'users',values:[ids.owner],mode:'anyone'}],['group',{kind:'user_group',values:[g],mode:'anyone'}]]){
 const p=await A('POST','/workflow/approval-processes',{name:'QA SR AP ctl '+k,description:'QA SR',moduleId:LEADS,executeOnCreate:true,executeOnEdit:false,followsPreviousStage:false,isActive:true,admins:adm,rules:[{criteria:SM('first_name','StartsWith','QA SR CTL '+k),levels:[{approver:appr}]}]});
 const pid=p.j.data.id;led('- approval process ctl '+k+' '+pid);const l=await mkLead(A,'QA SR CTL '+k);const s=await waitFor(async()=>{const s=await st(l.id);return s.instanceId?s:null;},90);
 const a=await A('POST','/workflow/approvals/'+s.instanceId+'/approve',{comment:'QA SR'});await sleep(6000);const s2=await st(l.id);const v=await aps(l.id);const d=await A('DELETE','/modules/'+LEADS+'/records/'+l.id);
 res[k]={approve:a.s,state:s2.state,field:v,del:d.s};led('  ctl '+k+' '+JSON.stringify(res[k]));
 await A('DELETE','/workflow/approval-processes/'+pid);}
const bad=r=>r.state==='approved'&&r.field!=='approved';
rec('AP7 after final approval the record keeps "pending approval" and stays locked',bad(res.group)?(bad(res.user)?'Fail':'Fail'):'Pass','group approver '+JSON.stringify(res.group)+' | user approver (control) '+JSON.stringify(res.user)+(bad(res.group)&&bad(res.user)?' → not group-specific':bad(res.group)?' → group-specific':''));
console.log(JSON.stringify(res));
const id=ST.leads['QA SR AP3 a'];console.log('AP3 field now',await aps(id));
})().catch(e=>console.error('ERR',e.stack));
