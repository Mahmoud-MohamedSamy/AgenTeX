eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const WT=S('ndc-staging-owner');const o={};const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const T=mods.find(m=>m.moduleKey==='desk_tickets').id;
const rules=arr((await WT('GET',`/modules/${T}/layout-rules`)).j?.data);const lay=arr((await WT('GET',`/modules/${T}/layouts`)).j?.data?.layouts||(await WT('GET',`/modules/${T}/layouts`)).j?.data);
o.rules=rules.map(r=>[r.name,r.layoutId.slice(0,8),r.applyToHelpCenter,r.status,(r.departmentIds||['all']).length]);o.layouts=lay.map(l=>[l.id.slice(0,8),l.name,(l.department_ids||l.departmentIds||[]).length]);
const K=JSON.parse(fs.readFileSync(FR+'/qawt-keys.json','utf8'));const SEC=JSON.parse(fs.readFileSync(FR+'/qawt-secret.json','utf8')).cur;const OR='http://localhost:8789';
const s=await sfetch('POST',`/widgets/${encodeURIComponent(K.key)}/session`,{origin:OR});const r=await sfetch('POST',`/widgets/${encodeURIComponent(K.key)}/sessions/jwt`,{origin:OR,ws:s.j.data.session,body:{token:sign(claims({sub:'qawt-visitor-1',email:'qa.wt.visitor1@example.com',org:{id:'a7a7a7a7-0000-0000-0000-000000000099',name:'QA Outside Co'}}),SEC)}});
const u={ws:s.j.data.session,hk:s.j.data.help_center_key,hc:r.hc};const f=await sApi(u,'GET','forms',undefined,OR);const fid=f.j?.data?.departments?.[0]?.forms?.[0]?.id;const fm=await sApi(u,'GET','forms/'+fid,undefined,OR);
o.formKeys=Object.keys(fm.j?.data||{});o.fields=(fm.j?.data?.fields||[]).map(x=>x.key).join(',');o.rulesInForm=JSON.stringify(fm.j?.data?.rules||fm.j?.data?.layout_rules||null).slice(0,300);
return o;
