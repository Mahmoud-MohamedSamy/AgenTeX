const o={};const s=S('ndc-staging-owner');const p=P('owner');const w=(await p('GET',`/help-centers/${HC}/widgets/${LIVE}`)).j.data;
const PUB='https://crm.taviportal.com/api/v1/help-center/public';const ORG='https://staging-desk.taviportal.com';
const f=async(m,pth,{ws,body}={})=>{const h={Accept:'application/json',Origin:ORG};if(ws)h['X-Help-Widget-Session']=ws;if(body)h['Content-Type']='application/json';const r=await fetch(PUB+pth,{method:m,headers:h,body:body?JSON.stringify(body):undefined});const tx=await r.text();let j=null;try{j=JSON.parse(tx)}catch{}return{s:r.status,j,tx}};
const use=async tok=>{const ss=await f('POST',`/widgets/${encodeURIComponent(w.key)}/session`);const l=await f('POST',`/widgets/${encodeURIComponent(w.key)}/sessions/jwt`,{ws:ss.j?.data?.session,body:{token:tok}});return l.s+' '+(l.j?.error?.code||'')+' '+(l.j?.error?.details?.[0]?.reason||'')};
const t=await s('POST','/iam/support/widget-token',{});const tok=t.j?.data?.token;o.respKeys=Object.keys(t.j?.data||{}).join(',');o.tokLen=tok?.length;
const c=JSON.parse(Buffer.from(tok.split('.')[1],'base64url'));const hd=JSON.parse(Buffer.from(tok.split('.')[0],'base64url'));o.header=hd;o.claimKeys=Object.keys(c).join(',');o.lifetimeSec=c.exp-c.iat;o.hasJti=!!c.jti;
o.firstUse=await use(tok);o.replay=await use(tok);
fs.writeFileSync('C:/Users/Dell/AppData/Local/Temp/qa-tavi-tokens/r30-3195-expiry-token.json',JSON.stringify({tok,at:Date.now(),key:w.key}));
// 03: secret never in responses
const cfg=await s('GET','/iam/support/config?app=desk&language=en');const sess=await f('POST',`/widgets/${encodeURIComponent(w.key)}/session`);
o.secretWordInResponses=[t.t,cfg.t,sess.tx].map(x=>/secret/i.test(x));
const loader=await (await fetch('https://crm.taviportal.com/embed/help/'+w.key+'.js')).text();o.loaderLen=loader.length;o.loaderHasSecretKey=/jwt_secret|"secret"/.test(loader);
// 06 burst
const one=async()=>{const r=await fetch('https://staging-desk.taviportal.com/api/v1/iam/support/widget-token',{method:'POST',headers:{'content-type':'application/json','x-app-key':'desk','x-tenant-id':'a7a7a7a7-0000-0000-0000-000000000004',authorization:'Bearer '+await s.token()}});await r.text();return [r.status,r.headers.get('retry-after')]};
const res=[];for(let k=0;k<5&&!res.some(x=>x[0]===429);k++)res.push(...await Promise.all(Array.from({length:20},()=>one())));
const cnt={};for(const [x] of res)cnt[x]=(cnt[x]||0)+1;o.burst={sent:res.length,codes:cnt,retryAfter:res.find(x=>x[0]===429)?.[1]};
const app=await s('GET','/iam/support/config?app=desk&language=en');o.appStillWorks=app.s;
return o;
