(async()=>{const {A,M,S,ids,ST,save,rec,led,X,mkGroup,mkRec,LEADS,MID,arr,err,sleep}=require('./lib2.js');
const g=await mkGroup('gMo','QA SR G M only',[{kind:'user',id:ids.m1515}]);
const vs=(await A('GET','/modules/'+LEADS+'/views?kind=list')).j.data.views;const base=vs.find(v=>!v.is_system)||vs[0];
let r=await A('POST','/modules/'+LEADS+'/views',{kind:'list',name:'QA SR View grp',layout_id:base.layout_id,visibility:'selected',shared_user_ids:[],shared_group_ids:[g],settings:base.settings});
const vid=r.j&&r.j.data&&(r.j.data.id||r.j.data.view&&r.j.data.view.id);rec('V1 share list view with a group',vid?'Pass':'Fail',r.s+' '+err(r).slice(0,250));
if(vid){ST.v1=vid;save();led('- view list '+vid);const seen=async c=>((await c('GET','/modules/'+LEADS+'/views?kind=list')).j.data.views||[]).find(v=>v.id===vid);
 const m=await seen(M),s=await seen(S);rec('V2 group member sees shared view, non-member does not',m&&!s?'Pass':'Fail','M '+(m?m.category:'no')+' / S '+(s?'yes':'no'));}
const ks=(await A('GET','/modules/'+LEADS+'/views?kind=kanban')).j.data.views;const kb=ks[0];
if(kb){r=await A('POST','/modules/'+LEADS+'/views',{kind:'kanban',name:'QA SR Kanban grp',layout_id:kb.layout_id,visibility:'selected',shared_user_ids:[],shared_group_ids:[g],settings:kb.settings});
 const kid=r.j&&r.j.data&&r.j.data.id;if(kid){ST.k1=kid;save();led('- view kanban '+kid);}const k=kid&&((await M('GET','/modules/'+LEADS+'/views?kind=kanban')).j.data.views||[]).find(v=>v.id===kid);
 rec('V3 share Kanban view with a group (API)',kid&&k?'Info':'Gap',r.s+' '+err(r).slice(0,200)+' stored groups='+X(JSON.stringify(kid&&(await A('GET','/modules/'+LEADS+'/views/'+kid)).j.data.shared_group_ids))+' M sees='+!!k);}
else rec('V3 Kanban','info','no kanban view on Leads to copy');
// report share
const reps=arr((await A('GET','/reporting/reports?per_page=50')).j.data);const rp=reps.find(x=>x.owner_id===ids.owner&&x.can_manage_sharing);
if(rp){const before=await M('GET','/reporting/reports/'+rp.id);let sh=await A('POST','/reporting/reports/'+rp.id+'/shares',{principal_type:'user_group',principal_id:g,access_level:'view'});
 if(sh.s>=300)sh=await A('POST','/reporting/reports/'+rp.id+'/shares',{principal:{kind:'user_group',id:g},access_level:'view'});
 rec('R1 share report with a group',sh.s<300?'Pass':'Fail',sh.s+' '+err(sh).slice(0,250));const sid=sh.j&&sh.j.data&&(sh.j.data.id||(sh.j.data.data&&sh.j.data.data.id));
 if(sh.s<300){led('- report share on '+rp.id+' share '+sid);await sleep(2000);const a=await M('GET','/reporting/reports/'+rp.id),b=await S('GET','/reporting/reports/'+rp.id);rec('R2 group member opens shared report, non-member cannot',before.s>=400&&a.s===200&&b.s>=400?'Pass':'Fail','M before '+before.s+' after '+a.s+' / S '+b.s);
  const all=(await A('GET','/reporting/reports/'+rp.id+'/shares')).j;const ss=JSON.stringify(all);const m=ss.match(/"id":"([0-9a-f-]{36})"[^}]*user_group/)||ss.match(/user_group[^}]*"id":"([0-9a-f-]{36})"/);
  const id2=sid||(m&&m[1]);const dl=await A('DELETE','/reporting/shares/'+id2);rec('R3 remove group share from report','info',dl.s+' '+X(ss).slice(0,200));if(dl.s<300)led('  report share removed');}}
else rec('R1 report share','Blocked','no owner report with manage sharing');
// note mention
const rn=await mkRec(A,'QA SR Note rec');const html='<p><span class="rt-mention" data-mention-id="'+g+'" data-mention-kind="user_group">@QA SR G M only</span> please check</p>';
r=await A('POST','/modules/'+MID+'/records/'+rn.id+'/notes',{body:html});rec('N1 add note mentioning a group',r.s<300?'Pass':'Fail',r.s+' '+err(r).slice(0,200));
const nl=await A('GET','/modules/'+MID+'/records/'+rn.id+'/notes');rec('N2 group mention kept in note',/data-mention-kind=\?"user_group/.test(nl.t)?'Pass':'Fail',X(nl.t).slice(0,300));
await sleep(5000);const n=await M('GET','/notifications?limit=30');rec('N3 group member notified of mention',/QA SR Note rec|mention/i.test(n.t)?'Pass':'Fail',n.s+' '+X(n.t).slice(0,300));
})().catch(e=>console.error('ERR',e.stack));
