const M=made.orph;made.r3182=made.r3182||{};const own='97be04b6-0a08-4883-aa51-e1650b11cab7';
const crit={kind:'StringMatch',field:'name',operator:'StartsWith',stringValue:'QA RT29'};
const tries={
 wf:['/workflow/rules',{moduleId:M,appKey:'crm',name:'QA RT29 Orphan WF',trigger:{kind:'RecordCreated'},criteria:crit,mode:'Recurring',isActive:true,actions:[{type:'FieldUpdate',order:0,delaySeconds:0,fieldUpdates:{name:{kind:'string',stringValue:'QA RT29 wf'}}}]}],
 ar:['/workflow/assignment-rules',{moduleId:M,name:'QA RT29 Orphan AR',priority:99,allowedChannels:['Api'],fallback:{kind:'DefaultUser',userId:own},entries:[{condition:crit,target:{kind:'Category',members:[{userId:own,order:0,kind:'User'}]},availability:{requireOnline:false,requireOnShift:false}}],isActive:true}],
 act:['/workflow/actions',{moduleId:M,appKey:'crm',type:'FieldUpdate',name:'QA RT29 Orphan Action',isActive:true,action:{type:'FieldUpdate',order:0,delaySeconds:0,fieldUpdates:{name:{kind:'string',stringValue:'QA RT29 act'}}}}],
 rp:['/workflow/review-processes',{moduleId:M,layoutId:made.orphLayout,name:'QA RT29 Orphan RP',criteria:crit,channels:['manual'],isActive:true,fields:[{fieldApiName:'name',datatypeKey:'single_line',label:'Name'}],rules:[{name:'Rule 1',criteria:null,reviewers:[{kind:'record_owner',values:[]}],strategy:'broadcast',isFallback:true}],notifications:{onSubmission:false,onReviewCompletion:false,onRejection:false},retentionDays:90}],
};
for(const [k,[p,b]] of Object.entries(tries)){if(made.r3182[k])continue;const r=await api('crm','POST',p,b);log(k,E(r).slice(0,500));if(r.s<300){made.r3182[k]=r.j.data.id;keep();led(`CRM ${k} ${b.name} ${r.j.data.id}`);}}
// approval process: read one full to clone
const a=await api('crm','GET','/workflow/approval-processes/51fcaaf4-ca80-4592-aa9a-2965cfa096a2');log('ap full',JSON.stringify(a.j?.data).slice(0,2500));
