eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const WT=S('ndc-staging-owner');const o={};const K=JSON.parse(fs.readFileSync(FR+'/qawt-keys.json','utf8'));const WBx=`/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/widgets/${K.id}`;
const setO=async origins=>{const w=(await WT('GET',WBx)).j.data;const r=await WT('PUT',WBx,{name:w.name,department_id:w.department?.id,auth_mode:w.auth_mode,show_in_help_center:false,allowed_origins:origins,identity_namespace:w.identity_namespace,config:w.config,row_version:w.row_version});return r.s+' '+(r.s>=300?r.t.slice(0,200):'')};
o.removeLocal=await setO(['https://qa-other.example.com']);o.sessionFromLocal=(await sfetch('POST',`/widgets/${encodeURIComponent(K.key)}/session`,{origin:'http://localhost:8789'})).s;
o.emptyListJwt=await setO([]);
o.restoreBoth=await setO(['http://localhost:8789','http://localhost:8788']);o.sessionBack=(await sfetch('POST',`/widgets/${encodeURIComponent(K.key)}/session`,{origin:'http://localhost:8789'})).s;
return o;
