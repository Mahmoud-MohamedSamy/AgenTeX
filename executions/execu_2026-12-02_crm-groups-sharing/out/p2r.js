(async()=>{const {A,M,S,ids,ST,save,rec,led,X,LEADS,arr,err,sleep}=require('./lib2.js');const g=ST.gMo;
const reps=arr((await A('GET','/reporting/reports?per_page=50')).j.data);const rp=reps.find(x=>x.owner_id===ids.owner&&x.can_manage_sharing);
const before=await M('GET','/reporting/reports/'+rp.id);
const sh=await A('POST','/reporting/reports/'+rp.id+'/shares',{principal_id:g,principal_type:'user_group',permission:'view',drill_down:false,drill_through:false,underlying_data:false,export:false});
rec('R1 share report with a group',sh.s<300?'Pass':'Fail',sh.s+' '+err(sh).slice(0,250));
if(sh.s<300){led('- report share on report '+rp.id);await sleep(2000);const a=await M('GET','/reporting/reports/'+rp.id),b=await S('GET','/reporting/reports/'+rp.id);
 rec('R2 group member opens shared report, non-member cannot',before.s>=400&&a.s===200&&b.s>=400?'Pass':'Fail','M before '+before.s+' after '+a.s+' / S '+b.s);
 const all=arr((await A('GET','/reporting/reports/'+rp.id+'/shares')).j.data.data||[]);const x=all.find(s=>s.principal_id===g);const dl=await A('DELETE','/reporting/shares/'+x.id);
 const c=await M('GET','/reporting/reports/'+rp.id);rec('R3 remove group share → member loses report',dl.s<300&&c.s>=400?'Pass':'Fail','delete '+dl.s+' M after '+c.s);if(dl.s<300)led('  report share removed');}
// note mention on a lead
const lid=ST.leads['QA SR WF 1'];const html='<p><span class="rt-mention" data-mention-id="'+g+'" data-mention-kind="user_group">@QA SR G M only</span> please check</p>';
let r=await A('POST','/modules/'+LEADS+'/records/'+lid+'/notes',{body:html});rec('N1 add note mentioning a group',r.s<300?'Pass':'Fail',r.s+' '+err(r).slice(0,200));
const nl=await A('GET','/modules/'+LEADS+'/records/'+lid+'/notes');rec('N2 group mention kept in note',/user_group/.test(nl.t)?'Pass':'Fail',X(nl.t).slice(0,300));
await sleep(8000);const n=await M('GET','/notifications?limit=30');const hit=/mention/i.test(n.t)&&/QA SR WF 1/.test(n.t);rec('N3 group member notified of mention',hit?'Pass':'Fail',X(JSON.stringify(arr(n.j.data.data).slice(0,3).map(x=>x.event_type+': '+x.title))));
})().catch(e=>console.error('ERR',e.stack));
