eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const o={};const s=await wsession(QA2.key,O2);const r=await jwtLogin(QA2.key,s.j.data.session,sign(claims({sub:'qa2-rate2',email:'qa2.rate2@example.com'}),SEC2()),O2);const u={ws:s.j.data.session,hk:s.j.data.help_center_key,hc:r.hc};
const burst=async(sess,n)=>{const res=await Promise.all(Array.from({length:n},()=>hcApi(sess,'GET','kb/search?q=zephyrqa',undefined,O2).then(x=>x.s,()=>'err')));const c={};res.forEach(x=>c[x]=(c[x]||0)+1);return c};
const t0=Date.now();o.signed=await burst(u,140);o.ms=Date.now()-t0;
const g=await wsession(QA2.key,O2);o.guestSameIp=await burst({ws:g.j.data.session,hk:g.j.data.help_center_key},20);
const s2=await wsession(QA2.key,O2);const r2=await jwtLogin(QA2.key,s2.j.data.session,sign(claims({sub:'qa2-rate3',email:'qa2.rate3@example.com'}),SEC2()),O2);o.otherUserSameIp=await burst({ws:s2.j.data.session,hk:s2.j.data.help_center_key,hc:r2.hc},20);
return o;
