const R=require('./run.js');const {U,ids,ST,save,rec,led,err,sleep,LEADS,arr}=R;const {mkRule,delRule}=require('./rules.js');
const mk=async(name,members)=>{const r=await U.ADM('POST','/iam/groups',{name,description:'QA SR 6 Dec',members});const id=r.j&&r.j.data&&r.j.data.group_id;if(id){ST.groups[name]=id;save();led('group '+name+' '+id);}return {s:r.s,id,e:err(r)};};
const users=async gid=>{const r=await U.ADM('GET','/iam/groups/'+gid+'/users?per_page=100');const l=arr(r.j&&r.j.data);const nm=id=>Object.keys(ids).find(k=>ids[k]===id)||'other';return l.map(u=>nm(u.user_id||u.id||u.userId)+'('+(u.via||u.membership||u.source||JSON.stringify(u.paths||u.reasons||'').slice(0,40))+')').sort().join(' ');};
(async()=>{const GA=ST.groups['QA SR G A'];
let u=await users(GA);rec('C1',/M\(.*S\(.*X1\(.*X2\(.*X3\(/.test(u.replace(/other\([^)]*\) ?/g,''))?'Pass':'Check','Group A (HR + sub-units) users: '+u.slice(0,400));
let r=await mk('QA SR G HR only',[{kind:'org_unit',id:ids.OU.hr}]);u=await users(r.id);rec('C2',!/X3/.test(u)&&/M/.test(u)?'Pass':'Fail','Org unit HR without sub-units: '+u.slice(0,300));
r=await mk('QA SR G Mixed',[{kind:'user_group',id:ST.groups['QA SR G HR only']},{kind:'user',id:ids.X3}]);u=await users(r.id);rec('C5',/X3/.test(u)&&/M/.test(u)?'Pass':'Fail','Nested group (HR only + X3): '+u.slice(0,300));
// loops
const gHR=ST.groups['QA SR G HR only'];const g=await U.ADM('GET','/iam/groups/'+gHR);
let p=await U.ADM('PUT','/iam/groups/'+gHR,{name:g.j.data.name,description:g.j.data.description,members:[{kind:'org_unit',id:ids.OU.hr},{kind:'user_group',id:ST.groups['QA SR G Mixed']}],version:g.j.data.version});rec('C6',p.s>=400?'Pass':'Fail','Loop HR only <- Mixed -> '+p.s+' '+err(p));
p=await U.ADM('PUT','/iam/groups/'+gHR,{name:g.j.data.name,description:g.j.data.description,members:[{kind:'user_group',id:gHR}],version:g.j.data.version});rec('C7',p.s>=400?'Pass':'Fail','Group contains itself -> '+p.s+' '+err(p));
// C3/C4 live membership: move X2 HR -> Sales: leaves HR-only group; back
r=await U.ADM('PATCH','/iam/users/'+ids.X2,{org_unit_id:ids.OU.sales});led('X2 -> Sales '+r.s);await sleep(2000);const during=await users(gHR);
r=await U.ADM('PATCH','/iam/users/'+ids.X2,{org_unit_id:ids.OU.hr});led('X2 -> HR back '+r.s);await sleep(2000);const after=await users(gHR);
rec('C3/C4',!/X2/.test(during)&&/X2/.test(after)?'Pass':'Fail','X2 moved to Sales: HR-only group = '+during.replace(/\([^)]*\)/g,'')+' ; back: '+after.replace(/\([^)]*\)/g,''));
// C11/C12 user groups
const ug=await U.ADM('GET','/iam/users/'+ids.X3+'/groups');rec('C12',ug.s===200?'Pass':'Fail','GET users/X3/groups '+ug.s+' '+JSON.stringify(ug.j.data).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>').slice(0,300));
const mg=await U.X3('GET','/iam/me/groups');rec('C12b',mg.s===200?'Pass':'Fail','X3 GET /iam/me/groups '+mg.s+' '+JSON.stringify(mg.j&&mg.j.data).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>').slice(0,200));
// D1/D3 edit + stale version
const g1=await U.ADM('GET','/iam/groups/'+ST.groups['QA SR G Mixed']);const v=g1.j.data.version;const body={name:'QA SR G Mixed',description:'edited',members:[{kind:'user_group',id:gHR},{kind:'user',id:ids.X3}]};
p=await U.ADM('PUT','/iam/groups/'+ST.groups['QA SR G Mixed'],{...body,version:v});const p2=await U.ADM('PUT','/iam/groups/'+ST.groups['QA SR G Mixed'],{...body,description:'stale',version:v});
rec('D1',p.s===200?'Pass':'Fail','Edit description -> '+p.s+' '+err(p));rec('D3',p2.s===409?'Pass':'Fail','Second save with stale version -> '+p2.s+' '+err(p2));
// D4/D5 used by rule -> delete blocked
const rr=await mkRule({name:'QA SR D Rule',rule_type:'owner',source:{kind:'org_unit',id:ids.OU.sales},target:{kind:'user_group',id:ST.groups['QA SR G Mixed']},access_level:'read'});
const us=await U.ADM('GET','/iam/groups/'+ST.groups['QA SR G Mixed']+'/usages');rec('D4',us.s===200&&/QA SR D Rule|sharing/i.test(us.t)?'Pass':'Fail','Used in: '+us.s+' '+us.t.replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>').slice(0,300));
let d=await U.ADM('DELETE','/iam/groups/'+ST.groups['QA SR G Mixed']);rec('D5',d.s===409?'Pass':'Fail','Delete group used by a rule -> '+d.s+' '+err(d));
const dh=await U.ADM('DELETE','/iam/groups/'+gHR);rec('D5b',dh.s===409?'Pass':'Fail','Delete group that is a member of another group -> '+dh.s+' '+err(dh));
await delRule('QA SR D Rule');
for(const k of ['QA SR G Mixed','QA SR G HR only']){d=await U.ADM('DELETE','/iam/groups/'+ST.groups[k]);led('deleted group '+k+' '+d.s);const gg=await U.ADM('GET','/iam/groups/'+ST.groups[k]);if(k==='QA SR G HR only')rec('D7',d.s===204&&gg.s===404?'Pass':'Fail','Delete unused group -> '+d.s+', GET after -> '+gg.s);if(d.s<300){delete ST.groups[k];save();}}
// D9 audit
await sleep(5000);const au=await U.ADM('GET','/audit/events?limit=60');const ev=arr(au.j.data).filter(e=>/user_group|group/.test(e.target_type)&&/QA SR G/.test(e.target_label||''));
rec('D9',ev.length>=3?'Pass':'Check','Audit group events (last 60): '+[...new Set(ev.map(e=>e.action+':'+e.target_label))].slice(0,8).join(' | '));
})();
