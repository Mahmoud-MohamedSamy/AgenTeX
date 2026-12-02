eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const WT=S('ndc-staging-owner');const o={};const HCW='e74f2abb-e28d-400e-908c-f2c54862e389',WID='8235ca39-3348-4039-9190-134f6f76a0a0',CS='7e1ac409-58b0-41ab-97e1-0e7d5c8c5158',TECH='19510fdc-91f3-4a7a-8888-153f1318b765';
const WK=JSON.parse(fs.readFileSync(FR+'/wt-keys.json','utf8'));
const getWT=async()=>(await WT('GET',`/help-centers/${HCW}/widgets/${WID}`)).j.data;const putWT=async dep=>{const w=await getWT();return (await WT('PUT',`/help-centers/${HCW}/widgets/${WID}`,{name:w.name,department_id:dep,auth_mode:w.auth_mode,show_in_help_center:w.show_in_help_center,allowed_origins:w.allowed_origins,identity_namespace:w.identity_namespace,config:w.config,row_version:w.row_version})).s};
const h=(await WT('GET',`/help-centers/${HCW}`)).j.data;let num;
o.setDept=await putWT(CS);await WT('PUT',`/help-centers/${HCW}`,{...h,access:{...h.access,mode:'open',guest_captcha:false}});ledger('STG R2: WT widget dept → Customer Support + HC open/captcha off (J3)');
try{const s=await sfetch('POST',`/widgets/${encodeURIComponent(WK.key)}/session`);const g={ws:s.j?.data?.session,hk:s.j?.data?.help_center_key};
 const f=await sApi(g,'GET','forms');o.forms=JSON.stringify(f.j?.data?.departments?.map(d=>d.name));const fid=f.j?.data?.departments?.[0]?.forms?.[0]?.id;
 const fm=await sApi(g,'GET','forms/'+fid);o.fields=(fm.j?.data?.fields||[]).map(x=>x.key+(x.required?'*':'')).join(',');
 const vals={subject:'QA HW R2 J3 WT own widget assignment',description:'QA help widgets run (J3), will be deleted.',email:'qa.hw.wtguest@example.com','contact.last_name':'QA HW WT Guest'};for(const x of fm.j?.data?.fields||[]){if(x.required&&!(x.key in vals))vals[x.key]=x.options?.[0]??'QA'}
 const r=await sApi(g,'POST',`forms/${fid}/submissions`,{submission_id:crypto.randomUUID(),values:vals,file_ids:[],captcha_token:null,consent:false,honeypot:'',elapsed_ms:5000,language:'en'});num=r.j?.data?.ticket_number;o.submit=r.s+' #'+num+' '+(r.s>=300?r.t.slice(0,250):'');if(num)ledger(`STG R2: ticket #${num} (J3)`)}
finally{const h2=(await WT('GET',`/help-centers/${HCW}`)).j.data;o.hcBack=(await WT('PUT',`/help-centers/${HCW}`,{...h2,access:{...h2.access,mode:h.access.mode,guest_captcha:h.access.guest_captcha}})).s;o.deptBack=await putWT(TECH);ledger('STG R2: WT widget dept → Tech, HC access restored')}
await sleep(10000);const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const T=mods.find(m=>m.moduleKey==='desk_tickets').id;
const l=arr((await WT('GET',`/modules/${T}/records?limit=5&q=QA%20HW%20R2%20J3`)).j?.data).map(flat);const u=arr((await WT('GET','/iam/users?app_key=desk&limit=200')).j?.data);
o.J3=l.map(f=>f.ticket_number+' dept='+(f.department===CS?'Customer Support':f.department)+' owner='+(u.find(x=>x.userId===f.owner)?.email?.split('@')[0]||f.owner||'unassigned'));return o;
