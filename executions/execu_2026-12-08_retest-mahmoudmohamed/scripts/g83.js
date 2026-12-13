const s=S('ndc-staging-owner');const o={};const mods=arr((await s('GET','/modules?app_key=desk')).j?.data);const T=mods.find(m=>m.moduleKey==='desk_tickets').id;
const flat=c=>Object.fromEntries(c.data.map(x=>[x.field,(x.value&&typeof x.value==='object'&&'value' in x.value)?x.value.value:x.value]));
const l=arr((await s('GET',`/modules/${T}/records?limit=20&q=${encodeURIComponent('QA RT after chat')}`)).j?.data).map(c=>({id:c.id,...flat(c)}));o.n=l.length;
for(const t of l){const k='#'+t.ticket_number+' '+t.subject;ledger(`STG: ticket #${t.ticket_number} ${t.id} "${t.subject}" — DELETE`);const cm=await s('GET',`/desk/tickets/${t.id}/comments?limit=50`);
 const tt=(await s('GET',`/desk/tickets/${t.id}`)).j?.data||{};o[k]={comments:arr(cm.j?.data?.comments||cm.j?.data).map(c=>(c.is_private||c.visibility==='private'?'private: ':'')+String(c.body_text||c.body_html||c.content||c.body||'').replace(/<[^>]+>/g,' ').slice(0,100)),chat:Object.keys(tt).filter(x=>/chat|conversation|salesiq|guided|journey/i.test(x)).map(x=>x+'='+JSON.stringify(tt[x]).slice(0,60))}}
return o;
