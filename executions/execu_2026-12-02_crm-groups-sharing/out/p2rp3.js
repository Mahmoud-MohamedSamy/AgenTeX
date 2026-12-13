(async()=>{const {A,ids,ST,save,rec,led,X,vals,LEADS,err,sleep}=require('./lib2.js');
const d=(await A('GET','/workflow/review-processes/'+ST.rp1)).j.data;const L=d.layoutId;
const keep=['name','description','criteria','channels','fields','rules','notifications','sla','retentionDays','notifyOnAutoDelete','adminUserIds','allowAdminEdit','webhookUrl','rejectionReasons','eventFunctions','layoutId'];
const b=Object.fromEntries(keep.map(k=>[k,d[k]]));b.rules[0].reviewers=[{kind:'user_group',values:[ST.gOM]}];
let p=await A('PATCH','/workflow/review-processes/'+ST.rp1,{...b});
rec('RP8 change reviewers to another group','info',p.s+' '+err(p).slice(0,250));if(p.s>=300)return;
const r=await A('POST','/modules/'+LEADS+'/records',{layout_id:L,source:'manual',data:vals({first_name:'QA SR RP 2',last_name:'Reg',single_line_3_9:'x'})});const id=r.j.data.id;ST.leads['QA SR RP 2']=id;save();led('- lead QA SR RP 2 '+id);
await sleep(6000);const q=await A('GET','/workflow/reviews/me');rec('RP9 owner (group member) gets review in queue',q.t.includes(id)?'Pass':'Fail','inQueue='+q.t.includes(id));
const h=(await A('GET','/workflow/reviews/records/'+LEADS+'/'+id+'/history')).j.data;const req=h.cycles[0]&&h.cycles[0].requestId;
for(const v of ['approve','accept']){const a=await A('POST','/workflow/reviews/'+req+'/'+v,{comment:'QA SR'});if(a.s<300||a.s!==404){rec('RP10 group member completes review ('+v+')',a.s<300?'Pass':'Fail',a.s+' '+err(a).slice(0,200));break;}}
})().catch(e=>console.error('ERR',e.stack));
