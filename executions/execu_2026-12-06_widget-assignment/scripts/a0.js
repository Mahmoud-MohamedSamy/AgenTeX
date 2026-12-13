eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const O=S('ndc-staging-owner');const o={};const HCW='e74f2abb-e28d-400e-908c-f2c54862e389',WID='8235ca39-3348-4039-9190-134f6f76a0a0';
const h=(await O('GET',`/help-centers/${HCW}`)).j?.data;o.hcAccess=h?.access;
const w=(await O('GET',`/help-centers/${HCW}/widgets/${WID}`)).j?.data;o.widget={name:w?.name,auth:w?.auth_mode,dept:w?.department?.name||w?.department_id,origins:w?.allowed_origins,enabled:w?.is_enabled??w?.enabled,cfgKeys:Object.keys(w?.config||{})};
const u=arr((await O('GET','/iam/users?app_key=desk&limit=200')).j?.data);o.users=u.filter(x=>/Test User 1|Mahmoud Samy|Customer Experience Specialists 2|ndc-staging-owner/.test(x.displayName)).map(x=>x.displayName+' '+x.userId+' '+x.profileNames);
const d=arr((await O('GET','/desk/departments?limit=200')).j?.data);o.depts=d.map(x=>x.name+':'+String(x.id||x.department_id).slice(0,8)+(x.is_public===false?'(priv)':'')).join(', ');o.deptKeys=Object.keys(d[0]||{}).join(',');
const mods=arr((await O('GET','/modules?app_key=desk')).j?.data);o.T=mods.find(m=>m.moduleKey==='desk_tickets')?.id;o.C=mods.find(m=>m.moduleKey==='desk_contacts')?.id;
save('laneA-a0.json',o);const sess=await sfetch('POST',`/widgets/${encodeURIComponent(JSON.parse(fs.readFileSync(FR+'/wt-keys.json','utf8')).key)}/session`,{origin:'https://staging-desk.taviportal.com'});o.sess=sess.s+' '+(sess.s>=300?sess.t.slice(0,200):Object.keys(sess.j?.data||{}).join(','));
const g={ws:sess.j?.data?.session,hk:sess.j?.data?.help_center_key};if(g.ws){const f=await sApi(g,'GET','forms',undefined,'https://staging-desk.taviportal.com');o.forms=f.s+' '+String(JSON.stringify(f.j?.data?.departments?.map(x=>x.name))).slice(0,400)+' '+f.t.slice(0,300)}
save('laneA-a0.json',o);return o;
