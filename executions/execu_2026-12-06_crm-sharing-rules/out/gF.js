const R=require('./run.js');const {U,ids,ST,save,rec,led,err,sleep,LEADS,recalcIdle,mkLead,vals,arr}=R;const {mkRule,delRule,getRule,setActive,putRule}=require('./rules.js');
const probe=async(v,id)=>{const g=await U[v]('GET','/modules/'+LEADS+'/records/'+id);if(g.s!==200)return 'none';const p=await U[v]('PATCH','/modules/'+LEADS+'/records/'+id,{data:vals({single_line_3_9:'f'+v})});const ac=await U[v]('GET','/modules/'+LEADS+'/records/'+id+'/access');const a=ac.j&&ac.j.data||{};return 'view'+(p.s===200?',edit':'')+(a.can_delete?',del':'');};
const SU='7e5e7c27-46e4-4bf6-b021-7bd219d34472';
(async()=>{
const sl=ST.recs['QA SR HR SalesLead'];
// F4 R/W, F5 R/W/D from Sales to Team1 (X3)
for(const [lvl,id,exp] of [['read','F1/F2','view'],['read_write','F4','view,edit'],['read_write_delete','F5','view,edit,del']]){const r=await mkRule({name:'QA SR F '+lvl,rule_type:'owner',source:{kind:'org_unit',id:ids.OU.sales},target:{kind:'org_unit',id:ids.OU.team1},access_level:lvl});
 const g=await probe('X3',sl);const o=await probe('X2',sl);rec(id,g===exp&&o==='none'?'Pass':'Fail',`Rule Sales->Team1 ${lvl} (${r.s}): X3 on Sales lead ${g}; X2 (HR) ${o}`);await delRule('QA SR F '+lvl);}
// F5 real delete by target
const dl=await mkLead('ADM','QA SR F del',{owner:SU});await mkRule({name:'QA SR F rwd',rule_type:'owner',source:{kind:'org_unit',id:ids.OU.sales},target:{kind:'org_unit',id:ids.OU.team1},access_level:'read_write_delete'});
const dd=await U.X3('DELETE','/modules/'+LEADS+'/records/'+dl.id);led('X3 deleted F del '+dd.s);rec('F5b',dd.s<300?'Pass':'Fail','X3 deletes a Sales lead through an R/W/Delete rule -> '+dd.s);await delRule('QA SR F rwd');
// F6 group -> group
let gs=await U.ADM('POST','/iam/groups',{name:'QA SR G Sales',members:[{kind:'org_unit',id:ids.OU.sales}]});let gt=await U.ADM('POST','/iam/groups',{name:'QA SR G Team1',members:[{kind:'org_unit',id:ids.OU.team1}]});
ST.groups['QA SR G Sales']=gs.j.data.group_id;ST.groups['QA SR G Team1']=gt.j.data.group_id;save();led('groups G Sales '+gs.j.data.group_id+' G Team1 '+gt.j.data.group_id);
await mkRule({name:'QA SR F grp',rule_type:'owner',source:{kind:'user_group',id:ST.groups['QA SR G Sales']},target:{kind:'user_group',id:ST.groups['QA SR G Team1']},access_level:'read'});
rec('F6',(await probe('X3',sl))==='view'&&(await probe('S',sl))==='none'?'Pass':'Fail','Group Sales -> Group Team1 read: X3 view, S none');await delRule('QA SR F grp');
// F7 all users
await mkRule({name:'QA SR F all',rule_type:'owner',source:{kind:'org_unit',id:ids.OU.sales},target:{kind:'all_users'},access_level:'read'});
const all=[];for(const v of ['M','X1','S','X2','X3'])all.push(v+':'+(await probe(v,sl)));rec('F7',all.every(x=>/view/.test(x))?'Pass':'Fail','All users read: '+all.join(' '));await delRule('QA SR F all');
// F8 source org unit HR without subs: X3 (Team1) lead not shared to Sales... use target team1? source HR (no subs) -> target Team1: X3 sees HR leads; source HR tree -> would include Team1 own
await mkRule({name:'QA SR F nosub',rule_type:'owner',source:{kind:'org_unit',id:ids.OU.hr},target:{kind:'org_unit',id:ids.OU.sales}});
// no sales login; use Team2 trick skip -> just check rule stored
const f8=await getRule(ST.rules['QA SR F nosub']);rec('F8','Info','Source org unit without sub-units stored kind='+(f8&&f8.source.kind)+' (no Sales login to observe effect; HR-04 shows org_unit target excludes sub-units)');await delRule('QA SR F nosub');
// F10 validations
const bad=[['no name',{name:'',rule_type:'owner',source:{kind:'org_unit',id:ids.OU.sales},target:{kind:'org_unit',id:ids.OU.hr},access_level:'read'}],['no source',{name:'QA SR x',rule_type:'owner',target:{kind:'org_unit',id:ids.OU.hr},access_level:'read'}],['no target',{name:'QA SR x',rule_type:'owner',source:{kind:'org_unit',id:ids.OU.sales},access_level:'read'}],['bad access',{name:'QA SR x',rule_type:'owner',source:{kind:'org_unit',id:ids.OU.sales},target:{kind:'org_unit',id:ids.OU.hr},access_level:'admin'}],['superiors "yes"',{name:'QA SR x',rule_type:'owner',source:{kind:'org_unit',id:ids.OU.sales},target:{kind:'org_unit',id:ids.OU.hr},access_level:'read',superiors_allowed:'yes'}],['name 121',{name:'QA SR '+'n'.repeat(115),rule_type:'owner',source:{kind:'org_unit',id:ids.OU.sales},target:{kind:'org_unit',id:ids.OU.hr},access_level:'read'}],['unknown target',{name:'QA SR x',rule_type:'owner',source:{kind:'org_unit',id:ids.OU.sales},target:{kind:'org_unit',id:'00000000-0000-0000-0000-00000000abcd'},access_level:'read'}]];
for(const [n,b] of bad){await recalcIdle();const r=await U.ADM('POST','/modules/'+LEADS+'/sharing-rules',{is_active:true,superiors_allowed:false,...b});if(r.j&&r.j.data&&r.j.data.id){ST.rules[b.name]=r.j.data.id;save();led('rule (should fail) '+n+' '+r.j.data.id);await delRule(b.name);}rec('F10 '+n,r.s===400?'Pass':'Fail','-> '+r.s+' '+err(r).slice(0,160));}
// duplicate name case
await mkRule({name:'QA SR Dup',rule_type:'owner',source:{kind:'org_unit',id:ids.OU.sales},target:{kind:'org_unit',id:ids.OU.hr},access_level:'read'});
const dp=await U.ADM('POST','/modules/'+LEADS+'/sharing-rules',{name:'qa sr dup',rule_type:'owner',source:{kind:'org_unit',id:ids.OU.sales},target:{kind:'org_unit',id:ids.OU.team1},access_level:'read',is_active:true});if(dp.j&&dp.j.data&&dp.j.data.id){ST.rules['qa sr dup']=dp.j.data.id;save();await delRule('qa sr dup');}
rec('F10 dup name',dp.s===409?'Pass':'Fail','"qa sr dup" next to "QA SR Dup" -> '+dp.s+' '+err(dp));
// F11 highest wins: second rule R/W same pair
await mkRule({name:'QA SR Dup RW',rule_type:'owner',source:{kind:'org_unit',id:ids.OU.sales},target:{kind:'org_unit',id:ids.OU.hr},access_level:'read_write'});
rec('F11',(await probe('S',sl))==='view,edit'?'Pass':'Fail','Read + Read/Write rules for the same pair: S gets '+(await probe('S',sl)));
// H6 / NDC-3488: deactivate twice
const s1=await setActive('QA SR Dup',false);const s2=await setActive('QA SR Dup',false);const s3=await setActive('QA SR Dup',true);const s4=await setActive('QA SR Dup',true);
rec('H6 (NDC-3488)',s2>=400&&s4>=400?'Pass':'Fail','off '+s1+', off again '+s2+', on '+s3+', on again '+s4);
// H12 stale row_version
const gr=await getRule(ST.rules['QA SR Dup']);await recalcIdle();const body={name:gr.name,rule_type:'owner',source:{kind:'org_unit',id:ids.OU.sales},target:{kind:'org_unit',id:ids.OU.hr},access_level:'read',superiors_allowed:false,is_active:true};
const u1=await U.ADM('PUT','/modules/'+LEADS+'/sharing-rules/'+gr.id,{...body,description:'one',row_version:gr.row_version});await recalcIdle();const u2=await U.ADM('PUT','/modules/'+LEADS+'/sharing-rules/'+gr.id,{...body,description:'two',row_version:gr.row_version});
rec('H3/H12',u1.s===200&&u2.s===409?'Pass':'Fail','Edit -> '+u1.s+'; second edit with old row_version -> '+u2.s+' '+err(u2));
// H9 lock
await U.ADM('POST','/modules/'+LEADS+'/sharing-rules/recalculation',{});const lk=await U.ADM('POST','/modules/'+LEADS+'/sharing-rules',{name:'QA SR Lock',rule_type:'owner',source:{kind:'org_unit',id:ids.OU.sales},target:{kind:'org_unit',id:ids.OU.team1},access_level:'read',is_active:true});
if(lk.j&&lk.j.data&&lk.j.data.id){ST.rules['QA SR Lock']=lk.j.data.id;save();led('rule QA SR Lock '+lk.j.data.id);await delRule('QA SR Lock');}
rec('H9',lk.s===409?'Pass':'Info','Create while recalculation runs -> '+lk.s+' '+err(lk));
await delRule('QA SR Dup RW');await delRule('QA SR Dup');
})();
