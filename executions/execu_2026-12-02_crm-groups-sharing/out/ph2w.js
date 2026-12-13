(async()=>{
const {client,sleep,arr,err,S,fs}=require('./lib.js');const E=process.env.E;
const A=client('ndc-staging-owner'),Sy=client('Mahmoud Samy'),M=client('mahmoud.mahamed1515');
const ids=JSON.parse(fs.readFileSync(E+'/out/ids.json'));const G=JSON.parse(fs.readFileSync(E+'/out/groups.json'));
const MID='ff3cfdfb-d6a5-4598-9574-44673d07e619';const base='/modules/'+MID;
const R=[];const rec=(id,v,f)=>{R.push([id,v,f]);console.log([id,v,f].join(' | '));fs.appendFileSync(E+'/results.tsv',[id,v,f].join('\t')+'\n');};
const led=t=>fs.appendFileSync(E+'/ledger.md',t+'\n');
const wait=async(tag)=>{const t0=Date.now();for(let i=0;i<90;i++){const r=await A('GET',base+'/sharing-rules/recalculation');const st=r.j&&r.j.data&&r.j.data.status;if(st&&st!=='queued'&&st!=='processing'){return {st,ms:Date.now()-t0,d:r.j.data};}await sleep(2000);}return {st:'timeout',ms:Date.now()-t0};};
const mkrec=async(c,name,city)=>{const r=await c('POST',base+'/records',{data:[{field:'name',value:S(name)},{field:'reg_city',value:S(city||'QA Other')}]});if(r.s>=300){console.log('create fail',name,r.s,err(r));return null;}const id=(r.j.data.id||r.j.data.record_id);led('- record '+name+' '+id);return id;};
// access probe: GET, PATCH reg_note, in list
const probe=async(c,rid)=>{const g=await c('GET',base+'/records/'+rid);let p=null;if(g.s===200){p=await c('PATCH',base+'/records/'+rid,{data:[{field:'reg_note',value:S('qa probe '+Date.now())}]});}return {get:g.s,edit:p?p.s:'-',ecode:p&&p.s>=300?(p.j&&p.j.error&&p.j.error.code):''};};
const inList=async(c,rid,view)=>{const r=await c('GET',base+'/records?page_size=200'+(view?'&view='+view:''));return arr(r.j&&r.j.data).some(x=>x.id===rid);};
const vis=async(mode)=>{const r=await A('PUT',base+'/record-visibility',{mode});return r.s+' '+err(r);};
// --- setup
let r=await vis('hierarchy');rec('E2 set Private','info','PUT hierarchy '+r);
const RS=await mkrec(Sy,'QA SR S-owned','QA Delta');const RSd=await mkrec(Sy,'QA SR S-owned del','QA Delta');
const RM=await mkrec(M,'QA SR M-owned','QA Delta');const RA=await mkrec(A,'QA SR A-owned','QA Other');const RC=await mkrec(A,'QA SR A-owned Cairo','QA Cairo');
fs.writeFileSync(E+'/out/recs.json',JSON.stringify({RS,RSd,RM,RA,RC},null,1));
// owner check
r=await A('GET',base+'/records/'+RS);rec('setup owner of RS','info',JSON.stringify(arr(r.j.data.data).find(x=>x.field==='owner')).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,id=>id===ids.samy?'<samy>':'<id>'));
let w=await wait();rec('setup recalc','info',JSON.stringify(w).slice(0,200));
// E3 Private baseline
const pS={RS:await probe(Sy,RS),RM:await probe(Sy,RM),RA:await probe(Sy,RA)};const pM={RS:await probe(M,RS),RM:await probe(M,RM),RA:await probe(M,RA)};
rec('E3 Private S',pS.RS.get===200&&pS.RM.get>=400&&pS.RA.get>=400?'Pass':'Fail',JSON.stringify(pS));
rec('E3 Private M',pM.RM.get===200&&pM.RS.get>=400&&pM.RA.get>=400?'Pass':'Fail',JSON.stringify(pM));
rec('E3 list S',(await inList(Sy,RS))&&!(await inList(Sy,RM))?'Pass':'Fail','own in list, other not');
// F1 owner rule org_unit Sales -> org_unit HR read
const cr=async(body)=>{const x=await A('POST',base+'/sharing-rules',body);if(x.s<300){led('- rule '+body.name+' '+(x.j.data.id||x.j.data.rule_id));}return x;};
r=await cr({name:'QA SR R1',description:'qa',rule_type:'owner',source:{kind:'org_unit',id:ids.sales},target:{kind:'org_unit',id:ids.hr},access_level:'read',superiors_allowed:false,is_active:true});
rec('F1 create owner rule',r.s<300?'Pass':'Fail',r.s+' '+err(r)+' keys='+(r.j.data?Object.keys(r.j.data).join(','):''));const r1=r.j.data;fs.writeFileSync(E+'/out/r1.json',JSON.stringify(r1,null,1));
// H9 immediately: lock while recalculating
const lk=await A('PUT',base+'/sharing-rules/'+r1.id,{...r1,access_level:'read_write'});rec('H9 edit during recalc','info',lk.s+' '+err(lk));
const lc=await cr({name:'QA SR R lock',rule_type:'owner',source:{kind:'org_unit',id:ids.hr},target:{kind:'org_unit',id:ids.sales},access_level:'read',superiors_allowed:false,is_active:true});rec('L12 create during recalc','info',lc.s+' '+err(lc));
if(lc.s<300){await wait();await A('DELETE',base+'/sharing-rules/'+lc.j.data.id);led('  deleted R lock');}
w=await wait();rec('H9 recalc time R1','info',JSON.stringify(w).slice(0,300));
let a=await probe(M,RS),b=await probe(Sy,RM);
rec('F2 M sees S rec read-only',a.get===200&&a.edit>=400?'Pass':'Fail',JSON.stringify(a));
rec('F2 S not M rec',b.get>=400?'Pass':'Fail',JSON.stringify(b));
rec('F2 M list has RS',(await inList(M,RS))?'Pass':'Fail','list');
let acc=await M('GET',base+'/records/'+RS+'/access');rec('F2 access endpoint M',acc.s===200?'info':'Fail',acc.t.slice(0,250));
// F4 read_write
let cur=(await A('GET',base+'/sharing-rules/'+r1.id)).j.data;
r=await A('PUT',base+'/sharing-rules/'+r1.id,{name:cur.name,description:cur.description,rule_type:'owner',source:cur.source,target:cur.target,access_level:'read_write',superiors_allowed:false,is_active:true,row_version:cur.row_version});rec('H3 edit rule RW',r.s<300?'Pass':'Fail',r.s+' '+err(r));
w=await wait();a=await probe(M,RS);let d=await M('DELETE',base+'/records/'+RSd);
rec('F4 RW edit ok, delete refused',a.edit<300&&d.s>=400?'Pass':'Fail',JSON.stringify(a)+' delete '+d.s+' '+err(d));
// stale row_version
r=await A('PUT',base+'/sharing-rules/'+r1.id,{name:cur.name,description:'stale',rule_type:'owner',source:cur.source,target:cur.target,access_level:'read',superiors_allowed:false,is_active:true,row_version:cur.row_version});rec('H12 stale rule write',r.s===409?'Pass':'Fail',r.s+' '+err(r));
// F5 RWD
cur=(await A('GET',base+'/sharing-rules/'+r1.id)).j.data;
r=await A('PUT',base+'/sharing-rules/'+r1.id,{name:cur.name,description:cur.description,rule_type:'owner',source:cur.source,target:cur.target,access_level:'read_write_delete',superiors_allowed:false,is_active:true,row_version:cur.row_version});
w=await wait();d=await M('DELETE',base+'/records/'+RSd);rec('F5 RWD delete ok',d.s<300?'Pass':'Fail',r.s+' / delete '+d.s+' '+err(d));if(d.s<300)led('  RSd deleted by M (recycle bin)');
// H4 deactivate
cur=(await A('GET',base+'/sharing-rules/'+r1.id)).j.data;
r=await A('PATCH',base+'/sharing-rules/'+r1.id+'/active',{is_active:false,row_version:cur.row_version});w=await wait();a=await probe(M,RS);
rec('H4 deactivate removes access',r.s<300&&a.get>=400?'Pass':'Fail','patch '+r.s+' '+err(r)+' M get '+a.get+' recalc '+w.ms+'ms');
cur=(await A('GET',base+'/sharing-rules/'+r1.id)).j.data;
r=await A('PATCH',base+'/sharing-rules/'+r1.id+'/active',{is_active:false,row_version:cur.row_version});rec('H6 deactivate again','info',r.s+' '+err(r));
cur=(await A('GET',base+'/sharing-rules/'+r1.id)).j.data;
r=await A('PATCH',base+'/sharing-rules/'+r1.id+'/active',{is_active:true,row_version:cur.row_version});w=await wait();a=await probe(M,RS);
rec('H5 reactivate restores',r.s<300&&a.get===200?'Pass':'Fail','patch '+r.s+' M get '+a.get);
// F11 highest wins: second rule HR read to same
r=await cr({name:'QA SR R2 read',rule_type:'owner',source:{kind:'org_unit_tree',id:ids.sales},target:{kind:'user_group',id:G.gHR},access_level:'read',superiors_allowed:false,is_active:true});w=await wait();
const r2=r.j&&r.j.data;a=await probe(M,RS);rec('F11 highest wins (RWD+read)',a.edit<300?'Pass':'Fail','create '+r.s+' '+err(r)+' '+JSON.stringify(a));
// H8 delete R1 -> only read left
r=await A('DELETE',base+'/sharing-rules/'+r1.id);w=await wait();a=await probe(M,RS);led('  deleted R1');
rec('H8 delete rule; R2 read remains',r.s<300&&a.get===200&&a.edit>=400?'Pass':'Fail','delete '+r.s+' '+JSON.stringify(a));
// F6 group->group: R2 is org_unit_tree->group; check group source
if(r2){await A('DELETE',base+'/sharing-rules/'+r2.id);led('  deleted R2');}
r=await cr({name:'QA SR R3 groups',rule_type:'owner',source:{kind:'user_group',id:G.g1},target:{kind:'user_group',id:G.gHR},access_level:'read',superiors_allowed:false,is_active:true});w=await wait();const r3=r.j&&r.j.data;
a=await probe(M,RS);rec('F6 group to group',r.s<300&&a.get===200?'Pass':'Fail',r.s+' '+err(r)+' '+JSON.stringify(a));
fs.writeFileSync(E+'/out/rules.json',JSON.stringify({r3:r3&&r3.id},null,1));
console.log('DONE');
})().catch(e=>{console.error('ERR',e.message);process.exit(1)});
