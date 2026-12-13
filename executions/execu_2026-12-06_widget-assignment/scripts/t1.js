eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
// direct rule → A2
if(!IDS.R_DIR){const r=await mkDirect('QA HWA DIR to A2',SW('QA HWA DIR'),AG(U.A2));o.rule=r.s+' '+(r.e||'');IDS.R_DIR=r.id;saveIds()}
// HC account (signed-in visitor)
const g=await guest();const acct={email:'qa.hwa.visitor1@example.com',password:'Qa!'+crypto.randomBytes(9).toString('base64url')};fs.writeFileSync(FR+'/hwa-acct.json',JSON.stringify(acct));
const su=await V(g,'POST','sign-up',{email:acct.email,password:acct.password,first_name:'QA HWA',last_name:'Visitor 1',name:'QA HWA Visitor 1',language:'en',accept_terms:true});o.signup=su.s+' '+(su.s>=300?su.t.slice(0,250):'ok');if(su.s<300)LA('HC account qa.hwa.visitor1@example.com — DELETE');
const si=await V(g,'POST','sign-in',{email:acct.email,password:acct.password});o.signin=si.s+' hc='+(si.hc?'yes':'no')+' '+(si.s>=300?si.t.slice(0,200):'');const gs={...g,hc:si.hc||si.j?.data?.session};
// JWT widget
let K=IDS.JW;if(!K){const base=`/help-centers/${HCW}/widgets`;const c=await O('POST',base,{name:'QA HWA JWT widget'});const w=c.j.data;LA(`widget "QA HWA JWT widget" ${w.id} — DELETE`);
 const p=await O('PUT',`${base}/${w.id}`,{name:w.name,department_id:IDS.DT,auth_mode:'jwt',show_in_help_center:false,allowed_origins:['http://localhost:8789'],identity_namespace:'qa-hwa-1206',config:{...w.config,access:{...(w.config.access||{}),policy:'open'}},row_version:w.row_version});o.jwput=p.s+' '+(E(p)||'');
 const sec=await O('POST',`${base}/${w.id}/jwt-secret`);fs.writeFileSync(FR+'/hwa-jwt-secret.json',JSON.stringify({cur:sec.j?.data?.secret}));const gg=(await O('GET',`${base}/${w.id}`)).j.data;K={id:w.id,key:gg.key};IDS.JW=K;saveIds()}
const SEC=JSON.parse(fs.readFileSync(FR+'/hwa-jwt-secret.json','utf8')).cur;const jo='http://localhost:8789';
const js=await sfetch('POST',`/widgets/${encodeURIComponent(K.key)}/session`,{origin:jo});const jg={ws:js.j?.data?.session,hk:js.j?.data?.help_center_key,origin:jo};
const jl=await sfetch('POST',`/widgets/${encodeURIComponent(K.key)}/sessions/jwt`,{origin:jo,ws:jg.ws,body:{token:sign(claims({sub:'qa-hwa-jwt-1',email:'qa.hwa.jwt1@example.com',name:'QA HWA JWT 1',org:{id:'11111111-2222-4333-8444-5555555512a1',name:'QA HWA Org'}}),SEC)}});o.jwt=jl.s+' hc='+(jl.hc?'yes':'no')+' '+(jl.s>=300?jl.t.slice(0,200):'');jg.hc=jl.hc;
// tickets
const t={};t.guest=await file(g,'QA HWA DIR T-02 guest',{email:'qa.hwa.guest@example.com','contact.last_name':'QA HWA Guest'});
t.signed=await file(gs,'QA HWA DIR T-01 signed-in');
t.jwt=await file(jg,'QA HWA DIR T-03 jwt');
t.nomatch=await file(g,'QA HWA NOMATCH T-17 guest',{email:'qa.hwa.guest@example.com','contact.last_name':'QA HWA Guest'});
o.filed=Object.fromEntries(Object.entries(t).map(([k,v])=>[k,v.s+' #'+v.num+(v.e?' '+v.e:'')]));
await sleep(8000);for(const [k,v] of Object.entries(t))if(v.tid){const x=await getT(v.tid);o[k+'_res']={num:v.num,owner:NM(x.owner),dept:x.department===IDS.DT?'DT':x.department,channel:x.channel,email:x.email,contact:x.contact_id?'yes':'no',hist:(await hist(v.tid)).slice(0,3)}}
save('laneA-t1.json',o);return o;
