(async()=>{const {A,ST,led,LEADS,arr,err,sleep}=require('./lib2.js');const o=[];
for(const n of ['QA SR AP1 a','QA SR AP3 a','QA SR AP4 a']){const id=ST.leads[n];const s=(await A('GET','/workflow/approvals/records/'+LEADS+'/'+id)).j.data||{};o.push(n+' state='+s.state);
 if(s.instanceId&&/pending/.test(s.state)){for(const v of ['reject','approve','takeover']){const r=await A('POST','/workflow/approvals/'+s.instanceId+'/'+v,{comment:'QA SR cleanup',reason:'QA SR cleanup'});o.push('  '+v+' '+r.s+' '+err(r).slice(0,100));if(r.s<300)break;}}
 await sleep(2000);const d=await A('DELETE','/modules/'+LEADS+'/records/'+id);o.push('  delete '+d.s+' '+err(d).slice(0,100));}
{const id=ST.leads['QA SR RP none'];const h=(await A('GET','/workflow/reviews/records/'+LEADS+'/'+id+'/history')).j.data;const req=h.cycles.slice(-1)[0].requestId;const a=await A('POST','/workflow/reviews/'+req+'/approve',{comment:'QA SR cleanup'});o.push('RP none approve '+a.s+' '+err(a).slice(0,100));await sleep(2000);const d=await A('DELETE','/modules/'+LEADS+'/records/'+id);o.push('  delete '+d.s+' '+err(d).slice(0,100));}
for(const k of ['ap1','ap4']){const r=await A('DELETE','/workflow/approval-processes/'+ST[k]);o.push('ap '+k+' '+r.s+' '+err(r).slice(0,100));}
{const d=(await A('GET','/workflow/review-processes/'+ST.rp1)).j.data;const r=await A('DELETE','/workflow/review-processes/'+ST.rp1);o.push('rp1 '+r.s+' '+err(r).slice(0,120));}
for(const k of ['gP2','gOM']){const r=await A('DELETE','/iam/groups/'+ST[k]);o.push('group '+k+' '+r.s+' '+err(r).slice(0,100));}
for(const x of o)led('- '+x);console.log(o.join('\n'));})().catch(e=>console.error('ERR',e.stack));
