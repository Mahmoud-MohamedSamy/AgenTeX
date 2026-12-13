const R=require('./run.js');const {U,ids,ST,save,rec,led,err,sleep,LEADS,recalcIdle,mkLead,vals,arr}=R;const {mkRule,delRule,getRule,setActive}=require('./rules.js');
const can=async(v,id)=>(await U[v]('GET','/modules/'+LEADS+'/records/'+id)).s===200;
(async()=>{
const cf=await U.ADM('GET','/modules/'+LEADS+'/sharing-rules/criteria-fields');const fl=arr(cf.j&&cf.j.data&&(cf.j.data.fields||cf.j.data));
const types={};fl.forEach(f=>{const t=f.data_type||f.type||f.field_type;(types[t]=types[t]||[]).push(f.api_name||f.key||f.field);});
rec('G8','Info','criteria-fields '+cf.s+': '+fl.length+' fields; types '+Object.entries(types).map(([t,a])=>t+'('+a.length+')').join(', ')+'; operators sample '+JSON.stringify((fl[0]||{}).operators||'').slice(0,120));
// records owned by ADM
const a=await mkLead('ADM','QA SR G Cairo',{last_name:'Cairo'});const b=await mkLead('ADM','QA SR G Delta',{last_name:'Delta'});
// G1/G2 single condition
let r=await mkRule({name:'QA SR G Crit',rule_type:'criteria',criteria:[{field:'last_name',operator:'equals',value:'Cairo'}],criteria_pattern:null,target:{kind:'org_unit',id:ids.OU.team1},access_level:'read'});
rec('G1/G2',r.s===201&&await can('X3',a.id)&&!await can('X3',b.id)?'Pass':'Fail','Criteria last_name = Cairo -> Team1: create '+r.s+'; X3 Cairo '+await can('X3',a.id)+', Delta '+await can('X3',b.id));
// G3 change value
await U.ADM('PATCH','/modules/'+LEADS+'/records/'+a.id,{data:vals({last_name:'Delta'})});await sleep(3000);const g3a=await can('X3',a.id);
await U.ADM('PATCH','/modules/'+LEADS+'/records/'+a.id,{data:vals({last_name:'Cairo'})});await sleep(3000);const g3b=await can('X3',a.id);
rec('G3',!g3a&&g3b?'Pass':'Fail','Cairo -> Delta: X3 access '+g3a+'; back to Cairo: '+g3b);
// G4 new record
const c=await mkLead('ADM','QA SR G Cairo2',{last_name:'Cairo'});await sleep(2000);rec('G4',await can('X3',c.id)?'Pass':'Fail','New Cairo lead visible to X3 at once: '+await can('X3',c.id));
await delRule('QA SR G Crit');
// G5/G6 AND / OR / pattern
const cr=[{field:'last_name',operator:'equals',value:'Cairo'},{field:'first_name',operator:'equals',value:'QA SR G Cairo2'}];
await mkRule({name:'QA SR G And',rule_type:'criteria',criteria:cr,criteria_pattern:'1 and 2',target:{kind:'org_unit',id:ids.OU.team1},access_level:'read'});
const and=[await can('X3',a.id),await can('X3',c.id)];await delRule('QA SR G And');
await mkRule({name:'QA SR G Or',rule_type:'criteria',criteria:[{field:'last_name',operator:'equals',value:'Delta'},{field:'first_name',operator:'equals',value:'QA SR G Cairo2'}],criteria_pattern:'1 or 2',target:{kind:'org_unit',id:ids.OU.team1},access_level:'read'});
const or=[await can('X3',b.id),await can('X3',c.id),await can('X3',a.id)];const go=await getRule(ST.rules['QA SR G Or']);await delRule('QA SR G Or');
rec('G5/G6',!and[0]&&and[1]&&or[0]&&or[1]&&!or[2]?'Pass':'Fail','AND: Cairo '+and[0]+' Cairo2 '+and[1]+'; OR(Delta|Cairo2): Delta '+or[0]+' Cairo2 '+or[1]+' Cairo '+or[2]+'; stored pattern "'+(go&&go.criteria_pattern)+'"');
// G7 invalid patterns
for(const p of ['(1 and','1 and 4','1 xor 2']){const x=await U.ADM('POST','/modules/'+LEADS+'/sharing-rules',{name:'QA SR G Bad',rule_type:'criteria',criteria:cr,criteria_pattern:p,target:{kind:'org_unit',id:ids.OU.team1},access_level:'read',is_active:true});if(x.j&&x.j.data&&x.j.data.id){ST.rules['QA SR G Bad']=x.j.data.id;save();await delRule('QA SR G Bad');}rec('G7 "'+p+'"',x.s===400?'Pass':'Fail','-> '+x.s+' '+err(x).slice(0,140));}
// single row pattern "1" (changed since 2 Dec)
const one=await U.ADM('POST','/modules/'+LEADS+'/sharing-rules',{name:'QA SR G One',rule_type:'criteria',criteria:[cr[0]],criteria_pattern:'1',target:{kind:'org_unit',id:ids.OU.team1},access_level:'read',is_active:true});if(one.j&&one.j.data&&one.j.data.id){ST.rules['QA SR G One']=one.j.data.id;save();await delRule('QA SR G One');}
rec('G7 single "1"','Info','One condition with pattern "1" -> '+one.s+' '+err(one).slice(0,120)+' (2 Dec: accepted). Check the form sends null for one row');
// bad field
const bf=await U.ADM('POST','/modules/'+LEADS+'/sharing-rules',{name:'QA SR G BadF',rule_type:'criteria',criteria:[{field:'no_such_field',operator:'equals',value:'x'}],criteria_pattern:null,target:{kind:'org_unit',id:ids.OU.team1},access_level:'read',is_active:true});if(bf.j&&bf.j.data&&bf.j.data.id){ST.rules['QA SR G BadF']=bf.j.data.id;save();await delRule('QA SR G BadF');}
rec('G9b',bf.s===400?'Pass':'Fail','Unknown criteria field -> '+bf.s+' '+err(bf).slice(0,140));
for(const n of ['QA SR G Cairo','QA SR G Delta','QA SR G Cairo2']){const d=await U.ADM('DELETE','/modules/'+LEADS+'/records/'+ST.recs[n]);led('deleted lead '+n+' '+d.s);}
})();
