(async()=>{const {A,ids,ST,save,rec,led,X,vals,LEADS,arr,err,sleep}=require('./lib2.js');const lay='b346b2e9';
const d=(await A('GET','/workflow/review-processes/'+ST.rp1)).j.data;const L=d.layoutId;
d.rules[0].reviewers=[{kind:'user_group',values:[ST.gOM]}];const p=await A('PUT','/workflow/review-processes/'+ST.rp1,{...d});const p2=p.s>=300?await A('PATCH','/workflow/review-processes/'+ST.rp1,{...d}):p;rec('RP6 switch reviewers to group with owner','info',p.s+'/'+p2.s+' '+err(p2).slice(0,200));
for(const src of [null,'manual']){const r=await A('POST','/modules/'+LEADS+'/records',{layout_id:L,...(src?{source:src}:{}),data:vals({first_name:'QA SR RP '+(src||'none'),last_name:'Reg',single_line_3_9:'x'})});const id=r.j&&r.j.data&&r.j.data.id;if(id){ST.leads['QA SR RP '+(src||'none')]=id;save();led('- lead QA SR RP '+(src||'none')+' '+id);}
 await sleep(6000);const h=await A('GET','/workflow/reviews/records/'+LEADS+'/'+id+'/history');const q=await A('GET','/workflow/reviews/me');
 rec('RP7 record (source '+(src||'none')+') enters review, in owner queue',JSON.parse(h.t).data.cycles.length&&q.t.includes(id)?'Pass':'Fail','cycles='+JSON.parse(h.t).data.cycles.length+' inQueue='+q.t.includes(id)+' '+X(JSON.stringify(JSON.parse(h.t).data.cycles[0]||{})).slice(0,250));
 if(JSON.parse(h.t).data.cycles.length)break;}
})().catch(e=>console.error('ERR',e.stack));
