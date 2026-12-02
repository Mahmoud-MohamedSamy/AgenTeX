eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const WT=S('ndc-staging-owner');const HCW='e74f2abb-e28d-400e-908c-f2c54862e389';const WK=JSON.parse(fs.readFileSync(FR+'/wt-keys.json','utf8'));const A=JSON.parse(fs.readFileSync(FR+'/hc-account.json','utf8'));const o={};
const h=(await WT('GET',`/help-centers/${HCW}`)).j.data;await WT('PUT',`/help-centers/${HCW}`,{...h,access:{...h.access,guest_captcha:false}});ledger('STG SEC: WT HC guest_captcha off (c5 sign-up) — REVERT');
try{const s=await sfetch('POST',`/widgets/${encodeURIComponent(WK.key)}/session`);const g={ws:s.j?.data?.session,hk:s.j?.data?.help_center_key};
 const su=await sApi(g,'POST','sign-up',{email:A.email,password:A.password,first_name:'QA HW',last_name:'HC Account',name:'QA HW HC Account',language:'en',accept_terms:true,phone:'+201000000000'});o.signup=su.s+' '+su.t.replace(/"(session|token)":"[^"]+"/g,'"$1":"<masked>"').slice(0,300);ledger('STG SEC: HC account qa.hw.hcacct@example.com sign-up attempt '+su.s);
 const si=await sApi(g,'POST','sign-in',{email:A.email,password:A.password});o.signin=si.s+' '+si.t.replace(/"(session|token)":"[^"]+"/g,'"$1":"<masked>"').slice(0,300)}
finally{const h2=(await WT('GET',`/help-centers/${HCW}`)).j.data;o.revert=(await WT('PUT',`/help-centers/${HCW}`,{...h2,access:{...h2.access,guest_captcha:h.access.guest_captcha}})).s;ledger('STG SEC: WT HC guest_captcha restored')}
return o;
