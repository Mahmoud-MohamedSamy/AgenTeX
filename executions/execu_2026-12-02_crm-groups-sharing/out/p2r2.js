(async()=>{const {A,M,S,ids,ST,rec,led,X,LEADS,arr,err,sleep}=require('./lib2.js');const g=ST.gMo;
const lid=ST.leads['QA SR WF 1'];
const html='<p><span class="rt-mention" data-mention-id="'+ids.m1515+'" data-mention-kind="user">@mahmoud.mahamed1515</span> control mention</p>';
let r=await A('POST','/modules/'+LEADS+'/records/'+lid+'/notes',{body:html});await sleep(10000);
const n=arr((await M('GET','/notifications?limit=40')).j.data.data);const ev=n.filter(x=>/mention|note/i.test(x.event_type+x.title));
rec('N3 mention notifications (user control + group)','info','note '+r.s+' | M mention/note events: '+X(JSON.stringify(ev.slice(0,4).map(x=>x.event_type+': '+x.title+' '+(x.created_at||'')))));
// dashboards share with group
const ds=arr((await A('GET','/reporting/dashboards?per_page=50')).j.data);const d=ds.find(x=>x.owner_id===ids.owner&&x.can_manage_sharing);
if(d){const cur=(await A('GET','/reporting/dashboards/'+d.id+'/share')).j;const c=cur.data&&(cur.data.data||cur.data);
 const p=await A('PUT','/reporting/dashboards/'+d.id+'/share',{visibility:'selected',lock_for_shared_users:false,principals:[...(c&&c.principals||[]),{principal_id:g,principal_type:'user_group',permission:'view'}]});
 rec('R4 share dashboard with a group',p.s<300?'Pass':'Fail',p.s+' '+err(p).slice(0,250));
 if(p.s<300){const a=await M('GET','/reporting/dashboards/'+d.id);rec('R5 member opens dashboard','info',a.s);const back=await A('PUT','/reporting/dashboards/'+d.id+'/share',{visibility:c.visibility,lock_for_shared_users:!!c.lock_for_shared_users,principals:c.principals||[]});rec('R5b dashboard share restored','info',back.s);}}
else rec('R4 dashboard share','Blocked','no owner dashboard');
const sp=await A('GET','/reporting/share-principals?kind=user_group&q=QA');rec('R6 report share picker offers groups','info',sp.s+' '+X(sp.t).slice(0,250));
})().catch(e=>console.error('ERR',e.stack));
