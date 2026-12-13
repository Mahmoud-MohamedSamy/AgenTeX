const A=S('Mahmoud TAVI');const H={'x-app-key':'salesiq'};const o={};const st=JSON.parse(fs.readFileSync(RUN+'/out/laneB-state.json','utf8'));
const d=(await A('GET',`/desk/departments/${st.deskDept}`)).j.data;
const u=await A('PATCH',`/desk/departments/${st.deskDept}`,{name:d.name,visibility:'public'});o.patch=u.s+' '+(u.s>=300?u.t.slice(0,300):u.j?.data?.visibility);
const g=await A('GET',`/salesiq/channels/${st.channel}/identify-secret`,undefined,H);o.secretGet=g.s+' keys='+Object.keys(g.j?.data||{}).join(',');
return o;
