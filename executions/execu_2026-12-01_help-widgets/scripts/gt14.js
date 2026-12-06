const O=P('owner');ledger('PROD GT: tickets #96 10f6b2de-03da-4fd1-a6d2-e443d259267f, #97 1d8d68da-32f0-4e83-82b1-28017478ec22 (guided dead end) — DELETE at cleanup');
ledger('PROD GT: HC accounts from JWT sign-in qa.gt.user1..4@example.com — DELETE at cleanup');
const out={};for(const id of ['1d8d68da-32f0-4e83-82b1-28017478ec22']){
 const r=await O('GET',`/modules/${TMOD}/records/${id}`);const s=r.t;out.recHits=['QA Tickets','Something else','guided','7ae0fd39','visit'].map(k=>k+':'+s.includes(k));
 for(const p of [`/desk/tickets/${id}/replies`,`/desk/tickets/${id}/activities`,`/desk/tickets/${id}/notes`,`/desk/tickets/${id}/context`,`/desk/tickets/${id}/guided`,`/desk/tickets/${id}/timeline`]){const x=await O('GET',p);out[p.split('/').pop()]=x.s+' '+(['QA Tickets','Something else','guided','Guided'].filter(k=>x.t.includes(k)).join(',')||'-')+' '+x.t.slice(0,160)}}
return out;
