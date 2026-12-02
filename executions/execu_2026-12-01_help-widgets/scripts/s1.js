eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const WT=S('ndc-staging-owner');const o={};const HCW='e74f2abb-e28d-400e-908c-f2c54862e389';const base=`/help-centers/${HCW}/widgets`;const OR='http://localhost:8789';
const c=await WT('POST',base,{name:'QA SEC temp widget'});const TW=c.j.data;ledger(`STG SEC: temp widget ${TW.id} — DELETE`);fs.writeFileSync(RUN+'/out/sec-temp.json',JSON.stringify({id:TW.id}));
o.c1_newDefaultAuth=TW.auth_mode+' origins='+JSON.stringify(TW.allowed_origins);
const TWB=`${base}/${TW.id}`;const gTW=async()=>(await WT('GET',TWB)).j.data;
const pTW=async(p)=>{const w=await gTW();const r=await WT('PUT',TWB,{name:w.name,department_id:w.department?.id??null,auth_mode:w.auth_mode,show_in_help_center:false,allowed_origins:w.allowed_origins,identity_namespace:w.identity_namespace,config:w.config,row_version:w.row_version,...p});return r.s+' '+(r.s>=300?JSON.stringify(r.j?.error?.details?.map(d=>d.message)||r.j?.error?.message):'saved='+JSON.stringify(r.j?.data?.allowed_origins??r.j?.data?.identity_namespace))};
o.c4_jwtNoDomain=await pTW({auth_mode:'jwt',allowed_origins:[]});
const D={c8_https:['https://qa-sec.example.com'],c9_localhost:['http://localhost:8789'],c9_ipPort:['http://127.0.0.1:8789'],c10_noScheme:['qa-sec.example.com'],c10_wildcard:['https://*.example.com'],c11_path:['https://qa-sec.example.com/a/b'],c11_dup:['https://d.example.com','https://d.example.com'],c12_ten:Array.from({length:10},(_,i)=>`https://s${i}.example.com`),c12_eleven:Array.from({length:11},(_,i)=>`https://s${i}.example.com`),c13_idn:['https://مثال.example.com'],c14_http:['http://plain.example.com']};
for(const [k,v] of Object.entries(D))o[k]=await pTW({auth_mode:'jwt',allowed_origins:v});
for(const [k,v] of Object.entries({c24_two:'ab',c24_forty:'q'.repeat(40),c25_one:'a',c25_41:'q'.repeat(41),c25_caps:'QA-SEC',c25_under:'qa_sec',c25_space:'qa sec',c26_taken:'tavi-staging'}))o[k]=await pTW({auth_mode:'jwt',allowed_origins:[OR],identity_namespace:v});
o.c26_takenWT=await pTW({auth_mode:'jwt',allowed_origins:[OR],identity_namespace:'qa-wt-1202'});
o.ns=await pTW({auth_mode:'jwt',allowed_origins:[OR],identity_namespace:'qa-sec-1202'});
// secret
const g=await WT('POST',TWB+'/jwt-secret');const sec1=g.j?.data?.secret;o.c29_generate=g.s+' keys='+Object.keys(g.j?.data||{}).join(',')+' len='+sec1?.length;const d1=await gTW();o.c29_afterGet='state='+d1.jwt_secret_state+' setAt='+!!d1.jwt_secret_set_at+' containsSecret='+JSON.stringify(d1).includes(sec1);
// sign-ins
const sess=async()=>(await sfetch('POST',`/widgets/${encodeURIComponent(d1.key)}/session`,{origin:OR})).j?.data?.session;const login=async(tok)=>{let r;for(let i=0;i<3;i++){r=await sfetch('POST',`/widgets/${encodeURIComponent(d1.key)}/sessions/jwt`,{origin:OR,ws:await sess(),body:{token:tok}});if(r.s!==503)break;await sleep(8000)}return reason(r)};
const C=x=>claims({org:{id:'a7a7a7a7-0000-0000-0000-000000000099',name:'QA Outside Co'},...x});
// policy open so sign-in works
const w2=await gTW();await WT('PUT',TWB,{name:w2.name,department_id:null,auth_mode:'jwt',show_in_help_center:false,allowed_origins:w2.allowed_origins,identity_namespace:w2.identity_namespace,config:{...w2.config,access:{policy:'open',default_capabilities:w2.config.access.default_capabilities}},row_version:w2.row_version});
o.signin_ok=await login(sign(C({sub:'qa-sec-1'}),sec1));
o.c27_nsChangeAfterSignin=await pTW({identity_namespace:'qa-sec-other'});
const day=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10);
for(const [k,n] of [['c30_today',0],['c30_31',31],['c30_past',-1]]){const r=await WT('POST',TWB+'/jwt-secret',{keep_previous_until:day(n)});o[k]=r.s+' '+(r.s>=300?r.j?.error?.details?.[0]?.message:'ROTATED')}
const r30=await WT('POST',TWB+'/jwt-secret',{keep_previous_until:day(30)});const sec2=r30.j?.data?.secret;o.c30_30days=r30.s+' prevUntil='+(await gTW()).jwt_secret_previous_until;
o.c30_oldWorks=await login(sign(C({sub:'qa-sec-2'}),sec1));o.c30_newWorks=await login(sign(C({sub:'qa-sec-3'}),sec2));
o.c32_retire=(await WT('DELETE',TWB+'/jwt-secret/previous')).s;o.c32_oldRefused=await login(sign(C({sub:'qa-sec-4'}),sec1));
const r31=await WT('POST',TWB+'/jwt-secret');const sec3=r31.j?.data?.secret;o.c31_rotateNow=r31.s;o.c31_oldRefused=await login(sign(C({sub:'qa-sec-5'}),sec2));o.c31_newWorks=await login(sign(C({sub:'qa-sec-6'}),sec3));
// 35 reasons
const now=Math.floor(Date.now()/1000);const v=sign(C({sub:'qa-sec-7'}),sec3);await login(v);
o.c35_reasons={replayed:await login(v),expired:await login(sign(C({sub:'qa-sec-8',iat:now-900,exp:now-300}),sec3)),badSig:await login(sign(C({sub:'qa-sec-9'}),'wrong'+sec3)),malformed:await login('abc.def'),ttl601:await login(sign(C({sub:'qa-sec-10',iat:now,exp:now+601}),sec3))};
const f=await WT('GET',TWB+'/sign-in-failures');const fl=arr(f.j?.data?.failures);o.c35_log=fl.slice(0,6).map(x=>[x.reason,x.email,x.origin,x.client_ip?'ip':'-']);
// 36: 55 more refusals
for(let i=0;i<55;i++)await sfetch('POST',`/widgets/${encodeURIComponent(d1.key)}/sessions/jwt`,{origin:OR,ws:await sess(),body:{token:'bad.'+i}});
const f2=await WT('GET',TWB+'/sign-in-failures');o.c36_count=arr(f2.j?.data?.failures).length;
// 34 secret anywhere
const all=JSON.stringify((await WT('GET',TWB)).j)+JSON.stringify((await WT('GET',`${base}?state=active`)).j);o.c34_secretInResponses=[sec1,sec2,sec3].some(s=>all.includes(s));
fs.writeFileSync(RUN+'/out/sec-batch1.json',JSON.stringify(o,null,1));return o;
