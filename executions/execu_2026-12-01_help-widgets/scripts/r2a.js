eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const O=P('owner');const o={};const S2=JSON.parse(fs.readFileSync(RUN+'/out/r2-setup.json','utf8'));const WB2=`/help-centers/${HC}/widgets/${S2.W}`;
const get=async()=>(await O('GET',WB2)).j.data;const put=async(patch,cfg)=>{const w=await get();const b={name:w.name,department_id:w.department?.id??null,auth_mode:w.auth_mode,show_in_help_center:w.show_in_help_center,allowed_origins:w.allowed_origins,identity_namespace:w.identity_namespace,config:{...w.config,...(cfg||{})},row_version:w.row_version,...(patch||{})};const r=await O('PUT',WB2,b);return {s:r.s,d:r.j?.data,err:r.s>=300?JSON.stringify(r.j?.error?.details||r.j?.error).slice(0,300):null}};
// guest + signed-in sessions
const gs=await wsession(QA2.key,O2);const guest={ws:gs.j?.data?.session,hk:gs.j?.data?.help_center_key};
const user=await (async()=>{const s=await wsession(QA2.key,O2);const r=await jwtLogin(QA2.key,s.j.data.session,sign(claims({sub:'qa2-user-1',email:'qa2.user1@example.com'}),SEC2()),O2);return {ws:s.j.data.session,hk:s.j.data.help_center_key,hc:r.hc,st:reason(r)}})();o.signin=user.st;
const titles=async(s,p)=>{const r=await hcApi(s,'GET',p,undefined,O2);const d=r.j?.data||{};const arts=[...(d.articles||[]),...(d.recent||[]),...(d.popular||[])];return r.s+' '+[...new Set(arts.map(a=>a.title))].join(' | ')};
o.F3_guest_search=await titles(guest,'kb/search?q=zephyrqa');o.F3_user_search=await titles(user,'kb/search?q=zephyrqa');
o.F3_guest_home=await titles(guest,'kb');o.F3_user_home=await titles(user,'kb');
o.F4_draftShown=(o.F3_user_search+o.F3_user_home).includes('draft');
// F5 publish draft → appears
o.F5_publish=(await O('POST',`/desk/kb/articles/${S2.arts.draft}/publish`,{})).s;await sleep(3000);o.F5_after=await titles(user,'kb/search?q=zephyrqa');
// F6 feedback/related on article
const art=await hcApi(user,'GET','kb/articles/'+S2.arts.all,undefined,O2);o.F6_keys=art.s+' '+Object.keys(art.j?.data||{}).join(',');
const fb=await hcApi(user,'POST','kb/articles/'+S2.arts.all+'/feedback',{helpful:true},O2);o.F6_feedback=fb.s+' '+fb.t.slice(0,150);
// F7 Arabic
const ar=await hcApi(user,'GET','kb?lang=ar',undefined,O2);o.F7_ar=ar.s+' lang keys '+JSON.stringify(Object.keys(ar.j?.data||{}));
// B7: All departments → forms list
let r=await put({department_id:null});o.B7_set=r.s;const fm=await hcApi(user,'GET','forms',undefined,O2);o.B7_forms=(fm.j?.data?.departments||[]).map(d=>d.name).join(' | ');
r=await put({department_id:S2.D2});
// C12: screenshots off → form attachments
r=await put({},{screenshots:false});const f1=await hcApi(user,'GET','forms',undefined,O2);const fid=f1.j?.data?.departments?.[0]?.forms?.[0]?.id;const fd=await hcApi(user,'GET','forms/'+fid,undefined,O2);o.C12_off=fd.j?.data?.attachments?.screenshot_enabled;
r=await put({},{screenshots:true});const fd2=await hcApi(user,'GET','forms/'+fid,undefined,O2);o.C12_on=fd2.j?.data?.attachments?.screenshot_enabled;
// A14/A15 conflict
const w0=await get();const b0={name:w0.name,department_id:w0.department?.id,auth_mode:w0.auth_mode,show_in_help_center:false,allowed_origins:w0.allowed_origins,identity_namespace:w0.identity_namespace,config:w0.config,row_version:w0.row_version};
const [x1,x2]=await Promise.all([O('PUT',WB2,{...b0,name:'QA Help Widget 2'}),O('PUT',WB2,{...b0,name:'QA Help Widget 2b'})]);o.A15_double=[x1.s,x2.s].join('/')+' '+(x1.s>=300?x1.t:x2.t).slice(0,200);
const x3=await O('PUT',WB2,{...b0,name:'QA Help Widget 2c'});o.A14_stale=x3.s+' '+x3.t.slice(0,200);
await put({name:'QA Help Widget 2'});
// A10 appearance data
const ap=(await get()).config.appearance;o.A10_keys=Object.keys(ap).join(',');
for(const [k,v] of [['hex3',{theme_color:'#abc'}],['hexBad',{theme_color:'red'}],['off201',{side_offset:201}],['offNeg',{bottom_offset:-1}],['off200',{side_offset:200}],['mode',{color_mode:'neon'}],['size',{size:'huge'}],['pattern',{header_pattern:'stars'}]]){r=await put({},{appearance:{...ap,...v}});o['A10_'+k]=r.s+' '+(r.err||'')}
await put({},{appearance:ap});
// A12 greetings
const gr=(await get()).config.greetings;o.A12_keys=JSON.stringify(gr).slice(0,200);
// A13 home cards
const hc=(await get()).config.home_cards;o.A13_cards=JSON.stringify(hc).slice(0,300);
r=await put({},{home_cards:[...hc].reverse()});o.A13_reorder=r.s+' '+(r.err||'');r=await put({},{home_cards:[]});o.A13_empty=r.s+' '+(r.err||'');r=await put({},{home_cards:[...hc,{kind:'custom',id:'00000000-0000-0000-0000-000000000099'}]});o.A13_deletedCustom=r.s+' '+(r.err||'');await put({},{home_cards:hc});
// A8 guided
o.A8_guided=JSON.stringify((await get()).config.guided);
fs.writeFileSync(RUN+'/out/r2a.json',JSON.stringify(o,null,1));return o;
