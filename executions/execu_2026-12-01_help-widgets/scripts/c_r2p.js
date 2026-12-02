eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const O=P('owner');const A=P('agent');const H={'x-app-key':'salesiq'};const o={};const S2=JSON.parse(fs.readFileSync(RUN+'/out/r2-setup.json','utf8'));const base=`/help-centers/${HC}/widgets`;
// A17
o.widgetDelete=(await O('DELETE',`${base}/${S2.W}`)).s;const s=await wsession(QA2.key,O2);o.A17_sessionAfterDelete=s.s;const ld=await fetch(QA2.snippet.match(/src="([^"]+)"/)[1]);o.A17_loaderAfterDelete=ld.status;
// tickets R2 (QA HW R2 …) + #85 G4
const tk=arr((await O('GET',`/modules/${TMOD}/records?limit=50&q=QA%20HW%20R2`)).j?.data).map(flat);o.tickets=[];for(const f of tk)o.tickets.push(f.ticket_number+':'+(await O('DELETE',`/modules/${TMOD}/records/${f.id}`)).s);
// KB
for(const id of Object.values(S2.arts))o['art_'+id.slice(0,4)]=(await O('DELETE',`/desk/kb/articles/${id}`)).s;o.cat=(await O('DELETE',`/desk/kb/categories/${S2.CID}`)).s;
// contacts/accounts from qa-hw-1202
const mods=arr((await O('GET','/modules?app_key=desk')).j?.data);const ACC=mods.find(m=>m.moduleKey==='desk_accounts').id,CON=mods.find(m=>m.moduleKey==='desk_contacts').id;
const scan=async(mid,test)=>{const out=[];for(let pg=1;pg<=10;pg++){const r=await O('GET',`/modules/${mid}/records?limit=200&page=${pg}`);const l=arr(r.j?.data);for(const x of l){const f=flat(x);if(test(f))out.push(f)}if(l.length<200)break}return out};
const cons=await scan(CON,f=>/^qa-hw-1202:/.test(f.external_key||'')||/^qa2\./.test(f.email||''));o.contacts=[];for(const f of cons)o.contacts.push(f.email+':'+(await O('DELETE',`/modules/${CON}/records/${f.id}`)).s);
const accs=await scan(ACC,f=>/^qa-hw-1202:/.test(f.external_key||''));o.accounts=[];for(const f of accs)o.accounts.push(f.account_name+':'+(await O('DELETE',`/modules/${ACC}/records/${f.id}`)).s);
// I4 chats on main tenant
const conv=arr((await O('GET','/salesiq/conversations?limit=20',undefined,H)).j?.data).filter(c=>/^2026-12-02T09:/.test(c.created_at||'')&&/ndc-staging-owner|QA Team|qa/i.test(c.visitor_display_name||''));o.i4convs=conv.map(c=>c.visitor_display_name+' '+c.status);
if(conv.length)o.convDelete=(await O('POST','/salesiq/conversations/bulk/delete',{conversation_ids:conv.map(c=>c.conversation_id)},H)).t.slice(0,120);
for(const [n,x] of [['own',O],['ag',A]])o['offline_'+n]=(await x('PUT','/salesiq/operators/me/availability',{status:'offline'},H)).s;
ledger('CLEANUP R2 PROD: '+JSON.stringify(o).slice(0,700));return o;
