const O=P('owner');const o={};for(const p of ['/desk/assignment/settings','/desk/assignment-rules/settings']){const r=await O('GET',p);o[p]=r.s+' '+r.t.slice(0,300)}
o.directRules=((await O('GET','/desk/assignment-rules?type=direct')).j?.data?.rules||[]).map(r=>[r.name,r.is_active]);
o.support=(await O('GET',`/desk/departments/${SUPPORT}`)).j.data.agent_user_ids;return o;
