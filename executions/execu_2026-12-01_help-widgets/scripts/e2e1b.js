eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const O=P('owner');const o={};const t=Object.values(await ticketsByNum(O,['86']))[0];
const r=await O('POST',`/desk/tickets/${t.id}/replies`,{to:['qa2.user1@example.com'],subject:'Re: QA HW R2 G4 without page errors',body_html:'<p>QA HW: agent reply from Tavi support (test).</p>'});o.reply=r.s+' '+r.t.slice(0,200);
await sleep(4000);const s=await wsession(QA2.key,O2);const j=await jwtLogin(QA2.key,s.j.data.session,sign(claims({sub:'qa2-user-1',email:'qa2.user1@example.com'}),SEC2()),O2);const u={ws:s.j.data.session,hk:s.j.data.help_center_key,hc:j.hc};
const tl=await hcApi(u,'GET','tickets?tab=mine&status=all',undefined,O2);const mine=arr(tl.j?.data?.tickets).find(x=>/without page errors/.test(x.subject||''));
const d=await hcApi(u,'GET','tickets/'+mine.id,undefined,O2);o.entries=(d.j?.data?.entries||[]).map(e=>(e.kind||e.type||e.direction)+': '+String(e.body_text||e.body_html||e.text||'').replace(/<[^>]+>/g,'').slice(0,80));
o.status=mine.status;return o;
