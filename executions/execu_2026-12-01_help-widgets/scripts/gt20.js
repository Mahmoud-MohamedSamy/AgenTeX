eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const O=P('owner');const o={};const GW=fs.readFileSync(RUN+'/out/gt-widget-id.txt','utf8').trim();const GWB=`/help-centers/${HC}/widgets/${GW}`;
const KEY=fs.readFileSync(RUN+'/out/gt-key.txt','utf8').trim();const ORG='http://localhost:8790';const TR='/desk/help-center/guided/trees';
const tree=async()=>{const s=await wsession(KEY,ORG);const g={ws:s.j?.data?.session,hk:s.j?.data?.help_center_key};const x=await hcApi(g,'GET','guided/tree?language=en',undefined,ORG);return x.s+' '+(x.j?.data?.tree_id||'').slice(0,8)+' '+(x.j?.data?.prompt||x.j?.error?.code||'')};
const setDept=async d=>{const w=(await O('GET',GWB)).j.data;return (await O('PUT',GWB,{name:w.name,department_id:d,auth_mode:w.auth_mode,show_in_help_center:false,allowed_origins:w.allowed_origins,identity_namespace:w.identity_namespace,config:w.config,row_version:w.row_version})).s};
// department tree for QA widget
let r=await O('POST',TR,{help_center_id:HC,widget_id:GW,department_id:SUPPORT});o.deptCreate=r.s+' '+(r.s>=300?r.t.slice(0,250):'');const dt=r.j?.data;
if(dt){ledger(`PROD GT: guided tree ${dt.id} (QA widget + Support) — DELETE at cleanup`);fs.writeFileSync(RUN+'/out/gt-tree2-id.txt',dt.id);
 const c=JSON.parse(JSON.stringify(dt.draft));c.prompt={en:'QA DEPT TREE: Support question?',ar:''};
 r=await O('PUT',`${TR}/${dt.id}/draft`,{revision:dt.revision,content:c});const cur=(await O('GET',`${TR}/${dt.id}`)).j.data;r=await O('POST',`${TR}/${dt.id}/publish`,{revision:cur.revision});o.deptPublish=r.s}
o.dupCreate=(await O('POST',TR,{help_center_id:HC,widget_id:GW,department_id:null})).s;
o.widgetAllDepts=await tree();
o.setSupport=await setDept(SUPPORT);o.widgetSupport=await tree();
o.setNull=await setDept(null);
// delete widget's own (all-depts) tree → fallback?
const T1=fs.readFileSync(RUN+'/out/gt-tree-id.txt','utf8').trim();r=await O('DELETE',`${TR}/${T1}`);o.deleteWidgetTree=r.s;if(r.s<300)ledger(`PROD GT: guided tree ${T1} deleted (fallback test)`);
o.afterDelete=await tree();
o.trees=arr((await O('GET',`${TR}?help_center_id=${HC}`)).j?.data).map(t=>`${t.id.slice(0,8)} w=${(t.widget_id||'null').slice(0,8)} d=${(t.department_id||'null').slice(0,8)}`);
return o;
