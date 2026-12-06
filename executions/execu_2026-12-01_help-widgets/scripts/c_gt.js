const O=P('owner');const o={};const GW=fs.readFileSync(RUN+'/out/gt-widget-id.txt','utf8').trim();const ids=JSON.parse(fs.readFileSync(RUN+'/out/gt-ids.json','utf8'));
const mods=arr((await O('GET','/modules?app_key=desk')).j?.data);const TM=mods.find(m=>m.moduleKey==='desk_tickets').id,CM=mods.find(m=>m.moduleKey==='desk_contacts').id;
// tickets
o.tickets=[];for(const id of ['10f6b2de-03da-4fd1-a6d2-e443d259267f','1d8d68da-32f0-4e83-82b1-28017478ec22'])o.tickets.push((await O('DELETE',`/modules/${TM}/records/${id}`)).s);
// HC accounts + contacts
const acc=(await O('GET',`/help-centers/${HC}/accounts?limit=200`)).j?.data?.accounts||[];const qa=acc.filter(a=>/^qa\.gt\.user\d+@example\.com$/i.test(a.email||''));
o.accounts=[];const contactIds=new Set();for(const a of qa){if(a.contact_id)contactIds.add(a.contact_id);o.accounts.push(a.email+':'+(await O('DELETE',`/help-centers/${HC}/accounts/${a.id}`)).s)}
contactIds.add('8d735d1d-f333-4f43-bbae-f073ff8a25c1');
// verify contacts are QA before delete
o.contacts=[];for(const c of contactIds){const r=await O('GET',`/modules/${CM}/records/${c}`);const s=r.t;if(r.s===200&&/qa\.gt\.user/i.test(s))o.contacts.push(c.slice(0,8)+':'+(await O('DELETE',`/modules/${CM}/records/${c}`)).s);else o.contacts.push(c.slice(0,8)+': skipped ('+r.s+')')}
// KB draft article
o.article=(await O('DELETE',`/desk/kb/articles/${ids.draft}`)).s;
// widget (tree already deleted)
o.widget=(await O('DELETE',`/help-centers/${HC}/widgets/${GW}`)).s;
o.trees=arr((await O('GET',`/desk/help-center/guided/trees?help_center_id=${HC}`)).j?.data).map(t=>t.id.slice(0,8)+' w='+(t.widget_id||'null').slice(0,8)+' rev='+t.revision+' chg='+t.has_changes);
await sleep(4000);
const bin=arr((await O('GET','/audit/recycle-bin/items?limit=200')).j?.data);const mine=bin.filter(x=>/QA guided ticket from dead end|qa\.gt\.user|QA GT User|QA Guided draft-only|QA Guided Widget/i.test(JSON.stringify(x)));
o.binFound=mine.map(x=>x.module_key+':'+(x.record_label||'?'));o.purge=mine.length?(await O('POST','/audit/recycle-bin/delete',{ids:mine.map(x=>x.id)})).s:'none';
ledger('CLEANUP GT (guided help test 6 Dec): '+JSON.stringify(o));return o;
