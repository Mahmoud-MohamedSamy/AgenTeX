eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const O=P('owner');const o={};const GW=fs.readFileSync(RUN+'/out/gt-widget-id.txt','utf8').trim();const GWB=`/help-centers/${HC}/widgets/${GW}`;
const KEY=fs.readFileSync(RUN+'/out/gt-key.txt','utf8').trim();const ORG='http://localhost:8790';const SECG=JSON.parse(fs.readFileSync(FR+'/gt-secret.json','utf8')).cur;
const ORGB='11111111-2222-4333-8444-5555555555b2';
const guest=async()=>{const s=await wsession(KEY,ORG);return{ws:s.j?.data?.session,hk:s.j?.data?.help_center_key,mods:(s.j?.data?.config?.modules||[]).map(m=>m.kind||m).join(',')}};
const signed=async(n)=>{const g=await guest();const tok=sign(claims({sub:'qa-gt-'+n,email:`qa.gt.user${n}@example.com`,name:'QA GT User '+n,org:{id:ORGB,name:'QA GT Org'}}),SECG);const l=await jwtLogin(KEY,g.ws,tok,ORG);return{...g,hc:l.hc,login:l.s}};
const tree=async s=>{const x=await hcApi(s,'GET','guided/tree?language=en',undefined,ORG);return x.s+' '+(x.j?.data?.prompt||x.j?.error?.code||'')};
const setW=async mut=>{const w=(await O('GET',GWB)).j.data;const cfg=JSON.parse(JSON.stringify(w.config));mut(cfg);const r=await O('PUT',GWB,{name:w.name,department_id:w.department?.id??null,auth_mode:w.auth_mode,show_in_help_center:false,allowed_origins:w.allowed_origins,identity_namespace:w.identity_namespace,config:cfg,row_version:w.row_version});return r.s};
// baseline
o.base={guest:await tree(await guest()),signed:await tree(await signed(5))};
// 1 widget guided off
o.w_off=await setW(c=>{c.guided.enabled=false});o.wOff={guest:await tree(await guest()),signed:await tree(await signed(5))};
o.w_on=await setW(c=>{c.guided.enabled=true});
// 2 chat module off
o.chat_off=await setW(c=>{c.modules=c.modules.map(m=>m.kind==='chat'?{...m,enabled:false}:m)});const gc=await guest();o.chatOff={guest:await tree(gc),mods:gc.mods};
o.chat_on=await setW(c=>{c.modules=c.modules.map(m=>m.kind==='chat'?{...m,enabled:true}:m)});
// 3 workspace guided cap off
const ws=arr((await O('GET',`${GWB}/workspaces?offset=0&limit=100`)).j?.data);const row=ws.find(x=>JSON.stringify(x).includes(ORGB));o.wsRow=row?{id:row.id,caps:row.capabilities}:'none ('+ws.length+')';
if(row){let x=await O('PATCH',`${GWB}/workspaces/${row.id}`,{row_version:row.row_version,capabilities:{guided:false}});o.capOff=x.s;
 o.capOffRes={signed:await tree(await signed(5)),guest:await tree(await guest())};
 const r2=arr((await O('GET',`${GWB}/workspaces?offset=0&limit=100`)).j?.data).find(y=>y.id===row.id);x=await O('PATCH',`${GWB}/workspaces/${row.id}`,{row_version:r2.row_version,capabilities:{guided:true}});o.capOn=x.s}
o.final={guest:await tree(await guest())};
return o;
