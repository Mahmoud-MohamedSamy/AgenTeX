const R=require('./run.js');const {U,ids,ST,save,rec,led,err,sleep,LEADS,mkLead,vals,arr}=R;
const can=async(v,id)=>{const g=await U[v]('GET','/modules/'+LEADS+'/records/'+id);if(g.s!==200)return 'none';const ac=(await U[v]('GET','/modules/'+LEADS+'/records/'+id+'/access')).j.data||{};return 'view'+(ac.can_edit?',edit':'')+(ac.can_delete?',del':'')+(ac.can_change_owner?',owner':'')+(ac.can_share?',share':'');};
const share=async(id,shares,who='ADM')=>{const r=await U[who]('PUT','/modules/'+LEADS+'/records/'+id+'/shares',{shares,notify:false});led('share '+id.slice(0,8)+' '+JSON.stringify(shares.map(s=>s.principal.kind+':'+(Object.keys(ids).find(k=>ids[k]===s.principal.id)||'g')+':'+s.access))+' '+r.s);return r;};
(async()=>{const l=await mkLead('ADM','QA SR I One');const id=l.id;
// I1 user read + group RW -> highest wins
let g=await U.ADM('POST','/iam/groups',{name:'QA SR I Grp',members:[{kind:'user',id:ids.X3},{kind:'user',id:ids.X2}]});ST.groups['QA SR I Grp']=g.j.data.group_id;save();led('group QA SR I Grp '+g.j.data.group_id);
let r=await share(id,[{principal:{kind:'user',id:ids.X3},access:'read'},{principal:{kind:'user_group',id:ST.groups['QA SR I Grp']},access:'read_write'}]);
rec('I1',r.s===200&&(await can('X3',id))==='view,edit'&&(await can('X2',id))==='view,edit'&&(await can('S',id))==='none'?'Pass':'Fail','User X3 Read + group (X2,X3) Read/Write -> X3 '+await can('X3',id)+', X2 '+await can('X2',id)+', S '+await can('S',id));
// I3 full access to S
r=await share(id,[{principal:{kind:'user',id:ids.S},access:'full_access'}]);const sf=await can('S',id);rec('I3',/view,edit,del,owner/.test(sf)&&!/share/.test(sf)?'Pass':'Fail','Full access for S -> '+sf+' (no re-share)');
// I6 re-share by S refused
const rs=await share(id,[{principal:{kind:'user',id:ids.M},access:'read'}],'S');rec('I6',rs.s===403?'Pass':'Fail','S (full access) re-shares -> '+rs.s+' '+err(rs));
// kinds org unit / tree / all
r=await share(id,[{principal:{kind:'org_unit',id:ids.OU.team1},access:'read'}]);const k1=await can('X3',id);
r=await share(id,[{principal:{kind:'all_users'},access:'read'}]);const k3=await can('M',id);
rec('I2 kinds',k1.startsWith('view')&&k3.startsWith('view')?'Pass':'Fail','org unit Team1 -> X3 '+k1+'; all users -> M '+k3);
// list shares
const ls=await U.ADM('GET','/modules/'+LEADS+'/records/'+id+'/shares');const items=arr(ls.j&&ls.j.data&&(ls.j.data.shares||ls.j.data));rec('I5 list','Info','GET shares '+ls.s+': '+items.length+' entries '+items.map(s=>(s.principal&&s.principal.kind)+':'+s.access).join(','));
// I5 remove one
const one=items.find(s=>s.principal&&s.principal.kind==='user'&&s.principal.id===ids.S);let ro=one&&await U.ADM('DELETE','/modules/'+LEADS+'/records/'+id+'/shares/'+(one.id||one.share_id));led('remove one share S '+(ro&&ro.s));
rec('I5 one',ro&&ro.s<300&&(await can('S',id))==='view'?'Pass':'Check','Remove S share -> '+(ro&&ro.s)+'; S now '+await can('S',id)+' (all-users read still applies)');
// I8 share with deactivated/no-access user & with owner (NDC-3489)
const du=(require('../baseline/users-desk-2026-12-06.json').data).find(u=>u.userId.startsWith('2a7c1bc4'));
r=await share(id,[{principal:{kind:'user',id:du.userId},access:'read'}]);rec('I8 no CRM access',r.s===400?'Pass':'Fail','Share with a user without CRM access -> '+r.s+' '+err(r).slice(0,150));
r=await share(id,[{principal:{kind:'user',id:ids.owner},access:'read'}]);rec('I8 owner (NDC-3489)',r.s===400?'Pass':'Fail','Share with the record owner -> '+r.s+' '+err(r).slice(0,150));
// I7 no Share permission: S owns lead, tries to share
const sl=ST.recs['QA SR HR S'];r=await share(sl,[{principal:{kind:'user',id:ids.X2},access:'read'}],'S');rec('I7',r.s===403?'Pass':'Fail','S (owner, profile User without Share) shares own lead -> '+r.s+' '+err(r).slice(0,120));
// I9 max 50: build 51 user principals? only ~10 CRM users -> use groups/org units
const ous=(require('../baseline/raw-2026-12-06.json').ou2.j.data.items||require('../baseline/raw-2026-12-06.json').ou2.j.data).filter(o=>o.app_key==='crm').slice(0,51);
r=await U.ADM('PUT','/modules/'+LEADS+'/records/'+id+'/shares',{shares:ous.map(o=>({principal:{kind:'org_unit',id:o.orgUnitId},access:'read'})),notify:false});led('share 51 org units '+r.s);
rec('I9',r.s===400||r.s===409?'Pass':'Fail','51 principals in one share -> '+r.s+' '+err(r).slice(0,150));
// I10 shared by me
const vs=arr((await U.ADM('GET','/modules/'+LEADS+'/views?kind=list')).j.data);const sbm=vs.find(v=>/shared by me/i.test(v.name));
const sb=await U.ADM('GET','/modules/'+LEADS+'/records?view_id='+sbm.id+'&per_page=200');rec('I10',sb.s===200&&sb.t.includes(id)?'Pass':'Fail','ADM "'+sbm.name+'" includes QA SR I One: '+sb.t.includes(id));
// I14 share under public RW
const ds=require('../baseline/data-sharing-2026-12-06.json').data.modules.find(m=>m.record_visibility==='public_read_write'||m.record_visibility==='public_read_write_delete'||m.record_visibility==='public');
// revoke all
const ra=await U.ADM('DELETE','/modules/'+LEADS+'/records/'+id+'/shares');led('revoke all QA SR I One '+ra.s);rec('I5 all',ra.s<300&&(await can('X3',id))==='none'&&(await can('M',id))==='none'?'Pass':'Fail','Revoke all -> '+ra.s+'; X3 '+await can('X3',id)+', M '+await can('M',id));
// I14: Contacts module public? share refused
const mods=(await U.ADM('GET','/data-sharing')).j.data.modules;const pub=mods.find(m=>m.module_key==='contacts');
const anyrec=await U.ADM('GET','/modules/'+pub.module_id+'/records?per_page=1');const rid=arr(anyrec.j.data)[0];const rid2=rid&&(rid.id||rid.record_id);
if(rid2){const x=await U.ADM('PUT','/modules/'+pub.module_id+'/records/'+rid2+'/shares',{shares:[{principal:{kind:'user',id:ids.S},access:'read'}],notify:false});if(x.s===200){await U.ADM('DELETE','/modules/'+pub.module_id+'/records/'+rid2+'/shares');led('UNEXPECTED share on contacts revoked');}rec('I14',x.s===400||x.s===409?'Pass':'Fail','Share on Contacts ('+pub.record_visibility+') -> '+x.s+' '+err(x).slice(0,120));}
const dg=await U.ADM('DELETE','/iam/groups/'+ST.groups['QA SR I Grp']);led('deleted group QA SR I Grp '+dg.s);if(dg.s<300){delete ST.groups['QA SR I Grp'];save();}
})();
