const R=require('./run.js');const {U,ids,ST,save,rec,led,err,sleep,LEADS,recalcIdle}=R;const {mkRule,delRule,setActive}=require('./rules.js');
(async()=>{const made=[];
for(let i=1;i<=11;i++){const n='QA SR L crit '+i;const r=await mkRule({name:n,rule_type:'criteria',criteria:[{field:'first_name',operator:'equals',value:'QA SR none '+i}],criteria_pattern:null,target:{kind:'org_unit',id:ids.OU.team1},access_level:'read'});if(r.id)made.push(n);if(i>=10)console.log('crit',i,r.s,r.e);if(i===11)rec('G11',r.s>=400&&made.length===10?'Pass':'Fail','11th active criteria rule -> '+r.s+' '+r.e);}
const ds=await U.ADM('GET','/data-sharing');let lm=ds.j.data.modules.find(m=>m.module_key==='leads');console.log('rules',JSON.stringify(lm.rules));
let i=1;while(true){const n='QA SR L own '+i;const r=await mkRule({name:n,rule_type:'owner',source:{kind:'org_unit',id:ids.OU.sales},target:{kind:'org_unit',id:ids.OU.team2},access_level:'read'});if(r.id){made.push(n);i++;continue;}
 const d2=(await U.ADM('GET','/data-sharing')).j.data.modules.find(m=>m.module_key==='leads');rec('H11',/LIMIT/.test(r.e)&&d2.rules.active===25?'Pass':'Fail','Owner rule #'+i+' refused at '+d2.rules.active+' active -> '+r.s+' '+r.e);break;}
// inactive rule then switching on over limit
const off=made.find(n=>n.startsWith('QA SR L own'));await setActive(off,false);
const r2=await U.ADM('POST','/modules/'+LEADS+'/sharing-rules',{name:'QA SR L inactive',rule_type:'owner',source:{kind:'org_unit',id:ids.OU.sales},target:{kind:'org_unit',id:ids.OU.team2},access_level:'read',is_active:true,superiors_allowed:false});
if(r2.j&&r2.j.data&&r2.j.data.id){ST.rules['QA SR L inactive']=r2.j.data.id;save();led('rule QA SR L inactive '+r2.j.data.id);made.push('QA SR L inactive');}await recalcIdle();
const on=await setActive(off,true);rec('H11b',on===409||on===400?'Pass':'Fail','After freeing one slot and filling it again, switching the off rule on -> '+on);
for(const n of made)await delRule(n);
const d3=(await U.ADM('GET','/data-sharing')).j.data.modules.find(m=>m.module_key==='leads');console.log('after cleanup',JSON.stringify(d3.rules));})();
