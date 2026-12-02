const O=P('owner');const o={};
o.rrPrefs=(await O('GET',`/desk/departments/${PUB}/round-robin-preferences`)).t.slice(0,600);
o.presence=(await O('GET','/desk/agent-presence')).t.slice(0,600);
const q=await O('GET','/desk/queues/agents');o.queues=q.s+' '+q.t.slice(0,400);
return o;
