const p=P('owner');const l=JSON.parse(fs.readFileSync(RUN+'/out/live-context-tickets.json','utf8'));const id=l[0].id;const o={};
for(const s of ['conversations','threads','activity','history','timeline','messages','context','support-context']){const r=await p('GET',`/desk/tickets/${id}/${s}`);o[s]=r.s+' '+(r.s<300?r.t.replace(/[\w.+-]+@[\w.-]+/g,'<email>').slice(0,250):'')}
return o;
