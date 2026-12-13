(async()=>{
const {client,sleep,arr,err,S,fs}=require('./lib.js');const E=process.env.E;
const A=client('ndc-staging-owner'),Sy=client('Mahmoud Samy'),M=client('mahmoud.mahamed1515');
const ids=JSON.parse(fs.readFileSync(E+'/out/ids.json'));const G=JSON.parse(fs.readFileSync(E+'/out/groups.json'));const RC_=JSON.parse(fs.readFileSync(E+'/out/recs.json'));
const MID='ff3cfdfb-d6a5-4598-9574-44673d07e619';const base='/modules/'+MID;
const rec=(id,v,f)=>{console.log([id,v,f].join(' | '));fs.appendFileSync(E+'/results.tsv',[id,v,f].join('\t')+'\n');};
const led=t=>fs.appendFileSync(E+'/ledger.md',t+'\n');
const wait=async()=>{const t0=Date.now();for(let i=0;i<90;i++){const r=await A('GET',base+'/sharing-rules/recalculation');const st=r.j&&r.j.data&&r.j.data.status;if(st&&st!=='queued'&&st!=='processing')return {st,ms:Date.now()-t0};await sleep(2000);}return {st:'timeout'};};
const probe=async(c,rid)=>{const g=await c('GET',base+'/records/'+rid);let p=null;if(g.s===200){p=await c('PATCH',base+'/records/'+rid,{data:[{field:'reg_note',value:S('qa probe '+Date.now())}]});}return {get:g.s,edit:p?p.s:'-'};};
const cr=async(body)=>{const x=await A('POST',base+'/sharing-rules',body);if(x.s<300)led('- rule '+body.name+' '+x.j.data.id);return x;};
const del=async(id,n)=>{await wait();const x=await A('DELETE',base+'/sharing-rules/'+id);led('  deleted '+(n||id)+' '+x.s);return x;};
const {RS,RM,RA,RC}=RC_;
// clean any QA rules left
let L=await A('GET',base+'/sharing-rules');for(const x of arr(L.j.data.rules)){if(/^QA SR/.test(x.name))await del(x.id,x.name);}
await wait();
// H12 recheck stale row_version on a fresh rule
let r=await cr({name:'QA SR V',rule_type:'owner',source:{kind:'org_unit',id:ids.hr},target:{kind:'org_unit',id:ids.team2},access_level:'read',superiors_allowed:false,is_active:true});await wait();
let v0=(await A('GET',base+'/sharing-rules/'+r.j.data.id)).j.data;
const body=(x,ch)=>({name:x.name,description:x.description,rule_type:'owner',source:x.source,target:x.target,access_level:x.access_level,superiors_allowed:x.superiors_allowed,is_active:x.is_active,row_version:x.row_version,...ch});
let u1=await A('PUT',base+'/sharing-rules/'+v0.id,body(v0,{description:'edit A'}));await wait();
let v1=(await A('GET',base+'/sharing-rules/'+v0.id)).j.data;
let u2=await A('PUT',base+'/sharing-rules/'+v0.id,body(v0,{description:'edit B stale'}));
let v2=(await A('GET',base+'/sharing-rules/'+v0.id)).j.data;
rec('H12 stale rule write (recheck)',u2.s===409?'Pass':'Fail','rv0='+v0.row_version+' put1 '+u1.s+' rv1='+v1.row_version+' put2(stale rv0) '+u2.s+' '+err(u2)+' final desc='+v2.description);
let u3=await A('PUT',base+'/sharing-rules/'+v0.id,body(v2,{}));delete u3;
let px=await A('PATCH',base+'/sharing-rules/'+v0.id+'/active',{is_active:false,row_version:v0.row_version});rec('H12 stale toggle','info',px.s+' '+err(px));await wait();
// superiors: HR -> Team2. S (Sales, parent of Team2) superior?
let vv=(await A('GET',base+'/sharing-rules/'+v0.id)).j.data;
await A('PATCH',base+'/sharing-rules/'+v0.id+'/active',{is_active:true,row_version:vv.row_version});await wait();
let a=await probe(Sy,RM);rec('F3 superiors off: S (Sales) no access to HR rec','info',JSON.stringify(a));
vv=(await A('GET',base+'/sharing-rules/'+v0.id)).j.data;
r=await A('PUT',base+'/sharing-rules/'+v0.id,body(vv,{superiors_allowed:true}));await wait();a=await probe(Sy,RM);
rec('F3 superiors on: S gets HR rec','info','put '+r.s+' '+err(r)+' '+JSON.stringify(a));
await del(v0.id,'QA SR V');await wait();
// F7 all users
r=await cr({name:'QA SR AllUsers',rule_type:'owner',source:{kind:'org_unit',id:ids.hr},target:{kind:'all_users'},access_level:'read',superiors_allowed:false,is_active:true});await wait();a=await probe(Sy,RM);
rec('F7 target All users',r.s<300&&a.get===200&&a.edit>=400?'Pass':'Fail',r.s+' '+err(r)+' '+JSON.stringify(a));if(r.s<300)await del(r.j.data.id,'AllUsers');
// F8 org_unit without subs vs tree: source org unit 'Sales' records owned by Samy (in Sales) — tree covered in R2. skip.
// F9 source = target
r=await cr({name:'QA SR Same',rule_type:'owner',source:{kind:'org_unit',id:ids.hr},target:{kind:'org_unit',id:ids.hr},access_level:'read',superiors_allowed:false,is_active:true});rec('F9 same source and target','info',r.s+' '+err(r));if(r.s<300)await del(r.j.data.id,'Same');
// F10 validation
const V=[['no name',{name:''}],['name 201',{name:'QA SR '+'n'.repeat(195)}],['no source',{source:null}],['no target',{target:null}],['bad access',{access_level:'admin'}],['superiors string',{superiors_allowed:'yes'}],['bad kind',{target:{kind:'team',id:ids.hr}}],['unknown id',{target:{kind:'org_unit',id:'00000000-0000-0000-0000-000000000009'}}],['owner rule with criteria',{criteria:[{field:'name',operator:'equals',value:'x'}]}],['type unknown',{rule_type:'territory'}]];
const ok={name:'QA SR Val',rule_type:'owner',source:{kind:'org_unit',id:ids.hr},target:{kind:'org_unit',id:ids.sales},access_level:'read',superiors_allowed:false,is_active:true};
for(const [n,ch] of V){r=await A('POST',base+'/sharing-rules',{...ok,...ch});rec('F10 '+n,r.s>=400&&r.s<500?'Pass':'Fail',r.s+' '+err(r));if(r.s<300){led('- rule val '+n+' '+r.j.data.id);await del(r.j.data.id,'val '+n);}}
// name 200 ok
r=await cr({...ok,name:'QA SR '+'n'.repeat(194)});rec('F10 name 200 ok',r.s<300?'Pass':'Fail',r.s+' '+err(r));if(r.s<300)await del(r.j.data.id,'n200');
// dup name case-insensitive
r=await cr({...ok,name:'QA SR Dup'});const dup1=r.j&&r.j.data;
for(const n of ['QA SR Dup','qa sr dup','QA SR Dup ']){r=await A('POST',base+'/sharing-rules',{...ok,name:n});rec('F10 dup "'+n+'"',r.s===409||r.s===400?'Pass':'Fail',r.s+' '+err(r));if(r.s<300){led('- rule dup '+r.j.data.id);await del(r.j.data.id,'dup');}}
// same settings, different name (Zoho accepts)
r=await cr({...ok,name:'QA SR Dup Twin'});rec('L15 identical settings other name','info',r.s+' '+err(r));if(r.s<300)await del(r.j.data.id,'twin');
if(dup1)await del(dup1.id,'Dup');
// G criteria
const cf=await A('GET',base+'/sharing-rules/criteria-fields');const fl=arr(cf.j.data.fields);
rec('G8 criteria fields','info',fl.map(f=>f.api_name+':'+f.datatype+(f.allowed?'':'(no:'+f.reason+')')+(f.operators?'['+f.operators.join('/')+']':'')).join(' ').slice(0,1500));
const city=fl.find(f=>f.api_name==='reg_city');rec('G8 reg_city ops','info',JSON.stringify(city).slice(0,500));
let op=(city&&city.operators&&city.operators[0])||'equals';
r=await cr({name:'QA SR Crit Cairo',rule_type:'criteria',target:{kind:'org_unit',id:ids.sales},access_level:'read',superiors_allowed:false,is_active:true,criteria:[{field:'reg_city',operator:op,value:'QA Cairo'}],criteria_pattern:null});
rec('G1 create criteria rule',r.s<300?'Pass':'Fail',r.s+' '+err(r));const crit=r.j&&r.j.data;await wait();
a=await probe(Sy,RC);let b=await probe(Sy,RA);rec('G2 S sees Cairo rec only',a.get===200&&b.get>=400?'Pass':'Fail','RC '+JSON.stringify(a)+' RA '+JSON.stringify(b));
// G3 change RA to Cairo -> S gains; back
await A('PATCH',base+'/records/'+RA,{data:[{field:'reg_city',value:S('QA Cairo')}]});await sleep(3000);await wait();a=await probe(Sy,RA);
let t0=Date.now();while(a.get!==200&&Date.now()-t0<60000){await sleep(5000);a=await probe(Sy,RA);}
rec('G3/G4 record now matches -> access',a.get===200?'Pass':'Fail',JSON.stringify(a)+' after '+(Date.now()-t0)+'ms');
await A('PATCH',base+'/records/'+RA,{data:[{field:'reg_city',value:S('QA Other')}]});await sleep(3000);await wait();a=await probe(Sy,RA);t0=Date.now();while(a.get===200&&Date.now()-t0<60000){await sleep(5000);a=await probe(Sy,RA);}
rec('G3 record no longer matches -> access gone',a.get>=400?'Pass':'Fail',JSON.stringify(a)+' after '+(Date.now()-t0)+'ms');
// G5/G6/G7 pattern
const c2=[{field:'reg_city',operator:op,value:'QA Cairo'},{field:'name',operator:op,value:'QA SR A-owned'}];
const pc=async(n,crit,pat)=>{const x=await A('POST',base+'/sharing-rules',{name:'QA SR P '+n,rule_type:'criteria',target:{kind:'org_unit',id:ids.sales},access_level:'read',superiors_allowed:false,is_active:false,criteria:crit,criteria_pattern:pat});if(x.s<300){led('- rule P '+n+' '+x.j.data.id);await del(x.j.data.id,'P '+n);}return x;};
for(const [n,crit,pat,exp] of [['or',c2,'1 or 2',1],['and',c2,'1 and 2',1],['paren',[...c2,{field:'reg_city',operator:op,value:'QA Delta'}],'(1 and 2) or 3',1],['bad open',c2,'(1 and',0],['missing row',c2,'1 and 4',0],['relative date',[{field:'created_at',operator:'last_n_days',value:7}],null,0],['related tags',[{field:'tags',operator:op,value:'x'}],null,0],['empty',[],null,0]]){r=await pc(n,crit,pat);rec('G5-7 '+n,(exp?r.s<300:r.s>=400)?'Pass':'Fail',r.s+' '+err(r));}
// G11 criteria limit 10 + H11 active limit 25
const made=[];let firstFail=null;
for(let i=1;i<=11;i++){r=await A('POST',base+'/sharing-rules',{name:'QA SR CL'+i,rule_type:'criteria',target:{kind:'org_unit',id:ids.sales},access_level:'read',superiors_allowed:false,is_active:true,criteria:[{field:'reg_city',operator:op,value:'QA L'+i}],criteria_pattern:null});if(r.s<300){made.push(r.j.data.id);led('- rule CL'+i+' '+r.j.data.id);}else{firstFail=[i,r.s,err(r)];break;}await wait();}
rec('G11 criteria limit 10',firstFail&&firstFail[0]===10?'Pass':'Fail','active criteria incl. Cairo; first refused at #'+JSON.stringify(firstFail));
// inactive criteria rule beyond limit
r=await A('POST',base+'/sharing-rules',{name:'QA SR CL off',rule_type:'criteria',target:{kind:'org_unit',id:ids.sales},access_level:'read',superiors_allowed:false,is_active:false,criteria:[{field:'reg_city',operator:op,value:'QA Off'}],criteria_pattern:null});rec('H11b save off beyond limit',r.s<300?'Pass':'Fail',r.s+' '+err(r));
if(r.s<300){led('- rule CL off '+r.j.data.id);made.push(r.j.data.id);const x=(await A('GET',base+'/sharing-rules/'+r.j.data.id)).j.data;const t=await A('PATCH',base+'/sharing-rules/'+x.id+'/active',{is_active:true,row_version:x.row_version});rec('H11c switch on beyond limit refused',t.s>=400?'Pass':'Fail',t.s+' '+err(t));}
// owner rules up to 25 active total
let n=0;firstFail=null;const summ=async()=>arr((await A('GET','/data-sharing')).j.data.modules).find(m=>m.module_id===MID).rules;
let s0=await summ();for(let i=1;i<=30&&!firstFail;i++){r=await A('POST',base+'/sharing-rules',{name:'QA SR OL'+i,rule_type:'owner',source:{kind:'org_unit',id:ids.hr},target:{kind:'org_unit',id:ids.sales},access_level:'read',superiors_allowed:false,is_active:true});if(r.s<300){made.push(r.j.data.id);led('- rule OL'+i+' '+r.j.data.id);await wait();}else firstFail=[i,r.s,err(r)];}
let s1=await summ();rec('H11 active limit 25',s1.active===25&&firstFail?'Pass':'Fail','before '+JSON.stringify(s0)+' after '+JSON.stringify(s1)+' refused '+JSON.stringify(firstFail));
// cleanup limit rules
for(const id of made){await del(id,'limit');}if(crit)await del(crit.id,'Crit Cairo');
await wait();console.log('DONE');
})().catch(e=>{console.error('ERR',e.stack);process.exit(1)});
