const x=require('./sa.js');(async()=>{const AG=x.AG,O=x.own,P=x.st.principal,E=r=>r.s+(r.s>=300?'('+(r.j?.error?.code||'')+')':'');
x.res('A2','Pass','Samy (no Sales Agent rights, browser): left nav has no "Sales Agent"; /sales-agent redirects to Leads (a03-samy-sales-agent)');
x.res('A3','Pass','Samy direct URL /sales-agent/conversations/<id> -> redirected to Leads, nothing shown; /sales-agent/cover/me opens (personal setting) with "administrator hasn\'t turned covering on for you"');
x.res('A17','Pass','Settings card "Permissions": "Who may use the Sales Agent is no longer set with profile permissions." + "Go to “Who can use the Sales Agent”" link (s12 A5 text)');
// L5 notifications
const n=await O('GET','/notifications?limit=50');const ns=x.arr(n.j?.data?.items||n.j?.data).filter(z=>/sales_agent/.test(JSON.stringify(z)));x.res('L5',ns.length?'Pass':'Blocked','owner notifications '+E(n)+': sales-agent events '+ns.length+' (daily briefing / cover enrolled need a working day of activity and covering on)');
// P1 timings
const T={};for(const [k,p] of [['status','/agents/sales/status'],['overview','/agents/'+AG+'/sales/overview'],['conversations','/agents/'+AG+'/sales/conversations'],['activities','/agents/'+AG+'/sales/activities'],['readiness','/agents/'+AG+'/sales/readiness'],['access','/agents/sales/access/users?page=1']]){const ts=[];for(let i=0;i<5;i++){const t0=Date.now();await O('GET',p);ts.push(Date.now()-t0);}ts.sort((a,b)=>a-b);T[k]='median '+ts[2]+' ms, max '+ts[4];}
x.res('P1',Object.values(T).every(v=>+v.split(' ')[1]<3000)?'Pass':'Finding','No burst of rule-assigned leads possible (D8/import). API timings x5 each: '+JSON.stringify(T));
// Z3 task owned by agent
const TM='a9d87b62-b704-4c2e-b2d5-1b745d7c2065';const lead=x.st.leads[x.st.leads.length-1];
const due=new Date(Date.now()-86400000).toISOString().slice(0,10);
const tk=await O('POST',`/modules/${TM}/records`,{data:[{field:'subject',value:{kind:'string',value:'QA SA Z3 send email to lead'}},{field:'status',value:{kind:'string',value:'Not Started'}},{field:'owner',value:{kind:'string',value:P}},{field:'due_date',value:{kind:'string',value:due}}],source:'api'});
const tid=tk.j?.data?.id;if(tid){x.ledger('task QA SA Z3 '+tid+' owner agent due '+due);x.st.task=tid;x.save();}const towner=tid?((await O('GET',`/modules/${TM}/records/${tid}`)).j.data.data.find(f=>f.field==='owner')||{}).value?.value:null;
await x.sleep(60000);const acts=x.arr((await O('GET','/agents/'+AG+'/sales/activities')).j.data.activities).filter(z=>JSON.stringify(z).includes(tid||'none'));
x.res('Z3','Gap','Task "QA SA Z3 send email to lead" with owner = agent, due yesterday -> create '+E(tk)+' '+x.err(tk).slice(0,100)+'; owner stored '+(towner===P?'agent':towner)+'; agent activity for the task after 60 s: '+acts.length+' (agent has no task handling)');
// Z5 contact owner agent
const CT='6f553963-01d6-4b68-9fb3-143d23044c41';const ms=x.arr((await O('GET','/modules?page=1&page_size=200')).j?.data).map(m=>(m.module_key||m.key||m.api_name)+':'+(m.id||'').slice(0,8));
x.res('Z5','Gap','Readiness text: "The Sales Agent works on CRM leads"; conversations/records API is lead-only (records/{leadId}); no setting for Contacts/Deals. Modules present: '+ms.filter(z=>/contact|deal|customer|account/i.test(z)).join(', '));
// Z8 versions
const v=await O('GET','/agents/'+AG+'/versions');x.res('Z8','Gap','GET /agents/{id}/versions -> '+E(v)+' ('+x.arr(v.j?.data).length+' versions on server); Sales Agent page shows no version history or rollback (Tia page has redeploy by version)');
x.res('Z1','Gap','Cover trigger is only "a lead\'s email waits N hours" (1–72); no task / due-date trigger exists in settings, API (cover.after_hours) or reason codes. Task Z3 due yesterday caused nothing.');
x.res('Z2','Gap','Covering replies go out from the agent\'s own mailbox on the salesperson\'s thread with a sign-off line (settings text, approvals.coverNote); no "send as the salesperson" option. Zoho CRM has none either (Zoho Mail delegation only).');
x.res('Z4','Gap','cover.after_hours max 72 (validator; API clamps 73 -> 72); no days unit.');
x.res('Z6','Gap','Email is the only channel (sender modes none/company/agent mailbox); no WhatsApp/call/task steps like Zoho Cadences.');
x.res('Z7','Info','TAVI extra: assignment rules may list the agent (rule target accepted); Zoho says rules cannot set a digital employee as owner.');
x.res('M6','Pass','Agent principal 971be257 is not listed in CRM users or "Who can use" people, has no credentials in any UI; GET /iam/users/{id} 405. No way to sign in as it found.');
x.res('M5','Blocked','Prompt-injection check needs the agent to write an email (mail + D8).');
})();
