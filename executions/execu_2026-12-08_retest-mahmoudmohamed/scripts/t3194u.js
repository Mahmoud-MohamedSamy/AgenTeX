eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const M=k=>mods.find(m=>m.moduleKey===k).id;const CON=M('desk_contacts');
const flat=c=>Object.fromEntries(c.data.map(x=>[x.field,(x.value&&typeof x.value==='object'&&'value' in x.value)?x.value.value:x.value]));
const tk=arr((await WT('GET',`/modules/${M('desk_tickets')}/records?limit=5&q=${encodeURIComponent('QA RT 3194 guest')}`)).j?.data).map(t=>({id:t.id,...flat(t)}));
o.guestTicket=tk.map(t=>'#'+t.ticket_number+' contact='+String(t.contact_id).slice(0,8));if(tk[0]){setSt({tguest:tk[0].id});ledger('STG: guest ticket #'+tk[0].ticket_number+' QA RT 3194 guest + unmarked contact 4cfbacc2 — DELETE')}
const all=arr((await WT('GET',`/modules/${CON}/records?limit=20&q=${encodeURIComponent('qa.rt.3194@')}`)).j?.data).map(c=>({id:c.id,...flat(c)}));
const plain=all.find(c=>!c.external_key),m1=all.find(c=>c.external_key==='qa-rt-3194:'+T1+':qa-rt-same'),m2=all.find(c=>c.external_key==='qa-rt-3194:'+T2+':qa-rt-same');
for(const [k,b] of [['a',{source_ids:[plain.id]}],['b',{merge_ids:[plain.id]}],['c',{record_ids:[plain.id]}],['d',{secondary_ids:[plain.id]}]]){const r=await WT('POST',`/modules/${CON}/records/${m1.id}/merge`,b);o['merge_marked_'+k]=r.s+' '+(r.j?.error?.code||'')+' '+JSON.stringify(r.j?.error?.details||r.j?.error?.message||'').slice(0,200);if(r.s<300){o.MERGED=true;break}}
for(const p of [`/modules/${CON}/records/${m1.id}/merge/preview`,`/modules/${CON}/records/${m1.id}/merge-preview`]){const r=await WT('POST',p,{source_ids:[plain.id]});o['preview '+p.slice(-14)]=r.s+' '+(r.j?.error?.code||'')}
const r2=await WT('POST',`/modules/${CON}/records/${plain.id}/merge`,{source_ids:[m2.id]});o.merge_plain_into_with_marked_source=r2.s+' '+(r2.j?.error?.code||'')+' '+JSON.stringify(r2.j?.error?.details||'').slice(0,200);
return o;
