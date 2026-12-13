(async()=>{const {A,M,S,ids,ST,save,rec,led,X,SM,mkGroup,mkLead,LEADS,waitFor,arr,err,sleep}=require('./lib2.js');
const g=await mkGroup('gP2','QA SR G P2',[{kind:'user',id:ids.m1515},{kind:'user',id:ids.samy}]);
let r=await A('POST','/workflow/rules',{moduleId:LEADS,appKey:'crm',mode:'Recurring',isActive:true,name:'QA SR WF group mail',criteria:SM('first_name','StartsWith','QA SR WF'),
 trigger:{kind:'RecordCreated',fieldName:null,fieldNames:null,fieldMatch:null,dateFieldName:null,offsetSeconds:null,offsetMode:null},
 actions:[{type:'Email',order:0,delaySeconds:0,emailRecipients:[{kind:'UserGroup',value:g}],emailSubject:'QA SR group mail',emailBody:'QA SR group mail body'}]});
const wid=r.j&&r.j.data&&r.j.data.id;rec('W1 create workflow with group email recipient',wid?'Pass':'Fail',r.s+' '+err(r));if(!wid)return;ST.wf1=wid;save();led('- wf rule '+wid);
const gw=(await A('GET','/workflow/rules/'+wid)).j.data;rec('W1b recipient stored as group',/UserGroup/.test(JSON.stringify(gw.actions))?'Pass':'Fail',X(JSON.stringify(gw.actions[0].emailRecipients)));
const c=await mkLead(A,'QA SR WF 1');if(!c.id){rec('W1c lead','Fail',c.s+' '+c.e);return;}
const ex=await waitFor(async()=>{const e=arr((await A('GET','/workflow/executions?recordId='+c.id+'&limit=50')).j.data).filter(e=>e.ruleId===wid);return e.length&&e[0].outcome&&!/pending|running|queued/i.test(e[0].outcome)?e:null;},120);
rec('W1c workflow ran on record create',ex&&/succe|complet|executed/i.test(ex[0].outcome)?'Pass':'Fail',X(JSON.stringify((ex||[]).map(e=>({out:e.outcome,err:e.error||e.errorMessage})))));
if(ex){const d=await A('GET','/workflow/executions/'+ex[0].id);const t=X(d.t);const m=t.match(/.{0,200}(recipient|to_addresses|resolved|email).{0,400}/i);rec('W1d execution detail (recipients)','info',(m?m[0]:t).slice(0,700));}
const u=await A('GET','/iam/groups/'+g+'/usages');rec('W3 usages lists workflow',/QA SR WF group mail/.test(u.t)?'Pass':'Fail',X(u.t).slice(0,500));
const d=await A('DELETE','/iam/groups/'+g);rec('W4 delete group used by workflow refused',d.s===409?'Pass':'Fail',d.s+' '+err(d).slice(0,300));
})().catch(e=>console.error('ERR',e.stack));
