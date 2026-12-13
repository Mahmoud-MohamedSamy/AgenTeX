eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={D6:{},D13:{}};const AS6B='ce1d8a43-07df-4b37-891c-cc8b2eceec6f';const TECH='19510fdc-91f3-4a7a-8888-153f1318b765';
const sv=()=>fs.writeFileSync(RUN+'/out/r8b.json',JSON.stringify(o,null,1));const G=async id=>(await O('GET','/desk/departments/'+id)).j?.data||{};
const tech=await G(TECH);o.techKeys=Object.keys(tech).filter(k=>/visib|help|display|count/i.test(k)).map(k=>k+'='+JSON.stringify(tech[k]));
const c=await O('POST','/desk/departments',{name:'QA HWA RT8b Dept',agent_user_ids:[]});const D=c.j?.data?.id;o.create=c.s+' '+(c.s>=300?c.t.slice(0,300):'');if(!D){sv();return o}
ledger(`8 Dec D6/D13 retest b: department "QA HWA RT8b Dept" ${D} — DELETE`);
let d=await G(D);o.D13.new=Object.keys(d).filter(k=>/visib|help|display|count|agent/i.test(k)).map(k=>k+'='+JSON.stringify(d[k]));
for(const b of [{display_in_help_center:true},{visibility:'public'},{name:d.name,display_in_help_center:true}]){const r=await O('PATCH','/desk/departments/'+D,b);const x=await G(D);o.D13['pub '+Object.keys(b).join('+')]=r.s+' '+x.visibility+(r.s>=300?' '+r.t.slice(0,220):'');if(x.visibility==='public')break}
d=await G(D);
if(d.visibility==='public'){const keep=['name','help_center_display_name','logo_file_id','description','visibility','routing_strategy','is_active','agent_user_ids','view_only_agent_user_ids','cc_enabled','auto_private_non_contacts','send_as_email_enabled','mass_comments_enabled','scheduled_replies_enabled','scheduled_reply_cancel_on_customer_reply','scheduled_reply_cancel_on_close','team_assignment_enabled'];
 const body=Object.fromEntries(keep.filter(k=>k in d).map(k=>[k,d[k]]));body.description='QA HWA RT8b full body';o.D13.sent='visibility='+body.visibility;
 const pa=await O('PATCH','/desk/departments/'+D,body);let x=await G(D);o.D13.fullBody=pa.s+' → '+x.visibility+(pa.s>=300?' '+pa.t.slice(0,200):'');
 await O('PATCH','/desk/departments/'+D,{display_in_help_center:true});x=await G(D);o.D13.back=x.visibility;
 const pb=await O('PATCH','/desk/departments/'+D,{description:'QA HWA RT8b one field'});x=await G(D);o.D13.oneField=pb.s+' → '+x.visibility+(pb.s>=300?' '+pb.t.slice(0,200):'')}
sv();
// D6 with no agents
o.D6.count0=(await G(D)).ticket_count;const tids=[];
for(let i=1;i<=3;i++){const s='QA HWA RT8b D6 ticket '+i;const b={data:[['subject',s],['department',D],['status','Open'],['email','qa.hwa.guest@example.com']].map(([f,v])=>({field:f,value:enc(v)}))};const r=await O('POST','/modules/'+TM+'/records',b);const id=r.j?.data?.id;if(id){tids.push(id);ledger(`8 Dec D6 retest b: ticket "${s}" ${id} — DELETE`)}}
await sleep(8000);o.D6.made=tids.length;o.D6.count1=(await G(D)).ticket_count;
const tryDel=await O('DELETE','/desk/departments/'+D);o.D6.deleteWithLiveTickets=tryDel.s+' '+tryDel.t.slice(0,250);
if(tryDel.s<300){o.D6.note='deleted while tickets live';}
else{for(const id of tids)await O('DELETE','/modules/'+TM+'/records/'+id);await sleep(3000);o.D6.count2=(await G(D)).ticket_count;
 const bin=arr((await O('GET','/audit/recycle-bin/items?limit=200')).j?.data);const mine=bin.filter(x=>/QA HWA RT8b D6 ticket/.test(JSON.stringify(x)));o.D6.binFound=mine.length;o.D6.purge=mine.length?(await O('POST','/audit/recycle-bin/delete',{ids:mine.map(x=>x.id)})).s:'none';await sleep(3000);o.D6.count3=(await G(D)).ticket_count;
 const del=await O('DELETE','/desk/departments/'+D);o.D6.deleteAfterPurge=del.s+' '+del.t.slice(0,300);
 if(del.s>=300){o.as6b0=(await G(AS6B)).ticket_count;const d2=await O('DELETE',`/desk/departments/${D}?transfer_to_department_id=${AS6B}`);o.D6.deleteWithTransfer=d2.s;o.as6b1=(await G(AS6B)).ticket_count}}
o.D6.gone=(await O('GET','/desk/departments/'+D)).s;
// tickets left (if dept was deleted with live tickets)
o.ticketsLeft=[];for(const id of tids){const g=await O('GET','/modules/'+TM+'/records/'+id);if(g.s===200){o.ticketsLeft.push(id);await O('DELETE','/modules/'+TM+'/records/'+id)}}
await sleep(2000);const bin2=arr((await O('GET','/audit/recycle-bin/items?limit=200')).j?.data);const m2=bin2.filter(x=>/QA HWA RT8b/.test(JSON.stringify(x)));o.binLeft=m2.length;if(m2.length)o.purge2=(await O('POST','/audit/recycle-bin/delete',{ids:m2.map(x=>x.id)})).s;
ledger('CLEANUP 8 Dec D6/D13 retest b: '+JSON.stringify({gone:o.D6.gone,ticketsLeft:o.ticketsLeft.length,purge2:o.purge2}));sv();return o;
