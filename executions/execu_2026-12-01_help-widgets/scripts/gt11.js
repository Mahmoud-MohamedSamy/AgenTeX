eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const o={};const KEY=fs.readFileSync(RUN+'/out/gt-key.txt','utf8').trim();const ORG='http://localhost:8790';const SECG=JSON.parse(fs.readFileSync(FR+'/gt-secret.json','utf8')).cur;
const s=await wsession(KEY,ORG);const g={ws:s.j?.data?.session,hk:s.j?.data?.help_center_key};
const tree=async(sess,q)=>{const x=await hcApi(sess,'GET','guided/tree?language=en'+(q||''),undefined,ORG);return x.s+' '+(x.j?.data?.prompt||x.t.slice(0,120))};
o.guest=await tree(g);o.guestDesk=await tree(g,'&app=desk');
const tok=sign(claims({sub:'qa-gt-4',email:'qa.gt.user4@example.com',name:'QA GT User 2',org:{id:'11111111-2222-4333-8444-5555555555b2',name:'QA GT Org'}}),SECG);
const l=await jwtLogin(KEY,g.ws,tok,ORG);o.login=l.s+' '+(l.s>=300?l.t.slice(0,200):'');const sg={ws:l.ws||g.ws,hk:g.hk,hc:l.hc||l.j?.data?.help_center_session||l.j?.data?.session};
o.loginKeys=Object.keys(l.j?.data||{}).join(',');o.hcLen=(sg.hc||'').length;o.wsChanged=!!l.ws;o.hkPrefix=String(g.hk).slice(0,4);
o.signed=await tree(sg);o.signedDesk=await tree(sg,'&app=desk');o.signedNoHc=await tree({ws:sg.ws,hk:sg.hk});

const tr2=async(sess,org)=>{const x=await pfetch('GET',`/${encodeURIComponent(sess.hk)}/guided/tree?language=en`,{origin:org,ws:sess.ws,hc:sess.hc});return x.s+' '+(x.j?.data?.prompt||x.t.slice(0,100))};
o.signedFrameOrigin=await tr2(sg,'https://crm.taviportal.com');o.guestFrameOrigin=await tr2(g,'https://crm.taviportal.com');
return o;
