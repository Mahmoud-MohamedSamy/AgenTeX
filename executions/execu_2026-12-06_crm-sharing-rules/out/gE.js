const R=require('./run.js');const {U,ids,ST,save,rec,led,err,sleep,LEADS,recalcIdle,mkLead,vals}=R;const {mkRule,delRule,getRule}=require('./rules.js');
const setLvl=async m=>{await recalcIdle();const r=await U.ADM('PUT','/modules/'+LEADS+'/record-visibility',{mode:m});led('Leads -> '+m+' '+r.s);await recalcIdle();await sleep(2000);return r;};
const probe=async(v,id)=>{const g=await U[v]('GET','/modules/'+LEADS+'/records/'+id);if(g.s!==200)return 'none';const p=await U[v]('PATCH','/modules/'+LEADS+'/records/'+id,{data:vals({single_line_3_9:'e'+v})});const ac=await U[v]('GET','/modules/'+LEADS+'/records/'+id+'/access');const a=ac.j&&ac.j.data||{};return 'view'+(p.s===200?',edit':'')+(a.can_delete?',del?':'');};
(async()=>{
const levels=[['hierarchy','E3 Private',{X2:'none',X3:'none',X1:'view,edit,del?'}],['public_read_only','E4 Public Read Only',{X2:'view',X3:'view',X1:'view,edit,del?'}],['public_read_write','E5 Public Read/Write',{X2:'view,edit',X3:'view,edit',X1:'view,edit,del?'}],['public_read_write_delete','E6 Public R/W/Delete',{X2:'view,edit,del?',X3:'view,edit,del?',X1:'view,edit,del?'}]];
for(const [mode,id,exp] of levels){const r=await setLvl(mode);const c=await mkLead('S','QA SR E '+mode);const got={};for(const v of ['X1','X2','X3'])got[v]=await probe(v,c.id);
 // real delete by X2
 const d=await U.X2('DELETE','/modules/'+LEADS+'/records/'+c.id);led('X2 delete '+mode+' '+d.s);const delOk=d.s<300;const wantDel=mode==='public_read_write_delete';
 const ok=['X1','X2','X3'].every(v=>got[v]===exp[v])&&delOk===wantDel;
 rec(id,ok?'Pass':'Fail',`PUT ${r.s}. Lead by S: X1(Supervisor HR) ${got.X1} | X2(peer) ${got.X2} | X3(Team1 user) ${got.X3}; X2 DELETE -> ${d.s}`);
 if(!delOk){const dd=await U.ADM('DELETE','/modules/'+LEADS+'/records/'+c.id);led('ADM delete '+mode+' lead '+dd.s);}}
// F12-like: rule at public R/W has no effect flag
const rr=await mkRule({name:'QA SR E NoEffect',rule_type:'owner',source:{kind:'org_unit',id:ids.OU.sales},target:{kind:'org_unit',id:ids.OU.hr},access_level:'read'});const g=await getRule(rr.id);
rec('F12',g&&g.effective===false?'Pass':'Fail','Rule created while Leads = Public R/W/Delete: effective='+(g&&g.effective)+' reason='+(g&&g.no_effect_reason));
await delRule('QA SR E NoEffect');
await setLvl('hierarchy');
// E12 invalid
for(const b of [{mode:'private'},{mode:''},{}]){const x=await U.ADM('PUT','/modules/'+LEADS+'/record-visibility',b);rec('E12 '+JSON.stringify(b),x.s===400?'Pass':'Fail','-> '+x.s+' '+err(x));}
const x=await U.ADM('PUT','/modules/00000000-0000-0000-0000-000000000000/record-visibility',{mode:'hierarchy'});rec('E12 unknown module',x.s===404?'Pass':'Check','-> '+x.s+' '+err(x));
// E10 level change during recalc
await U.ADM('POST','/modules/'+LEADS+'/sharing-rules/recalculation',{});const y=await U.ADM('PUT','/modules/'+LEADS+'/record-visibility',{mode:'public_read_only'});led('Leads level during recalc '+y.s);
rec('E10',y.s===409?'Pass':(y.s===200?'Info':'Check'),'Change level while recalculation runs -> '+y.s+' '+err(y));if(y.s===200){await setLvl('hierarchy');}
await recalcIdle();const ds=await U.ADM('GET','/data-sharing');const lm=ds.j.data.modules.find(m=>m.module_key==='leads');console.log('leads now',lm.record_visibility);
})();
