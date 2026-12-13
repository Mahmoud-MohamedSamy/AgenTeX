const E=process.env.E;const R=[];const rec=(id,v,f)=>{R.push([id,v,f]);};const led=t=>fs.appendFileSync(E+'/ledger.md',t+'\n');
const ou=arr((await api('GET','/iam/org-units?app_key=crm')).j.data);const O=n=>ou.find(o=>o.name===n).orgUnitId;
const us=arr((await api('GET','/iam/users?app_key=crm&per_page=100')).j.data);const U=n=>us.find(u=>u.displayName===n).userId;
const ids={sales:O('Sales'),hr:O('HR'),team2:O('Team 2'),samy:U('Mahmoud Samy'),m1515:U('mahmoud.mahamed1515')};fs.writeFileSync(E+'/out/ids.json',JSON.stringify(ids,null,1));
const err=r=>r.j&&r.j.error?(r.j.error.code+': '+r.j.error.message+(r.j.error.details?' '+JSON.stringify(r.j.error.details).slice(0,200):'')):'';
// discover member shape
const shapes=[{members:[{kind:'user',id:ids.samy}]},{members:[{type:'user',id:ids.samy}]},{members:[{member_type:'user',member_id:ids.samy}]}];
let shape=null,g1=null;
for(const s of shapes){const r=await api('POST','/iam/groups',{name:'QA SR G Sales',description:'qa',...s});if(r.s<300){shape=s;g1=r.j.data;break;}else R.push(['shape',r.s,err(r)]);}
if(!g1) return R;
led('- group QA SR G Sales '+(g1.group_id||g1.id));
const gid=x=>x.group_id||x.id;
const mk=(kind,id)=>{const m=JSON.parse(JSON.stringify(shape.members[0]));const k=Object.keys(m);m[k[0]]=kind;m[k[1]]=id;return m;};
rec('B2','info','create ok shape='+JSON.stringify(shape.members[0]).replace(/[0-9a-f-]{36}/g,'<id>')+' keys='+Object.keys(g1).join(','));
// B3 empty name
let r=await api('POST','/iam/groups',{name:'',members:[mk('user',ids.samy)]});rec('B3',r.s>=400&&r.s<500?'Pass':'Fail',r.s+' '+err(r));
// B4 no members
r=await api('POST','/iam/groups',{name:'QA SR G Empty',members:[]});rec('B4',r.s>=400&&r.s<500?'Pass':'Fail',r.s+' '+err(r));if(r.s<300)led('- group QA SR G Empty '+gid(r.j.data));
// B5 dup exact / case / trailing space / leading space
for(const n of ['QA SR G Sales','qa sr g sales','QA SR G Sales ',' QA SR G Sales']){r=await api('POST','/iam/groups',{name:n,members:[mk('user',ids.samy)]});rec('B5 "'+n+'"',r.s===409||r.s===400||r.s===422?'Pass':'Fail',r.s+' '+err(r));if(r.s<300)led('- group dup '+JSON.stringify(n)+' '+gid(r.j.data));}
// B6 lengths
for(const L of [200,201]){r=await api('POST','/iam/groups',{name:'QA SR L'+'x'.repeat(L-7),members:[mk('user',ids.samy)]});const ok=L<=200?r.s<300:r.s>=400&&r.s<500;rec('B6 name '+L,ok?'Pass':'Fail',r.s+' '+err(r));if(r.s<300){led('- group len'+L+' '+gid(r.j.data));await api('DELETE','/iam/groups/'+gid(r.j.data));led('  deleted');}}
for(const L of [250,251]){r=await api('POST','/iam/groups',{name:'QA SR D'+L,description:'d'.repeat(L),members:[mk('user',ids.samy)]});const ok=L<=250?r.s<300:r.s>=400&&r.s<500;rec('B6 desc '+L,ok?'Pass':(r.s<300?'Info':'Fail'),r.s+' '+err(r));if(r.s<300){led('- group desc'+L+' '+gid(r.j.data));await api('DELETE','/iam/groups/'+gid(r.j.data));led('  deleted');}}
// L4 special chars
for(const c of ['^','#','&','<','|',';',',']){r=await api('POST','/iam/groups',{name:'QA SR C'+c+'x',members:[mk('user',ids.samy)]});rec('B6 char '+c,r.s>=400&&r.s<500?'Pass':'Fail',r.s+' '+err(r));if(r.s<300){led('- group char '+gid(r.j.data));await api('DELETE','/iam/groups/'+gid(r.j.data));}}
// B7 XSS / arabic stored as text
r=await api('POST','/iam/groups',{name:'QA SR مجموعة 😀',members:[mk('user',ids.samy)]});rec('B7 arabic+emoji',r.s<300?'Pass':'Info',r.s+' '+err(r)+(r.s<300?' name='+r.j.data.name:''));if(r.s<300){await api('DELETE','/iam/groups/'+gid(r.j.data));}
r=await api('POST','/iam/groups',{name:'QA SR img src=x onerror=alert(1)',description:'<img src=x onerror=alert(1)>',members:[mk('user',ids.samy)]});rec('B7 xss desc',r.s<300?'Info':'Info',r.s+' '+err(r)+(r.s<300?' desc stored='+JSON.stringify(r.j.data.description):''));let gx=r.s<300?gid(r.j.data):null;if(gx)led('- group xss '+gx+' (kept for UI check)');
// B11 invalid members
for(const [lab,m] of [['unknown user',mk('user','00000000-0000-0000-0000-000000000001')],['bad kind',mk('team',ids.sales)],['user id as org unit',mk('org_unit',ids.samy)]]){r=await api('POST','/iam/groups',{name:'QA SR Bad '+lab.replace(/ /g,''),members:[m]});rec('B11 '+lab,r.s>=400&&r.s<500?'Pass':'Fail',r.s+' '+err(r));if(r.s<300){led('- group bad '+gid(r.j.data));await api('DELETE','/iam/groups/'+gid(r.j.data));}}
// Create HR tree group, Team2 group, mixed group
const cg=async(n,ms)=>{const x=await api('POST','/iam/groups',{name:n,description:'QA SR run 2 Dec',members:ms});if(x.s<300){led('- group '+n+' '+gid(x.j.data));return gid(x.j.data);}R.push(['create '+n,x.s,err(x)]);return null;};
const gHR=await cg('QA SR G HR Tree',[mk('org_unit_tree',ids.hr)]);
const gT2=await cg('QA SR G Team2',[mk('org_unit',ids.team2)]);
const gMix=await cg('QA SR G Mixed',[mk('user_group',gHR),mk('user',ids.samy)]);
rec('B9 mixed kinds',gMix?'Pass':'Fail','group with group + user');
// C1/C5 users resolution
for(const [n,g] of [['HR Tree',gHR],['Mixed',gMix],['Sales',gid(g1)]]){if(!g)continue;r=await api('GET','/iam/groups/'+g+'/users');rec('C1/C5 users '+n,'info',r.s+' '+arr(r.j.data).map(u=>(u.display_name||u.displayName||u.name)+' via '+JSON.stringify(u.via||u.sources||u.how||'').slice(0,120)).join('; '));}
// C6/C7 cycles
r=await api('GET','/iam/groups/'+gHR);const hrg=r.j.data;rec('detail keys','info',Object.keys(hrg).join(','));
r=await api('PUT','/iam/groups/'+gHR,{name:hrg.name,description:hrg.description,members:[mk('org_unit_tree',ids.hr),mk('user_group',gMix)],version:hrg.version});rec('C6 loop',r.s>=400&&r.s<500?'Pass':'Fail',r.s+' '+err(r));
r=await api('GET','/iam/groups/'+gHR);const hrg2=r.j.data;
r=await api('PUT','/iam/groups/'+gHR,{name:hrg2.name,description:hrg2.description,members:[mk('org_unit_tree',ids.hr),mk('user_group',gHR)],version:hrg2.version});rec('C7 self',r.s>=400&&r.s<500?'Pass':'Fail',r.s+' '+err(r));
// C12 user groups / me groups
r=await api('GET','/iam/users/'+ids.samy+'/groups');rec('C12 samy groups','info',r.s+' '+JSON.stringify(r.j.data).replace(/[0-9a-f-]{36}/g,'<id>').slice(0,400));
r=await api('GET','/iam/users/'+ids.m1515+'/groups');rec('C12 1515 groups','info',r.s+' '+JSON.stringify(r.j.data).replace(/[0-9a-f-]{36}/g,'<id>').slice(0,300));
// D3 stale version
r=await api('GET','/iam/groups/'+gT2);const t2=r.j.data;
let a=await api('PUT','/iam/groups/'+gT2,{name:t2.name,description:'edit 1',members:[mk('org_unit',ids.team2)],version:t2.version});
let b=await api('PUT','/iam/groups/'+gT2,{name:t2.name,description:'edit 2 stale',members:[mk('org_unit',ids.team2)],version:t2.version});
rec('D3 stale write',a.s<300&&b.s>=400?'Pass':'Fail','first '+a.s+' second '+b.s+' '+err(b));
// list + search
r=await api('GET','/iam/groups?search=QA SR&per_page=50');rec('B13 search','info',r.s+' count='+arr(r.j.data).length+' keys='+Object.keys(arr(r.j.data)[0]||{}).join(','));
r=await api('GET','/iam/groups/'+gHR+'/usages');rec('D4 usages unused','info',r.s+' '+JSON.stringify(r.j.data).slice(0,300));
fs.writeFileSync(E+'/out/groups.json',JSON.stringify({g1:gid(g1),gHR,gT2,gMix,gx,shape},null,1));
return R;
