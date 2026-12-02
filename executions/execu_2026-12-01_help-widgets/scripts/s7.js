eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const WK=JSON.parse(fs.readFileSync(FR+'/wt-keys.json','utf8'));const o={};const s=await sfetch('POST',`/widgets/${encodeURIComponent(WK.key)}/session`);const g={ws:s.j?.data?.session,hk:s.j?.data?.help_center_key};
o.sessionCfg={screenshots:s.j?.data?.config?.screenshots,auth:s.j?.data?.config?.auth_mode};
const pw='Qa!'+crypto.randomBytes(9).toString('base64url');fs.writeFileSync(FR+'/hc-account.json',JSON.stringify({email:'qa.hw.hcacct@example.com',password:pw}));
const su=await sApi(g,'POST','sign-up',{email:'qa.hw.hcacct@example.com',password:pw,first_name:'QA HW',last_name:'HC Account',name:'QA HW HC Account',language:'en',accept_terms:true,phone:'+201000000000'});o.signup=su.s+' '+su.t.slice(0,400);
const si=await sApi(g,'POST','sign-in',{email:'qa.hw.hcacct@example.com',password:pw});o.signin=si.s+' '+si.t.replace(/"(session|token)":"[^"]+"/g,'"$1":"<masked>"').slice(0,300)+' hdr='+(si.hc?'session-header':'none');
return o;
