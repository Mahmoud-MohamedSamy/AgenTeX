eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const WT=S('ndc-staging-owner');const o={};const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const T=mods.find(m=>m.moduleKey==='desk_tickets').id;const ID='ac9fb521-0724-415e-9f84-d0f00383abb7';
const r=await WT('GET',`/modules/${T}/records/${ID}`);o.byId=r.s;if(r.j?.data){const f=flat(r.j.data);o.t={num:f.ticket_number,subject:f.subject,email:f.email,status:f.status,channel:f.channel,owner:f.owner_id||f.ticket_owner,dept:f.department_id}}
const q=arr((await WT('GET',`/modules/${T}/records?q=${encodeURIComponent('QA HW JWT')}&limit=5`)).j?.data);o.search=q.map(x=>{const f=flat(x);return '#'+f.ticket_number+' '+f.subject});
const pend=await WT('GET','/desk/help-center/pending-submissions?limit=10');o.pending=pend.s+' '+pend.t.slice(0,200);return o;
