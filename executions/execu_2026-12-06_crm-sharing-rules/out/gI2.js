const R=require('./run.js');const {U,ids,ST,save,rec,led,err,sleep,LEADS,arr}=R;
const can=async(v,id)=>{const g=await U[v]('GET','/modules/'+LEADS+'/records/'+id);if(g.s!==200)return 'none';const ac=(await U[v]('GET','/modules/'+LEADS+'/records/'+id+'/access')).j.data||{};return 'view'+(ac.can_edit?',edit':'');};
const id=ST.recs['QA SR I One'];
(async()=>{
const du=(require('../baseline/users-desk-2026-12-06.json').data).find(u=>u.userId.startsWith('2a7c1bc4'));
let r=await U.ADM('PUT','/modules/'+LEADS+'/records/'+id+'/shares',{shares:[{principal:{kind:'user',id:du.userId},access:'read'}],notify:false});led('share I One -> desk-only user '+r.s);
let ls=await U.ADM('GET','/modules/'+LEADS+'/records/'+id+'/shares');let items=arr(ls.j.data&&(ls.j.data.shares||ls.j.data));
rec('I8 no CRM access','Fail','Share with a user who has no CRM access (Desk-only) -> '+r.s+', stored: '+items.map(s=>s.principal.kind+(s.principal.id===du.userId?':desk-only user':'')+':'+s.access).join(',')+'. Groups refuse the same user (GROUP_MEMBER_INVALID no_app_access)');
// I5 one / all with replace semantics
r=await U.ADM('PUT','/modules/'+LEADS+'/records/'+id+'/shares',{shares:[{principal:{kind:'user',id:ids.S},access:'read'},{principal:{kind:'user',id:ids.X3},access:'read_write'}],notify:false});led('share I One -> S,X3 '+r.s);
ls=await U.ADM('GET','/modules/'+LEADS+'/records/'+id+'/shares');items=arr(ls.j.data&&(ls.j.data.shares||ls.j.data));console.log('share keys',Object.keys(items[0]||{}).join(','));
rec('I5 replace','Info','PUT /shares replaces the whole list (desk-only share gone after next PUT): now '+items.map(s=>(Object.keys(ids).find(k=>ids[k]===s.principal.id)||s.principal.kind)+':'+s.access).join(','));
const sS=items.find(s=>s.principal.id===ids.S);const d1=await U.ADM('DELETE','/modules/'+LEADS+'/records/'+id+'/shares/'+(sS.id||sS.share_id));led('remove one share S '+d1.s);
rec('I5 one',d1.s<300&&(await can('S',id))==='none'&&(await can('X3',id))==='view,edit'?'Pass':'Fail','Remove S only -> '+d1.s+'; S '+await can('S',id)+', X3 '+await can('X3',id));
// change X3 level via PUT
r=await U.ADM('PUT','/modules/'+LEADS+'/records/'+id+'/shares',{shares:[{principal:{kind:'user',id:ids.X3},access:'read'}],notify:false});rec('I5 change',(await can('X3',id))==='view'?'Pass':'Fail','Change X3 Read/Write -> Read: '+await can('X3',id));
// I10 shared by me
const vs=arr((await U.ADM('GET','/modules/'+LEADS+'/views?kind=list')).j.data);const sbm=vs.find(v=>/shared by me/i.test(v.name));const stm=vs.find(v=>/shared to me/i.test(v.name));
if(sbm){const sb=await U.ADM('GET','/modules/'+LEADS+'/records?view_id='+sbm.id+'&per_page=200');rec('I10 by me',sb.s===200&&sb.t.includes(id)?'Pass':'Fail','ADM "'+sbm.name+'" lists QA SR I One: '+sb.t.includes(id));}else rec('I10 by me','Check','No "Shared by Me" view for ADM: '+vs.map(v=>v.name).join(' | '));
const vx=arr((await U.X3('GET','/modules/'+LEADS+'/views?kind=list')).j.data).find(v=>/shared to me/i.test(v.name));const tm=await U.X3('GET','/modules/'+LEADS+'/records?view_id='+vx.id+'&per_page=200');rec('I10 to me',tm.t.includes(id)?'Pass':'Fail','X3 "'+vx.name+'" lists it: '+tm.t.includes(id));
// I11 timeline / audit
await sleep(4000);const au=await U.ADM('GET','/audit/events?limit=40');const ev=arr(au.j.data).filter(e=>(e.target_label||'').includes('QA SR I One'));rec('I11','Info','Audit events on QA SR I One: '+[...new Set(ev.map(e=>e.action))].join(', '));
// I12 notification with notify true
r=await U.ADM('PUT','/modules/'+LEADS+'/records/'+id+'/shares',{shares:[{principal:{kind:'user',id:ids.X2},access:'read'}],notify:true});led('share I One -> X2 notify '+r.s);await sleep(6000);
const nt=await U.X2('GET','/notifications?per_page=20');rec('I12',nt.s===200&&/QA SR I One|crm.record.shared/.test(nt.t)?'Pass':(nt.s===200?'Fail':'Check'),'X2 notification after share with notify: '+nt.s+' '+(/QA SR I One|record.shared/.test(nt.t)));
const ra=await U.ADM('DELETE','/modules/'+LEADS+'/records/'+id+'/shares');led('revoke all I One '+ra.s);
})();
