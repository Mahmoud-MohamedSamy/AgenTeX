const p=P('owner');const mods=arr((await p('GET','/modules?app_key=desk')).j?.data);const T=mods.find(m=>m.moduleKey==='desk_tickets').id;
const flat=c=>Object.fromEntries(c.data.map(x=>[x.field,(x.value&&typeof x.value==='object'&&'value' in x.value)?x.value.value:x.value]));
const l=arr((await p('GET',`/modules/${T}/records?limit=20&q=${encodeURIComponent('QA RT context')}`)).j?.data).map(c=>({id:c.id,...flat(c)}));
const o={list:l.map(t=>'#'+t.ticket_number+' '+t.subject+' '+t.id.slice(0,8))};
fs.writeFileSync(RUN+'/out/live-context-tickets.json',JSON.stringify(l.map(t=>({id:t.id,n:t.ticket_number,s:t.subject}))));
const t=l[0];if(t){const d=await p('GET',`/desk/tickets/${t.id}`);o.detailKeys=Object.keys(d.j?.data||{}).join(' ');o.ctx=JSON.stringify(d.j?.data?.context||d.j?.data?.support_context||d.j?.data?.in_app_context||null).slice(0,1500);
 const a=await p('GET',`/desk/tickets/${t.id}/attachments`);o.att=a.s+' '+JSON.stringify(arr(a.j?.data).map(x=>[x.file_name||x.name,x.size,x.content_type])).slice(0,300)}
return o;
