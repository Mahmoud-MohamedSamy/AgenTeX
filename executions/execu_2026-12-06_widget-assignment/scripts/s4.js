eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
const L=arr((await O('GET','/desk/departments?limit=200')).j?.data);o.vis=[...new Set(L.map(x=>x.visibility))];const tech=L.find(x=>x.name==='Tech');o.tech={vis:tech.visibility,routing:tech.routing_strategy};
const d=L.find(x=>x.id===IDS.DT);
for(const [m,b] of [['PATCH',{visibility:'public'}],['PUT',{name:d.name,description:d.description,visibility:'public',agent_user_ids:d.agent_user_ids,is_active:true}],['PATCH',{...d,visibility:'public',channels:undefined}]]){const r=await O(m,`/desk/departments/${IDS.DT}`,b);const g=(await O('GET',`/desk/departments/${IDS.DT}`)).j?.data;o[m+Object.keys(b).length]=r.s+' '+(E(r)||'')+' → '+g?.visibility;if(g?.visibility==='public')break}
const g=await guest();o.forms=await formFor(g,IDS.DT);return o;
