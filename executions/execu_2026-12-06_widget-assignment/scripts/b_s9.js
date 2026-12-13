const A=S('Mahmoud TAVI');const H={'x-app-key':'salesiq'};const o={};const st=JSON.parse(fs.readFileSync(RUN+'/out/laneB-state.json','utf8'));
const d=(await A('GET',`/desk/departments/${st.deskDept}`)).j.data;
let u=await A('PATCH',`/desk/departments/${st.deskDept}`,{visibility:'public'});if(u.s>=400)u=await A('PUT',`/desk/departments/${st.deskDept}`,{name:d.name,description:d.description,visibility:'public',routing_strategy:d.routing_strategy,agent_user_ids:d.agent_user_ids});o.public=u.s+' '+(u.s>=300?u.t.slice(0,300):'');
const s=await A('POST',`/salesiq/channels/${st.channel}/identify-secret`,{},H);o.secret=s.s+' '+(s.s>=300?s.t.slice(0,200):'keys='+Object.keys(s.j?.data||{}).join(','));
const c=(await A('GET',`/salesiq/channels/${st.channel}`,undefined,H)).j.data;const pc=await A('PATCH',`/salesiq/channels/${st.channel}`,{config:{...c.config,identify_verification:'enforce'}},H);o.enforce=pc.s+' '+(pc.s>=300?pc.t.slice(0,300):pc.j?.data?.config?.identify_verification);
return o;
