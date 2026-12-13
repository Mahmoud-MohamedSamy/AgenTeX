const RP='03d7cdc2-2dda-4d7e-aa38-a1b9fdd65211',M='3445ec4a-020e-4f12-b156-dd2de7610164';const MC=c('mahmoud.mahamed1515');const res={};
const q=async(who,cl)=>{const t=Date.now();const r=await cl('crm','POST','/reporting/reports/'+RP+'/query?limit=5&timezone=UTC',{});return who+' '+r.s+' '+(r.j?.error?.code||('rows '+(r.j?.data?.rows?.length??r.j?.data?.total??'?')))+' '+(Date.now()-t)+'ms';};
res.q1=await q('M(group)',MC);res.q2=await q('M(group)',MC);res.own=await q('owner',api);
// direct share to M
const sh=await api('crm','POST','/reporting/reports/'+RP+'/shares',{principal_id:M,principal_type:'user',permission:'view',drill_down:false,drill_through:false,underlying_data:false,export:false});res.direct=E(sh).slice(0,150);
let did=null;if(sh.s<300){const all=L((await api('crm','GET','/reporting/reports/'+RP+'/shares')).j?.data?.data||[]);did=all.find(s=>s.principal_id===M&&s.principal_type==='user')?.id;led('report direct share M '+did);}
res.q3=await q('M(group+direct)',MC);
if(did){const d=await api('crm','DELETE','/reporting/shares/'+did);res.directRemoved=d.s;led('report direct share M removed '+d.s);}
// a report M can see otherwise? M's own reports
const lst=L((await MC('crm','GET','/reporting/reports?per_page=100')).j?.data);const mine=lst.find(x=>x.owner_id===M);res.Mown=mine?mine.name:'none';
if(mine){const t=Date.now();const r=await MC('crm','POST','/reporting/reports/'+mine.id+'/query?limit=5&timezone=UTC',{});res.qMown=r.s+' '+(r.j?.error?.code||'ok')+' '+(Date.now()-t)+'ms';}
return res;
