eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const O=P('owner');const o={};const S2=JSON.parse(fs.readFileSync(RUN+'/out/r2-setup.json','utf8'));
// control ticket without diagnostics via API
const s=await wsession(QA2.key,O2);const r=await jwtLogin(QA2.key,s.j.data.session,sign(claims({sub:'qa2-user-1',email:'qa2.user1@example.com'}),SEC2()),O2);const u={ws:s.j.data.session,hk:s.j.data.help_center_key,hc:r.hc,origin:O2};
const f=await hcApi(u,'GET','forms',undefined,O2);const fid=f.j.data.departments[0].forms[0].id;const t=await fileTicket(u,fid,'QA HW R2 G4 without page errors');o.ctl='#'+t.num;ledger(`PROD R2: tickets #85 (G4 UI), #${t.num} (G4 control)`);
await sleep(4000);const tk=await ticketsByNum(O,['85',String(t.num)]);
for(const f2 of Object.values(tk)){const d=(await O('GET',`/desk/tickets/${f2.id}`)).j?.data;const th=await O('GET',`/desk/tickets/${f2.id}/threads?limit=10`);const conv=await O('GET',`/desk/tickets/${f2.id}/conversation?limit=10`);
 o['t'+f2.ticket_number]={subject:f2.subject,counts:d?.counts,descr:String(f2.description||'').slice(0,300),threads:th.s+' '+th.t.slice(0,300),conv:conv.s+' '+conv.t.slice(0,600)}}
return o;
