const R=require('./run.js');const {U,ids,ST,save,rec,led,err,sleep,LEADS,recalcIdle,arr}=R;const {mkRule,delRule,getRule}=require('./rules.js');
(async()=>{
// L3 type confusion
const base={name:'QA SR L3',rule_type:'owner',source:{kind:'org_unit',id:ids.OU.sales},target:{kind:'org_unit',id:ids.OU.hr},access_level:'read',is_active:true,superiors_allowed:false};
for(const [n,b] of [['access number',{...base,access_level:1}],['target string',{...base,target:'hr'}],['is_active "yes"',{...base,is_active:'yes'}]]){await recalcIdle();const r=await U.ADM('POST','/modules/'+LEADS+'/sharing-rules',b);if(r.j&&r.j.data&&r.j.data.id){ST.rules['QA SR L3']=r.j.data.id;save();led('rule QA SR L3 '+r.j.data.id);await delRule('QA SR L3');}rec('L3 '+n,r.s===400?'Pass':'Fail','-> '+r.s+' '+err(r).slice(0,100));}
const gm=await U.ADM('POST','/iam/groups',{name:'QA SR L3 G',members:'all'});rec('L3 members string',gm.s===400?'Pass':'Fail','group members as a string -> '+gm.s+' '+err(gm).slice(0,100));
// L4 mass assignment
const r=await mkRule({...base,name:'QA SR L4',created_by:{id:ids.S},row_version:99,tenant_id:'a7a7a7a7-0000-0000-0000-000000000003',id:'00000000-0000-4000-8000-000000000001'});const g=r.id&&await getRule(r.id);
rec('L4',r.s===201&&g.created_by.id===ids.owner&&g.id!=='00000000-0000-4000-8000-000000000001'?'Pass':'Fail','Extra keys created_by/row_version/tenant_id/id -> '+r.s+'; stored created_by is owner: '+(g&&g.created_by.id===ids.owner)+', id ignored: '+(g&&g.id!=='00000000-0000-4000-8000-000000000001')+', row_version '+(g&&g.row_version));
if(r.id)await delRule('QA SR L4');
// L5 XSS in rule description + group description
const x=await mkRule({...base,name:'QA SR L5',description:'<img src=x onerror=alert(1)>'});const gx=x.id&&await getRule(x.id);rec('L5 api','Info','Rule description with HTML stored as text: '+JSON.stringify(gx&&gx.description)+' (screen rendering checked in UI smoke)');if(x.id)await delRule('QA SR L5');
})();
