(async()=>{const {A,ST,led,LEADS,arr,err,sleep}=require('./lib2.js');const out=[];const L=(k,r)=>{out.push(k+' '+r.s+(r.s>=300?' '+err(r).slice(0,120):''));};led('## Cleanup part 2 '+new Date().toISOString());
for(const k of ['wf1']) if(ST[k]){await A('POST','/workflow/rules/'+ST[k]+'/deactivate');L('wf '+k,await A('DELETE','/workflow/rules/'+ST[k]));}
for(const k of ['ap1','ap3','ap4']) if(ST[k]){const d=(await A('GET','/workflow/approval-processes/'+ST[k])).j.data;if(d&&d.isActive){await A('PATCH','/workflow/approval-processes/'+ST[k],{name:d.name,description:d.description,moduleId:d.moduleId,executeOnCreate:d.executeOnCreate,executeOnEdit:d.executeOnEdit,followsPreviousStage:d.followsPreviousStage,isActive:false,admins:d.admins,rules:d.rules});}L('ap '+k,await A('DELETE','/workflow/approval-processes/'+ST[k]));}
if(ST.ar1)L('ar1',await A('DELETE','/workflow/assignment-rules/'+ST.ar1));
if(ST.rp1)L('rp1',await A('DELETE','/workflow/review-processes/'+ST.rp1));
for(const k of ['v1','k1']) if(ST[k])L('view '+k,await A('DELETE','/modules/'+LEADS+'/views/'+ST[k]));
const rl=arr((await A('GET','/modules/'+LEADS+'/sharing-rules')).j.data.rules).filter(x=>/^QA SR/.test(x.name));for(const x of rl)L('rule '+x.name,await A('DELETE','/modules/'+LEADS+'/sharing-rules/'+x.id));
for(const [n,id] of Object.entries(ST.leads||{}))L('lead '+n,await A('DELETE','/modules/'+LEADS+'/records/'+id));
await sleep(3000);for(const k of ['gP2','gOM','gMo']) if(ST[k])L('group '+k,await A('DELETE','/iam/groups/'+ST[k]));
const gl=arr((await A('GET','/iam/groups?search=QA SR&per_page=50')).j.data);for(const g of gl)L('group '+g.name,await A('DELETE','/iam/groups/'+g.group_id));
for(const o of out)led('- '+o);console.log(out.join('\n'));
const left={groups:arr((await A('GET','/iam/groups?search=QA SR&per_page=50')).j.data).length,rules:arr((await A('GET','/modules/'+LEADS+'/sharing-rules')).j.data.rules).filter(x=>/^QA SR/.test(x.name)).length,
 wf:arr((await A('GET','/workflow/rules?appKey=crm&limit=200')).j.data).filter(x=>/^QA SR/.test(x.name)).length,ap:arr((await A('GET','/workflow/approval-processes?appKey=crm')).j.data).filter(x=>/^QA SR/.test(x.name)).length,
 ar:arr((await A('GET','/workflow/assignment-rules?appKey=crm')).j.data).filter(x=>/^QA SR/.test(x.name)).length,rp:arr((await A('GET','/workflow/review-processes?appKey=crm')).j.data).filter(x=>/^QA SR/.test(x.name)).length,
 views:((await A('GET','/modules/'+LEADS+'/views?kind=list')).j.data.views||[]).concat((await A('GET','/modules/'+LEADS+'/views?kind=kanban')).j.data.views||[]).filter(x=>/^QA SR/.test(x.name)).length};
console.log('LEFT',JSON.stringify(left));led('- final left '+JSON.stringify(left));
})().catch(e=>console.error('ERR',e.stack));
