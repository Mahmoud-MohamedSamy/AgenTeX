eval(fs.readFileSync(path.join(RUN,"scripts/liblive.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();const e=r=>r.s+' '+(r.j?.error?.code||'')+' '+mask(JSON.stringify(r.j?.error?.details?.[0]?.reason||r.j?.error?.details?.[0]?.message||r.j?.error?.message||'')).slice(0,160);
// 08 with colleague_tickets off (live baseline): org_admin user gets no company tab
const F=await login(S0.key,{sub:T1+':qa-rt-admin',tenant:T1,org_admin:true,last_name:'QA RT Admin'});
const fl=await hcApi(F,'GET','tickets?limit=20');o['08_admin_counts']=JSON.stringify(fl.j?.data?.counts)+' company_tickets='+F.account?.company_tickets;
o['08_admin_colleagues_tab']=e(await hcApi(F,'GET','tickets?limit=20&tab=colleagues'))+' n='+arr((await hcApi(F,'GET','tickets?limit=20&tab=colleagues')).j?.data?.tickets).length;
o['08_admin_opens_A']=e(await hcApi(F,'GET','tickets/'+S0.ta.id));
// 09 namespace + origins on the QA widget
const g=async()=>(await WT('GET',`${WB}/${S0.wid}`)).j.data;const put=async ch=>{const w=await g();return WT('PUT',`${WB}/${S0.wid}`,{name:w.name,department_id:w.department?.id||SUPPORT,auth_mode:w.auth_mode,show_in_help_center:w.show_in_help_center,allowed_origins:w.allowed_origins,identity_namespace:w.identity_namespace,config:w.config,row_version:w.row_version,...ch})};
o['09_locked']=(await g()).identity_namespace_locked;
o['09_change_ns_after_use']=e(await put({identity_namespace:'qa-rt-3194-b'}));
for(const bad of ['QA RT','ns_under','a'.repeat(70),'-leading'])o['09_ns '+bad.slice(0,12)]=e(await put({identity_namespace:bad}));
const ten=Array.from({length:10},(_,i)=>`https://qa-rt-${i}.example.com`);
o['09_10_origins']=e(await put({allowed_origins:ten}));o['09_11_origins']=e(await put({allowed_origins:[...ten,'https://qa-rt-10.example.com']}));
o['09_bad_origin']=e(await put({allowed_origins:['not a url']}));
o['09_restore']=e(await put({allowed_origins:[OR],identity_namespace:'qa-rt-3194'}));const w=await g();o['09_now']=JSON.stringify({ns:w.identity_namespace,origins:w.allowed_origins});
// widget with no namespace: the two live widgets still sign in (real token on staging-apps widget)
return o;
