const R=require('./run.js');const {U,ids,ST,save,rec,led,err,sleep,LEADS,arr}=R;
const API='https://staging-crm.taviportal.com/api/v1';
const mk=async(name,members,desc)=>{const r=await U.ADM('POST','/iam/groups',{name,description:desc===undefined?'QA SR 6 Dec':desc,members});const id=r.j&&r.j.data&&r.j.data.group_id;if(id){(ST.groups=ST.groups||{})[name]=id;save();led('group '+JSON.stringify(name).slice(0,60)+' '+id);}return {s:r.s,id,e:err(r)};};
const del=async name=>{const id=ST.groups[name];const r=await U.ADM('DELETE','/iam/groups/'+id);led('deleted group '+String(name).slice(0,40)+' '+r.s);if(r.s<300){delete ST.groups[name];save();}return r;};
(async()=>{
// ---- A: permissions
const routes=[['GET','/iam/groups'],['POST','/iam/groups'],['GET','/data-sharing'],['PUT','/modules/'+LEADS+'/record-visibility'],['GET','/modules/'+LEADS+'/sharing-rules'],['POST','/modules/'+LEADS+'/sharing-rules'],['POST','/modules/'+LEADS+'/sharing-rules/recalculation']];
for(const u of ['S','X2','X3']){const out=[];for(const [m,p] of routes){const r=await U[u](m,p,m==='GET'?undefined:{});out.push(m+' '+p.replace(LEADS,'{leads}')+'='+r.s);}const ok=out.every(x=>/=(403)$/.test(x)||(/GET \/iam\/groups=200/.test(x)));rec('A4-'+u,ok?'Pass':'Check',u+' (User): '+out.join(', '));}
const nt=await fetch(API+'/iam/groups',{headers:{'x-app-key':'crm','x-tenant-id':'a7a7a7a7-0000-0000-0000-000000000004'}});rec('A8',nt.status===401?'Pass':'Fail','No token GET /iam/groups -> '+nt.status);
// A7 other tenant header with our token
const ot=await fetch(API+'/iam/groups',{headers:{'x-app-key':'crm','x-tenant-id':'a7a7a7a7-0000-0000-0000-000000000003','authorization':'Bearer x'}});rec('A7a','Info','Fake token + other tenant id -> '+ot.status);
// M has metadata.modules.manage: can M manage sharing?
const mr=await U.M('GET','/data-sharing');const mg=await U.M('POST','/iam/groups',{name:'QA SR M try',members:[{kind:'user',id:ids.S}]});if(mg.j&&mg.j.data&&mg.j.data.group_id){ST.groups=ST.groups||{};ST.groups['QA SR M try']=mg.j.data.group_id;save();led('group QA SR M try '+mg.j.data.group_id+' (by M)');}
rec('A5','Info','M (Manager, has metadata.modules.manage): GET /data-sharing '+mr.s+', POST group '+mg.s+' '+err(mg));
// ---- B: create/validation
let r=await mk('',[{kind:'user',id:ids.S}]);rec('B3',r.s===400?'Pass':'Fail','Empty name -> '+r.s+' '+r.e);
r=await mk('QA SR NoMember',[]);rec('B4',r.s===400?'Pass':'Fail','No member -> '+r.s+' '+r.e);
r=await mk('QA SR G A',[{kind:'org_unit_tree',id:ids.OU.hr}]);rec('B2',r.s===201?'Pass':'Fail','Create QA SR G A (HR + sub-units) -> '+r.s+' '+r.e);
for(const n of ['qa sr g a','QA SR G A ','QA  SR G A']){const x=await mk(n,[{kind:'user',id:ids.S}]);rec('B5 "'+n+'"',x.s>=400?'Pass':'Fail','Duplicate variant -> '+x.s+' '+x.e);if(x.id)await del(n);}
for(const [n,len,exp] of [['B6 name 200',200,201],['B6 name 201',201,400]]){const nm=('QA SR L'+'x'.repeat(300)).slice(0,len);const x=await mk(nm,[{kind:'user',id:ids.S}]);rec(n,x.s===exp?'Pass':'Fail','len '+len+' -> '+x.s+' '+x.e);if(x.id)await del(nm);}
for(const [n,len,exp] of [['B6 desc 250',250,201],['B6 desc 251',251,400]]){const x=await mk('QA SR Desc'+len,[{kind:'user',id:ids.S}],'d'.repeat(len));rec(n,x.s===exp?'Pass':'Fail','desc '+len+' -> '+x.s+' '+x.e);if(x.id)await del('QA SR Desc'+len);}
for(const ch of ['#','<','&']){const x=await mk('QA SR Bad'+ch,[{kind:'user',id:ids.S}]);rec('B6 char '+ch,x.s===400?'Pass':'Fail','name with '+ch+' -> '+x.s+' '+x.e);if(x.id)await del('QA SR Bad'+ch);}
r=await mk('QA SR عربي 😀',[{kind:'user',id:ids.S}]);const g2=r.id&&await U.ADM('GET','/iam/groups/'+r.id);rec('B7',r.s===201&&g2.t.includes('عربي')?'Pass':'Check','Arabic+emoji name -> '+r.s+' stored '+(g2&&g2.t.includes('😀')));if(r.id)await del('QA SR عربي 😀');
r=await mk('QA SR Bad member',[{kind:'user',id:'00000000-0000-0000-0000-00000000abcd'}]);rec('B11a',r.s===400?'Pass':'Fail','Unknown user id -> '+r.s+' '+r.e);if(r.id)await del('QA SR Bad member');
r=await mk('QA SR Wrong kind',[{kind:'territory',id:ids.S}]);rec('B11b',r.s===400?'Pass':'Fail','kind territory -> '+r.s+' '+r.e);if(r.id)await del('QA SR Wrong kind');
const deskOnly='2a7c1bc4';const du=arr((require('../baseline/users-desk-2026-12-06.json')).data).find(u=>u.userId.startsWith(deskOnly));
r=await mk('QA SR Desk only',[{kind:'user',id:du.userId}]);rec('B11c',r.s===400?'Pass':'Info','Desk-only user (no CRM access) as member -> '+r.s+' '+r.e);if(r.id)await del('QA SR Desk only');
// B12 double submit
const [p1,p2]=await Promise.all([U.ADM('POST','/iam/groups',{name:'QA SR Double',members:[{kind:'user',id:ids.S}]}),U.ADM('POST','/iam/groups',{name:'QA SR Double',members:[{kind:'user',id:ids.S}]})]);
const made=[p1,p2].filter(x=>x.s===201);made.forEach((x,i)=>{ST.groups['QA SR Double'+(i?'#2':'')]=x.j.data.group_id;led('group QA SR Double '+x.j.data.group_id);});save();
rec('B12',made.length===1?'Pass':'Fail','Two parallel identical POSTs -> '+p1.s+','+p2.s+' ('+made.length+' created)');
for(const k of Object.keys(ST.groups).filter(k=>k.startsWith('QA SR Double')))await del(k);
// B13 search
const sr=await U.ADM('GET','/iam/groups?search=QA%20SR%20G&per_page=50');rec('B13',sr.s===200&&JSON.stringify(sr.j).includes('QA SR G A')?'Pass':'Fail','search "QA SR G" -> '+sr.s+' '+arr(sr.j.data).map(g=>g.name).join(','));
})();
