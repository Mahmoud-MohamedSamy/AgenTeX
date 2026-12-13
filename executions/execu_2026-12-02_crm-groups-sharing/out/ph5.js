(async()=>{
const {client,sleep,arr,err,S,fs}=require('./lib.js');const E=process.env.E;
const A=client('ndc-staging-owner'),Sy=client('Mahmoud Samy'),M=client('mahmoud.mahamed1515');
const ids=JSON.parse(fs.readFileSync(E+'/out/ids.json'));const G=JSON.parse(fs.readFileSync(E+'/out/groups.json'));const {RS,RM,RA,RC}=JSON.parse(fs.readFileSync(E+'/out/recs.json'));
const MID='ff3cfdfb-d6a5-4598-9574-44673d07e619';const base='/modules/'+MID;
const rec=(id,v,f)=>{console.log([id,v,f].join(' | '));fs.appendFileSync(E+'/results.tsv',[id,v,f].join('\t')+'\n');};
const led=t=>fs.appendFileSync(E+'/ledger.md',t+'\n');const X=s=>String(s).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>');
const wait=async()=>{for(let i=0;i<90;i++){const r=await A('GET',base+'/sharing-rules/recalculation');const st=r.j&&r.j.data&&r.j.data.status;if(st&&st!=='queued'&&st!=='processing')return st;await sleep(2000);}return 'timeout';};
const probe=async(c,rid)=>{const g=await c('GET',base+'/records/'+rid);let p=null;if(g.s===200){p=await c('PATCH',base+'/records/'+rid,{data:[{field:'reg_note',value:S('qa probe '+Date.now())}]});}return {get:g.s,edit:p?p.s:'-'};};
const put=(b)=>A('PUT',base+'/records/'+RA+'/shares',{notify:false,...b});
const view=async(c,v)=>{const r=await c('GET',base+'/records?page_size=200&view_id='+v);return {s:r.s,n:r.j&&r.j.meta&&r.j.meta.total_count,ids:arr(r.j&&r.j.data).map(x=>x.id),e:err(r)};};
rec('I7 S without Share permission','Pass','S can_share=false; PUT shares → 403 RECORD_SHARE_FORBIDDEN (User profile has no Share permission)');
rec('I10a view=shared_with_me param','info','legacy ?view= is ignored (M got own record); UI uses view_id=system:shared_to_me');
let ac=await A('GET',base+'/records/'+RA+'/access');rec('I0 ADM access RA','info',ac.t.slice(0,200));
let sh=await put({shares:[{principal:{kind:'user',id:ids.m1515},access:'read'}],notify:true});rec('I1 ADM shares RA with M read',sh.s<300?'Pass':'Fail',sh.s+' '+err(sh)+' '+X(sh.t.slice(0,300)));
await sleep(2000);let a=await probe(M,RA);rec('I1 M read only on RA',a.get===200&&a.edit>=400?'Pass':'Fail',JSON.stringify(a));
ac=await M('GET',base+'/records/'+RA+'/access');rec('I1 M access shared_access',ac.j&&ac.j.data&&ac.j.data.shared_access?'Pass':'Info',ac.t.slice(0,250));
let v=await view(M,'system:shared_to_me');rec('I10 Shared to Me (M)',v.ids.includes(RA)&&!v.ids.includes(RM)?'Pass':'Fail','status '+v.s+' count='+v.n+' hasRA='+v.ids.includes(RA)+' hasRM(own)='+v.ids.includes(RM)+' '+v.e);
v=await view(A,'system:shared_by_me');rec('I10 Shared by Me (ADM)',v.ids.includes(RA)?'Pass':'Fail','status '+v.s+' count='+v.n+' hasRA='+v.ids.includes(RA)+' '+v.e);
v=await view(Sy,'system:shared_to_me');rec('I10 Shared to Me (S, nothing shared)',v.n===0||!v.ids.includes(RA)?'Pass':'Fail','count='+v.n);
let rs=await M('PUT',base+'/records/'+RA+'/shares',{shares:[{principal:{kind:'all_users',id:null},access:'read'}],notify:false});rec('I6 shared user re-shares',rs.s===403?'Pass':'Fail',rs.s+' '+err(rs));
sh=await put({shares:[{principal:{kind:'user',id:ids.m1515},access:'read_write'}]});await sleep(1500);a=await probe(M,RA);rec('I5 change to read_write',sh.s<300&&a.edit<300?'Pass':'Fail',sh.s+' '+JSON.stringify(a));
sh=await put({shares:[{principal:{kind:'user',id:ids.m1515},access:'full_access'}]});await sleep(1500);ac=await M('GET',base+'/records/'+RA+'/access');const fa=ac.j&&ac.j.data||{};
rec('I3 full access: delete + owner, no share',fa.can_delete&&fa.can_change_owner&&!fa.can_share?'Pass':'Fail',ac.t.slice(0,220));
rs=await M('PUT',base+'/records/'+RA+'/shares',{shares:[{principal:{kind:'user',id:ids.samy},access:'read'}],notify:false});rec('I3b full-access user cannot re-share',rs.s===403?'Pass':'Fail',rs.s+' '+err(rs));
sh=await put({shares:[{principal:{kind:'user_group',id:G.gHR},access:'read'}]});await sleep(1500);a=await probe(M,RA);rec('I1b share with group',sh.s<300&&a.get===200&&a.edit>=400?'Pass':'Fail',sh.s+' '+err(sh)+' '+JSON.stringify(a));
sh=await put({shares:[{principal:{kind:'org_unit',id:ids.sales},access:'read'}]});await sleep(1500);a=await probe(Sy,RA);let b=await probe(M,RA);rec('I1c share with org unit',sh.s<300&&a.get===200&&b.get>=400?'Pass':'Fail',sh.s+' S '+JSON.stringify(a)+' M '+JSON.stringify(b));
// group used only by a record share: delete not blocked, share ends
let gt=await A('POST','/iam/groups',{name:'QA SR G Tmp',members:[{kind:'user',id:ids.m1515}]});const gT=gt.j.data.group_id;led('- group QA SR G Tmp '+gT);
sh=await put({shares:[{principal:{kind:'user_group',id:gT},access:'read'}]});await sleep(1500);a=await probe(M,RA);
let us=await A('GET','/iam/groups/'+gT+'/usages');rec('D4 usages lists record share',/record_share/.test(us.t)?'Pass':'Fail',X(us.t.slice(0,300)));
let gd=await A('DELETE','/iam/groups/'+gT);await sleep(2000);let b2=await probe(M,RA);let ls=await A('GET',base+'/records/'+RA+'/shares');
rec('D5b delete group used by record share',gd.s<300&&a.get===200&&b2.get>=400?'Pass':'Fail','before '+a.get+' delete '+gd.s+' '+err(gd)+' after '+b2.get+' shares='+X(ls.t.slice(0,300)));if(gd.s<300)led('  G Tmp deleted');
sh=await put({shares:[{principal:{kind:'all_users',id:null},access:'read'}]});await sleep(1500);a=await probe(Sy,RA);rec('I2 share with all users',sh.s<300&&a.get===200&&a.edit>=400?'Pass':'Fail',sh.s+' '+err(sh)+' '+JSON.stringify(a));
for(const [n,bb] of [['bad access',{shares:[{principal:{kind:'user',id:ids.m1515},access:'admin'}]}],['unknown user',{shares:[{principal:{kind:'user',id:'00000000-0000-0000-0000-000000000003'},access:'read'}]}],['duplicate',{shares:[{principal:{kind:'user',id:ids.m1515},access:'read'},{principal:{kind:'user',id:ids.m1515},access:'read_write'}]}],['share with owner self',{shares:[{principal:{kind:'user',id:(await A('GET','/iam/me')).j.data.user_id},access:'read'}]}],['user without CRM / unknown kind',{shares:[{principal:{kind:'team',id:ids.hr},access:'read'}]}]]){const x=await put(bb);rec('I8 '+n,x.s>=400&&x.s<500?'Pass':'Info',x.s+' '+err(x));}
let ra=await A('DELETE',base+'/records/'+RA+'/shares');await sleep(1500);a=await probe(Sy,RA);rec('I5 remove all',ra.s<300&&a.get>=400?'Pass':'Fail',ra.s+' '+JSON.stringify(a));
sh=await put({shares:[{principal:{kind:'user',id:ids.m1515},access:'read'},{principal:{kind:'user',id:ids.samy},access:'read'}]});ls=await A('GET',base+'/records/'+RA+'/shares');const sl=arr(ls.j.data.shares);const one=sl.find(x=>JSON.stringify(x).includes(ids.m1515));
let ro=one?await A('DELETE',base+'/records/'+RA+'/shares/'+(one.id||one.share_id)):null;await sleep(1500);a=await probe(M,RA);b=await probe(Sy,RA);rec('I5 remove one',ro&&ro.s<300&&a.get>=400&&b.get===200?'Pass':'Fail',(ro&&ro.s)+' M '+JSON.stringify(a)+' S '+JSON.stringify(b)+' keys='+Object.keys(one||{}).join(','));
rec('I9 share limit','info','max_shares='+ls.j.data.max_shares);
const nt=await M('GET','/notifications?per_page=30');rec('I12 notification to M','info',nt.s+' '+X(JSON.stringify(arr(nt.j&&(nt.j.data&&nt.j.data.items||nt.j.data)).filter(x=>/shar/i.test(JSON.stringify(x))).slice(0,2))).slice(0,400));
const tl=await A('GET',base+'/records/'+RA+'/timeline?per_page=50');rec('I11 timeline share events','info',tl.s+' '+X(JSON.stringify(arr(tl.j&&(tl.j.data&&tl.j.data.items||tl.j.data)).filter(x=>/shar/i.test(JSON.stringify(x))).map(x=>x.event_type||x.type||x.action||x.kind)).slice(0,300)));
await A('DELETE',base+'/records/'+RA+'/shares');
for(const [lab,c] of [['M',M],['S',Sy]]){const o=[];
 const g=await c('POST','/iam/groups',{name:'QA SR G by '+lab,members:[{kind:'user',id:ids.samy}]});o.push('POST group '+g.s);if(g.s<300)led('- group by '+lab+' '+g.j.data.group_id);
 o.push('GET groups '+(await c('GET','/iam/groups')).s);
 o.push('PUT vis '+(await c('PUT',base+'/record-visibility',{mode:'public_read_only'})).s);
 const r=await c('POST',base+'/sharing-rules',{name:'QA SR by '+lab,rule_type:'owner',source:{kind:'org_unit',id:ids.hr},target:{kind:'org_unit',id:ids.sales},access_level:'read',superiors_allowed:false,is_active:true});o.push('POST rule '+r.s);if(r.s<300)led('- rule by '+lab+' '+r.j.data.id);
 o.push('GET rules '+(await c('GET',base+'/sharing-rules')).s);o.push('GET data-sharing '+(await c('GET','/data-sharing')).s);
 rec('A4 '+lab+' admin APIs',/POST group 2|PUT vis 2|POST rule 2/.test(o.join(' '))?'Fail':'Pass',o.join(', '));}
const mv=arr((await A('GET','/modules')).j.data).find(x=>x.id===MID).recordVisibility;if(mv!=='hierarchy'){await A('PUT',base+'/record-visibility',{mode:'hierarchy'});}
const nt2=await fetch('https://staging-crm.taviportal.com/api/v1/iam/groups',{headers:{'x-app-key':'crm','x-tenant-id':'a7a7a7a7-0000-0000-0000-000000000004'}});rec('A8 no token',nt2.status===401?'Pass':'Fail',''+nt2.status);
let rr=await A('POST',base+'/sharing-rules',{name:'QA SR Uses Group',rule_type:'owner',source:{kind:'user_group',id:G.gT2},target:{kind:'user_group',id:G.gHR},access_level:'read',superiors_allowed:false,is_active:false});if(rr.s<300)led('- rule Uses Group '+rr.j.data.id);
let gd2=await A('DELETE','/iam/groups/'+G.gT2);us=await A('GET','/iam/groups/'+G.gT2+'/usages');
rec('D5 delete group used by rule blocked',gd2.s>=400?'Pass':'Fail',gd2.s+' '+err(gd2)+' usages='+X(us.t.slice(0,300)));
// mixed group contains HR tree group: delete HR tree blocked (member of another group)
gd2=await A('DELETE','/iam/groups/'+G.gHR);rec('D5c delete group that is member of another',gd2.s>=400?'Pass':'Fail',gd2.s+' '+err(gd2));
await wait();if(rr.s<300){await A('DELETE',base+'/sharing-rules/'+rr.j.data.id);led('  deleted Uses Group');}
for(const p of ['/audit-log?per_page=100','/audit/logs?per_page=100','/audit-logs?per_page=100','/settings/audit-log?per_page=100']){const au=await A('GET',p);if(au.s===200){rec('A10 audit log','info',p+' '+X(JSON.stringify(arr(au.j.data&&au.j.data.items||au.j.data).filter(x=>/group|shar|visib/i.test(JSON.stringify(x))).slice(0,8).map(x=>[x.entity_type||x.entityType||x.resource_type,x.action||x.event||x.operation,(x.entity_name||x.entityName||x.resource_name||'').slice(0,30)].join('/')))).slice(0,700));break;}else rec('A10 audit path '+p,'info',''+au.s);}
console.log('DONE');
})().catch(e=>{console.error('ERR',e.stack);process.exit(1)});
