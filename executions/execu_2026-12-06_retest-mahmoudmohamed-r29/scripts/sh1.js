// NDC-3486, 3487 (API part), 3488, 3489
const LEADS='841043e1-c078-41f9-8d6e-dfd61bee45c3';const OWN='97be04b6-0a08-4883-aa51-e1650b11cab7',M='3445ec4a-020e-4f12-b156-dd2de7610164';
const OU={sales:'60aeb9ce-e602-4e95-aaef-de3ceba25a3e',hr:'5533f730-cd59-4432-970b-86090192787d'};
const res={};made.sh=made.sh||{};const idle=async()=>{for(let i=0;i<40;i++){const r=await api('crm','GET','/modules/'+LEADS+'/sharing-rules/recalculation');const st=r.j?.data?.status;if(['idle','completed','failed'].includes(st))return st;await sleep(3000);}return 'timeout';};
const vals=o=>Object.entries(o).map(([k,v])=>({field:k,value:{kind:'string',value:String(v)}}));
// 3486: share an owner report with a group containing M; M opens it
const g=await api('crm','POST','/iam/groups',{name:'QA RT29 Grp',members:[{kind:'user',id:M}]});const gid=g.j?.data?.group_id;res.group=E(g).slice(0,200);if(gid){made.sh.group=gid;keep();led('CRM group QA RT29 Grp '+gid);}
const reps=L((await api('crm','GET','/reporting/reports?per_page=50')).j?.data);const rp=reps.find(x=>x.owner_id===OWN&&x.can_manage_sharing);res.report=rp&&{id:rp.id,name:rp.name};
const MC=c('mahmoud.mahamed1515');
const before=await MC('crm','GET','/reporting/reports/'+rp.id);res.M_before=before.s;
const sh=await api('crm','POST','/reporting/reports/'+rp.id+'/shares',{principal_id:gid,principal_type:'user_group',permission:'view',drill_down:false,drill_through:false,underlying_data:false,export:false});res.share=E(sh).slice(0,300);
if(sh.s<300){const all=L((await api('crm','GET','/reporting/reports/'+rp.id+'/shares')).j?.data?.data||[]);const x=all.find(s=>s.principal_id===gid);made.sh.repShare=x&&x.id;made.sh.report=rp.id;keep();led('report share group on '+rp.id+' share '+(x&&x.id));res.shareListed=x&&{type:x.principal_type,perm:x.permission,name:x.principal_name};}
await sleep(3000);const after=await MC('crm','GET','/reporting/reports/'+rp.id);res.M_after=after.s+' '+(after.j?.data?.name||'');
const run=await MC('crm','POST','/reporting/reports/'+rp.id+'/run',{});res.M_run=E(run).slice(0,150);
const lst=L((await MC('crm','GET','/reporting/reports?per_page=100')).j?.data);res.M_list=lst.some(x=>x.id===rp.id);
// 3487 API: 120 ok, 121 refused
const n120='QA RT29 '+'x'.repeat(112),n121=n120+'y';
await idle();let r=await api('crm','POST','/modules/'+LEADS+'/sharing-rules',{name:n121,rule_type:'owner',source:{kind:'org_unit',id:OU.sales},target:{kind:'org_unit',id:OU.hr},access_level:'read',is_active:true,superiors_allowed:false});res.r121=E(r).slice(0,200);if(r.j?.data?.id){made.sh.rules=(made.sh.rules||[]).concat(r.j.data.id);keep();led('rule 121 (should fail) '+r.j.data.id);}
// 3488: create, off, off again, on, on again
await idle();r=await api('crm','POST','/modules/'+LEADS+'/sharing-rules',{name:n120,rule_type:'owner',source:{kind:'org_unit',id:OU.sales},target:{kind:'org_unit',id:OU.hr},access_level:'read',is_active:true,superiors_allowed:false});res.r120=E(r).slice(0,200);const rid=r.j?.data?.id;if(rid){made.sh.rules=(made.sh.rules||[]).concat(rid);keep();led('CRM sharing rule QA RT29 (120 chars) '+rid);}
const act=async on=>{const gr=(await api('crm','GET','/modules/'+LEADS+'/sharing-rules/'+rid)).j?.data;await idle();const x=await api('crm','PATCH','/modules/'+LEADS+'/sharing-rules/'+rid+'/active',{is_active:on,row_version:gr.row_version});await idle();return {s:x.s,code:x.j?.error?.code,msg:(x.j?.error?.message||'').slice(0,160),is_active:x.j?.data?.is_active,rv:gr.row_version+'->'+(x.j?.data?.row_version??'')};};
res.off1=await act(false);res.off2=await act(false);res.on1=await act(true);res.on2=await act(true);
// 3489: lead owned by owner, share with owner
const ld=await api('crm','POST','/modules/'+LEADS+'/records',{data:vals({first_name:'QA RT29 share',last_name:'Owner',single_line_3_9:'x'})});const lid=ld.j?.data?.id;res.lead=E(ld).slice(0,200);if(lid){made.sh.lead=lid;keep();led('CRM lead QA RT29 share Owner '+lid);}
const own=flat((await api('crm','GET','/modules/'+LEADS+'/records/'+lid)).j?.data?.data).owner;res.leadOwner=own===OWN?'owner':String(own);
const s1=await api('crm','PUT','/modules/'+LEADS+'/records/'+lid+'/shares',{shares:[{principal:{kind:'user',id:OWN},access:'read'}],notify:false});res.shareOwner={s:s1.s,code:s1.j?.error?.code,msg:(s1.j?.error?.message||'').slice(0,200)};
const s2=await api('crm','PUT','/modules/'+LEADS+'/records/'+lid+'/shares',{shares:[{principal:{kind:'user',id:OWN},access:'read'},{principal:{kind:'user',id:M},access:'read'}],notify:false});res.shareOwnerPlusM={s:s2.s,code:s2.j?.error?.code,msg:(s2.j?.error?.message||'').slice(0,200)};
const ls=await api('crm','GET','/modules/'+LEADS+'/records/'+lid+'/shares');const items=L(ls.j?.data?.shares||ls.j?.data);res.sharesNow=items.map(s=>(s.principal?.id===OWN?'OWNER':s.principal?.id===M?'M':s.principal?.kind)+':'+s.access);
const s3=await api('crm','PUT','/modules/'+LEADS+'/records/'+lid+'/shares',{shares:[{principal:{kind:'user',id:M},access:'read'}],notify:false});res.shareMonly=s3.s;
fs.writeFileSync(RUN+'/out/sh1.json',JSON.stringify(res,null,1));return res;
