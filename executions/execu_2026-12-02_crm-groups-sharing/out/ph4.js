(async()=>{
const {client,sleep,arr,err,S,fs}=require('./lib.js');const E=process.env.E;
const A=client('ndc-staging-owner'),Sy=client('Mahmoud Samy'),M=client('mahmoud.mahamed1515');
const ids=JSON.parse(fs.readFileSync(E+'/out/ids.json'));const G=JSON.parse(fs.readFileSync(E+'/out/groups.json'));const RC_=JSON.parse(fs.readFileSync(E+'/out/recs.json'));
const MID='ff3cfdfb-d6a5-4598-9574-44673d07e619';const base='/modules/'+MID;
const rec=(id,v,f)=>{console.log([id,v,f].join(' | '));fs.appendFileSync(E+'/results.tsv',[id,v,f].join('\t')+'\n');};
const led=t=>fs.appendFileSync(E+'/ledger.md',t+'\n');
const wait=async()=>{for(let i=0;i<90;i++){const r=await A('GET',base+'/sharing-rules/recalculation');const st=r.j&&r.j.data&&r.j.data.status;if(st&&st!=='queued'&&st!=='processing')return st;await sleep(2000);}return 'timeout';};
const probe=async(c,rid)=>{const g=await c('GET',base+'/records/'+rid);let p=null;if(g.s===200){p=await c('PATCH',base+'/records/'+rid,{data:[{field:'reg_note',value:S('qa probe '+Date.now())}]});}return {get:g.s,edit:p?p.s:'-'};};
const mkrec=async(c,name)=>{const r=await c('POST',base+'/records',{data:[{field:'name',value:S(name)},{field:'reg_city',value:S('QA Other')}]});if(r.s>=300){rec('create '+name,'Fail',r.s+' '+err(r));return null;}led('- record '+name+' '+r.j.data.id);return r.j.data.id;};
const vis=async(mode)=>{const r=await A('PUT',base+'/record-visibility',{mode});await wait();return r.s+' '+err(r);};
const {RS,RM,RA}=RC_;
// retests: pattern (1 and 2) or 3, and switch on beyond 25 limit
{await wait();const op="equals";const c3=[{field:"reg_city",operator:op,value:"QA Cairo"},{field:"name",operator:op,value:"QA SR A-owned"},{field:"reg_city",operator:op,value:"QA Delta"}];
let x=await A("POST",base+"/sharing-rules",{name:"QA SR P paren",rule_type:"criteria",target:{kind:"org_unit",id:ids.sales},access_level:"read",superiors_allowed:false,is_active:false,criteria:c3,criteria_pattern:"(1 and 2) or 3"});
rec("G6 pattern (1 and 2) or 3",x.s<300?"Pass":"Fail",x.s+" "+err(x)+(x.s<300?" stored="+x.j.data.criteria_pattern:""));if(x.s<300){led("- rule P paren "+x.j.data.id);await wait();await A("DELETE",base+"/sharing-rules/"+x.j.data.id);led("  deleted");}
const mk=[];for(let i=1;i<=25;i++){await wait();const y=await A("POST",base+"/sharing-rules",{name:"QA SR LL"+i,rule_type:"owner",source:{kind:"org_unit",id:ids.hr},target:{kind:"org_unit",id:ids.sales},access_level:"read",superiors_allowed:false,is_active:true});if(y.s<300){mk.push(y.j.data.id);led("- rule LL"+i+" "+y.j.data.id);}else{rec("H11 fill","info",i+" "+y.s+" "+err(y));break;}}
await wait();let off=await A("POST",base+"/sharing-rules",{name:"QA SR LL off",rule_type:"owner",source:{kind:"org_unit",id:ids.hr},target:{kind:"org_unit",id:ids.sales},access_level:"read",superiors_allowed:false,is_active:false});if(off.s<300){mk.push(off.j.data.id);led("- rule LL off "+off.j.data.id);}
await wait();const o=(await A("GET",base+"/sharing-rules/"+off.j.data.id)).j.data;const t=await A("PATCH",base+"/sharing-rules/"+o.id+"/active",{is_active:true,row_version:o.row_version});
rec("H11c switch on beyond 25 refused",t.s===409&&/LIMIT/.test(err(t))?"Pass":"Fail",t.s+" "+err(t));
for(const id of mk){await wait();await A("DELETE",base+"/sharing-rules/"+id);}led("  LL rules deleted");await wait();}

// ---- E4..E6 public levels
let r=await vis('public_read_only');let a=await probe(M,RS);let ds=arr((await A('GET','/data-sharing')).j.data.modules).find(m=>m.module_id===MID);
rec('E4 Public Read Only',a.get===200&&a.edit>=400?'Pass':'Fail',r+' M on S rec '+JSON.stringify(a)+' summary='+ds.record_visibility+' rules_apply='+ds.rules_apply);
r=await vis('public_read_write');a=await probe(M,RS);let d1=await mkrec(Sy,'QA SR S del2');let dd=d1?await M('DELETE',base+'/records/'+d1):null;
ds=arr((await A('GET','/data-sharing')).j.data.modules).find(m=>m.module_id===MID);
rec('E5 Public Read/Write',a.edit<300&&dd&&dd.s>=400?'Pass':'Fail',r+' '+JSON.stringify(a)+' M delete '+(dd&&dd.s)+' rules_apply='+ds.rules_apply);
r=await vis('public_read_write_delete');dd=d1?await M('DELETE',base+'/records/'+d1):null;rec('E6 Public R/W/D',dd&&dd.s<300?'Pass':'Fail',r+' M delete '+(dd&&dd.s)+' '+err(dd));if(dd&&dd.s<300)led('  S del2 deleted by M');
// record share not supported at RW levels
let sh=await Sy('PUT',base+'/records/'+RS+'/shares',{shares:[{principal:{kind:'user',id:ids.m1515},access:'read'}],notify:false});rec('I14 share under Public RWD refused',sh.s>=400?'Pass':'Fail',sh.s+' '+err(sh));
r=await A('PUT',base+'/record-visibility',{mode:'nonsense'});rec('E12 bad level','info',r.s+' '+err(r));
r=await vis('hierarchy');rec('E2 back to Private','info',r);
// ---- I record share by owner S
let ac=await Sy('GET',base+'/records/'+RS+'/access');rec('I0 S access','info',ac.t.slice(0,200));
sh=await Sy('PUT',base+'/records/'+RS+'/shares',{shares:[{principal:{kind:'user',id:ids.m1515},access:'read'}],notify:true});rec('I1 S shares with M read',sh.s<300?'Pass':'Fail',sh.s+' '+err(sh)+' '+sh.t.slice(0,200).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>'));
await sleep(2000);a=await probe(M,RS);rec('I1 M read only',a.get===200&&a.edit>=400?'Pass':'Fail',JSON.stringify(a));
ac=await M('GET',base+'/records/'+RS+'/access');rec('I1 M access shared_access','info',ac.t.slice(0,250));
const lw=await M('GET',base+'/records?view=shared_with_me&page_size=200');rec('I10 Shared to Me (M)',arr(lw.j.data).some(x=>x.id===RS)&&lw.j.meta.total_count<50?'Pass':'Fail','count='+(lw.j.meta&&lw.j.meta.total_count)+' has RS='+arr(lw.j.data).some(x=>x.id===RS)+' has RM='+arr(lw.j.data).some(x=>x.id===RM));
const lb=await Sy('GET',base+'/records?view=shared_by_me&page_size=200');rec('I10 Shared by Me (S)',arr(lb.j.data).some(x=>x.id===RS)&&lb.j.meta.total_count<50?'Pass':'Fail','count='+(lb.j.meta&&lb.j.meta.total_count));
// I6 re-share by M (not owner)
let rs=await M('PUT',base+'/records/'+RS+'/shares',{shares:[{principal:{kind:'user',id:ids.m1515},access:'read'},{principal:{kind:'all_users',id:null},access:'read'}],notify:false});rec('I6 non-owner re-share refused',rs.s===403?'Pass':'Fail',rs.s+' '+err(rs));
// I3 read_write then full_access
sh=await Sy('PUT',base+'/records/'+RS+'/shares',{shares:[{principal:{kind:'user',id:ids.m1515},access:'read_write'}],notify:false});await sleep(1500);a=await probe(M,RS);rec('I5 change to read_write',sh.s<300&&a.edit<300?'Pass':'Fail',sh.s+' '+JSON.stringify(a));
sh=await Sy('PUT',base+'/records/'+RS+'/shares',{shares:[{principal:{kind:'user',id:ids.m1515},access:'full_access'}],notify:false});await sleep(1500);ac=await M('GET',base+'/records/'+RS+'/access');
rec('I3 full access flags',ac.j&&ac.j.data&&ac.j.data.can_delete&&ac.j.data.can_change_owner&&!ac.j.data.can_share?'Pass':'Fail',ac.t.slice(0,220));
// I group / org unit / all users
sh=await Sy('PUT',base+'/records/'+RS+'/shares',{shares:[{principal:{kind:'user_group',id:G.gHR},access:'read'}],notify:false});await sleep(1500);a=await probe(M,RS);rec('I1b share with group',sh.s<300&&a.get===200&&a.edit>=400?'Pass':'Fail',sh.s+' '+err(sh)+' '+JSON.stringify(a));
// group delete while record share exists = non-blocking? use separate group
let gtmp=await A('POST','/iam/groups',{name:'QA SR G Tmp',members:[{kind:'user',id:ids.m1515}]});const gT=gtmp.j.data.group_id;led('- group QA SR G Tmp '+gT);
sh=await Sy('PUT',base+'/records/'+RS+'/shares',{shares:[{principal:{kind:'user_group',id:gT},access:'read'}],notify:false});
let us=await A('GET','/iam/groups/'+gT+'/usages');rec('D4 usages record share','info',us.t.slice(0,300).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>'));
let gd=await A('DELETE','/iam/groups/'+gT);await sleep(1500);a=await probe(M,RS);let ls=await Sy('GET',base+'/records/'+RS+'/shares');
rec('D5b delete group used only by record share','info','delete '+gd.s+' '+err(gd)+' M after '+JSON.stringify(a)+' shares='+ls.t.slice(0,250).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>'));if(gd.s<300)led('  G Tmp deleted');
sh=await Sy('PUT',base+'/records/'+RS+'/shares',{shares:[{principal:{kind:'all_users',id:null},access:'read'}],notify:false});await sleep(1500);a=await probe(M,RS);rec('I2 share with all users',sh.s<300&&a.get===200?'Pass':'Fail',sh.s+' '+err(sh)+' '+JSON.stringify(a));
// invalid
for(const [n,b] of [['bad access',{shares:[{principal:{kind:'user',id:ids.m1515},access:'admin'}]}],['unknown user',{shares:[{principal:{kind:'user',id:'00000000-0000-0000-0000-000000000003'},access:'read'}]}],['duplicate',{shares:[{principal:{kind:'user',id:ids.m1515},access:'read'},{principal:{kind:'user',id:ids.m1515},access:'read_write'}]}],['share with self',{shares:[{principal:{kind:'user',id:ids.samy},access:'read'}]}]]){const x=await Sy('PUT',base+'/records/'+RS+'/shares',{...b,notify:false});rec('I8 '+n,x.s>=400&&x.s<500?'Pass':'Info',x.s+' '+err(x));}
// remove all
let ra=await Sy('DELETE',base+'/records/'+RS+'/shares');await sleep(1500);a=await probe(M,RS);rec('I5 remove all',ra.s<300&&a.get>=400?'Pass':'Fail',ra.s+' '+JSON.stringify(a));
// remove one
sh=await Sy('PUT',base+'/records/'+RS+'/shares',{shares:[{principal:{kind:'user',id:ids.m1515},access:'read'}],notify:false});ls=await Sy('GET',base+'/records/'+RS+'/shares');const s1=arr(ls.j.data.shares)[0];
let ro=s1?await Sy('DELETE',base+'/records/'+RS+'/shares/'+(s1.id||s1.share_id)):null;await sleep(1500);a=await probe(M,RS);rec('I5 remove one',ro&&ro.s<300&&a.get>=400?'Pass':'Fail',(ro&&ro.s)+' '+JSON.stringify(a)+' shareKeys='+Object.keys(s1||{}).join(','));
// I9 limit 50: try 51 principals? only few principals exist; check max_shares value
rec('I9 share limit','info','max_shares='+(ls.j.data&&ls.j.data.max_shares)+' (not reachable: only 10 users)');
// I12 notification for M
const nt=await M('GET','/notifications?page_size=20');rec('I12 notification to M','info',nt.s+' '+JSON.stringify(arr(nt.j&&nt.j.data).filter(x=>/shar/i.test(JSON.stringify(x))).slice(0,2)).slice(0,400).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>'));
// I11 timeline
const tl=await A('GET',base+'/records/'+RS+'/timeline?page_size=50');rec('I11 timeline share events','info',tl.s+' '+JSON.stringify(arr(tl.j&&tl.j.data).filter(x=>/shar/i.test(JSON.stringify(x))).map(x=>x.event_type||x.type||x.action)).slice(0,300));
// ---- A permissions as M and S
for(const [lab,c] of [['M',M],['S',Sy]]){const o=[];
 o.push('POST group '+(await c('POST','/iam/groups',{name:'QA SR G by '+lab,members:[{kind:'user',id:ids.samy}]})).s);
 o.push('GET groups '+(await c('GET','/iam/groups')).s);
 o.push('PUT vis '+(await c('PUT',base+'/record-visibility',{mode:'public_read_only'})).s);
 o.push('POST rule '+(await c('POST',base+'/sharing-rules',{name:'QA SR by '+lab,rule_type:'owner',source:{kind:'org_unit',id:ids.hr},target:{kind:'org_unit',id:ids.sales},access_level:'read',superiors_allowed:false,is_active:true})).s);
 o.push('GET rules '+(await c('GET',base+'/sharing-rules')).s);
 o.push('GET data-sharing '+(await c('GET','/data-sharing')).s);
 rec('A4 '+lab+' admin APIs',/POST group 2|PUT vis 2|POST rule 2/.test(o.join(' '))?'Fail':'Pass',o.join(', '));}
await vis('hierarchy');
// A8 no token
const nt2=await fetch('https://staging-crm.taviportal.com/api/v1/iam/groups',{headers:{'x-app-key':'crm','x-tenant-id':'a7a7a7a7-0000-0000-0000-000000000004'}});rec('A8 no token',nt2.status===401?'Pass':'Fail',''+nt2.status);
// D5 delete group used by sharing rule -> blocked
let rr=await A('POST',base+'/sharing-rules',{name:'QA SR Uses Group',rule_type:'owner',source:{kind:'user_group',id:G.gT2},target:{kind:'user_group',id:G.gHR},access_level:'read',superiors_allowed:false,is_active:false});if(rr.s<300)led('- rule Uses Group '+rr.j.data.id);
gd=await A('DELETE','/iam/groups/'+G.gT2);us=await A('GET','/iam/groups/'+G.gT2+'/usages');
rec('D5 delete group used by rule blocked',gd.s>=400?'Pass':'Fail',gd.s+' '+err(gd)+' usages='+us.t.slice(0,300).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>'));
// K6 delete org unit used by rule? skip (real org units). audit log
const au=await A('GET','/audit-log?page_size=100');const au2=au.s===200?au:await A('GET','/audit/logs?page_size=100');
rec('A10 audit log','info',au2.s+' '+JSON.stringify(arr(au2.j&&au2.j.data).filter(x=>/group|shar|visib/i.test(JSON.stringify(x))).slice(0,6).map(x=>[x.entity_type||x.entityType,x.action||x.event,x.entity_name||x.entityName].join('/'))).slice(0,600));
if(rr.s<300){await A('DELETE',base+'/sharing-rules/'+rr.j.data.id);led('  deleted Uses Group');}
console.log('DONE');
})().catch(e=>{console.error('ERR',e.stack);process.exit(1)});
