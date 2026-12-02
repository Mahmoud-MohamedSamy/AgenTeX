eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const WT=S('ndc-staging-owner');const o={};const s=await wtSignIn(WT);
const ci=await pfetch('POST',`/widgets/${encodeURIComponent(KEYS.live)}/chat-identity`,{origin:s.origin,ws:s.ws,hc:s.hc,body:{department_id:SUPPORT}});o.chatIdentity=ci.s+' '+JSON.stringify(ci.j?.data).replace(/"(user_hash|hash|token|signature)":"[^"]*"/g,(m,k)=>'"'+k+'":"<masked>"').slice(0,500)+' '+(ci.s>=300?ci.t.slice(0,200):'');
const g=await wsession(KEYS.qa,'http://localhost:8787');const gi=await pfetch('POST',`/widgets/${encodeURIComponent(KEYS.qa)}/chat-identity`,{origin:'http://localhost:8787',ws:g.j?.data?.session,body:{}});o.guestChatIdentity=gi.s+' '+gi.t.slice(0,160);
return o;
