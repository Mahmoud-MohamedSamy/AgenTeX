eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={D6:{},D13:{},D12:{}};const AS6B='ce1d8a43-07df-4b37-891c-cc8b2eceec6f';
const sv=()=>fs.writeFileSync(RUN+'/out/r8.json',JSON.stringify(o,null,1));
const G=async id=>(await O('GET','/desk/departments/'+id)).j?.data||{};
// ---- D12 AI policy save
{const x=o.D12;const p=(await O('GET','/ai/policy')).j.data;fs.writeFileSync(RUN+'/out/r8-ai-policy-baseline.json',JSON.stringify(p,null,1));x.v0=p.version;x.agents0=!!p.descriptor.features?.agents?.enabled;
 const d=JSON.parse(JSON.stringify(p.descriptor));d.features.agents={...(d.features.agents||{}),enabled:!x.agents0};
 const r1=await O('PUT','/ai/policy',{expected_version:p.version,descriptor:d});x.save1=r1.s+' '+(r1.s>=300?r1.t.slice(0,200):'');
 const p1=(await O('GET','/ai/policy')).j.data;x.v1=p1.version;x.agents1=!!p1.descriptor.features?.agents?.enabled;
 if(x.agents1!==x.agents0)ledger(`8 Dec D12 retest: WT /ai/policy agents ${x.agents0} → ${x.agents1} (v${x.v0}→v${x.v1}) — REVERT from out/r8-ai-policy-baseline.json`);
 const back=JSON.parse(JSON.stringify(p.descriptor));const r2=await O('PUT','/ai/policy',{expected_version:p1.version,descriptor:back});x.save2=r2.s+' '+(r2.s>=300?r2.t.slice(0,200):'');
 const p2=(await O('GET','/ai/policy')).j.data;x.v2=p2.version;x.agents2=!!p2.descriptor.features?.agents?.enabled;x.sameAsBaseline=JSON.stringify(p2.descriptor)===JSON.stringify(p.descriptor);
 if(x.sameAsBaseline)ledger('8 Dec D12 retest: AI policy back to baseline (v'+x.v2+')');sv()}
// ---- D6 + D13 on a throwaway QA department
const c=await O('POST','/desk/departments',{name:'QA HWA RT8 Dept',agent_user_ids:[U.OWN]});const D=c.j?.data?.id;o.D6.create=c.s+' '+(c.s>=300?c.t.slice(0,200):'');if(!D){sv();return o}
ledger(`8 Dec D6/D13 retest: department "QA HWA RT8 Dept" ${D} — DELETE`);
let d=await G(D);o.D13.new={visibility:d.visibility,dihc:d.display_in_help_center};
const pub=await O('PATCH','/desk/departments/'+D,{display_in_help_center:true});d=await G(D);o.D13.madePublic=pub.s+' '+d.visibility;
// D13 a: full body incl visibility public, without display_in_help_center
const keep=['name','help_center_display_name','logo_file_id','description','visibility','routing_strategy','is_active','agent_user_ids','view_only_agent_user_ids','cc_enabled','auto_private_non_contacts','send_as_email_enabled','mass_comments_enabled','scheduled_replies_enabled','scheduled_reply_cancel_on_customer_reply','scheduled_reply_cancel_on_close','team_assignment_enabled'];
const body=Object.fromEntries(keep.filter(k=>k in d).map(k=>[k,d[k]]));body.description='QA HWA RT8 D13 full body';o.D13.sentVisibility=body.visibility;
const pa=await O('PATCH','/desk/departments/'+D,body);let d2=await G(D);o.D13.fullBody={st:pa.s,visibilityAfter:d2.visibility,dihcAfter:d2.display_in_help_center,desc:d2.description};
await O('PATCH','/desk/departments/'+D,{display_in_help_center:true});d2=await G(D);o.D13.restored1=d2.visibility;
// D13 b: one field only
const pb=await O('PATCH','/desk/departments/'+D,{description:'QA HWA RT8 D13 one field'});d2=await G(D);o.D13.oneField={st:pb.s,visibilityAfter:d2.visibility,dihcAfter:d2.display_in_help_center};
await O('PATCH','/desk/departments/'+D,{display_in_help_center:true});d2=await G(D);o.D13.restored2=d2.visibility;sv();
// D6
o.D6.count0=(await G(D)).ticket_count;const tids=[];
for(let i=1;i<=3;i++){const s='QA HWA RT8 D6 ticket '+i;const b={data:[['subject',s],['department',D],['status','Open'],['email','qa.hwa.guest@example.com']].map(([f,v])=>({field:f,value:enc(v)}))};const r=await O('POST','/modules/'+TM+'/records',b);const id=r.j?.data?.id;if(id){tids.push(id);ledger(`8 Dec D6 retest: ticket "${s}" ${id} — DELETE`)}else o.D6['t'+i]=r.s+' '+r.t.slice(0,200)}
await sleep(3000);o.D6.made=tids.length;o.D6.count1=(await G(D)).ticket_count;
o.D6.del=[];for(const id of tids)o.D6.del.push((await O('DELETE','/modules/'+TM+'/records/'+id)).s);await sleep(2000);o.D6.count2=(await G(D)).ticket_count;
const bin=arr((await O('GET','/audit/recycle-bin/items?limit=200')).j?.data);const mine=bin.filter(x=>/QA HWA RT8 D6 ticket/.test(JSON.stringify(x)));o.D6.binFound=mine.length;
o.D6.purge=mine.length?(await O('POST','/audit/recycle-bin/delete',{ids:mine.map(x=>x.id)})).s:'none';await sleep(2000);o.D6.count3=(await G(D)).ticket_count;
const as6b0=(await G(AS6B)).ticket_count;o.D6.as6b0=as6b0;
const del=await O('DELETE','/desk/departments/'+D);o.D6.deleteNoTransfer=del.s+' '+(del.s>=300?del.t.slice(0,300):'');
if(del.s>=300){const del2=await O('DELETE',`/desk/departments/${D}?transfer_to_department_id=${AS6B}`);o.D6.deleteWithTransfer=del2.s+' '+(del2.s>=300?del2.t.slice(0,200):'');o.D6.as6b1=(await G(AS6B)).ticket_count}
o.D6.deptGone=(await O('GET','/desk/departments/'+D)).s;
const bin2=arr((await O('GET','/audit/recycle-bin/items?limit=200')).j?.data);const m2=bin2.filter(x=>/QA HWA RT8/.test(JSON.stringify(x)));o.D6.binDept=m2.length;if(m2.length)o.D6.purgeDept=(await O('POST','/audit/recycle-bin/delete',{ids:m2.map(x=>x.id)})).s;
ledger('CLEANUP 8 Dec D6/D13 retest: '+JSON.stringify({gone:o.D6.deptGone,del:o.D6.deleteNoTransfer.slice(0,60),purgeT:o.D6.purge,purgeDept:o.D6.purgeDept}));
sv();return o;
